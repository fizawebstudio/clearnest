import { FormEvent, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Droplets,
  Facebook,
  Home,
  Instagram,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  X,
  Youtube,
  type LucideIcon,
} from 'lucide-react';

function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#0c3f2e" />
      <path d="M10.5 22.5c0 4.6 4.3 7.3 9.5 7.3s9.5-2.7 9.5-7.3" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 26.5c0 2.6 2.7 4.3 6 4.3s6-1.7 6-4.3" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <path d="M20 18.5c-5.2 0-8.2-3-8.2-8.2 5.2 0 8.2 3 8.2 8.2Z" fill="#f0c75a" />
      <path d="M20 18.5c0-3.6 2.2-5.8 5.8-5.8 0 3.6-2.2 5.8-5.8 5.8Z" fill="#2fa976" />
    </svg>
  );
}

const photos = {
  hero: 'https://images.pexels.com/photos/6223025/pexels-photo-6223025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  team: 'https://images.pexels.com/photos/6195125/pexels-photo-6195125.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  detail: 'https://images.pexels.com/photos/15293006/pexels-photo-15293006.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  kitchen: 'https://images.pexels.com/photos/4008504/pexels-photo-4008504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  office: 'https://images.pexels.com/photos/7750123/pexels-photo-7750123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const services = [
  { title: 'Regular House Cleaning', description: 'A reliable reset for the rooms you live in most, on a schedule that suits you.', image: photos.kitchen, icon: Home },
  { title: 'Deep Cleaning', description: 'A meticulous top-to-bottom refresh for the details that everyday cleaning misses.', image: photos.detail, icon: Sparkles },
  { title: 'Move In / Move Out', description: 'Start fresh or leave a great impression with a complete, careful clean.', image: photos.hero, icon: Droplets },
  { title: 'Office & Commercial', description: 'Professional spaces that feel cared for, productive, and ready for business.', image: photos.office, icon: Target },
  { title: 'Kitchen & Bathroom', description: 'The high-touch surfaces and hard-working rooms, beautifully refreshed.', image: photos.detail, icon: ShieldCheck },
  { title: 'Rental & Airbnb', description: 'Consistent turnaround cleaning that keeps every stay feeling five-star.', image: photos.team, icon: CalendarDays },
];

const faqs = [
  { question: 'What cleaning services do you offer?', answer: 'We offer recurring home cleaning, deep cleaning, move-in and move-out cleans, office cleaning, short-term rental turnovers, and focused kitchen and bathroom refreshes.' },
  { question: 'Do I need to provide cleaning supplies?', answer: 'No. Our team arrives with professional-grade tools and products. If you prefer a specific product for your home, just let us know when you request a quote.' },
  { question: 'Can I schedule recurring cleaning?', answer: 'Yes. Weekly, every two weeks, and monthly visits are all available. Recurring visits are the easiest way to keep your space consistently fresh.' },
  { question: 'How can I request a quote?', answer: 'Tell us a little about your space in the quote form below. We will use those details to understand your needs and prepare the right next step.' },
  { question: 'Can I reschedule my booking?', answer: 'Of course. Share your preferred new date with our team as early as possible and we will do our best to accommodate it.' },
];

