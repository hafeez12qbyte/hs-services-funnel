'use client';
import { useState } from 'react';

const S = {
  page: { maxWidth: 1100, margin: '0 auto', padding: '56px 20px 80px', textAlign: 'center', fontFamily: "'DM Sans', Arial, sans-serif", color: '#F5F7F2' },
  eyebrow: { color: '#00C853', fontWeight: 700, margin: 0 },
  h1: { fontFamily: 'Manrope, Arial, sans-serif', fontSize: 40, margin: '8px 0 6px', letterSpacing: '-.02em' },
  sub: { color: '#A8B3A4', margin: '0 0 36px', fontSize: 17 },
  card: { background: '#141E14', border: '1px solid #2A352A', borderRadius: 18, padding: 24 },
  input: { width: '100%', padding: 14, borderRadius: 12, border: '1px solid #2A352A', background: '#0D150D', color: '#F5F7F2', fontSize: 16, boxSizing: 'border-box' },
  btn: { marginTop: 16, padding: '14px 30px', borderRadius: 12, border: 0, background: '#00C853', color: '#04150A', fontWeight: 800, fontSize: 16, cursor: 'pointer' },
  meta: { color: '#A8B3A4', lineHeight: 1.7, margin: '10px 0 0' },
  tag: { display: 'inline-block', background: '#182218', border: '1px solid #2A352A', color: '#00E676', borderRadius: 999, padding: '3px 12px', fontSize: 13, fontWeight: 700, marginLeft: 10, verticalAlign: 'middle' },
};

export default function Admin() {
  const [key, setKey] = useState('');
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setError(''); setBusy(true);
    try {
      const res = await fetch('/api/admin/leads', { headers: { 'x-admin-key': key } });
      if (!res.ok) { setError('Wrong key. Try again.'); return; }
      setLeads((await res.json()).leads);
    } catch { setError('Could not load. Check your connection.'); }
    finally { setBusy(false); }
  };

  return (
    <main style={S.page}>
      <p style={S.eyebrow}>HS Studio</p>
      <h1 style={S.h1}>Leads</h1>
      <p style={S.sub}>{leads ? `${leads.length} lead${leads.length === 1 ? '' : 's'} from the website form, newest first.` : 'Enter your admin key to see every form submission.'}</p>
      {!leads ? (
        <div style={{ ...S.card, maxWidth: 420, margin: '0 auto', textAlign: 'left' }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Admin key</label>
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()} style={S.input} autoFocus />
          {error && <p style={{ color: '#FF8A80', margin: '12px 0 0' }}>{error}</p>}
          <button onClick={load} disabled={busy} style={S.btn}>{busy ? 'Opening…' : 'Open leads'}</button>
        </div>
      ) : leads.length === 0 ? (
        <div style={S.card}><p style={{ margin: 0, color: '#A8B3A4' }}>No leads yet. New form submissions will appear here.</p></div>
      ) : (
        <div style={{ display: 'grid', gap: 16, textAlign: 'left' }}>
          {leads.map((l) => (
            <article key={l.id} style={S.card}>
              <strong style={{ fontSize: 20 }}>{l.business}</strong>
              {l.service && <span style={S.tag}>{l.service}</span>}
              <p style={S.meta}>
                {l.name}{l.phone ? ` · ${l.phone}` : ''}{l.email ? ` · ${l.email}` : ''}
                {l.goal ? <><br />Goal: {l.goal}</> : null}
                {l.link ? <><br />Link: {l.link}</> : null}
                <br /><span style={{ fontSize: 14 }}>{l.created_at} UTC</span>
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
