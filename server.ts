import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
const MAX_TEXT_LENGTH = 2500;
const MAX_CACHE_ENTRIES = 120;
const MAX_CACHE_BYTES = 28 * 1024 * 1024;

// Dedicated module-scope audio client on v1beta as required by Gemini 3.8 TTS.
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const wavCache = new Map<string, Buffer>();
let cachedBytes = 0;

function getCachedWav(key: string): Buffer | null {
  const existing = wavCache.get(key);
  if (!existing) return null;
  // Refresh LRU position
  wavCache.delete(key);
  wavCache.set(key, existing);
  return existing;
}

function setCachedWav(key: string, buf: Buffer): void {
  if (buf.length > 6 * 1024 * 1024) return;
  const previous = wavCache.get(key);
  if (previous) {
    cachedBytes -= previous.length;
    wavCache.delete(key);
  }
  while (
    wavCache.size >= MAX_CACHE_ENTRIES ||
    cachedBytes + buf.length > MAX_CACHE_BYTES
  ) {
    const oldestKey = wavCache.keys().next().value;
    if (!oldestKey) break;
    const oldestBuf = wavCache.get(oldestKey);
    if (oldestBuf) cachedBytes -= oldestBuf.length;
    wavCache.delete(oldestKey);
  }
  wavCache.set(key, buf);
  cachedBytes += buf.length;
}

function extractStatusAndMessage(err: unknown): { status: number; message: string } {
  const record = err as { status?: number; code?: number; message?: string } | null;
  const rawStatus = Number(record?.status || record?.code || 500);
  const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
  const rawMsg = typeof record?.message === 'string' ? record.message : 'TTS generation failed.';
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMsg)) {
    return {
      status: 429,
      message: 'Límite de cuota alcanzado temporalmente para generar voz natural. Intente en unos segundos.',
    };
  }
  if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMsg)) {
    return {
      status: 403,
      message: 'No se pudo autorizar el servicio de voz natural. Verifique la clave en Settings > Secrets.',
    };
  }
  return {
    status,
    message: 'No se pudo generar la voz natural en este momento. Intente nuevamente.',
  };
}

async function synthesizeNaturalSpeech(
  text: string,
  voice: string,
  style: string
): Promise<Buffer> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: 'en-US',
              voice,
            },
          ],
        },
        store: false,
      });

      const audioData = interaction.output_audio?.data;
      if (!audioData) {
        throw new Error('Empty audio payload returned by TTS model.');
      }
      return Buffer.from(audioData, 'base64');
    } catch (err) {
      lastError = err;
      const status = Number((err as { status?: number })?.status || 0);
      const retryable = status === 500 || status === 502 || status === 503 || status === 504;
      if (attempt === 0 && retryable) {
        await new Promise((resolve) => setTimeout(resolve, 450));
        continue;
      }
      throw err;
    }
  }
  throw lastError ?? new Error('TTS failed.');
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, ttsConfigured: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'El servicio de voz natural no tiene clave configurada en este entorno (Settings > Secrets).',
      });
      return;
    }

    const body = (req.body ?? {}) as { text?: unknown; voice?: unknown; style?: unknown };
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    if (!text) {
      res.status(400).json({ error: 'Texto vacío para sintetizar audio.' });
      return;
    }
    if (text.length > MAX_TEXT_LENGTH) {
      res.status(400).json({ error: 'El texto excede el máximo permitido para audio.' });
      return;
    }

    const requestedVoice = typeof body.voice === 'string' ? body.voice.trim() : 'Kore';
    const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
    const rawStyle = typeof body.style === 'string' ? body.style.trim() : '';
    const style = (rawStyle || 'Warm, natural, clear English hospitality teacher speaking smoothly').slice(0, 200);

    const cacheKey = `${voice}|${style}|${text}`;
    const cached = getCachedWav(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.send(cached);
      return;
    }

    try {
      const wavBuffer = await synthesizeNaturalSpeech(text, voice, style);
      setCachedWav(cacheKey, wavBuffer);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.send(wavBuffer);
    } catch (err) {
      const { status, message } = extractStatusAndMessage(err);
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Not found' });
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tourism English Academy server listening on http://localhost:${PORT}`);
  });
}

void startServer();
