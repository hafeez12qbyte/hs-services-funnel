'use client';
import { useEffect, useRef, useState } from 'react';

const CONFIG = { whatsapp: '923178077550', email: 'hafeezshoukat408@gmail.com' };

const SERVICES = {
  landing: { id: 'landing', name: 'Landing Page', price: '$150', priceLine: '$150 one-time', time: '3–5 days', fit: 'One service, one offer, one clear next step.', items: ['One custom page', 'Call and WhatsApp buttons', 'Basic SEO setup'], action: 'Preview a landing page', kind: 'preview' },
  business: { id: 'business', name: 'Business Website', price: '$350', priceLine: '$350 one-time', time: '7–10 days', fit: 'Give customers a place to check your services, work and location.', items: ['Up to five pages', 'Maps and contact form', 'Local service and area content'], action: 'Preview a business site', kind: 'preview', accent: 'For local businesses' },
  store: { id: 'store', name: 'Online Store', price: '$600', priceLine: '$600 one-time', time: '10–14 days', fit: 'Let customers browse products and place an order.', items: ['Product catalog', 'Cart and checkout', 'Order notifications'], action: 'Preview a store', kind: 'preview' },
  custom: { id: 'custom', name: 'Web App / Booking System', price: 'from $800', priceLine: 'from $800', time: 'Timeline agreed after scoping', fit: 'Dashboard, customer records or booking flows scoped to the business.', items: [], action: 'Discuss my project', kind: 'inquiry' },
  maintenance: { id: 'maintenance', name: 'Website Maintenance', price: '$30/month', priceLine: '$30/month', time: 'Cancel anytime', fit: 'Content updates, backups, security updates and priority support.', items: [], action: 'Ask about maintenance', kind: 'inquiry' },
};

const PROJECTS = [
  { id: 'revenge', name: 'Revenge Plumbing', status: 'Demo build', caption: 'Find emergency help and call a plumber.', link: 'https://hafeez12qbyte.github.io/revenge-plumbing/', img: '/shots/revenge.jpg', cta: 'Open demo' },
  { id: 'gym', name: '24 REPZ Gym', status: 'Demo build', caption: 'Explore classes and ask about membership.', link: 'https://hafeez12qbyte.github.io/24-repz-gym/', img: '/shots/gym.jpg', cta: 'Open demo' },
  { id: 'invoiceflow', name: 'InvoiceFlow', status: 'Live product', caption: 'Create quotes and invoices in one place.', link: 'https://invoiceflow-web-drab.vercel.app/', img: '/shots/invoiceflow.jpg', cta: 'Visit site' },
  { id: 'arnold', name: 'Arnold Brothers', status: 'Demo build', caption: 'Check service areas before calling for HVAC help.', link: 'https://hafeez12qbyte.github.io/arnold-brothers/', img: '/shots/arnold.jpg', cta: 'Open demo' },
  { id: 'portfolio', name: '3D Portfolio', status: 'Personal website', caption: 'Explore my interactive design portfolio.', link: 'https://hafeez-shoukat-portfolio.pages.dev/', img: '/shots/portfolio.jpg', cta: 'Visit site' },
];

const FAQS = [
  ['Is the homepage preview really free?', 'Yes. You can review the design direction before you decide. If you don’t want to go ahead, you owe nothing.'],
  ['How long will it take?', 'Once I have the details and materials we need, allow 3–5 days for a landing page, 7–10 for a business website and 10–14 for a store. We’ll agree on timing for custom work.'],
  ['What do I need to send?', 'Start with your business name, services and service area. If you have a logo, photos or an existing website, you can share them too.'],
  ['Can you redesign my current website?', 'Yes. Send me the link and the main thing you’d like to improve. We can plan around your existing domain.'],
  ['How do payments work?', 'After the free preview, we’ll agree on a written quote. For a website build, 50% is due to start and 50% on delivery.'],
  ['Will I own the site? Are there monthly fees?', 'You get the finished website and its files. You pay your domain and hosting provider directly. My $30/month maintenance service is optional.'],
];

const FINDER = [
  { q: 'What should customers do?', options: [['call', 'Call or message'], ['buy', 'Buy products'], ['book', 'Book a time or sign in'], ['explore', 'Explore my business']] },
  { q: 'How much do you need to show?', options: [['one', 'One offer'], ['several', 'Several services or locations'], ['catalog', 'A product catalog'], ['unsure', 'I’m not sure']] },
  { q: 'What are you starting with?', options: [['none', 'No website'], ['social', 'Social media only'], ['existing', 'A website I want to improve']] },
];

