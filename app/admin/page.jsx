'use client';
import { useState } from 'react';

export default function Admin() {
  const [key, setKey] = useState('');
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    const res = await fetch('/api/admin/leads', { headers: { 'x-admin-key': key } });
    if (!res.ok) { setError('Wrong key. Try again.'); return; }
    const data = await res.json();
    setLeads(data.leads);
  };

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: 32 }}>HS Studio — Leads</h1>
      {!leads ? (
        <div style={{ maxWidth: 380 }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Admin key</label>
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #2A352A', background: '#141E14', color: '#F5F7F2', fontSize: 16 }} />
          {error && <p style={{ color: '#FF8A80' }}>{error}</p>}
          <button onClick={load} style={{ marginTop: 16, padding: '14px 28px', borderRadius: 12, border: 0, background: '#00C853', color: '#04150A', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>Open leads</button>
        </div>
      ) : leads.length === 0 ? <p>No leads yet.</p> : (
        <div style={{ display: 'grid', gap: 16 }}>
          {leads.map((l) => (
            <article key={l.id} style={{ background: '#141E14', border: '1px solid #2A352A', borderRadius: 16, padding: 20 }}>
              <strong style={{ fontSize: 19 }}>{l.business}</strong>
              <span style={{ color: '#A8B3A4' }}> · {l.created_at} UTC</span>
              <p style={{ color: '#A8B3A4', margin: '8px 0 0' }}>
                {l.name}{l.phone ? ` · ${l.phone}` : ''}{l.email ? ` · ${l.email}` : ''}
                {l.service ? <><br />Service: {l.service}</> : null}
                {l.goal ? <><br />Goal: {l.goal}</> : null}
                {l.link ? <><br />Link: {l.link}</> : null}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
