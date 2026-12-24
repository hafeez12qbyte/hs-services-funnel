export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ ok: false, error: 'bad json' }, { status: 400 }); }
  const name = String(body.name || '').slice(0, 120).trim();
  const business = String(body.business || '').slice(0, 160).trim();
  if (!name || !business) return Response.json({ ok: false, error: 'name and business required' }, { status: 400 });
  const email = String(body.email || '').slice(0, 160).trim();
  const phone = String(body.phone || '').slice(0, 40).trim();
  const link = String(body.link || '').slice(0, 300).trim();
  const goal = String(body.goal || '').slice(0, 500).trim();
  const service = String(body.service || '').slice(0, 80).trim();
  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT DEFAULT CURRENT_TIMESTAMP, name TEXT, business TEXT, email TEXT, phone TEXT, link TEXT, goal TEXT, service TEXT)'
  ).run();
  try { await env.DB.prepare('ALTER TABLE leads ADD COLUMN phone TEXT').run(); } catch {}
  await env.DB.prepare(
    'INSERT INTO leads (name, business, email, phone, link, goal, service) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).bind(name, business, email, phone, link, goal, service).run();

  if (env.CALLMEBOT_PHONE && env.CALLMEBOT_KEY) {
    const text = [
      'New HS Studio lead',
      `Name: ${name}`,
      `Business: ${business}`,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      service ? `Service: ${service}` : null,
      goal ? `Goal: ${goal}` : null,
      link ? `Link: ${link}` : null,
    ].filter(Boolean).join('\n');
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(env.CALLMEBOT_PHONE)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(env.CALLMEBOT_KEY)}`;
    try { await fetch(url); } catch {}
  }
  return Response.json({ ok: true });
}
