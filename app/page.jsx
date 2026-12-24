'use client';

import { useMemo, useState } from 'react';

const WHATSAPP = '923178077550';
const EMAIL = 'hafeezshoukat408@gmail.com';
const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;

const services = [
  { id: 'landing', name: 'Landing Page', price: 150, unit: 'one-time', blurb: 'One focused page that turns ad clicks and searches into calls and WhatsApp messages.', points: ['Custom design, no template look', 'Call + WhatsApp buttons everywhere', 'Fast loading, mobile-first', 'Delivered in 3-5 days'] },
  { id: 'business', name: 'Business Website', price: 350, unit: 'one-time', blurb: 'Up to 5 pages for a real business: home, services, about, gallery and contact.', points: ['Up to 5 pages', 'Google Maps + contact form', 'Basic SEO setup', 'Delivered in 7-10 days'], popular: true },
  { id: 'ecommerce', name: 'E-commerce Store', price: 600, unit: 'one-time', blurb: 'A store that sells while you sleep: products, cart, checkout and order messages.', points: ['Product catalogue + cart', 'Checkout and order alerts', 'Easy product management', 'Delivered in 10-14 days'] },
  { id: 'webapp', name: 'Web App / Booking System', price: 800, unit: 'from', blurb: 'Dashboards, booking systems, customer portals and custom tools for your workflow.', points: ['Login + dashboard', 'Bookings, records, reports', 'Built around your process', 'Timeline confirmed before start'] },
  { id: 'care', name: 'Monthly Maintenance', price: 30, unit: 'per month', blurb: 'Updates, small changes, backups and someone to call when something breaks.', points: ['Content updates', 'Security + backups', 'Priority support', 'Cancel anytime'] },
];

const proof = [
  { name: 'InvoiceFlow', what: 'A live SaaS product for invoicing and quotations, built and run by me.', link: 'https://invoiceflow-web-drab.vercel.app/' },
  { name: '3D Portfolio', what: 'My own portfolio website with interactive 3D - the same standard your site gets.', link: 'https://hafeez-shoukat-portfolio.pages.dev/' },
];

const steps = [
  ['1', 'You tell me the goal', 'A short WhatsApp chat. No forms, no sales pressure.'],
  ['2', 'Fixed price, in writing', 'You know the full price and delivery date before anything starts.'],
  ['3', '50% advance to start', 'The other 50% only when the finished site is in your hands.'],
  ['4', 'You see it as it grows', 'Preview links during the build, changes included until it feels right.'],
  ['5', 'Launch + support', 'Your site goes live, and I stay available after launch.'],
];

const compare = [
  ['Design', 'Same template as everyone else', 'Designed around your business'],
  ['Speed', 'Heavy plugins, slow on phones', 'React + Next.js, loads in a blink'],
  ['Price', 'Monthly rent forever', 'One fixed price, you own it'],
  ['Support', 'Ticket queues and chatbots', 'You talk to the person who built it'],
];

const faqs = [
  ['How much does a website cost?', 'Landing pages start at $150, business websites at $350, stores at $600 and web apps from $800. The final price is confirmed in writing before work starts - no surprises later.'],
  ['How do I pay?', '50% advance to start, 50% on delivery. You never pay the full amount before seeing the finished website.'],
  ['Are domain and hosting included?', 'No - domain and hosting are paid by you directly to the provider, so they stay in your name forever. I help you choose and set them up.'],
  ['How long does it take?', 'Landing page 3-5 days, business website 7-10 days, store 10-14 days. The exact date is agreed before the advance.'],
  ['What if I do not like the design?', 'You see previews while I build, not only at the end. We adjust layout, colours and content until it matches your business.'],
  ['Do you show fake reviews?', 'No. The proof on this page is real, live work you can open and check yourself.'],
];

const questions = [
  { key: 'goal', title: 'What should your website do first?', options: [['calls', 'Get me calls and WhatsApp messages'], ['sell', 'Sell products online'], ['bookings', 'Take bookings or manage customers'], ['trust', 'Look professional and trustworthy']] },
  { key: 'pages', title: 'How much content do you have?', options: [['one', 'Just one offer or service'], ['few', 'A few services and pages'], ['many', 'Many products or records']] },
  { key: 'now', title: 'What do you have right now?', options: [['none', 'No website at all'], ['old', 'An old or slow website'], ['social', 'Only Facebook / Instagram']] },
];
function recommend(a) {
  if (a.goal === 'sell') return services[2];
  if (a.goal === 'bookings') return services[3];
  if (a.goal === 'calls' && a.pages === 'one') return services[0];
  return services[1];
}

