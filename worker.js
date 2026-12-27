// Cloudflare Worker: API key yahan ke "Secret" GEMINI_API_KEY me rehti hai, website me nahi.
// Settings > Variables: GEMINI_API_KEY (Secret), ALLOWED_ORIGIN (jaise https://username.github.io)
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS'};
    const out = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: {...cors, 'Content-Type': 'application/json'}});
    if (origin !== env.ALLOWED_ORIGIN) return out({error: 'Not allowed'}, 403);
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    if (req.method !== 'POST') return out({error: 'POST only'}, 405);
    let history;
    try { history = (await req.json()).history.slice(-9); } catch { return out({error: 'Bad request'}, 400); }
    const contents = history.map(m => ({role: m.role === 'model' ? 'model' : 'user', parts: [{text: String(m.text).slice(0, 4000)}]}));
    const model = env.GEMINI_MODEL || 'gemini-3.8-flash';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY},
      body: JSON.stringify({contents, systemInstruction: {parts: [{text: 'You are a study and coding helper on a student website. Reply briefly in the language the user uses. Do not give trading tips or promise profit.'}]}})
    });
    if (!r.ok) return out({error: 'AI error ' + r.status}, 502);
    const j = await r.json();
    const reply = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
    return reply ? out({reply}) : out({error: 'Empty reply'}, 502);
  }
};