function recommend([goal, scope]) {
  if (goal === 'book') return { service: 'custom', reason: 'Bookings and accounts need a system built around how you work, so I’d scope it with you first.', note: scope === 'catalog' ? 'A catalog plus accounts is a combined scope, so it needs a quote before a fixed price.' : '' };
  if (goal === 'buy') return { service: 'store', reason: 'You want customers to buy online, so a store with a catalog, cart and checkout fits.' };
  if (scope === 'catalog') return { service: 'store', reason: 'You have a catalog to show. A store lets customers browse and order; if you only want a showcase without checkout, tell me and we can scope that instead.' };
  if (scope === 'unsure') return { service: 'business', reason: 'When the scope is still open, the two closest fits are usually a $150 landing page for one offer or a $350 business website for several services. A short conversation will settle it.' };
  if (goal === 'call' && scope === 'one') return { service: 'landing', reason: 'You have one service and want more calls, so one focused page covers the essentials.' };
  return { service: 'business', reason: 'Several services or a general company presence needs room for services, work and location, which a business website gives you.' };
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState('desktop');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', goal: '', link: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const menuBtn = useRef(null);
  const questionRef = useRef(null);

  useEffect(() => {
    if (window.location.hash === '#finder') setFinderOpen(true);
    if (window.innerWidth < 760) setView('mobile');
  }, []);
  useEffect(() => { if (finderOpen && questionRef.current) questionRef.current.focus(); }, [step, result, finderOpen]);

  const closeMenu = () => { setMenu(false); menuBtn.current?.focus(); };
  const pick = (id) => { setSelected(SERVICES[id]); document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' }); };

  const answer = (value) => {
    const next = [...answers.slice(0, step), value];
    setAnswers(next);
    if (step < 2) setStep(step + 1);
    else {
      const rec = recommend(next);
      setResult(rec);
      setSelected(SERVICES[rec.service]);
      if (!form.goal) {
        const goals = { call: 'get more calls and messages', buy: 'sell products online', book: 'take bookings online', explore: 'show my services and location' };
        setForm((f) => ({ ...f, goal: goals[next[0]] || '' }));
      }
    }
  };
  const restartFinder = () => { setAnswers([]); setStep(0); setResult(null); };

  const buildMessage = () => {
    const lines = [];
    if (selected && selected.kind === 'inquiry') lines.push(`Hi Hafeez, I’m ${form.name.trim()} from ${form.business.trim()}. I’d like to ask about ${selected.name} (${selected.price}).`);
    else {
      lines.push(`Hi Hafeez, I’m ${form.name.trim()} from ${form.business.trim()}. I’d like a free homepage preview.`);
      if (selected) lines.push(`I’m considering the ${selected.name} (${selected.price}).`);
    }
    if (form.goal.trim()) lines.push(`My goal is to ${form.goal.trim().replace(/\.$/, '')}.`);
    if (form.link.trim()) lines.push(`My current site is ${form.link.trim()}.`);
    if (form.email.trim()) lines.push(`My email is ${form.email.trim()}.`);
    return lines.join('\n');
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Enter your name';
    if (!form.business.trim()) e.business = 'Enter your business name';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Check your email address or leave it blank';
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById('f-' + first)?.focus();
    return !first;
  };

  const saveLead = () => {
    fetch('/api/lead', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, service: selected ? selected.name : '' }),
    }).catch(() => {});
  };
  const submitLead = async () => {
    if (!validate()) return;
    setStatus('Sending…');
    try {
      const payload = { ...form, service: selected ? selected.name : '' };
      fetch('https://formsubmit.co/ajax/' + CONFIG.email, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'New HS Studio lead: ' + form.business, Name: form.name, Business: form.business, Phone: form.phone, Email: form.email, Service: payload.service, Goal: form.goal, Link: form.link }),
      }).catch(() => {});
      const res = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('Request received. I usually reply within one business day.');
      setForm({ name: '', business: '', email: '', phone: '', goal: '', link: '' });
    } catch {
      setStatus('Sending failed. Please email me directly instead.');
    }
  };
  const toEmail = () => {
    if (!validate()) return;
    const subject = selected && selected.kind === 'inquiry' ? `Question about ${selected.name}` : 'Free homepage preview request';
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
    setStatus('Your email app should open with a draft. Press Send there to share your request.');
  };
  const copyMessage = async () => {
    if (!validate()) return;
    try { await navigator.clipboard.writeText(buildMessage()); setCopied(true); setStatus('Copied. Paste it into WhatsApp or email whenever you’re ready.'); }
    catch { setCopied(false); setStatus('Copying didn’t work here. Your message is shown below — select it and copy manually.'); }
  };

  const showLinkField = answers[2] === 'existing' || answers[2] === 'social';
  const inquiryMode = selected && selected.kind === 'inquiry';

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <a className="brand" href="#top" aria-label="HS Studio home"><img src="/logo.svg" width="74" height="42" alt="HS Studio" /></a>
        <nav className="nav" aria-label="Main">
          <a href="#proof">Work</a><a href="#prices">Pricing</a><a href="#process">How it works</a><a href="#faq">FAQ</a>
        </nav>
        <div className="header-actions">
          <a className="btn btn-solid btn-small" href="#preview">Free preview</a>
          <button ref={menuBtn} className="menu-btn" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        </div>
        {menu && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" onKeyDown={(e) => e.key === 'Escape' && closeMenu()}>
            <a href="#proof" onClick={() => setMenu(false)}>Work</a>
            <a href="#prices" onClick={() => setMenu(false)}>Pricing</a>
            <a href="#process" onClick={() => setMenu(false)}>How it works</a>
            <a href="#faq" onClick={() => setMenu(false)}>FAQ</a>
            <a href="#preview" onClick={() => setMenu(false)}>Get my free preview</a>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Websites for small businesses, built by one person</p>
            <h1>Turn local searches into calls and bookings.</h1>
            <p className="lede">I’m Hafeez. I build websites that show what you do, where you work and how to reach you. See a free homepage concept before you decide.</p>
            <p className="price-line">Landing pages from <strong>$150</strong> · Built in 3–5 days</p>
            <div className="cta-row">
              <a className="btn btn-solid" href="#preview">Get my free preview <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#proof">See my work</a>
            </div>
            <p className="reassure">No payment or commitment for the preview.</p>
          </div>
          <figure className="hero-photo">
            <img src="/hafeez.jpg" width="720" height="720" alt="Hafeez Shoukat, website designer and founder of HS Studio" />
            <figcaption><span className="dot" aria-hidden="true" /> Hafeez Shoukat — you work directly with me, no agency in between.</figcaption>
          </figure>
        </section>

        
        <section className="pain">
          <div className="section">
            <h2>Sound familiar?</h2>
            <p className="intro">If customers can’t find you on Google, they call someone else. A simple website with your services, area and call button fixes that.</p>
            <div className="pain-grid">
              <p>Customers search Google for what you do — and find your competitors first.</p>
              <p>Your only online presence is a Facebook page you don’t fully control.</p>
              <p>People ask for your website and you have nothing to send them.</p>
              <p>Your current site looks old on a phone, so visitors leave without calling.</p>
            </div>
            <p className="gallery-cta">A simple, fast website fixes that. <a className="text-link" href="#preview">See yours free first</a></p>
          </div>
        </section>
        <section className="section" id="proof">
          <h2>See what your customers would see.</h2>
          <p className="intro">Open a project and try the first thing a customer would do.</p>
          <div className="gallery">
            {PROJECTS.slice(0, showAll ? 5 : 3).map((p, i) => (
              <article key={p.id} className={i === 0 ? 'project lead' : 'project'}>
                <a className="project-img" href={p.link} target="_blank" rel="noreferrer"><img src={p.img} width="900" height="450" loading="lazy" alt={`${p.name} website screenshot`} /></a>
                <p className="status">{p.status}</p>
                <h3>{p.name}</h3>
                <p>{p.caption}</p>
                <a className="text-link" href={p.link} target="_blank" rel="noreferrer">{p.cta} <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
          {!showAll && <button className="btn btn-outline" onClick={() => setShowAll(true)}>Show 2 more projects</button>}
          <p className="gallery-cta">Want to see your own business here? <a className="text-link" href="#preview">Get my free preview</a></p>
        </section>

        <section className="section" id="prices">
          <h2>What will your website cost?</h2>
          <p className="intro">Choose a starting point. I’ll confirm the scope, price and delivery date in writing before we begin.</p>
          <div className="plans">
            {['landing', 'business', 'store'].map((id) => {
              const s = SERVICES[id];
              return (
                <article key={id} className={s.accent ? 'plan accent' : 'plan'}>
                  {s.accent && <p className="plan-tag">{s.accent}</p>}
                  <h3>{s.name}</h3>
                  <p className="plan-price">{s.price} <span>one-time · {s.time}</span></p>
                  <p>{s.fit}</p>
                  <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  <button className="btn btn-solid" onClick={() => pick(id)}>{s.action}</button>
                </article>
              );
            })}
          </div>
          <div className="expanders">
            <details>
              <summary>Need bookings or a custom tool?</summary>
              <p><strong>Web App / Booking System — from $800.</strong> {SERVICES.custom.fit} {SERVICES.custom.time}.</p>
              <button className="btn btn-outline" onClick={() => pick('custom')}>{SERVICES.custom.action}</button>
            </details>
            <details>
              <summary>Need ongoing help?</summary>
              <p><strong>Optional Website Maintenance — $30/month.</strong> {SERVICES.maintenance.fit} Cancel anytime.</p>
              <button className="btn btn-outline" onClick={() => pick('maintenance')}>{SERVICES.maintenance.action}</button>
            </details>
          </div>
          <p className="note">Prices are in USD. Domain and hosting are separate and stay in your name. Maintenance is optional.</p>
          <div id="finder">
            {!finderOpen ? (
              <button className="btn btn-outline" onClick={() => setFinderOpen(true)}>Help me choose</button>
            ) : (
              <div className="finder">
                <h3>Which website fits your business?</h3>
                <p className="intro">Three quick questions. No email needed.</p>
                <div className="progress" aria-hidden="true"><span style={{ transform: `scaleX(${(result ? 3 : step) / 3})` }} /></div>
                {!result ? (
                  <>
                    <p className="step-label">Step {step + 1} of 3</p>
                    <h4 ref={questionRef} tabIndex="-1">{FINDER[step].q}</h4>
                    <div className="options">
                      {FINDER[step].options.map(([v, label]) => (
                        <button key={v} className={answers[step] === v ? 'option on' : 'option'} onClick={() => answer(v)}>{label}</button>
                      ))}
                    </div>
                    <div className="finder-nav">
                      {step > 0 && <button className="text-link" onClick={() => setStep(step - 1)}>← Back</button>}
                      <button className="text-link" onClick={restartFinder}>Start over</button>
                    </div>
                  </>
                ) : (
                  <div className="finder-result">
                    <h4 ref={questionRef} tabIndex="-1">I’d start with {SERVICES[result.service].name === 'Web App / Booking System' ? 'a custom system (from $800)' : `the ${SERVICES[result.service].name} (${SERVICES[result.service].price})`}.</h4>
                    <p>{result.reason}</p>
                    {result.note && <p>{result.note}</p>}
                    <p>{answers[2] === 'existing' ? 'Share your current site in the form and I’ll shape the preview around improving it.' : answers[2] === 'social' ? 'Share your social page in the form so I can use what customers already see.' : 'Start with your business name and service in the form below.'}</p>
                    <div className="cta-row">
                      <a className="btn btn-solid" href="#preview">Continue with this</a>
                      <button className="text-link" onClick={() => { setResult(null); setStep(0); }}>Change my answers</button>
                      <button className="text-link" onClick={restartFinder}>Start over</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="section" id="process">
          <h2>You’ll work directly with me.</h2>
          <p className="intro">I’m Hafeez Shoukat. I design and build your website, and I’m the person who replies when you have a question.</p>
          <p className="signature">Hafeez Shoukat <span>·</span> <a className="text-link" href="https://hafeez-shoukat-portfolio.pages.dev/" target="_blank" rel="noreferrer">See my portfolio</a></p>
          <ol className="steps">
            <li><span className="step-num">01</span><h3>Tell me about your business</h3><p>Share what you do and what you want customers to do next.</p></li>
            <li><span className="step-num">02</span><h3>See your homepage</h3><p>I’ll show you a free concept. If you like the direction, we’ll agree on the price and timeline in writing.</p></li>
            <li><span className="step-num">03</span><h3>Build and launch</h3><p>Pay 50% to start the build and the remaining 50% on delivery. You get the finished site and files.</p></li>
          </ol>
        </section>

        
        <section className="section">
          <h2>Is this for you?</h2>
          <p className="intro">HS Studio fits small businesses that want more calls, bookings or orders from a clear, honest website.</p>
          <div className="fit">
            <div>
              <h3>This is for you if…</h3>
              <ul>
                <li>You run a small business and want more calls, bookings or orders</li>
                <li>You want to see the design before you pay anything</li>
                <li>You want clear pricing in writing, with no surprises</li>
                <li>You want to own your website and files outright</li>
              </ul>
            </div>
            <div>
              <h3>This is not for you if…</h3>
              <ul>
                <li>You want guaranteed rankings or sales — nobody honest can promise that</li>
                <li>You need a huge custom platform built overnight</li>
                <li>You want fake reviews or copied content on your site</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="preview" id="preview">
          <div className="preview-copy">
            <h2>{inquiryMode ? 'Tell me what you need' : 'See your homepage before you pay.'}</h2>
            <p>{inquiryMode ? 'Tell me a little about your business and what you need. I’ll reply with the next step.' : 'Tell me a little about your business. I’ll use it to shape your free homepage concept.'}</p>
            {selected && (
              <div className="summary">
                <p>You selected: <strong>{selected.name} — {selected.priceLine}</strong></p>
                <p className="summary-actions"><a href="#prices">Change</a><button onClick={() => setSelected(null)}>Clear</button></p>
              </div>
            )}
            <p className="preview-contact">Prefer to write directly? <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a> or <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></p>
          </div>
          <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); submitLead(); }}>
            <label>Your name
              <input id="f-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
              {errors.name && <span className="error" id="e-name">{errors.name}</span>}
            </label>
            <label>Business name
              <input id="f-business" autoComplete="organization" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} aria-invalid={!!errors.business} aria-describedby={errors.business ? 'e-business' : undefined} />
              {errors.business && <span className="error" id="e-business">{errors.business}</span>}
            </label>
            <label>Email address (optional)
              <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
              {errors.email && <span className="error" id="e-email">{errors.email}</span>}
            </label>
            <label>What would you like customers to do? (optional)
              <input id="f-goal" placeholder="For example, call for a repair or book a trial class" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} />
            </label>
            {showLinkField && (
              <label>{answers[2] === 'social' ? 'Your social page link (optional)' : 'Your current website link (optional)'}
                <input id="f-link" inputMode="url" placeholder="example.com" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
              </label>
            )}
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} onChange={(e) => setForm({ ...form, company_website: e.target.value })} />
            <button className="btn btn-solid btn-wide" type="submit">Send my free preview request</button>
            <p className="helper">Free preview, no payment or commitment. I usually reply within one business day.</p>
            <p className="fallbacks">
              <button type="button" className="text-link" onClick={toEmail}>Prefer email? Open an email draft</button>
              <button type="button" className="text-link" onClick={copyMessage}>{copied ? 'Copied ✓' : 'Copy my message'}</button>
            </p>
            <p className="helper">{CONFIG.email} · <a href="/privacy">Privacy</a></p>
            {status && <p className="status-msg" role="status">{status}</p>}
            {status && form.name.trim() && form.business.trim() && (
              <textarea className="draft" readOnly rows="5" value={buildMessage()} aria-label="Your message draft" onFocus={(e) => e.target.select()} />
            )}
          </form>
        </section>

        <section className="section" id="faq">
          <h2>Questions, answered plainly.</h2>
          {FAQS.map(([q, a]) => (<details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>))}
          <div className="final-cta">
            <h2>What should your next customer do?</h2>
            <a className="btn btn-solid" href="#preview">Get my free preview <span aria-hidden="true">→</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p><strong>HS Studio</strong> · Hafeez Shoukat · Working online with US and Pakistan businesses</p>
        <p><a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a> · <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> · <a href="/privacy">Privacy</a> · © {new Date().getFullYear()}</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
        {
          '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'HS Studio',
          description: 'Websites for small businesses by Hafeez Shoukat. Landing pages from $150, business websites $350, online stores $600. Free homepage preview before you pay.',
          founder: { '@type': 'Person', name: 'Hafeez Shoukat', jobTitle: 'Website designer and developer' },
          email: CONFIG.email, url: 'https://hs-services-funnel.pages.dev/',
          areaServed: ['United States', 'Pakistan'], priceRange: '$150-$800',
          makesOffer: Object.values(SERVICES).map((s) => ({ '@type': 'Offer', name: s.name, priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', description: s.priceLine } })),
        },
        {
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
      ]) }} />
    </>
  );
}
