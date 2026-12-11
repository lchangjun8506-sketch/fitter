// 임시 진단용 (배포 확인 후 삭제)
const SB = 'https://umpgowoewxbxmvuesswo.supabase.co';
const KEY = 'sb_publishable_sHRphVBOwJwONA3X9sOMEg_wnCWDabh';
async function probe(url: string, init: RequestInit = {}) {
  const t = Date.now();
  try { const r = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) }); return { status: r.status, ms: Date.now() - t, body: (await r.text()).slice(0, 300) }; }
  catch (e: any) { return { error: String(e?.message || e), ms: Date.now() - t }; }
}
export async function GET(): Promise<Response> {
  const h = { apikey: KEY };
  const out: any = {
    authHealth: await probe(SB + '/auth/v1/health', { headers: h }),
    restRoot: await probe(SB + '/rest/v1/', { headers: h }),
    logs: await probe(SB + '/rest/v1/workout_logs?select=id&limit=1', { headers: h }),
    profiles: await probe(SB + '/rest/v1/profiles?select=id&limit=1', { headers: h }),
    authSettings: await probe(SB + '/auth/v1/settings', { headers: h }),
  };
  const gk = process.env.GEMINI_API_KEY;
  out.gemini = gk ? await probe('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' + gk, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: 'say ok' }] }] }) }) : 'no key';
  if (out.gemini?.body) out.gemini.body = out.gemini.body.slice(0, 200);
  return Response.json(out);
}
