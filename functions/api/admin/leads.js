export async function onRequestGet({ request, env }) {
  const key = (request.headers.get('x-admin-key') || '').trim();
  if (!env.ADMIN_KEY || key !== String(env.ADMIN_KEY).trim()) return Response.json({ ok: false }, { status: 401 });
  const { results } = await env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 200').all();
  return Response.json({ ok: true, leads: results });
}
