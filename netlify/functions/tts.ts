import { GoogleGenAI } from '@google/genai';

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
const MAX_TEXT_LENGTH = 2500;
const MAX_CACHE_ENTRIES = 60;
const MAX_CACHE_BYTES = 16 * 1024 * 1024;
const DIRECT_GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/';

let cachedClientKey = '';
let cachedAudioAi: GoogleGenAI | null = null;

function cleanKey(raw: string | undefined): string {
  return (raw || '').trim().replace(/^["']+|["']+$/g, '');
}

function readApiKey(): { apiKey: string; isDirectGoogleKey: boolean } {
  // Prioritize GOOGLE_TTS_API_KEY / GOOGLE_API_KEY so Netlify AI Gateway never overrides it.
  const ttsKey = cleanKey(process.env.GOOGLE_TTS_API_KEY);
  if (ttsKey) return { apiKey: ttsKey, isDirectGoogleKey: ttsKey.startsWith('AIza') || ttsKey.startsWith('AQ.') };

  const googleKey = cleanKey(process.env.GOOGLE_API_KEY);
  if (googleKey) return { apiKey: googleKey, isDirectGoogleKey: googleKey.startsWith('AIza') || googleKey.startsWith('AQ.') };

  const geminiKey = cleanKey(process.env.GEMINI_API_KEY);
  return { apiKey: geminiKey, isDirectGoogleKey: geminiKey.startsWith('AIza') || geminiKey.startsWith('AQ.') };
}

// Module-scope lazy v1beta audio client reused across warm invocations.
function getAudioAi(apiKey: string, isDirectGoogleKey: boolean): GoogleGenAI {
  const cacheTag = `${apiKey}:${isDirectGoogleKey ? 'direct' : 'env'}`;
  if (cachedAudioAi && cachedClientKey === cacheTag) {
    return cachedAudioAi;
  }
  cachedClientKey = cacheTag;
  cachedAudioAi = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      ...(isDirectGoogleKey ? { baseUrl: DIRECT_GEMINI_BASE_URL } : {}),
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  return cachedAudioAi;
}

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

function scrubSecrets(text: string): string {
  return text
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, '[REDACTED]')
    .replace(/key=[0-9A-Za-z_-]+/gi, 'key=[REDACTED]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
}

function extractStatusAndMessage(err: unknown): {
  status: number;
  message: string;
  detail?: string;
} {
  const record = err as {
    name?: string;
    status?: number;
    statusCode?: number;
    code?: number;
    message?: string;
    body?: string;
  } | null;

  const rawStatus = Number(record?.status || record?.statusCode || record?.code || 500);
  const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
  const name = typeof record?.name === 'string' ? record.name : 'Error';
  const rawMsg = typeof record?.message === 'string' ? record.message : 'TTS generation failed.';
  const rawBody = typeof record?.body === 'string' ? record.body : '';
  const combined = `${rawMsg} ${rawBody}`;
  const detail = scrubSecrets(`${name} (${status}): ${rawMsg}${rawBody ? ` | ${rawBody}` : ''}`);

  if (/unable to find suitable provider/i.test(combined)) {
    return {
      status: 502,
      message:
        'Netlify AI Gateway no admite voz natural (TTS). Agregue su propia clave de Google AI Studio como GOOGLE_TTS_API_KEY en Netlify (Environment variables) y vuelva a desplegar.',
    };
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(combined)) {
    return {
      status: 429,
      message: 'Límite de cuota alcanzado temporalmente para voz natural. Intente en unos segundos.',
      detail,
    };
  }
  if (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|PERMISSION_DENIED|invalid header/i.test(combined)
  ) {
    return {
      status: 403,
      message:
        'Clave de voz natural no autorizada o con formato inválido en Netlify. Revise GOOGLE_TTS_API_KEY / GEMINI_API_KEY sin espacios ni comillas.',
      detail,
    };
  }
  return {
    status,
    message: `No se pudo generar la voz natural (${status}).`,
    detail,
  };
}

function extractAudioBase64(interaction: {
  output_audio?: { data?: string };
  steps?: Array<{
    type?: string;
    content?: Array<{ type?: string; data?: string }>;
  }>;
}): string | null {
  if (interaction.output_audio?.data) {
    return interaction.output_audio.data;
  }
  if (Array.isArray(interaction.steps)) {
    for (let i = interaction.steps.length - 1; i >= 0; i--) {
      const step = interaction.steps[i];
      if (!Array.isArray(step?.content)) continue;
      for (const block of step.content) {
        if (block?.type === 'audio' && typeof block.data === 'string' && block.data) {
          return block.data;
        }
      }
    }
  }
  return null;
}

async function synthesizeNaturalSpeech(
  apiKey: string,
  isDirectGoogleKey: boolean,
  text: string,
  voice: string,
  style: string
): Promise<Buffer> {
  const audioAi = getAudioAi(apiKey, isDirectGoogleKey);
  if (typeof audioAi?.interactions?.create !== 'function') {
    throw new Error('SDK interactions.create is unavailable in this runtime.');
  }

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

      const audioData = extractAudioBase64(
        interaction as {
          output_audio?: { data?: string };
          steps?: Array<{ type?: string; content?: Array<{ type?: string; data?: string }> }>;
        }
      );
      if (!audioData) {
        throw new Error('Empty audio payload returned by TTS model.');
      }
      return Buffer.from(audioData, 'base64');
    } catch (err) {
      lastError = err;
      const status = Number(
        (err as { status?: number; statusCode?: number })?.status ||
          (err as { status?: number; statusCode?: number })?.statusCode ||
          0
      );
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

  const { apiKey, isDirectGoogleKey } = readApiKey();
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          'Falta configurar GOOGLE_TTS_API_KEY (o GEMINI_API_KEY) en Netlify (Environment variables) y volver a desplegar.',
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
    const wavBuffer = await synthesizeNaturalSpeech(apiKey, isDirectGoogleKey, text, voice, style);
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
    const { status, message, detail } = extractStatusAndMessage(err);
    console.error('[netlify/tts]', detail ?? message);
    return jsonResponse(detail ? { error: message, detail } : { error: message }, status);
  }
}