export default function Page() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', business: '', category: '', email: '', url: '', needs: '' });
  const done = step >= questions.length;
  const pick = useMemo(() => (done ? recommend(answers) : null), [done, answers]);
  const formMessage = `Hello Hafeez, I would like my free homepage preview. Name: ${form.name}. Business: ${form.business}. Email: ${form.email}. Requirements: ${form.needs || 'not specified yet'}.`;

  return (
    <main>
      <header className="topbar">
        <div className="brand"><img className="brand-logo" src="/logo.svg" alt="HS Studio" /></div>
        <nav className="nav"><a href="#prices">Prices</a><a href="#finder">Project Finder</a><a href="#proof">Live Work</a><a href="#faq">FAQ</a></nav>
        <a className="btn btn-small" href={wa('Hello Hafeez, I need a website for my business.')} target="_blank" rel="noreferrer">WhatsApp Me</a>
      </header>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <p className="badge">React &amp; Next.js Developer - Builder of InvoiceFlow</p>
        <h1>A website that turns <em>searches</em> into <em>calls</em>.</h1>
        <p className="lead">Your customers are already searching. I build fast, honest websites that make them call you - not your competitor.</p>
        <div className="hero-cta">
          <a className="btn btn-big" href="#preview">Get My Free Website Preview</a>
          <a className="btn btn-ghost btn-big" href="#proof">Explore My Work</a>
        </div>
        <p className="microcopy">Free homepage concept. No upfront payment. No obligation.</p>
        <div className="trust-row"><span>50% advance</span><i /><span>50% on delivery</span><i /><span>Fixed price in writing</span><i /><span>You own your website</span></div>
      </section>

      <section className="proof-strip">
        <span>Live work you can check:</span>
        <a href="https://invoiceflow-web-drab.vercel.app/" target="_blank" rel="noreferrer">InvoiceFlow</a>
        <a href="https://hafeez-shoukat-portfolio.pages.dev/" target="_blank" rel="noreferrer">3D Portfolio</a>
        <a href="https://hafeez12qbyte.github.io/arnold-brothers/" target="_blank" rel="noreferrer">Arnold Brothers Demo</a>
        <a href="https://hafeez12qbyte.github.io/revenge-plumbing/" target="_blank" rel="noreferrer">Revenge Plumbing Demo</a>
        <a href="https://hafeez12qbyte.github.io/24-repz-gym/" target="_blank" rel="noreferrer">24 REPZ Gym Demo</a>
      </section>

      <section className="band">
        <p className="eyebrow center">The problem</p><h2>Sound familiar?</h2>
        <div className="grid3">
          <div className="card hover"><div className="icon">?</div><h3>No website</h3><p>Customers search, find your competitor first, and never know you exist.</p></div>
          <div className="card hover"><div className="icon">!</div><h3>Old, slow website</h3><p>It loads late, looks broken on phones, and quietly sends people away.</p></div>
          <div className="card hover"><div className="icon">#</div><h3>Only social media</h3><p>Facebook pages do not show up when people search Google for your service.</p></div>
        </div>
      </section>

      <section id="prices" className="band">
        <p className="eyebrow center">Services &amp; pricing</p><h2>Fixed prices. No surprises.</h2>
        <p className="sub">Final price confirmed in writing before work starts. Domain and hosting stay in your name.</p>
        <div className="grid-services">
          {services.map((s) => (
            <article key={s.id} className={s.popular ? 'service popular hover' : 'service hover'}>
              {s.popular && <span className="tag">Most Chosen</span>}
              <h3>{s.name}</h3><p className="price">${s.price}<span> {s.unit}</span></p><p>{s.blurb}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="btn btn-block" href={wa(`Hello Hafeez, I want the ${s.name} package ($${s.price}).`)} target="_blank" rel="noreferrer">Start With {s.name}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <p className="eyebrow center">Why custom</p><h2>Template builders vs. a site built for you</h2>
        <div className="compare">
          <div className="compare-head"><span></span><span>Template Builder</span><span className="win">Built By Me</span></div>
          {compare.map(([label, them, me]) => (<div className="compare-row" key={label}><strong>{label}</strong><span>{them}</span><span className="win">{me}</span></div>))}
        </div>
      </section>

      <section id="finder" className="band finder">
        <p className="eyebrow center">Project finder</p><h2>Not sure what you need?</h2>
        <p className="sub">Answer 3 questions. I will point you to the right option - no email required.</p>
        <div className="progress"><div style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }} /></div>
        {!done ? (
          <div className="quiz"><p className="quiz-step">Question {step + 1} of {questions.length}</p><h3>{questions[step].title}</h3>
            <div className="quiz-options">{questions[step].options.map(([value, label]) => (<button key={value} onClick={() => { setAnswers((a) => ({ ...a, [questions[step].key]: value })); setStep(step + 1); }}>{label}</button>))}</div>
          </div>
        ) : (
          <div className="quiz result"><p className="quiz-step">My Recommendation</p><h3>{pick.name} - ${pick.price} {pick.unit}</h3><p>{pick.blurb}</p>
            <a className="btn btn-big" href={wa(`Hello Hafeez, your website recommended the ${pick.name} package ($${pick.price}) for me. Let us talk.`)} target="_blank" rel="noreferrer">Send This on WhatsApp</a>
            <button className="link-btn" onClick={() => { setAnswers({}); setStep(0); }}>Start again</button>
          </div>
        )}
      </section>

      <section id="proof" className="band">
        <p className="eyebrow center">Proof, not promises</p><h2>Real work. Open it and check.</h2>
        <p className="sub">No fake testimonials here - live products speak better than quotes.</p>
        <div className="grid3">{proof.map((p) => (<a key={p.name} className="card proof hover" href={p.link} target="_blank" rel="noreferrer"><h3>{p.name}</h3><p>{p.what}</p><span>Open live site</span></a>))}</div>
      </section>

      <section className="band">
        <p className="eyebrow center">Process</p><h2>How it works</h2>
        <ol className="steps">{steps.map(([n, title, text]) => (<li key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>))}</ol>
        <div className="guarantee"><h3>The simple promise</h3><p>You see the design while I build it, the price never changes after we agree, and the final 50% is due only when the finished website is in your hands.</p></div>
      </section>

      <section id="preview" className="band preview">
        <div className="preview-copy">
          <p className="eyebrow">Free website preview</p>
          <h2>See Your Website Before You Pay.</h2>
          <p>Get a free homepage concept designed around your business. No upfront payment. No obligation.</p>
          <ul className="trust-list"><li>Designed around your business, not a template</li><li>Fixed quote only if you want to continue</li><li>Your details go straight to me on WhatsApp</li></ul>
          <div className="person-card">
            <span className="person-avatar"><img src="/logo.svg" alt="HS Studio" /></span>
            <div><strong>Hafeez Shoukat</strong><p>You talk directly to me - the person who designs and builds your website. No sales team, no middleman.</p></div>
          </div>
        </div>
        <form className="preview-form" onSubmit={(e) => { e.preventDefault(); window.open(wa(formMessage), '_blank', 'noreferrer'); }}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" /></label>
          <label>Business name<input required value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} placeholder="Smith Plumbing" /></label>
          <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@business.com" /></label>
          <label>What do you need? (optional)<textarea rows="3" value={form.needs} onChange={(e) => setForm({ ...form, needs: e.target.value })} placeholder="More calls, online booking, a store..." /></label>
          <button className="btn btn-big btn-block" type="submit">Get My Free Website Preview</button>
          <p className="form-note">This opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
        </form>
      </section>

      <section id="faq" className="band">
        <p className="eyebrow center">FAQ</p><h2>Questions, answered straight</h2>
        <div className="faqs">{faqs.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</div>
      </section>

      <section className="final">
        <h2>Ready to See Your New Website?</h2><p>Start with the free homepage preview. Decide after you see it.</p>
        <div className="hero-cta">
          <a className="btn btn-big btn-white" href="#preview">Get My Free Website Preview</a>
          <a className="btn btn-ghost light btn-big" href={`mailto:${EMAIL}`}>Email Me</a>
        </div>
      </section>

      <footer><p>Hafeez Shoukat - React &amp; Next.js Developer - Builder of InvoiceFlow</p></footer>

      <a className="wa-float" href={wa('Hello Hafeez, I need a website for my business.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 29l7.3-1.9c1.2.7 2.6 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.6c-1.4 0-2.8-.4-4-1.1l-.3-.2-3 .8.8-2.9-.2-.3a9.6 9.6 0 0 1-1.5-5.1C7.8 10.6 11.5 7 16 7s8.2 3.6 8.2 8-3.7 9.6-8.2 9.6zm4.5-6.4c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a10.4 10.4 0 0 1-5.1-4.4c-.4-.7.4-.6 1-2.1.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1a13.6 13.6 0 0 0 6.3 5.6c2.3 1 2.8.8 3.7.6.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>
      </a>
    </main>
  );
}
