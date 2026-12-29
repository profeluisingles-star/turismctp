// Tourism English Academy - same-origin audio API for Cloudflare Workers.
const speakers = { Kore: 'luna', Puck: 'orion', Charon: 'zeus', Fenrir: 'apollo', Zephyr: 'thalia' };
const fail = (status, error) => Response.json({error}, {status});

async function google(key, text, voice, style) {
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST', headers: {'content-type':'application/json','x-goog-api-key':key},
    signal: AbortSignal.timeout(14000),
    body: JSON.stringify({model:'gemini-3.8-flash-lite-tts',store:false,
      input:[{type:'text',text,annotations:[{type:'speech_metadata',style}]}],
      response_format:{type:'audio'},generation_config:{speech_config:[{language:'en-US',voice}]}})
  });
  if (!res.ok) throw Error('TTS');
  const r = await res.json();
  const data = r.output_audio?.data || r.steps?.flatMap(s=>s.content || []).find(c=>c.type==='audio')?.data;
  if (!data) throw Error('Empty');
  const pcm = Uint8Array.fromBase64 ? Uint8Array.fromBase64(data) : Uint8Array.from(atob(data), c=>c.charCodeAt(0));
  if (String.fromCharCode(...pcm.slice(0,4))==='RIFF') return pcm;
  const wav = new Uint8Array(44+pcm.length), v = new DataView(wav.buffer);
  for (const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]) wav.set(new TextEncoder().encode(s),i);
  for (const [i,n] of [[4,36+pcm.length],[16,16],[24,24000],[28,48000],[40,pcm.length]]) v.setUint32(i,n,true);
  for (const [i,n] of [[20,1],[22,1],[32,2],[34,16]]) v.setUint16(i,n,true);
  wav.set(pcm,44); return wav;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname==='/api/health') return Response.json({audio:!!(env.AI || env.GOOGLE_TTS_API_KEY),primary:env.GOOGLE_TTS_API_KEY?'gemini':'aura'});
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (url.pathname!=='/api/tts') return fail(404,'Ruta desconocida');
    if (req.method!=='POST') return fail(405,'Use POST');
    if (req.headers.get('Origin')!==url.origin || !req.headers.get('Content-Type')?.startsWith('application/json')) return fail(403,'Abra la actividad desde la plataforma.');
    if (+req.headers.get('Content-Length')>18000) return fail(413,'Texto demasiado largo.');
    const body = await req.json().catch(()=>null);
    const text = typeof body?.text==='string' && body.text.trim();
    if (!text || text.length>2500) return fail(400,'Revise la longitud del texto.');
    const voice = typeof body.voice==='string' && Object.hasOwn(speakers,body.voice)?body.voice:'Kore';
    const style = typeof body.style==='string' && body.style.trim().slice(0,300) || 'Clear American English';
    const key = env.GOOGLE_TTS_API_KEY;
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([!!key,voice,text,style])));
    const id = url.origin+'/api/tts/'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
    const cache = caches.default;
    const hit = await cache.match(id);
    if (hit) return hit;
    if (env.VOICE_LIMIT && !(await env.VOICE_LIMIT.limit({key:req.headers.get('CF-Connecting-IP') || 'shared'})).success) return fail(429,'Espere un minuto antes de solicitar más audios.');
    let audio, type = 'audio/wav';
    if (key) audio = await google(key,text,voice,style).catch(()=>null);
    if (!audio) {
      try {
        const stream = await env.AI.run('@cf/deepgram/aura-2-en',{text,speaker:speakers[voice],encoding:'mp3'});
        audio = await new Response(stream).arrayBuffer();
        const bytes = new Uint8Array(audio);
        if (!(bytes[0]===255 || (bytes[0]===73 && bytes[1]===68))) throw Error('Invalid audio');
        type = 'audio/mpeg';
      } catch { return fail(503,'La voz en inglés no está disponible ahora. Intente nuevamente en unos minutos.'); }
    }
    const out = new Response(audio,{headers:{'Content-Type':type,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
    ctx.waitUntil(cache.put(id,out.clone()).catch(()=>{}));
    return out;
  }
};
