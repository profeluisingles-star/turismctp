import { GoogleGenAI } from '@google/genai';

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
const MAX_TEXT_LENGTH = 2500;
const MAX_CACHE_ENTRIES = 60;
const MAX_CACHE_BYTES = 16 * 1024 * 1024;

// Module-scope v1beta audio client reused across warm Netlify Function invocations.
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
  wavCache.delete(key);
  wavCache.set(key, existing);
  return existing;
}

function setCachedWav(key: string, buf: Buffer): void {
  if (buf.length > 4 * 1024 * 1024) return;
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

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function extractStatusAndMessage(err: unknown): { status: number; message: string } {
  const record = err as { status?: number; code?: number; message?: string } | null;
  const rawStatus = Number(record?.status || record?.code || 500);
  const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
  const rawMsg = typeof record?.message === 'string' ? record.message : 'TTS generation failed.';
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMsg)) {
    return {
      status: 429,
      message: 'Límite de cuota alcanzado temporalmente para voz natural. Intente en unos segundos.',
    };
  }
  if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMsg)) {
    return {
      status: 403,
      message: 'Clave de voz natural no autorizada en Netlify. Revise GEMINI_API_KEY en Environment variables.',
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
        await new Promise((resolve) => setTimeout(resolve, 300));
        continue;
      }
      throw err;
    }
  }
  throw lastError ?? new Error('TTS failed.');
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Método no permitido. Use POST.' }, 405);
  }
  if (!process.env.GEMINI_API_KEY) {
    return jsonResponse(
      {
        error:
          'Falta configurar GEMINI_API_KEY en Netlify (Site configuration > Environment variables) y volver a desplegar.',
      },
      503
    );
  }

  let body: { text?: unknown; voice?: unknown; style?: unknown };
  try {
    body = (await req.json()) as { text?: unknown; voice?: unknown; style?: unknown };
  } catch {
    return jsonResponse({ error: 'Solicitud JSON inválida.' }, 400);
  }

  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) {
    return jsonResponse({ error: 'Texto vacío para sintetizar audio.' }, 400);
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return jsonResponse({ error: 'El texto excede el máximo permitido para audio.' }, 400);
  }

  const requestedVoice = typeof body.voice === 'string' ? body.voice.trim() : 'Kore';
  const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
  const rawStyle = typeof body.style === 'string' ? body.style.trim() : '';
  const style = (
    rawStyle || 'Warm, natural, clear English hospitality teacher speaking smoothly'
  ).slice(0, 200);

  const cacheKey = `${voice}|${style}|${text}`;
  const cached = getCachedWav(cacheKey);
  if (cached) {
    return new Response(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
        'X-TTS-Cache': 'HIT',
      },
    });
  }

  try {
    const wavBuffer = await synthesizeNaturalSpeech(text, voice, style);
    setCachedWav(cacheKey, wavBuffer);
    return new Response(new Uint8Array(wavBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
        'X-TTS-Cache': 'MISS',
      },
    });
  } catch (err) {
    const { status, message } = extractStatusAndMessage(err);
    return jsonResponse({ error: message }, status);
  }
}
