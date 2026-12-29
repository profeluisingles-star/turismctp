function cleanKey(raw: string | undefined): string {
  return (raw || '').trim().replace(/^["']+|["']+$/g, '');
}

export default async function handler(): Promise<Response> {
  const ttsKey = cleanKey(process.env.GOOGLE_TTS_API_KEY);
  const googleKey = cleanKey(process.env.GOOGLE_API_KEY);
  const geminiKey = cleanKey(process.env.GEMINI_API_KEY);

  const activeKey = ttsKey || googleKey || geminiKey;
  const keySource = ttsKey
    ? 'GOOGLE_TTS_API_KEY'
    : googleKey
      ? 'GOOGLE_API_KEY'
      : geminiKey
        ? 'GEMINI_API_KEY'
        : 'none';

  return new Response(
    JSON.stringify({
      ok: true,
      ttsConfigured: Boolean(activeKey),
      keySource,
      isDirectGoogleKey: activeKey.startsWith('AIza') || activeKey.startsWith('AQ.'),
      hasGatewayBaseUrl: Boolean(
        process.env.GOOGLE_GEMINI_BASE_URL ||
          process.env.GEMINI_API_BASE_URL ||
          process.env.NETLIFY_AI_GATEWAY_URL
      ),
      nodeVersion: process.version,
      runtime: 'netlify-functions',
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    }
  );
}
