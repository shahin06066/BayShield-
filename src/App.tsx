import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleCheck,
  ClipboardCheck,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PawPrint,
  Phone,
  Plus,
  Rat,
  ShieldCheck,
  Sparkles,
  Trees,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';

const PHONE_DISPLAY = '(813) 555-0142';
const PHONE_LINK = 'tel:+18135550142';
const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

type Page = 'home' | 'services' | 'about' | 'contact';

function getPage(hash: string): Page {
  const route = hash.replace('#', '');
  if (route.startsWith('services')) return 'services';
  if (route.startsWith('about')) return 'about';
  if (route.startsWith('contact')) return 'contact';
  return 'home';
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#home" aria-label="BayShield Pest and Wildlife, home">
      <svg className="brand-mark" viewBox="0 0 48 54" fill="none" aria-hidden="true">
        <path d="M24 1.7 44.5 9v15.1c0 13-8.7 21.7-20.5 28.1C12.2 45.8 3.5 37.1 3.5 24.1V9L24 1.7Z" fill="currentColor" />
        <path d="M12.3 25.1 24 15.7l11.7 9.4M15.4 23.1v12.5h17.2V23.1M21.2 35.6v-8h5.6v8" stroke="var(--logo-line)" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 12.2 24 9l9 3.2" stroke="var(--logo-line)" strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
      </svg>
      <span className="brand-words"><strong>BAY<span>SHIELD</span></strong><small>PEST CONTROL & WILDLIFE</small></span>
    </a>
  );
}

function Header({ page, hash }: { page: Page; hash: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [hash]);

  const links = [
    { label: 'Home', href: '#home', active: page === 'home' && hash !== '#home-areas' },
    { label: 'Our Services', href: '#services', active: page === 'services' },
    { label: 'About Us', href: '#about', active: page === 'about' },
    { label: 'Service Area', href: '#home-areas', active: hash === '#home-areas' },
    { label: 'Contact', href: '#contact', active: page === 'contact' },
  ];

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="wrap top-bar-inner">
          <div><MapPin size={13} strokeWidth={2.2} /> <span>PROUDLY SERVING TAMPA, FL & SURROUNDING COMMUNITIES</span></div>
          <div className="top-bar-right"><span className="top-dot" /> LOCAL CARE. LASTING PEACE OF MIND.</div>
        </div>
      </div>
      <div className="nav-shell">
        <div className="wrap nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => link.label === 'Our Services' ? (
              <div className="nav-services" key={link.label}>
                <a className={link.active ? 'active' : ''} href={link.href}>{link.label}<ChevronDown size={13} strokeWidth={2} /></a>
                <div className="nav-dropdown" aria-label="Service categories">
                  <a href="#services-pest"><Bug size={16} /> Home Pest Control <ArrowUpRight size={14} /></a>
                  <a href="#services-wildlife"><PawPrint size={16} /> Wildlife Removal <ArrowUpRight size={14} /></a>
                  <a href="#services-rodents"><Rat size={16} /> Rodent Control <ArrowUpRight size={14} /></a>
                  <a href="#services-mosquitoes"><Trees size={16} /> Mosquito Control <ArrowUpRight size={14} /></a>
                </div>
              </div>
            ) : (
              <a className={link.active ? 'active' : ''} href={link.href} key={link.label}>{link.label}</a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="nav-phone" href={PHONE_LINK} aria-label={`Call ${PHONE_DISPLAY}, demo number`}>
              <span className="nav-phone-icon"><Phone size={17} strokeWidth={2.2} /></span>
              <span><small>CALL US <i>· DEMO NUMBER</i></small><strong>{PHONE_DISPLAY}</strong></span>
            </a>
            <a className="button button--nav" href="#contact-form">Free Inspection <ArrowUpRight size={16} /></a>
          </div>
          <div className="mobile-actions">
            <a className="mobile-phone" href={PHONE_LINK} aria-label="Call now, demo number"><Phone size={20} /></a>
            <button className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
            {links.map((link) => <a href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>{link.label}<ArrowRight size={16} /></a>)}
            <a className="mobile-menu-cta" href="#contact-form" onClick={() => setMenuOpen(false)}>Get a Free Inspection <ArrowRight size={17} /></a>
          </nav>
        )}
      </div>
    </header>
  );
}