function Reveal({ children, delay = 0, direction = 'up', className = '' }: { children: ReactNode; delay?: number; direction?: 'up' | 'down' | 'left' | 'right'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal reveal-${direction} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7fafc] text-[#0c3f2e]">
      <header className="sticky top-0 z-50 border-b border-[#dfe8ee] bg-white">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-3" onClick={closeMobile} aria-label="ClearNest Cleaning home">
            <Logo />
            <span className="font-display text-[19px] font-extrabold tracking-[-0.04em] text-[#0c3f2e]">ClearNest<span className="text-[#2fa976]">.</span></span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {['Home', 'Services', 'About us', 'How it works', 'Reviews'].map((link) => <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] font-semibold text-[#617386] transition hover:text-[#2fa976]">{link}</a>)}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a href="tel:+18005550184" className="flex items-center gap-2 text-[13px] font-bold text-[#0c3f2e]"><Phone size={15} className="text-[#2fa976]" /> (800) 555-0184</a>
            <a href="#quote" className="button-primary px-5 py-3 text-[12px]">Get a free quote <ArrowRight size={14} /></a>
          </div>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="grid h-11 w-11 place-items-center rounded-xl border border-[#dfe8ee] text-[#0c3f2e] lg:hidden" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
        {mobileOpen && <div className="border-t border-[#e6edf2] bg-white px-5 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {['Home', 'Services', 'About us', 'How it works', 'Reviews'].map((link) => <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} onClick={closeMobile} className="border-b border-[#edf1f4] py-4 text-sm font-bold text-[#0c3f2e]">{link}</a>)}
            <a href="#quote" onClick={closeMobile} className="button-primary mt-4 justify-center">Get a free quote <ArrowRight size={15} /></a>
          </nav>
        </div>}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-[#0c3f2e] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-24">
            <div className="animate-rise">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#b9f4dc]"><span className="h-2 w-2 rounded-full bg-[#f0c75a]" /> Trusted cleaning professionals</div>
              <h1 className="max-w-[620px] font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.05em] text-white sm:text-[44px] lg:text-[50px]">Elevate your home<br />with <span className="text-[#f0c75a]">professional care.</span></h1>
              <p className="mt-7 max-w-[490px] text-[16px] leading-7 text-[#d3e9e6]">Say goodbye to dirt and clutter. Our professional cleaners bring a sparkling finish to your home, so you can enjoy a calmer, more comfortable space.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#quote" className="button-accent justify-center px-6 py-4">Book now <ArrowRight size={16} /></a>
                <a href="#services" className="hero-secondary justify-center px-6 py-4">Learn more</a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6 text-[12px] font-bold text-[#d3e9e6]">
                <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-[#2fa976]" /> Careful & trusted</span>
                <span className="flex items-center gap-2"><Clock3 size={17} className="text-[#2fa976]" /> Flexible scheduling</span>
              </div>
            </div>
            <div className="relative lg:pl-4">
              <div className="absolute -right-5 -top-6 h-28 w-28 rounded-full border border-[#f0c75a]/30 sm:-right-8 sm:-top-8" />
              <div className="absolute -bottom-7 -left-5 h-24 w-24 rounded-full bg-[#2fa976]/20" />
              <div className="relative overflow-hidden rounded-[28px] rounded-bl-[100px] border border-white/10 bg-[#0c3f2e] shadow-[0_24px_60px_rgba(1,36,35,0.26)]">
                <img src={photos.hero} alt="Professional cleaner wiping glass in a bright interior" className="aspect-[1.12] w-full object-cover object-center" fetchPriority="high" />
                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-[0_10px_30px_rgba(1,34,32,0.22)] sm:bottom-7 sm:left-7"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#2fa976] text-[#0c3f2e]"><Check size={19} strokeWidth={3} /></span><span><strong className="block text-sm text-[#0c3f2e]">A fresh start</strong><small className="text-[11px] text-[#75879a]">for every room</small></span></div>
              </div>
              <div className="absolute -right-3 top-8 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#0c3f2e] shadow-lg sm:flex"><span className="flex gap-0.5"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span><span className="text-[11px] font-extrabold">Feel-good cleaning</span></div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#dfe8ee] bg-[#f7fafc]" aria-label="Service highlights">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#dfe8ee] px-5 py-7 sm:px-8 lg:grid-cols-4 lg:px-10">
            {[['01', 'Thoughtful service', 'The details matter'], ['02', 'People you trust', 'Kind, careful, consistent'], ['03', 'Simple scheduling', 'Cleaning on your terms'], ['04', 'A better feeling', 'Come home to calm']].map(([number, title, text]) => <div key={number} className="flex gap-3 px-4 first:pl-0 last:pr-0 sm:px-7 lg:px-8"><span className="font-display text-xs font-extrabold text-[#2fa976]">{number}</span><div><strong className="block text-xs font-extrabold text-black sm:text-sm">{title}</strong><span className="mt-1 block text-[11px] leading-4 text-[#7b8b9a]">{text}</span></div></div>)}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal direction="left"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">What we do</p><h2 className="section-title mt-3">Professional cleaning<br className="hidden sm:block" /> for every space.</h2></div><p className="max-w-[330px] text-sm leading-6 text-[#68778a]">From a quick reset to a complete refresh, our services are designed around the way real homes and businesses work.</p></div></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(({ title, description, image, icon: Icon }, index) => <Reveal key={title} delay={(index % 3) * 80} direction={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up'} className="h-full"><article className="group h-full overflow-hidden rounded-[22px] border border-[#e0e9ef] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#2fa976]/40 hover:shadow-[0_16px_40px_rgba(12,63,46,0.1)]"><div className="relative overflow-hidden"><img src={image} alt={title} loading="lazy" className="aspect-[1.55] w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/95 text-[#2fa976] shadow-sm"><Icon size={18} /></span></div><div className="p-5"><h3 className="font-display text-[17px] font-extrabold text-black">{title}</h3><p className="mt-2 text-[13px] leading-5 text-[#718296]">{description}</p><a href="#quote" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#2fa976]">Learn more <ChevronRight size={14} className="transition group-hover:translate-x-1" /></a></div></article></Reveal>)}</div>
        </section>

        <section id="about-us" className="bg-[#e7f6ef]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10 lg:py-28">
            <Reveal direction="left" className="relative"><div className="absolute -left-5 -top-5 h-24 w-24 rounded-full border-[14px] border-white/80" /><img src={photos.team} alt="Professional cleaning team preparing for work" loading="lazy" className="relative aspect-[0.95] w-full rounded-[28px] rounded-tr-[90px] object-cover shadow-[0_20px_50px_rgba(12,63,46,0.15)]" /><div className="absolute -bottom-5 right-5 rounded-2xl bg-[#f0c75a] px-5 py-4 text-[#0c3f2e] shadow-lg"><strong className="block font-display text-2xl font-extrabold">Care</strong><span className="text-[11px] font-bold">in every clean</span></div></Reveal>
            <Reveal direction="right" delay={120}><div><p className="eyebrow">Why ClearNest</p><h2 className="section-title mt-3">We make clean feel<br /><span className="text-black">effortless.</span></h2><p className="mt-6 max-w-[500px] text-[15px] leading-7 text-[#68778a]">Your time is valuable. That is why we pair a high standard of cleaning with the kind of communication and reliability that makes booking feel easy.</p><div className="mt-8 grid gap-5 sm:grid-cols-2">{[['People first', 'Friendly professionals who treat your space with respect.'], ['Detail minded', 'A considered checklist for a clean you can feel.'], ['Flexible by design', 'One visit or a rhythm that keeps life moving.'], ['A lighter footprint', 'Thoughtful products and less unnecessary waste.']].map(([title, text]) => <div key={title} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#2fa976]"><Check size={14} strokeWidth={3} /></span><div><h3 className="text-sm font-extrabold text-black">{title}</h3><p className="mt-1 text-xs leading-5 text-[#718296]">{text}</p></div></div>)}</div><a href="#quote" className="button-primary mt-9 px-6 py-4">Meet your clean <ArrowRight size={15} /></a></div></Reveal>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28"><Reveal direction="down"><div className="text-center"><p className="eyebrow justify-center">How it works</p><h2 className="section-title mt-3">Clean spaces, made simple.</h2><p className="mx-auto mt-4 max-w-[450px] text-sm leading-6 text-[#68778a]">Three easy steps between you and a space that feels wonderfully reset.</p></div></Reveal><div className="relative mt-14 grid gap-9 md:grid-cols-3 md:gap-12">{([['01', 'Choose your service', 'Tell us what your space needs and we will point you in the right direction.', Home], ['02', 'Schedule your clean', 'Pick a date and time that fits your routine. We will take it from there.', CalendarDays], ['03', 'Enjoy the fresh feeling', 'Get back to the things you love while we handle the details.', Sparkles]] as [string, string, string, LucideIcon][]).map(([number, title, text, StepIcon], index) => { return <Reveal key={number} delay={index * 100} direction={index === 0 ? 'left' : index === 2 ? 'right' : 'up'}><div className="relative text-center"><div className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#e7f6ef] text-[#2fa976]"><StepIcon size={24} /><span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#f0c75a] text-[10px] font-extrabold text-[#0c3f2e]">{number}</span></div><h3 className="mt-5 font-display text-lg font-extrabold text-black">{title}</h3><p className="mx-auto mt-2 max-w-[250px] text-sm leading-6 text-[#718296]">{text}</p></div></Reveal> })}</div></section>

        <section id="reviews" className="bg-[#0c3f2e] text-white"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:px-10 lg:py-24"><Reveal direction="left"><div><p className="eyebrow text-[#f0c75a]">Kind words</p><h2 className="mt-3 max-w-[360px] font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-5xl">The best part is how it feels after.</h2><div className="mt-8 flex items-center gap-3"><span className="flex gap-1 text-[#f0c75a]"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></span><span className="text-xs font-bold text-[#b8cad9]">Sample feedback from ClearNest clients</span></div></div></Reveal><Reveal direction="right" delay={120}><div className="rounded-[24px] border border-white/10 bg-white/[0.07] p-7 sm:p-9"><div className="flex items-start justify-between"><span className="text-5xl leading-none text-[#2fa976]">“</span><span className="rounded-full bg-[#2fa976]/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#f0c75a]">Sample review</span></div><blockquote className="mt-3 max-w-[610px] font-display text-xl font-bold leading-8 text-white sm:text-2xl">The whole experience feels considered. The team is lovely, the booking is simple, and coming home to a clean space gives me my evening back.</blockquote><div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#e7f6ef] text-sm font-extrabold text-black">JM</div><div><p className="text-sm font-bold">Jordan M.</p><p className="text-xs text-[#a9bfce]">Sample customer feedback</p></div></div></div></Reveal></div></section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28"><Reveal direction="left"><div><p className="eyebrow">Questions, answered</p><h2 className="section-title mt-3">Good to know.</h2><p className="mt-5 max-w-[300px] text-sm leading-6 text-[#68778a]">Still curious? We are happy to help you find the right clean for your space.</p><a href="#quote" className="button-secondary mt-7 px-6 py-4 inline-flex">Ask a question <Mail size={15} /></a></div></Reveal><Reveal direction="right" delay={120}><div className="divide-y divide-[#dfe8ee] border-y border-[#dfe8ee]">{faqs.map((faq, index) => <div key={faq.question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-extrabold text-black" aria-expanded={openFaq === index}>{faq.question}<span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition ${openFaq === index ? 'rotate-180 bg-[#2fa976] text-white' : 'bg-[#e7f6ef] text-[#2fa976]'}`}><ChevronDown size={15} /></span></button>{openFaq === index && <p className="-mt-1 max-w-[620px] pb-5 pr-10 text-sm leading-6 text-[#718296]">{faq.answer}</p>}</div>)}</div></Reveal></section>

        <section id="quote" className="bg-[#e7f6ef]"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:py-24"><Reveal direction="left"><div><p className="eyebrow">Let’s get started</p><h2 className="section-title mt-3">Ready for a space<br />that feels <span className="text-black">lighter?</span></h2><p className="mt-5 max-w-[390px] text-sm leading-6 text-[#68778a]">Share a few details and we will help you choose the right service. This form is ready to connect to your preferred booking inbox.</p><div className="mt-8 flex items-center gap-3 text-sm font-bold text-[#0c3f2e]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#2fa976]"><Phone size={17} /></span><span>Prefer to talk? <a className="text-[#2fa976]" href="tel:+18005550184">(800) 555-0184</a></span></div></div></Reveal><Reveal direction="right" delay={120}><form onSubmit={handleSubmit} className="rounded-[24px] bg-white p-6 shadow-[0_18px_45px_rgba(12,63,46,0.1)] sm:p-8">{formSent ? <div className="flex min-h-[330px] flex-col items-center justify-center text-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-[#e7f6ef] text-[#0c3f2e]"><Check size={27} strokeWidth={3} /></span><h3 className="mt-5 font-display text-2xl font-extrabold text-black">Your request is ready.</h3><p className="mt-2 max-w-[300px] text-sm leading-6 text-[#718296]">This demo form has been validated. Connect it to your booking inbox to receive real quote requests.</p><button type="button" onClick={() => setFormSent(false)} className="mt-6 text-xs font-extrabold text-[#2fa976]">Submit another request</button></div> : <><div className="mb-6 flex items-center justify-between"><h3 className="font-display text-xl font-extrabold text-black">Request a free quote</h3><span className="rounded-full bg-[#e7f6ef] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0c3f2e]">No pressure</span></div><div className="grid gap-4 sm:grid-cols-2"><label className="field-label">Your name<input required name="name" placeholder="Jane Smith" className="field-input" /></label><label className="field-label">Email address<input required type="email" name="email" placeholder="jane@example.com" className="field-input" /></label><label className="field-label">Service you need<select required name="service" defaultValue="" className="field-input"><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label className="field-label">Preferred timing<input required name="timing" placeholder="e.g. weekday mornings" className="field-input" /></label></div><label className="field-label mt-4">Tell us about your space<textarea required name="message" placeholder="A few helpful details..." className="field-input min-h-[100px] resize-y" /></label><button className="button-primary mt-5 w-full justify-center py-4">Send quote request <ArrowRight size={15} /></button><p className="mt-3 text-center text-[11px] text-[#8a9aaa]">We only use these details to respond to your request.</p></>}</form></Reveal></div></section>
      </main>

      <footer className="bg-white"><div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10"><div className="grid gap-10 md:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]"><div><a href="#home" className="flex items-center gap-3"><Logo size={36} /><span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#0c3f2e]">ClearNest<span className="text-[#2fa976]">.</span></span></a><p className="mt-5 max-w-[250px] text-sm leading-6 text-[#718296]">A little more time for life. A whole lot more clean for your space.</p><div className="mt-6 flex gap-2"><a href="#home" aria-label="Instagram" className="social-link"><Instagram size={15} /></a><a href="#home" aria-label="Facebook" className="social-link"><Facebook size={15} /></a><a href="#home" aria-label="Youtube" className="social-link"><Youtube size={15} /></a></div></div><div><h3 className="footer-heading">Explore</h3><div className="footer-links"><a href="#services">Services</a><a href="#about-us">About us</a><a href="#how-it-works">How it works</a><a href="#reviews">Reviews</a></div></div><div><h3 className="footer-heading">Services</h3><div className="footer-links"><a href="#quote">Home cleaning</a><a href="#quote">Deep cleaning</a><a href="#quote">Office cleaning</a><a href="#quote">Rental cleaning</a></div></div><div><h3 className="footer-heading">Contact</h3><div className="footer-links"><a href="tel:+18005550184"><Phone size={14} /> (800) 555-0184</a><a href="mailto:hello@clearnest.example"><Mail size={14} /> hello@clearnest.example</a><span><Clock3 size={14} /> Mon–Fri, 8am–6pm</span></div></div></div><div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#e4ecf1] pt-6 text-[11px] text-[#8493a1] sm:flex-row"><span>© 2026 ClearNest Cleaning. Sample business content.</span><div className="flex gap-5"><a href="#home">Privacy</a><a href="#home">Terms</a></div></div></div></footer>
    </div>
  );
}

export default App;
