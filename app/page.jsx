'use client';

import { useMemo, useState } from 'react';

const WHATSAPP = '923178077550';
const EMAIL = 'hafeezshoukat408@gmail.com';
const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;

const services = [
  { id: 'landing', name: 'Landing Page Design', price: 150, unit: 'one-time', best: 'Best for one offer, ads, or a new service you want calls for.', blurb: 'One focused page that turns ad clicks and Google searches into calls and WhatsApp messages.', points: ['Custom design, no template look', 'Call + WhatsApp buttons everywhere', 'Fast loading, mobile-first', 'Basic SEO setup included', 'Delivered in 3-5 days'] },
  { id: 'business', name: 'Small Business Website', price: 350, unit: 'one-time', best: 'Best for local services: plumbers, gyms, clinics, restaurants.', blurb: 'Up to 5 pages for a real business: home, services, about, gallery and contact.', points: ['Up to 5 pages', 'Google Maps + contact form', 'Services and areas named clearly', 'Basic SEO setup included', 'Delivered in 7-10 days'], popular: true },
  { id: 'ecommerce', name: 'E-commerce Store', price: 600, unit: 'one-time', best: 'Best for sellers who want orders without paying marketplace fees.', blurb: 'An online store that sells while you sleep: products, cart, checkout and order messages.', points: ['Product catalogue + cart', 'Checkout and order alerts', 'WhatsApp ordering option', 'Easy product management', 'Delivered in 10-14 days'] },
  { id: 'webapp', name: 'Web App / Booking System', price: 800, unit: 'from', best: 'Best for bookings, customer records, dashboards and custom tools.', blurb: 'Dashboards, booking systems, customer portals and custom tools built around your workflow.', points: ['Login + dashboard', 'Bookings, records, reports', 'Built around your process', 'Timeline confirmed before start'] },
  { id: 'care', name: 'Website Maintenance', price: 30, unit: 'per month', best: 'Best if you want updates handled and someone to call.', blurb: 'Updates, small changes, backups and someone to call when something breaks.', points: ['Content updates', 'Security + backups', 'Priority support', 'Cancel anytime'] },
];

const niches = [
  ['Plumbing & HVAC', 'Emergency call button on every page, service areas named so Google knows where you work.'],
  ['Gyms & Fitness', 'Class timings, trainer profiles and a trial-booking form that reaches you instantly.'],
  ['Restaurants & Cafés', 'Menu, location, opening hours and WhatsApp ordering without marketplace commission.'],
  ['Clinics & Dentists', 'Services, doctor profiles and appointment requests patients can send in one tap.'],
  ['Salons & Barbers', 'Price list, gallery of your work and booking requests straight to your phone.'],
  ['Cleaning & Home Services', 'Quote form with service type and area, so enquiries arrive ready to price.'],
  ['Real Estate', 'Property listings with photos, maps and enquiry buttons on every listing.'],
  ['Online Sellers', 'Your own store with cart and checkout, instead of renting space on a marketplace.'],
  ['Coaches & Consultants', 'One clear offer, your story, and a booking page that fills your calendar.'],
  ['Travel & Tour Operators', 'Packages with prices, dates and enquiry forms travellers actually complete.'],
];

const needs = [
  ['Tap-to-call everywhere', 'Most visitors are on phones. Your number and WhatsApp button should be one tap away on every page, not buried in a footer.'],
  ['Services named clearly', 'Google and customers both need plain words: what you do, where you do it, and what it costs to start.'],
  ['Real photos of your work', 'Stock photos look like everyone else. Your van, your gym floor, your finished jobs build trust faster than any slogan.'],
  ['Reviews where people see them', 'A link to your Google reviews next to your services answers the question every customer asks: can I trust these people?'],
  ['Fast on cheap phones', 'If your site takes five seconds to load, the customer is already calling your competitor. Speed is not a luxury, it is the sale.'],
  ['A form that reaches you instantly', 'Quote and booking requests should land on your WhatsApp or email the moment they are sent, not sit in a dashboard you forget to check.'],
];