function LeadForm({ id, expanded = false }: { id?: string; expanded?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [savedLocally, setSavedLocally] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const existing = JSON.parse(window.localStorage.getItem('bayshield-demo-requests') || '[]');
      existing.push({ ...data, createdAt: new Date().toISOString() });
      window.localStorage.setItem('bayshield-demo-requests', JSON.stringify(existing));
      setSavedLocally(true);
    } catch {
      setSavedLocally(false);
    }
    setSubmitted(true);
  }

  return (
    <div className={`lead-card ${expanded ? 'lead-card--expanded' : ''}`} id={id}>
      {submitted ? (
        <div className="lead-success" role="status">
          <span className="success-icon"><CircleCheck size={29} /></span>
          <span className="lead-kicker">THANK YOU</span>
          <h2>Your request is ready.</h2>
          <p>{savedLocally ? 'This preview saved your request on this device only.' : 'This preview could not save your request on this device.'} Connect the form to a real destination before launch.</p>
          <button type="button" className="button button--dark lead-submit" onClick={() => setSubmitted(false)}>Make another request <ArrowRight size={16} /></button>
        </div>
      ) : (
        <>
          <div className="lead-topline"><span className="lead-topline-icon"><CalendarCheck size={15} /></span> FREE, NO-OBLIGATION INSPECTION</div>
          <h2>Let’s get your home<br className="hero-form-break" /> back to yours.</h2>
          <p className="lead-intro">Tell us what’s bugging you. We’ll take it from there.</p>
          <form onSubmit={handleSubmit} className="lead-form">
            <div className="form-fields">
              <label className="field">
                <span className="sr-only">Full name</span><UserRound size={16} />
                <input name="name" type="text" autoComplete="name" placeholder="Full name" required />
              </label>
              <label className="field">
                <span className="sr-only">Phone number</span><Phone size={16} />
                <input name="phone" type="tel" autoComplete="tel" inputMode="tel" minLength={7} placeholder="Phone number" required />
              </label>
              {expanded && (
                <label className="field">
                  <span className="sr-only">Email address, optional</span><Mail size={16} />
                  <input name="email" type="email" autoComplete="email" placeholder="Email address (optional)" />
                </label>
              )}
              {expanded && (
                <label className="field">
                  <span className="sr-only">ZIP code, optional</span><MapPin size={16} />
                  <input name="zip" type="text" autoComplete="postal-code" inputMode="numeric" placeholder="ZIP code (optional)" />
                </label>
              )}
              <label className="field field--select">
                <span className="sr-only">What can we help with?</span><Bug size={16} />
                <select name="service" defaultValue="" required>
                  <option value="" disabled>What can we help with?</option>
                  <option>Home pest control</option>
                  <option>Wildlife removal</option>
                  <option>Rodent control</option>
                  <option>Mosquito control</option>
                  <option>Not sure yet</option>
                </select>
                <ChevronDown size={15} className="select-chevron" />
              </label>
              {expanded && (
                <label className="field field--textarea">
                  <span className="sr-only">Tell us more, optional</span><MessageCircle size={16} />
                  <textarea name="message" placeholder="Tell us a little more (optional)" rows={3} />
                </label>
              )}
            </div>
            <button className="button button--dark lead-submit" type="submit">Request My Free Inspection <ArrowRight size={16} /></button>
          </form>
          <div className="lead-note"><LockKeyhole size={12} /> No pressure. No obligation. Just help.</div>
          <p className="demo-note">Preview form: requests are stored on this device, not sent.</p>
        </>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" style={{ backgroundImage: `url(${assetUrl('images/bayshield-hero.webp')})` }} aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-spark"><Sparkles size={14} /></span> TAMPA BAY’S PEST & WILDLIFE PROS</div>
          <h1>Keep pests out.<br /><span>Let peace in.</span></h1>
          <p>Your home should be your happy place. We’re here to keep it that way with dependable pest control and wildlife removal.</p>
          <div className="hero-actions">
            <a className="button button--lime" href="#home-inspection">Get My Free Inspection <ArrowRight size={17} /></a>
            <a className="hero-call" href={PHONE_LINK} aria-label="Call now, demo number"><Phone size={17} /> Call Now</a>
          </div>
          <div className="hero-assurances">
            <span><Check size={14} /> Local & responsive</span>
            <span><Check size={14} /> Home-focused care</span>
            <span><Check size={14} /> No-obligation inspection</span>
          </div>
        </div>
        <LeadForm id="home-inspection" />
      </div>
    </section>
  );
}

const trustItems: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: ShieldCheck, title: 'Thoughtful protection', text: 'For the place you call home' },
  { Icon: MapPin, title: 'Tampa Bay local', text: 'Proud to serve our neighbors' },
  { Icon: ClipboardCheck, title: 'Free inspections', text: 'No pressure, no obligation' },
];

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Why BayShield">
      <div className="wrap trust-grid">
        <div className="trust-intro"><span>HERE FOR TAMPA BAY</span><strong>Trusted by local<br />homeowners.</strong></div>
        {trustItems.map(({ Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <div className="trust-icon"><Icon size={23} strokeWidth={1.7} /></div>
            <div><strong>{title}</strong><span>{text}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const services: { number: string; Icon: LucideIcon; title: string; description: string; href: string }[] = [
  { number: '01', Icon: Bug, title: 'Home Pest Control', description: 'From ants to roaches, we help keep everyday pests out of your space.', href: '#services-pest' },
  { number: '02', Icon: PawPrint, title: 'Wildlife Removal', description: 'A thoughtful approach to unwanted wildlife in and around your home.', href: '#services-wildlife' },
  { number: '03', Icon: Rat, title: 'Rodent Control', description: 'Get to the root of rodent problems and help keep them from coming back.', href: '#services-rodents' },
  { number: '04', Icon: Trees, title: 'Mosquito Control', description: 'Enjoy more of the Florida outdoors with fewer uninvited guests.', href: '#services-mosquitoes' },
];

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`section-label ${light ? 'section-label--light' : ''}`}><span />{children}</div>;
}

function ServicesOverview() {
  return (
    <section className="section services-overview" id="home-services">
      <div className="wrap">
        <div className="section-heading services-heading">
          <div><SectionLabel>WHAT WE DO</SectionLabel><h2>Goodbye pests.<br /><span>Hello, peace of mind.</span></h2></div>
          <div className="section-heading-aside"><p>From the little bugs to the bigger uninvited guests, we’re here to help protect your home.</p><a href="#services" className="text-link">Explore all services <ArrowUpRight size={17} /></a></div>
        </div>
        <div className="service-grid">
          {services.map(({ number, Icon, title, description, href }) => (
            <a className="service-card" href={href} key={title}>
              <div className="service-card-top"><span className="service-icon"><Icon size={27} strokeWidth={1.55} /></span><span className="service-number">{number} / 04</span></div>
              <h3>{title}</h3><p>{description}</p>
              <div className="service-card-link">Learn more <span><ArrowUpRight size={16} /></span></div>
            </a>
          ))}
        </div>
        <p className="service-bottom-note">Not quite sure what you’re dealing with? <a href="#contact">We’re happy to help <ArrowRight size={14} /></a></p>
      </div>
    </section>
  );
}

const homeReasons = ['Solutions tailored to your home', 'Friendly, straightforward service', 'Pest and wildlife help in one place'];

function AboutPreview() {
  return (
    <section className="section about-preview">
      <div className="wrap about-grid">
        <div className="about-image-wrap">
          <img src={assetUrl('images/neighborhood-service.webp')} alt="A home service professional speaking with a homeowner on a porch" loading="lazy" />
          <div className="photo-badge"><span><ShieldCheck size={25} /></span><div><strong>Local service.</strong><small>Personal care.</small></div></div>
          <div className="photo-caption">GOOD NEIGHBORS. GREAT CARE.</div>
        </div>
        <div className="about-copy">
          <SectionLabel>YOUR NEIGHBORS IN TAMPA BAY</SectionLabel>
          <h2>We care for your home like it’s <em>our own.</em></h2>
          <p>When pests show up, you want someone who shows up for you. At BayShield, we make protecting your home feel a little less stressful and a lot more personal.</p>
          <ul className="check-list">{homeReasons.map((reason) => <li key={reason}><span><Check size={14} /></span>{reason}</li>)}</ul>
          <a href="#about" className="button button--dark">Get to Know BayShield <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: '01', title: 'Tell us what’s going on', text: 'Give us a call or request your free inspection online.' },
    { n: '02', title: 'We’ll take a closer look', text: 'We’ll inspect the problem and talk through a plan for your home.' },
    { n: '03', title: 'Get back to feeling at home', text: 'We help take care of the pests, so you can get back to life.' },
  ];
  return (
    <section className="process-section">
      <div className="wrap">
        <div className="process-heading"><div><SectionLabel light>SIMPLE AS CAN BE</SectionLabel><h2>Peace of mind in three easy steps.</h2></div><a href="#contact" className="process-heading-link">Let’s get started <ArrowUpRight size={17} /></a></div>
        <div className="process-grid">
          {steps.map((step) => <div className="process-step" key={step.n}><div className="step-num">{step.n}</div><h3>{step.title}</h3><p>{step.text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function AreaSection() {
  return (
    <section className="section areas-section" id="home-areas">
      <div className="wrap area-grid">
        <div className="area-copy">
          <SectionLabel>PROUD TO BE LOCAL</SectionLabel>
          <h2>Protecting homes in the place we call <em>home.</em></h2>
          <p>From Tampa to the surrounding communities, we’re here for our neighbors and the homes they love. Not sure if we serve your area? Just ask.</p>
          <div className="location-pill"><MapPin size={16} /> Tampa, Florida <span>•</span> Surrounding communities</div>
          <a href="#contact" className="text-link">Ask about your neighborhood <ArrowUpRight size={17} /></a>
        </div>
        <div className="area-image"><img src={assetUrl('images/florida-home.jpg')} alt="A sunny Florida home surrounded by palm trees" loading="lazy" /><div className="area-image-label"><MapPin size={17} /><span>AT HOME IN<br /><strong>TAMPA BAY, FL</strong></span></div></div>
      </div>
    </section>
  );
}

const faqs = [
  { question: 'What happens during a free inspection?', answer: 'We’ll learn what you’re seeing, look at the areas of concern, and talk through the next steps for your home. There’s no obligation to move forward.' },
  { question: 'What kinds of pests can you help with?', answer: 'We help with common household pests, rodents, mosquitoes, and nuisance wildlife. If you’re not sure what you’re seeing, just tell us what you’ve noticed.' },
  { question: 'Do you handle wildlife removal too?', answer: 'Yes. We can help assess unwanted wildlife around your home and discuss removal and prevention options.' },
  { question: 'How do I get started?', answer: 'Request a free inspection or give our team a call. Share a few details about what’s going on, and we’ll help you figure out the next step.' },
];

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq-section" id="home-faq">
      <div className="wrap faq-grid">
        <div><SectionLabel>A LITTLE MORE CLARITY</SectionLabel><h2>Good questions.<br /><em>Helpful answers.</em></h2><p>Still have questions? We’re always happy to help.</p><a href="#contact" className="text-link">Get in touch <ArrowUpRight size={17} /></a></div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className={`faq-item ${open === index ? 'is-open' : ''}`} key={faq.question}>
              <button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{faq.question}</span><span className="faq-toggle">{open === index ? <Minus size={17} /> : <Plus size={17} />}</span></button>
              {open === index && <p>{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCTA() {
  return (
    <section className="bottom-cta-section">
      <div className="wrap bottom-cta">
        <div className="cta-mark"><ShieldCheck size={31} /></div>
        <div className="cta-copy"><span>LET’S TAKE CARE OF IT, TOGETHER</span><h2>Let’s make your home yours again.</h2><p>Start with a free, no-obligation inspection.</p></div>
        <a href="#contact-form" className="button button--lime">Get My Free Inspection <ArrowRight size={17} /></a>
      </div>
    </section>
  );
}

function HomePage() {
  return <><Hero /><TrustStrip /><ServicesOverview /><AboutPreview /><Process /><AreaSection /><FaqSection /><BottomCTA /></>;
}

function PageHero({ id, label, title, accent, description, image, alt }: { id: string; label: string; title: string; accent: string; description: string; image: string; alt: string }) {
  return (
    <section className="page-hero" id={id}>
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy"><SectionLabel>{label}</SectionLabel><h1>{title} <em>{accent}</em></h1><p>{description}</p><a href="#contact-form" className="button button--dark">Get a Free Inspection <ArrowRight size={17} /></a></div>
        <div className="page-hero-image"><img src={image} alt={alt} /><div className="page-image-tag"><ShieldCheck size={20} /> PROUDLY SERVING TAMPA BAY</div></div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero id="services" label="PEST & WILDLIFE SERVICES" title="A happier home starts" accent="right here." description="Whatever’s making itself at home, we’re here with thoughtful solutions for your space and your peace of mind." image={assetUrl('images/bayshield-hero.webp')} alt="A pest control professional inspecting the exterior of a home" />
      <section className="section service-detail" id="services-pest">
        <div className="wrap detail-grid">
          <div className="detail-image"><img src={assetUrl('images/florida-home.jpg')} alt="A Florida home surrounded by palms" loading="lazy" /><span>01 / HOME PEST CONTROL</span></div>
          <div className="detail-copy"><SectionLabel>FOR ALL THE LITTLE INVADERS</SectionLabel><h2>Make yourself at home.<br /><em>Not the pests.</em></h2><p>Ants in the kitchen? Roaches where they shouldn’t be? We’ll help identify what’s going on and find a practical solution that fits your home.</p><ul className="check-list check-list--two"><li><span><Check size={14} /></span>Ants & roaches</li><li><span><Check size={14} /></span>Spiders & other pests</li><li><span><Check size={14} /></span>Home-focused care</li><li><span><Check size={14} /></span>Prevention guidance</li></ul><a href="#contact-form" className="button button--dark">Request an Inspection <ArrowRight size={17} /></a></div>
        </div>
      </section>
      <section className="section service-detail service-detail--tint" id="services-wildlife">
        <div className="wrap detail-grid detail-grid--reverse">
          <div className="detail-copy"><SectionLabel>FOR THE BIGGER UNINVITED GUESTS</SectionLabel><h2>Wildlife belongs outside. <em>Let’s keep it there.</em></h2><p>Scratching in the attic or an unexpected visitor around your home? We’ll help assess the situation and discuss thoughtful removal and prevention options.</p><ul className="check-list"><li><span><Check size={14} /></span>Inspection of areas of concern</li><li><span><Check size={14} /></span>Wildlife removal solutions</li><li><span><Check size={14} /></span>Advice on preventing future visits</li></ul><a href="#contact-form" className="button button--dark">Let’s Talk Wildlife <ArrowRight size={17} /></a></div>
          <div className="detail-image"><img src={assetUrl('images/wildlife.jpg')} alt="A raccoon resting on wooden boards" loading="lazy" /><span>02 / WILDLIFE REMOVAL</span></div>
        </div>
      </section>
      <section className="section additional-services"><div className="wrap"><div className="section-heading"><div><SectionLabel>MORE WAYS WE HELP</SectionLabel><h2>A little less to worry about.</h2></div><p>More thoughtful solutions for every corner of home.</p></div><div className="additional-grid"><div className="additional-card" id="services-rodents"><span className="service-icon"><Rat size={27} /></span><h3>Rodent Control</h3><p>We’ll help you address signs of rodents and discuss ways to keep them from finding their way back inside.</p><a href="#contact" className="text-link">Ask about rodent control <ArrowUpRight size={16} /></a></div><div className="additional-card" id="services-mosquitoes"><span className="service-icon"><Trees size={27} /></span><h3>Mosquito Control</h3><p>Make more room for the good things outdoors with a plan for the mosquitoes around your home.</p><a href="#contact" className="text-link">Ask about mosquito control <ArrowUpRight size={16} /></a></div></div></div></section>
      <BottomCTA />
    </>
  );
}

function AboutPage() {
  const values = [
    { Icon: HeartHandshake, title: 'People first, always.', text: 'Good service starts with listening, showing care, and treating your home with respect.' },
    { Icon: ShieldCheck, title: 'Solutions that make sense.', text: 'Every home is different. We focus on the problem in front of us and explain the next steps clearly.' },
    { Icon: MapPin, title: 'Right here with you.', text: 'We’re proud to serve Tampa Bay and the neighbors who make this place feel like home.' },
  ];
  return (
    <>
      <PageHero id="about" label="MEET BAYSHIELD" title="Local care for the place" accent="you call home." description="We believe protecting your home should feel simple, personal, and reassuring. That’s the BayShield way." image={assetUrl('images/neighborhood-service.webp')} alt="A home service professional speaking with a homeowner" />
      <section className="section values-section"><div className="wrap"><div className="values-heading"><SectionLabel>GOOD PEOPLE. GOOD SERVICE.</SectionLabel><h2>We’re your neighbors,<br /><em>and we’re here to help.</em></h2><p>Home is where the good stuff happens. We’re here to help keep the unwanted stuff out, with pest and wildlife solutions built around you.</p></div><div className="values-grid">{values.map(({ Icon, title, text }) => <div className="value-card" key={title}><span className="service-icon"><Icon size={27} /></span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
      <Process />
      <AreaSection />
      <BottomCTA />
    </>
  );
}

function ContactPage() {
  return (
    <section className="contact-page" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy"><SectionLabel>WE’RE HERE TO HELP</SectionLabel><h1>Let’s get your home <em>back to yours.</em></h1><p>Tell us a little about what’s going on. Whether it’s pests or wildlife, we’ll help you figure out what comes next.</p><div className="contact-info-card"><span className="contact-info-icon"><Phone size={20} /></span><div><small>GIVE US A CALL · DEMO NUMBER</small><a href={PHONE_LINK}>{PHONE_DISPLAY}</a><span>We’re happy to talk through your questions.</span></div></div><div className="contact-info-card"><span className="contact-info-icon"><MapPin size={20} /></span><div><small>OUR SERVICE AREA</small><strong>Tampa, Florida</strong><span>And surrounding communities</span></div></div><div className="contact-reassurance"><ShieldCheck size={21} /><span><strong>Start with a free inspection.</strong><br />No pressure and no obligation.</span></div></div>
        <LeadForm expanded id="contact-form" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand"><Brand light /><p>Helping Tampa Bay feel a little more like home, one pest-free space at a time.</p><div className="footer-local"><MapPin size={15} /> PROUDLY SERVING TAMPA BAY</div></div>
          <div className="footer-column"><h3>EXPLORE</h3><a href="#home">Home</a><a href="#about">About Us</a><a href="#home-areas">Service Area</a><a href="#contact">Contact Us</a></div>
          <div className="footer-column"><h3>OUR SERVICES</h3><a href="#services-pest">Home Pest Control</a><a href="#services-wildlife">Wildlife Removal</a><a href="#services-rodents">Rodent Control</a><a href="#services-mosquitoes">Mosquito Control</a></div>
          <div className="footer-column footer-contact"><h3>LET’S TALK</h3><p>Have a pest problem? We’re here to help.</p><a className="footer-phone" href={PHONE_LINK}><Phone size={17} /> {PHONE_DISPLAY}</a><small>Demo number</small><a href="#contact-form" className="footer-cta">Get a free inspection <ArrowRight size={15} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} BayShield Pest & Wildlife. All rights reserved.</span><span>Website preview · Demo phone number · Form not connected</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
      </div>
    </footer>
  );
}

function MobileStickyBar() {
  return <div className="mobile-sticky"><a href={PHONE_LINK} aria-label="Call now, demo number"><Phone size={17} /> Call Now</a><a href="#contact-form">Free Inspection <ArrowRight size={17} /></a></div>;
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash || '#home');
  const page = getPage(hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#home');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const route = hash.replace('#', '');
    const targetRoutes = ['home-inspection', 'home-areas', 'home-faq', 'home-services', 'services-pest', 'services-wildlife', 'services-rodents', 'services-mosquitoes', 'contact-form'];
    const timer = window.setTimeout(() => {
      if (targetRoutes.includes(route)) {
        document.getElementById(route)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Header page={page} hash={hash} />
      <main>{page === 'home' ? <HomePage /> : page === 'services' ? <ServicesPage /> : page === 'about' ? <AboutPage /> : <ContactPage />}</main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
