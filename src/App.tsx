import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bug,
  CalendarCheck,
  Camera,
  Check,
  ChevronDown,
  CircleCheck,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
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
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trees,
  UserRound,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const PHONE_DISPLAY = '(813) 555-0174';
const PHONE_LINK = 'tel:+18135550174';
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

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><div ref={barRef} className="scroll-progress-bar" /></div>;
}

function Header({ page, hash }: { page: Page; hash: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setMenuOpen(false), [hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home', active: page === 'home' && hash !== '#home-areas' },
    { label: 'Our Services', href: '#services', active: page === 'services' },
    { label: 'About Us', href: '#about', active: page === 'about' },
    { label: 'Service Area', href: '#home-areas', active: hash === '#home-areas' },
    { label: 'Contact', href: '#contact', active: page === 'contact' },
  ];

  return (
    <header className="site-header">
      <ScrollProgress />
      <div className="top-bar">
        <div className="wrap top-bar-inner">
          <div><MapPin size={13} strokeWidth={2.2} /> <span>PROUDLY SERVING TAMPA, FL & SURROUNDING COMMUNITIES</span></div>
          <div className="top-bar-right"><span className="top-dot" /> LOCAL CARE. LASTING PEACE OF MIND.</div>
        </div>
      </div>
      <div className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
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

const services: { number: string; Icon: LucideIcon; title: string; description: string; tags: string[]; href: string }[] = [
  { number: '01', Icon: Bug, title: 'Home Pest Control', description: 'From ants to roaches, we help keep everyday pests out of your space.', tags: ['Ants & Roaches', 'Spiders', 'Perimeter Care'], href: '#services-pest' },
  { number: '02', Icon: PawPrint, title: 'Wildlife Removal', description: 'A thoughtful approach to unwanted wildlife in and around your home.', tags: ['Attics & Roofs', 'Raccoons', 'Exclusion'], href: '#services-wildlife' },
  { number: '03', Icon: Rat, title: 'Rodent Control', description: 'Get to the root of rodent problems and help keep them from coming back.', tags: ['Mice & Rats', 'Entry Sealing', 'Prevention'], href: '#services-rodents' },
  { number: '04', Icon: Trees, title: 'Mosquito Control', description: 'Enjoy more of the Florida outdoors with fewer uninvited guests.', tags: ['Yard Barrier', 'Breeding Sites', 'Seasonal'], href: '#services-mosquitoes' },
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
          {services.map(({ number, Icon, title, description, tags, href }) => (
            <a className="service-card" href={href} key={title}>
              <div className="service-card-top">
                <span className="service-icon"><Icon size={26} strokeWidth={1.75} /></span>
                <span className="service-number">{number} / 04</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-tags" aria-label={`${title} highlights`}>
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="service-card-link"><span>Learn more</span><span className="service-arrow"><ArrowUpRight size={15} strokeWidth={2.2} /></span></div>
            </a>
          ))}
        </div>
        <div className="service-bottom-note">
          <span className="service-note-icon"><MessageCircle size={15} /></span>
          <span>Not quite sure what you’re dealing with?</span>
          <a href="#contact">We’re happy to help <ArrowRight size={14} /></a>
        </div>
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
          {steps.map((step) => (
            <div className="process-step" key={step.n}>
              <div className="process-step-top">
                <div className="step-num">{step.n}</div>
                <span className="step-kicker">STEP {step.n}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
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
              <button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                <span>{faq.question}</span>
                <span className="faq-toggle">{open === index ? <Minus size={17} /> : <Plus size={17} />}</span>
              </button>
              <div className="faq-answer" aria-hidden={open !== index}>
                <div><p>{faq.answer}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCTA({
  kicker = 'LET’S TAKE CARE OF IT, TOGETHER',
  heading = 'Let’s make your home yours again.',
  subtext = 'Start with a free, no-obligation inspection.',
  buttonLabel = 'Get My Free Inspection',
  secondaryPhone = false,
}: {
  kicker?: string;
  heading?: string;
  subtext?: string;
  buttonLabel?: string;
  secondaryPhone?: boolean;
}) {
  return (
    <section className="bottom-cta-section">
      <div className="wrap bottom-cta">
        <div className="cta-mark"><ShieldCheck size={31} /></div>
        <div className="cta-copy"><span>{kicker}</span><h2>{heading}</h2><p>{subtext}</p></div>
        <div className="cta-actions">
          <a href="#contact-form" className="button button--lime">{buttonLabel} <ArrowRight size={17} /></a>
          {secondaryPhone && (
            <a href={PHONE_LINK} className="button button--outline-light"><Phone size={16} /> Call {PHONE_DISPLAY}</a>
          )}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return <><Hero /><TrustStrip /><ServicesOverview /><AboutPreview /><Process /><AreaSection /><FaqSection /><BottomCTA /></>;
}

function PageHero({
  id,
  label,
  title,
  accent,
  description,
  image,
  alt,
  buttonLabel = 'Get a Free Inspection',
}: {
  id: string;
  label: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  alt: string;
  buttonLabel?: string;
}) {
  return (
    <section className="page-hero" id={id}>
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy"><SectionLabel>{label}</SectionLabel><h1>{title} <em>{accent}</em></h1><p>{description}</p><a href="#contact-form" className="button button--dark">{buttonLabel} <ArrowRight size={17} /></a></div>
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
  const values: { Icon: LucideIcon; number: string; title: string; text: string }[] = [
    {
      Icon: Camera,
      number: '01',
      title: 'Honest, Photo-Backed Inspections',
      text: 'We show you exact entry points and pest activity areas before recommending a single treatment or plan.',
    },
    {
      Icon: HeartHandshake,
      number: '02',
      title: 'Family & Pet Safety First',
      text: 'Every product we apply uses modern, targeted, low-odor methods designed to stay safe for children and indoor pets.',
    },
    {
      Icon: BadgeCheck,
      number: '03',
      title: 'State-Certified Specialists',
      text: 'Every technician is background-checked, Florida-licensed, and trained in local pest biology and exclusion techniques.',
    },
    {
      Icon: FileCheck2,
      number: '04',
      title: 'No Hidden Fees or Surprise Contracts',
      text: 'You get clear, upfront pricing and honest recommendations tailored to your home.',
    },
  ];

  const differentiators: { Icon: LucideIcon; title: string; text: string }[] = [
    {
      Icon: MapPin,
      title: 'Local Tampa Bay Knowledge',
      text: 'We understand Florida’s climate, soil conditions, and seasonal pest spikes better than national call-center chains.',
    },
    {
      Icon: RefreshCw,
      title: 'Free Re-Treatments Between Visits',
      text: 'If pests return between your scheduled Shield365 visits, we come back to re-treat at zero extra charge.',
    },
    {
      Icon: Zap,
      title: 'Same-Day Dispatch',
      text: 'Fast response times across Tampa, St. Petersburg, Clearwater, Brandon, Riverview, and Wesley Chapel.',
    },
  ];

  const stats = [
    { value: '14+ Years', label: 'serving Tampa Bay homeowners' },
    { value: '410+', label: 'Google Reviews' },
    { value: 'Same-Day', label: 'Emergency & Inspection Dispatch' },
    { value: '100%', label: 'Pest-Free Satisfaction Guarantee' },
  ];

  return (
    <>
      <PageHero
        id="about"
        label="ABOUT BAYSHIELD"
        title="Tampa Bay’s Trusted"
        accent="Local Pest Control Team"
        description="Family-owned, state-certified, and dedicated to keeping Florida homes healthy, comfortable, and pest-free without harsh chemicals."
        image={assetUrl('images/neighborhood-service.webp')}
        alt="A BayShield pest control specialist speaking with a Tampa homeowner"
        buttonLabel="Book a Free Inspection"
      />

      <section className="section story-section">
        <div className="wrap story-grid">
          <div className="story-copy">
            <SectionLabel>OUR STORY</SectionLabel>
            <h2>Built on Integrity &amp; <em>Safer Solutions</em></h2>
            <p>
              Founded in Tampa, FL, BayShield Pest Control started with a simple mission: deliver effective, long-lasting pest, termite, and rodent protection without harsh chemical smells, pushy sales tactics, or locked-in surprise contracts. Living in Central Florida means dealing with year-round humidity, ants, palmetto bugs, and termites—we built a local team that knows how to stop them at the source while treating every home with the same care we give our own.
            </p>
            <div className="story-meta">
              <span><ShieldCheck size={16} /> Family-Owned in Tampa, FL</span>
              <span><BadgeCheck size={16} /> Florida State-Certified</span>
            </div>
          </div>
          <div className="story-image">
            <img src={assetUrl('images/florida-home.jpg')} alt="A Florida home surrounded by palms in Tampa Bay" loading="lazy" />
            <div className="story-image-badge">
              <MapPin size={18} />
              <div><strong>Founded in Tampa, FL</strong><small>Serving Central Florida neighbors</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section values-section--tint">
        <div className="wrap">
          <div className="values-heading">
            <SectionLabel>CORE VALUES</SectionLabel>
            <h2>What guides every <em>home we protect.</em></h2>
          </div>
          <div className="values-grid values-grid--two">
            {values.map(({ Icon, number, title, text }) => (
              <div className="value-card" key={title}>
                <div className="value-card-top">
                  <span className="service-icon"><Icon size={25} strokeWidth={1.75} /></span>
                  <span className="service-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section apart-section">
        <div className="wrap">
          <div className="values-heading">
            <SectionLabel>WHY HOMEOWNERS CHOOSE US</SectionLabel>
            <h2>What Sets <em>BayShield Apart</em></h2>
          </div>
          <div className="apart-grid">
            {differentiators.map(({ Icon, title, text }) => (
              <div className="apart-card" key={title}>
                <span className="service-icon"><Icon size={25} strokeWidth={1.75} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="By the Numbers">
        <div className="wrap">
          <div className="stats-heading">
            <SectionLabel light>BY THE NUMBERS</SectionLabel>
            <h2>Proven local care you can count on.</h2>
          </div>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="about-cta-spacer">
        <BottomCTA
          kicker="EXPERIENCE THE DIFFERENCE"
          heading="Experience the BayShield Difference"
          subtext="Ready for dependable, worry-free pest protection from a local team that puts your family first?"
          buttonLabel="Schedule Free Inspection"
          secondaryPhone
        />
      </div>
    </>
  );
}

const SERVICE_AREAS = ['Tampa', 'St. Petersburg', 'Clearwater', 'Brandon', 'Riverview', 'Wesley Chapel'];

function ContactPage() {
  return (
    <section className="contact-page" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <SectionLabel>WE’RE HERE TO HELP</SectionLabel>
          <h1>Let’s get your home <em>back to yours.</em></h1>
          <p>Tell us a little about what’s going on. Whether it’s pests or wildlife, we’ll help you figure out what comes next.</p>
          <div className="contact-info-card">
            <span className="contact-info-icon"><Phone size={20} /></span>
            <div>
              <small>GIVE US A CALL · DEMO NUMBER</small>
              <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
              <span>We’re happy to talk through your questions.</span>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><MapPin size={20} /></span>
            <div>
              <small>OUR SERVICE AREA</small>
              <strong>Tampa, Florida</strong>
              <span>And surrounding communities</span>
            </div>
          </div>

          <div className="contact-location-card">
            <div className="location-map-wrap">
              <iframe
                title="BayShield Pest & Wildlife Tampa, FL service area map"
                src="https://www.google.com/maps?q=Tampa,+FL&z=10&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="location-card-body">
              <div className="location-card-head">
                <div>
                  <strong>BayShield Tampa Bay Hub</strong>
                  <span className="location-hours"><Clock size={13} /> Mon–Sat · 7:00 AM – 7:00 PM · Same-day dispatch</span>
                </div>
                <a
                  className="location-map-link"
                  href="https://maps.google.com/?q=Tampa,+FL"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open map <ExternalLink size={13} />
                </a>
              </div>
              <div className="location-chips" aria-label="Cities we serve">
                {SERVICE_AREAS.map((city) => <span key={city}><MapPin size={11} /> {city}</span>)}
              </div>
            </div>
          </div>

          <div className="contact-reassurance"><ShieldCheck size={21} /><span><strong>Start with a free inspection.</strong><br />No pressure and no obligation.</span></div>
        </div>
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
  const mainRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const selector = [
      '.trust-item',
      '.section-heading',
      '.service-card',
      '.service-bottom-note',
      '.about-image-wrap',
      '.about-copy',
      '.process-heading',
      '.process-step',
      '.area-copy',
      '.area-image',
      '.faq-grid > div:first-child',
      '.faq-item',
      '.bottom-cta',
      '.detail-image',
      '.detail-copy',
      '.additional-card',
      '.story-copy',
      '.story-image',
      '.values-heading',
      '.value-card',
      '.apart-card',
      '.stats-heading',
      '.stat-card',
      '.contact-location-card',
      '.contact-reassurance',
    ].join(', ');

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Apply subtle stagger index among sibling cards inside the same container
    const staggerParents = new Map<Element, number>();
    targets.forEach((el) => {
      el.classList.add('reveal');
      const parent = el.parentElement;
      if (parent && (
        el.matches('.service-card, .trust-item, .process-step, .value-card, .apart-card, .stat-card, .faq-item, .additional-card')
      )) {
        const idx = staggerParents.get(parent) ?? 0;
        staggerParents.set(parent, idx + 1);
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 320)}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback so nothing ever stays hidden on ultra-short viewports or fast jumps
    const fallback = window.setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) el.classList.add('is-visible');
      });
    }, 550);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [page]);

  return (
    <>
      <Header page={page} hash={hash} />
      <main ref={mainRef} key={page} className="page-enter">{page === 'home' ? <HomePage /> : page === 'services' ? <ServicesPage /> : page === 'about' ? <AboutPage /> : <ContactPage />}</main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