const proof = [
  { name: 'InvoiceFlow', img: '/shots/invoiceflow.jpg', kind: 'Live product', what: 'A live SaaS product for invoicing and quotations, designed, built and run by me. Real accounts, real data, real users.', link: 'https://invoiceflow-web-drab.vercel.app/' },
  { name: '3D Portfolio', img: '/shots/portfolio.jpg', kind: 'Live website', what: 'My own portfolio website with interactive 3D. The same standard of design and speed your site gets.', link: 'https://hafeez-shoukat-portfolio.pages.dev/' },
  { name: 'Arnold Brothers', img: '/shots/arnold.jpg', kind: 'Demo build', what: 'A demo website for a US heating and cooling company: services, areas covered and call buttons built for local search.', link: 'https://hafeez12qbyte.github.io/arnold-brothers/' },
  { name: 'Revenge Plumbing', img: '/shots/revenge.jpg', kind: 'Demo build', what: 'A demo plumber website with emergency call buttons and service pages written the way customers search.', link: 'https://hafeez12qbyte.github.io/revenge-plumbing/' },
  { name: '24 REPZ Gym', img: '/shots/gym.jpg', kind: 'Demo build', what: 'A demo gym website with class information, membership enquiry and a design built to stand out locally.', link: 'https://hafeez12qbyte.github.io/24-repz-gym/' },
];

const steps = [
  ['1', 'You tell me the goal', 'A short WhatsApp chat about your business: what you sell, who buys it, and what the website must do first. No forms, no sales pressure.'],
  ['2', 'Free homepage preview', 'I design a homepage concept around your business before you pay anything. You see the direction first, then decide.'],
  ['3', 'Fixed price, in writing', 'You know the full price and delivery date before work starts. The price we agree is the price you pay.'],
  ['4', '50% advance, then I build', 'You see preview links as the site grows, not only at the end. Changes are included until it feels right.'],
  ['5', 'Launch + final 50%', 'Your site goes live on your own domain. The final 50% is due only when the finished website is in your hands.'],
];

const compare = [
  ['Design', 'Same template as everyone else', 'Designed around your business'],
  ['Speed', 'Heavy plugins, slow on phones', 'React + Next.js, loads in a blink'],
  ['Price', 'Monthly rent forever', 'One fixed price, you own it'],
  ['Ownership', 'Leave and your site disappears', 'Domain, files and site are yours'],
  ['Time to launch', 'Weeks of dragging boxes yourself', 'Landing page live in 3-5 days'],
  ['Support', 'Ticket queues and chatbots', 'You talk to the person who built it'],
];

