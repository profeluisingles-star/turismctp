export default async function handler(): Promise<Response> {
  const raw = process.env.GEMINI_API_KEY || '';
  const cleaned = raw.trim().replace(/^["']+|["']+$/g, '');

  return new Response(
    JSON.stringify({
      ok: true,
      ttsConfigured: Boolean(cleaned),
      keyHadWhitespaceOrQuotes: Boolean(raw) && raw !== cleaned,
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
