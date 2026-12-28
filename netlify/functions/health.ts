export default async function handler(): Promise<Response> {
  return new Response(
    JSON.stringify({
      ok: true,
      ttsConfigured: Boolean(process.env.GEMINI_API_KEY),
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