const faqs = [
  ['How much does a small business website cost?', 'With me, fixed prices: a landing page is $150, a business website up to 5 pages is $350, an online store is $600, and a web app or booking system starts at $800. Maintenance is $30 a month if you want it. The final price is confirmed in writing before work starts, so there are no surprises later. Domain and hosting are paid by you directly to the provider, usually around $10-15 a year for a domain, so they stay in your name forever.'],
  ['How long does it take to build my website?', 'A landing page takes 3-5 days, a business website 7-10 days, and an online store 10-14 days. Web apps depend on the features, and the exact date is agreed before the advance. The clock starts when I have your basic details: services, areas you cover, and any photos or logo you already have.'],
  ['Do I own my website and domain?', 'Yes, completely. Your domain and hosting are in your name, and the finished website files are handed over to you. There is no monthly rent to me and no lock-in. If you ever want another developer to take over, they can. The optional $30 maintenance plan can be cancelled anytime.'],
  ['Will my website show up on Google?', 'Every site I build includes the SEO foundations: proper page titles and descriptions, fast loading, mobile-first layout, clear service and area names, and a sitemap. That gives Google everything it needs to rank you. Honest answer: no one can promise the top spot, and rankings take time. For local businesses, your Google Business Profile and customer reviews matter just as much as the website, and I will tell you exactly what to set up.'],
  ['What do you need from me to start?', 'Very little: your business name, the services you offer, the areas you cover, your phone or WhatsApp number, and any logo or photos you already have. If you do not have photos, we use clean design and honest graphics instead of fake stock smiles. I write the page structure and headlines around your business; you just check the facts are right.'],
  ['Can you redesign my existing website?', 'Yes. If your current site is slow, broken on phones, or looks like a template from 2015, I rebuild it properly and keep your domain. Your old page addresses are redirected where it matters, so you do not lose whatever Google ranking you already have. Send me your current link on WhatsApp and I will tell you honestly whether a redesign or a fresh start is better.'],
  ['How do I pay?', '50% advance to start, 50% on delivery. You never pay the full amount before seeing the finished website, and you see a free homepage preview before even the advance. Clients in the US pay through Payoneer or Wise; clients in Pakistan can pay by local bank transfer. Everything is agreed in writing first.'],
  ['Why are your prices lower than agencies?', 'Because you are paying one person, not an office, account managers and a sales team. I design and build every site myself, and my costs are low. That is the whole secret. The trade-off is honest too: I take a limited number of projects at a time, so when I am full, I will tell you the next available date instead of taking your money and going quiet.'],
  ['What if I do not like the design?', 'You see previews while I build, not only at the end, starting with the free homepage concept before you pay anything. We adjust layout, colours and content until it matches your business. If the free preview is not for you, you walk away owing nothing.'],
  ['Can you add online booking, payments or WhatsApp ordering?', 'Yes. Booking systems, customer portals and dashboards are the web app package, from $800. Online stores include cart and checkout, and WhatsApp ordering can be added so orders land straight on your phone. Tell me how your business actually takes orders and I will build around that, not force you into a template process.'],
  ['What does the $30/month maintenance cover?', 'Content updates like new photos, prices or services, security updates, backups, and priority help when something breaks. It is optional. Your website keeps working without it; you would just handle updates yourself or pay per change. Cancel anytime, no contract.'],
  ['Do you show fake reviews?', 'No. The proof on this page is real, live work you can open and check yourself, and demo builds are labelled as demos. I would rather show you five honest links than fifty invented five-star quotes. When clients give me real reviews, they will appear here with their names.'],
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
        <div className="brand"><img className="brand-logo" width="74" height="42" src="/logo.svg" alt="HS Studio - small business website design" /></div>
        <nav className="nav"><a href="#prices">Prices</a><a href="#finder">Project Finder</a><a href="#proof">Live Work</a><a href="#faq">FAQ</a></nav>
        <a className="btn btn-small" href={wa('Hello Hafeez, I need a website for my business.')} target="_blank" rel="noreferrer">WhatsApp Me</a>
      </header>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <p className="badge">HS Studio · Website design for small businesses · Built by one person, not an agency</p>
        <h1>A small business website that turns <em>searches</em> into <em>calls</em> — from $150.</h1>
        <p className="lead">I&apos;m Hafeez. I design and build fast, custom websites for plumbers, gyms, restaurants, clinics and local services. Landing pages in 3–5 days, full business websites in 7–10. Fixed price in writing, and a free homepage preview before you pay anything.</p>
        <div className="hero-cta">
          <a className="btn btn-big" href="#preview">Get My Free Website Preview</a>
          <a className="btn btn-ghost btn-big" href="#proof">Explore My Work</a>
        </div>
        <p className="microcopy">Free homepage concept. No upfront payment. No obligation.</p>
        <div className="hero-mock"><div className="mock-bar"><i /><i /><i /><span>invoiceflow-web-drab.vercel.app</span></div><img src="/shots/invoiceflow.jpg" width="900" height="450" alt="InvoiceFlow, a live invoicing product built by Hafeez Shoukat" /></div>
        <div className="trust-row"><span>Fixed prices from $150</span><i /><span>50% advance, 50% on delivery</span><i /><span>You own your website</span><i /><span>No monthly rent</span></div>
      </section>

      <section className="proof-strip">
        <span>Live sites and demo builds you can open and check:</span>
        <a href="https://invoiceflow-web-drab.vercel.app/" target="_blank" rel="noreferrer">InvoiceFlow</a>
        <a href="https://hafeez-shoukat-portfolio.pages.dev/" target="_blank" rel="noreferrer">3D Portfolio</a>
        <a href="https://hafeez12qbyte.github.io/arnold-brothers/" target="_blank" rel="noreferrer">Arnold Brothers Demo</a>
        <a href="https://hafeez12qbyte.github.io/revenge-plumbing/" target="_blank" rel="noreferrer">Revenge Plumbing Demo</a>
        <a href="https://hafeez12qbyte.github.io/24-repz-gym/" target="_blank" rel="noreferrer">24 REPZ Gym Demo</a>
      </section>

      <section className="band">
        <p className="eyebrow center">Who I build for</p><h2>Websites for businesses that live on calls and bookings</h2>
        <p className="sub">If your customers find you by searching Google or tapping a WhatsApp button, your website has one job: make that tap happen. Here is what that means for businesses like yours.</p>
        <div className="grid3">
          {niches.map(([title, text]) => (<div key={title} className="card hover"><h3>{title}</h3><p>{text}</p></div>))}
        </div>
      </section>

      <section className="band">
        <p className="eyebrow center">The problem</p><h2>Sound familiar?</h2>
        <div className="grid3">
          <div className="card hover"><div className="icon">?</div><h3>No website</h3><p>Customers search Google for your service, find your competitor first, and never know you exist. Every search you miss is a call someone else answers.</p></div>
          <div className="card hover"><div className="icon">!</div><h3>Old, slow website</h3><p>It loads late, looks broken on phones, and quietly sends people away. Most visitors decide in seconds, and a slow site decides for them.</p></div>
          <div className="card hover"><div className="icon">#</div><h3>Only social media</h3><p>Facebook and Instagram pages do not show up when people search Google for your service. You are renting attention instead of owning it.</p></div>
          <div className="card hover"><div className="icon">$</div><h3>Paying rent for a template</h3><p>Website builders charge every month, forever, for a site that looks like everyone else&apos;s. Stop paying and your website disappears.</p></div>
        </div>
      </section>

      <section className="band">
        <p className="eyebrow center">What works</p><h2>What a small business website actually needs</h2>
        <p className="sub">Not animations and buzzwords. Six things that decide whether a visitor becomes a customer. Every website I build includes all six.</p>
        <div className="grid3">
          {needs.map(([title, text]) => (<div key={title} className="card hover"><h3>{title}</h3><p>{text}</p></div>))}
        </div>
      </section>

      <section id="prices" className="band">
        <p className="eyebrow center">Website design services</p><h2>Fixed prices. No surprises.</h2>
        <p className="sub">Affordable website design with the price on the page, not hidden behind a sales call. Final price confirmed in writing before work starts. Domain and hosting stay in your name.</p>
        <div className="grid-services">
          {services.map((s) => (
            <article key={s.id} className={s.popular ? 'service popular hover' : 'service hover'}>
              {s.popular && <span className="tag">Most Chosen</span>}
              <h3>{s.name}</h3><p className="price">${s.price}<span> {s.unit}</span></p><p>{s.blurb}</p>
              <p className="best-for">{s.best}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="btn btn-block" href={wa(`Hello Hafeez, I want the ${s.name} package ($${s.price}).`)} target="_blank" rel="noreferrer">Start With {s.name}</a>
            </article>
          ))}
        </div>
        <p className="sub" style={{ marginTop: 28 }}>Every package includes mobile-first design, call and WhatsApp buttons, basic SEO setup with proper titles and descriptions, and launch help on your own domain. Extra pages, copywriting help and logo basics can be added at a fixed price we agree first.</p>
      </section>

      <section className="band">
        <p className="eyebrow center">Why custom</p><h2>Template builders vs. a site built for you</h2>
        <div className="compare">
          <div className="compare-head"><span></span><span>Template Builder</span><span className="win">Built By Me</span></div>
          {compare.map(([label, them, me]) => (<div className="compare-row" key={label}><strong>{label}</strong><span>{them}</span><span className="win">{me}</span></div>))}
        </div>
      </section>

      <section id="finder" className="band finder">
        <p className="eyebrow center">Project finder</p><h2>Which website does your business need?</h2>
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
        <p className="sub">No fake testimonials here. Live products and clearly labelled demo builds speak better than invented quotes.</p>
        <div className="grid3">{proof.map((p) => (<a key={p.name} className="card proof hover" href={p.link} target="_blank" rel="noreferrer"><img className="proof-img" src={p.img} width="900" height="450" loading="lazy" alt={`${p.name} website screenshot`} /><p className="eyebrow">{p.kind}</p><h3>{p.name}</h3><p>{p.what}</p><span>Open live site</span></a>))}</div>
      </section>

      <section className="band">
        <p className="eyebrow center">About</p><h2>One person. No middleman.</h2>
        <p className="sub">I&apos;m Hafeez Shoukat, a freelance website developer and the builder of InvoiceFlow, a live invoicing product used by small businesses. When you message me, you talk to the person who designs and builds your website. No account managers, no hand-offs, no one reading from a script. I work with businesses in the US and Pakistan, entirely online, and most of our conversation happens on WhatsApp where it is fast and written down.</p>
        <div className="guarantee"><h3>You own your website. No monthly rent.</h3><p>Your domain and hosting are in your name, the finished files are handed over, and you can leave anytime. The price we agree in writing never changes, and the final 50% is due only when the finished website is in your hands.</p></div>
      </section>

      <section className="band">
        <p className="eyebrow center">Process</p><h2>How it works</h2>
        <ol className="steps">{steps.map(([n, title, text]) => (<li key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>))}</ol>
        <p className="sub" style={{ marginTop: 32 }}>Honest fit check: if you need a huge custom platform, a daily content team, or fake reviews to look established, I am not your developer. If you need a fast, honest website that turns searches into calls, that is exactly what I build.</p>
      </section>

      <section id="preview" className="band preview">
        <div className="preview-copy">
          <p className="eyebrow">Free website preview</p>
          <h2>See Your Website Before You Pay.</h2>
          <p>Get a free homepage concept designed around your business. No upfront payment. No obligation.</p>
          <ul className="trust-list"><li>Designed around your business, not a template</li><li>Fixed quote only if you want to continue</li><li>Your details go straight to me on WhatsApp</li></ul>
          <div className="person-card">
            <span className="person-avatar"><img src="/logo.svg" width="56" height="32" alt="HS Studio" /></span>
            <div><strong>Hafeez Shoukat</strong><p>You talk directly to me - the person who designs and builds your website. No sales team, no middleman.</p></div>
          </div>
        </div>
        <form className="preview-form" onSubmit={(e) => { e.preventDefault(); window.open(wa(formMessage), '_blank', 'noreferrer'); }}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" /></label>
          <label>Business name<input required value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} placeholder="Smith Plumbing" /></label>
          <label>Email address (optional)<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@business.com" /></label>
          <label>What do you need? (optional)<textarea rows="3" value={form.needs} onChange={(e) => setForm({ ...form, needs: e.target.value })} placeholder="More calls, online booking, a store..." /></label>
          <button className="btn btn-big btn-block" type="submit">Get My Free Website Preview</button>
          <p className="form-note">This opens WhatsApp with your details filled in. Nothing is sent until you press send there. Then: I reply on WhatsApp, you get the free homepage concept, and a fixed quote only if you want to continue.</p>
        </form>
      </section>

      <section id="faq" className="band">
        <p className="eyebrow center">FAQ</p><h2>Questions, answered straight</h2>
        <div className="faqs">{faqs.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</div>
      </section>

      <section className="final">
        <h2>Ready to See Your New Website?</h2><p>Websites from $150. Start with the free homepage preview. Decide after you see it.</p>
        <div className="hero-cta">
          <a className="btn btn-big btn-white" href="#preview">Get My Free Website Preview</a>
          <a className="btn btn-ghost light btn-big" href={`mailto:${EMAIL}`}>Email Me</a>
        </div>
      </section>

      <footer>
        <p><strong>HS Studio</strong> — small business website design, landing pages, online stores and booking systems.</p>
        <p>Built by Hafeez Shoukat, developer of InvoiceFlow. Working with businesses in the US and Pakistan, online.</p>
        <p><a href={wa('Hello Hafeez, I need a website for my business.')} target="_blank" rel="noreferrer">WhatsApp</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href="#prices">Prices</a> · <a href="#proof">Live Work</a> · <a href="#faq">FAQ</a></p>
      </footer>

      <a className="wa-float" href={wa('Hello Hafeez, I need a website for my business.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 29l7.3-1.9c1.2.7 2.6 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.6c-1.4 0-2.8-.4-4-1.1l-.3-.2-3 .8.8-2.9-.2-.3a9.6 9.6 0 0 1-1.5-5.1C7.8 10.6 11.5 7 16 7s8.2 3.6 8.2 8-3.7 9.6-8.2 9.6zm4.5-6.4c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a10.4 10.4 0 0 1-5.1-4.4c-.4-.7.4-.6 1-2.1.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1a13.6 13.6 0 0 0 6.3 5.6c2.3 1 2.8.8 3.7.6.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>
      </a>
    </main>
  );
}
