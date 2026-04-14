import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles, Rocket, Code2, Bot, ShieldCheck, ArrowRight,
  Layers3, Flame, ChevronDown, Menu, X, Zap, Globe,
  Palette, CheckCircle2, Trophy, Target, Clock,
  Users, Star, TrendingUp, Briefcase, Phone, MapPin,
  GitBranch, Package, Terminal,
} from 'lucide-react';
import './App.css';

/* ─── Types ───────────────────────────────────── */
interface FormData {
  name: string;
  email: string;
  role: string;
  portfolio: string;
  skills: string;
  message: string;
}

/* ─── Custom SVG Icons ────────────────────────── */
const GithubIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.32 6.84 9.66.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.56 1.41.21 2.46.11 2.72.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
  </svg>
);
const LinkedinIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM8.5 18.5H5.38V10h3.12v8.5ZM18.62 18.5H15.5v-4.13c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19v4.2H9.4V10h3v1.16h.04c.42-.79 1.44-1.62 2.97-1.62 3.17 0 3.76 2.09 3.76 4.8v4.16Z" />
  </svg>
);
const MailIconSVG = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" />
  </svg>
);

/* ─── Reveal Component (replaces hook-in-loop) ── */
function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cls = direction === 'left' ? 'reveal-left' : direction === 'right' ? 'reveal-right' : 'reveal';
    el.classList.add(cls);
    if (delay) el.style.transitionDelay = `${delay}ms`;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, direction]);
  return <div ref={ref} className={className}>{children}</div>;
}

/* ─── Counter Component ───────────────────────── */
function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const triggered = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered.current) {
        triggered.current = true;
        const dur = 1800;
        let startT = 0;
        const tick = (t: number) => {
          if (!startT) startT = t;
          const p = Math.min((t - startT) / dur, 1);
          setVal(Math.floor(p * end));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ─── Navbar ──────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'About',        href: '#about' },
    { label: 'What We Build',href: '#build' },
    { label: 'Roles',        href: '#roles' },
    { label: 'FAQ',          href: '#faq' },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${
      scrolled ? 'backdrop-blur-2xl bg-slate-950/90 border-b border-white/8 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 text-lg font-black tracking-tight text-white">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Layers3 className="w-4 h-4 text-white" />
          </div>
          PARTNERS
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {links.map(l => (
            <a key={l.href} href={l.href} className="hover:text-cyan-400 transition-colors duration-200">{l.label}</a>
          ))}
          <a href="#join" className="ml-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-bold hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200">
            Apply Now
          </a>
        </div>
        <button className="md:hidden p-2 text-slate-300 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/8 bg-slate-950/98 backdrop-blur-2xl px-5 py-5 flex flex-col gap-3">
          {links.map(l => (
            <a key={l.href} href={l.href} className="py-2 text-slate-300 hover:text-white font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#join" onClick={() => setOpen(false)} className="mt-2 py-3 text-center rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-bold">
            Apply Now
          </a>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero ────────────────────────────────────── */
function Hero({ onApply }: { onApply: (role?: string) => void }) {
  return (
    <section className="relative px-5 pt-20 pb-28 overflow-hidden">
      {/* Floating shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-16 right-[8%] w-72 h-72 rounded-full border border-cyan-500/10 animate-spin-slow opacity-40" />
        <div className="absolute top-24 right-[11%] w-40 h-40 rounded-full border border-violet-500/20 opacity-60" style={{ animation: 'spin-slow 15s linear infinite reverse' }} />
        <div className="absolute bottom-20 left-[5%] w-20 h-20 rounded-2xl border border-fuchsia-500/15 animate-float-a opacity-60" />
        <div className="absolute top-1/2 right-[3%] w-12 h-12 rounded-xl bg-cyan-400/8 animate-float-b-delay" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-sm font-medium mb-8 animate-badge-pulse">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Early team forming — limited spots
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
            Build something
            <span className="block text-gradient-anim mt-1">real. Together.</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-xl mb-10">
            I&apos;m <span className="text-white font-semibold">Vishal</span> — someone who&apos;s navigated different paths, learned by shipping, and kept going. PARTNERS is the team I always wanted to be part of: small, ambitious, and obsessed with turning ideas into products people actually use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onApply()}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-bold text-base hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-200"
            >
              Join the team <ArrowRight size={18} />
            </button>
            <a href="#about" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 font-semibold text-slate-200 hover:bg-white/10 hover:border-white/20 transition-all duration-200">
              Our story <ChevronDown size={18} />
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5 mt-10 text-sm text-slate-400">
            <div className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-400" /> No experience gatekeeping</div>
            <div className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-400" /> 100% remote</div>
            <div className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-400" /> Revenue share</div>
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-5">
          <div className="card-glow relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7">
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-cyan-400/12 blur-2xl" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/20 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="font-bold text-cyan-300">Vision</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              A lean, obsessed crew building products that matter — SaaS tools, AI apps, mobile experiences, and automation systems people actually pay for.
            </p>
          </div>
          <div className="card-glow relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/8 to-fuchsia-500/8 backdrop-blur-xl p-7">
            <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-orange-400/10 blur-2xl" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-400/15 border border-orange-400/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-400" />
              </div>
              <span className="font-bold text-orange-300">Mindset</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              No empty promises. No fake hustle culture. Just genuine ownership, consistency, and the satisfaction of shipping things that work.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {([
              { n: '6',    label: 'Open Roles',   color: 'text-cyan-400' },
              { n: '∞',    label: 'Room to grow', color: 'text-violet-400' },
              { n: '0→1',  label: 'We build it',  color: 'text-fuchsia-400' },
            ] as const).map(s => (
              <div key={s.label} className="rounded-2xl bg-white/4 border border-white/8 p-4 text-center">
                <div className={`text-2xl font-black ${s.color}`}>{s.n}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 text-xs animate-float-a">
        <span>scroll</span>
        <ChevronDown size={14} />
      </div>
    </section>
  );
}

/* ─── Stats Strip ─────────────────────────────── */
function StatsStrip() {
  return (
    <div className="border-y border-white/6 bg-white/3 backdrop-blur-sm py-10">
      <div className="max-w-4xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-8">
        {([
          { end: 6,   suffix: '',    label: 'Open Roles' },
          { end: 100, suffix: '%',   label: 'Remote & Async' },
          { end: 3,   suffix: '+',   label: 'Domains We Build In' },
          { end: 5,   suffix: ' min',label: 'Application Time' },
        ] as const).map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="text-center">
            <div className="text-4xl font-black text-white tabular-nums">
              <Counter end={s.end} suffix={s.suffix} />
            </div>
            <div className="text-slate-400 text-sm mt-1.5">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ─── About / Story ───────────────────────────── */
function AboutSection() {
  const journey = [
    { icon: Star,      color: 'text-yellow-400', bg: 'bg-yellow-400/10', title: 'Started exploring',  desc: 'Tried different paths — struggled, pivoted, kept learning through the noise.' },
    { icon: GitBranch, color: 'text-cyan-400',   bg: 'bg-cyan-400/10',   title: 'Built in isolation', desc: 'Shipped small projects alone, hit walls, and realised the right team changes everything.' },
    { icon: Zap,       color: 'text-violet-400', bg: 'bg-violet-400/10', title: 'Found the formula',  desc: "Skill + ownership + consistency. That's the only formula that actually works." },
    { icon: Rocket,    color: 'text-fuchsia-400',bg: 'bg-fuchsia-400/10',title: 'Building PARTNERS',  desc: 'A collective for people who want to create real things — not just talk about it.' },
  ];

  return (
    <section id="about" className="px-5 py-28">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 text-sm mb-5">
            <Users size={14} /> The story behind it
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">Why PARTNERS exists</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Most people have the talent. Very few have the team. This is built to close that gap.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <Reveal direction="left">
            <blockquote className="relative rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/8 to-violet-500/8 backdrop-blur-xl p-8 mb-8">
              <div className="absolute top-5 left-6 text-6xl leading-none text-cyan-400/30 font-serif">&ldquo;</div>
              <p className="text-white text-xl font-medium leading-relaxed pl-6 pr-2 pt-4">
                Every setback taught me something valuable — how to adapt, stay consistent, and keep building. I&apos;m done building alone.
              </p>
              <div className="mt-6 flex items-center gap-3 pl-6">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-sm font-black text-slate-950">V</div>
                <div>
                  <div className="text-white font-semibold text-sm">Vishal Tiwari</div>
                  <div className="text-slate-400 text-xs">Founder, PARTNERS</div>
                </div>
              </div>
            </blockquote>
            <p className="text-slate-300 leading-relaxed mb-4">
              PARTNERS isn&apos;t a startup in the traditional sense — it&apos;s a high-trust collaboration space. No corporate layers. No fake deadlines. Just real people solving real problems.
            </p>
            <p className="text-slate-400 leading-relaxed">
              If you&apos;ve ever felt like your skills are going to waste in tutorials — this is where you put them to work.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="flex flex-col gap-4">
              {journey.map((step, i) => (
                <div key={step.title} className="card-glow flex items-start gap-4 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5">
                  <div className={`shrink-0 w-10 h-10 rounded-xl ${step.bg} border border-white/8 flex items-center justify-center`}>
                    <step.icon className={`w-5 h-5 ${step.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-slate-500 font-mono">0{i + 1}</span>
                      <h4 className="font-bold text-white text-sm">{step.title}</h4>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── What We Build ───────────────────────────── */
function WhatWeBuild() {
  const projects = [
    {
      icon: Globe,
      title: 'Web & SaaS Products',
      desc: 'From landing pages to full-scale SaaS dashboards. We build complete products with solid architecture and real users in mind.',
      status: 'Active',
      statusColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
      stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL'],
      gradient: 'from-cyan-500/15 to-transparent',
      border: 'border-cyan-400/15',
      glow: 'bg-cyan-400/8',
    },
    {
      icon: Bot,
      title: 'AI Tools & Automation',
      desc: 'LLM-powered apps, intelligent workflows, and automation systems that save businesses real time and money.',
      status: 'Recruiting',
      statusColor: 'text-violet-300 bg-violet-400/10 border-violet-400/20',
      stack: ['Python', 'LangChain', 'OpenAI', 'n8n', 'FastAPI'],
      gradient: 'from-violet-500/15 to-transparent',
      border: 'border-violet-400/15',
      glow: 'bg-violet-400/8',
    },
    {
      icon: Package,
      title: 'Mobile & Cross-Platform',
      desc: 'Real apps on the App Store and Play Store. Not prototypes — shipped, maintained, and iterated products.',
      status: 'Planned',
      statusColor: 'text-orange-300 bg-orange-400/10 border-orange-400/20',
      stack: ['React Native', 'Expo', 'Firebase', 'TypeScript'],
      gradient: 'from-orange-500/10 to-transparent',
      border: 'border-orange-400/15',
      glow: 'bg-orange-400/6',
    },
  ];

  return (
    <section id="build" className="px-5 py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/15 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-400/20 text-fuchsia-300 text-sm mb-5">
            <Terminal size={14} /> What we ship
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">Things we actually build</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Every domain has a path from idea to revenue. Pick the one you&apos;re obsessed with.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className={`card-glow h-full relative overflow-hidden rounded-3xl border ${p.border} bg-gradient-to-br ${p.gradient} backdrop-blur-xl p-8`}>
                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full ${p.glow} blur-2xl`} />
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/6 border border-white/10 flex items-center justify-center">
                    <p.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${p.statusColor}`}>{p.status}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-slate-300 font-mono">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Open Roles ──────────────────────────────── */
function RolesSection({ onApply }: { onApply: (role: string) => void }) {
  const roles = [
    {
      icon: Code2,      color: 'text-cyan-400',   bg: 'bg-cyan-400/10',    border: 'border-cyan-400/20',
      title: 'Full Stack Developer',
      desc: "You love owning features end-to-end — from database schema to pixel-perfect UI. You're comfortable with ambiguity and can ship independently.",
      skills: ['React', 'Node.js', 'TypeScript', 'REST APIs', 'Databases'],
      value: 'Full Stack Developer',
    },
    {
      icon: Bot,        color: 'text-violet-400', bg: 'bg-violet-400/10',  border: 'border-violet-400/20',
      title: 'AI / Automation Builder',
      desc: 'You speak LLMs and pipelines. You turn prompts into production systems and make workflows that actually save people time.',
      skills: ['Python', 'LangChain', 'OpenAI API', 'n8n / Make', 'Prompt Engineering'],
      value: 'AI / Automation Builder',
    },
    {
      icon: Globe,      color: 'text-blue-400',   bg: 'bg-blue-400/10',    border: 'border-blue-400/20',
      title: 'Frontend Developer',
      desc: 'You care deeply about how things look and feel. You build interfaces that are fast, accessible, and a joy to use.',
      skills: ['React', 'Tailwind CSS', 'TypeScript', 'UI/UX basics', 'Performance'],
      value: 'Frontend Developer',
    },
    {
      icon: Package,    color: 'text-orange-400', bg: 'bg-orange-400/10',  border: 'border-orange-400/20',
      title: 'Mobile Developer',
      desc: 'You build apps people actually download and keep using. You know the nuances of both iOS and Android ecosystems.',
      skills: ['React Native', 'Expo', 'Firebase', 'App Store', 'State Management'],
      value: 'Mobile Developer',
    },
    {
      icon: Palette,    color: 'text-pink-400',   bg: 'bg-pink-400/10',    border: 'border-pink-400/20',
      title: 'UI / UX Designer',
      desc: 'You think in systems and user flows. You make products feel premium without making them complicated.',
      skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research', 'Motion'],
      value: 'UI/UX Designer',
    },
    {
      icon: ShieldCheck,color: 'text-emerald-400',bg: 'bg-emerald-400/10', border: 'border-emerald-400/20',
      title: 'QA Engineer',
      desc: "You're the last line of defence. You catch what others miss and make sure every release is something the team is proud of.",
      skills: ['Manual Testing', 'Playwright / Cypress', 'Bug Reporting', 'CI/CD', 'API Testing'],
      value: 'QA / Tester',
    },
  ];

  return (
    <section id="roles" className="px-5 py-28">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-sm mb-5">
            <Briefcase size={14} /> Open positions
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">Find your role</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We don&apos;t care about your résumé. We care about what you&apos;ve built and what you&apos;re hungry to build next.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={Math.floor(i / 2) * 80 + (i % 2) * 60}>
              <div className={`card-glow flex flex-col h-full relative overflow-hidden rounded-3xl border ${r.border} bg-white/4 backdrop-blur-xl p-7`}>
                <div className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${r.bg} blur-2xl opacity-60`} />
                <div className={`w-12 h-12 rounded-2xl ${r.bg} border ${r.border} flex items-center justify-center mb-5`}>
                  <r.icon className={`w-6 h-6 ${r.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{r.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{r.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {r.skills.map(s => (
                    <span key={s} className={`px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs ${r.color} font-medium`}>{s}</span>
                  ))}
                </div>
                <button
                  onClick={() => onApply(r.value)}
                  className={`w-full py-3 rounded-xl border ${r.border} ${r.bg} ${r.color} text-sm font-bold hover:opacity-80 transition-opacity`}
                >
                  Apply as {r.title.split(' ')[0]} →
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ────────────────────────────── */
function HowItWorks() {
  const steps = [
    { icon: Target,  color: 'text-cyan-400',    bg: 'bg-cyan-400/10',    border: 'border-cyan-400/20',    title: 'Fill out the form',       desc: '5 minutes. Tell us about yourself, your skills, and what drives you. No fluff required.' },
    { icon: Users,   color: 'text-violet-400',  bg: 'bg-violet-400/10',  border: 'border-violet-400/20',  title: 'Quick intro call',         desc: "We'll have a 20-minute no-pressure chat to see if there's a fit. You'll hear back within 3–5 days." },
    { icon: Rocket,  color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10', border: 'border-fuchsia-400/20', title: 'Pick a project & ship it', desc: 'Jump on a real project, contribute your skills, and grow alongside the rest of the team.' },
  ];

  return (
    <section className="px-5 py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-400/20 text-orange-300 text-sm mb-5">
            <Zap size={14} /> Simple process
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">How it works</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">Three steps from stranger to teammate.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 150} className="text-center flex flex-col items-center">
              <div className={`relative w-20 h-20 rounded-2xl ${s.bg} border ${s.border} flex items-center justify-center mb-6 z-10`}>
                <s.icon className={`w-8 h-8 ${s.color}`} />
                <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-950 border ${s.border} flex items-center justify-center`}>
                  <span className={`text-xs font-black font-mono ${s.color}`}>{i + 1}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Benefits ────────────────────────────────── */
function Benefits() {
  const perks = [
    { icon: Trophy,      color: 'text-yellow-400', bg: 'bg-yellow-400/10', title: 'Real portfolio pieces',  desc: 'Ship live products that you can show off. Not another to-do app — real software with users.' },
    { icon: TrendingUp,  color: 'text-emerald-400',bg: 'bg-emerald-400/10',title: 'Revenue share',          desc: 'If a product makes money, you share in it. Transparent profit-sharing from day one.' },
    { icon: Clock,       color: 'text-cyan-400',   bg: 'bg-cyan-400/10',   title: 'Async & flexible',       desc: 'Work at your own pace from anywhere. We respect your time and expect you to respect the work.' },
    { icon: Star,        color: 'text-violet-400', bg: 'bg-violet-400/10', title: 'Direct mentorship',      desc: 'Get real feedback from Vishal — not a Notion doc. Grow your skills on live problems.' },
    { icon: Sparkles,    color: 'text-fuchsia-400',bg: 'bg-fuchsia-400/10',title: 'Early-team advantage',   desc: 'Joining early means more ownership, more influence, and more upside as the team grows.' },
    { icon: Flame,       color: 'text-orange-400', bg: 'bg-orange-400/10', title: 'Learn by shipping',      desc: "The fastest way to grow as a developer is to ship real things. That's all we do here." },
  ];

  return (
    <section className="px-5 py-28">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-sm mb-5">
            <CheckCircle2 size={14} /> What you get
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">Why join PARTNERS?</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Beyond building cool things, here&apos;s what being part of this team actually gives you.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={Math.floor(i / 3) * 80 + (i % 3) * 60}>
              <div className="card-glow h-full rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-6">
                <div className={`w-11 h-11 rounded-xl ${p.bg} border border-white/8 flex items-center justify-center mb-4`}>
                  <p.icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Tech Ticker ─────────────────────────────── */
function TechTicker() {
  const items = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI',
    'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Firebase', 'LangChain',
    'OpenAI API', 'React Native', 'Figma', 'n8n', 'Docker', 'Vercel',
    'Expo', 'Playwright', 'Prisma',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="py-10 border-y border-white/6 overflow-hidden">
      <div className="ticker-wrap">
        <div className="ticker-track animate-ticker">
          {doubled.map((item, i) => (
            <div key={i} className="inline-flex items-center gap-3 mx-6 text-slate-400 text-sm font-medium whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/50" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── FAQ ─────────────────────────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border overflow-hidden transition-colors duration-200 ${open ? 'border-cyan-400/25 bg-cyan-400/4' : 'border-white/8 bg-white/3'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 p-6 text-left">
        <span className="font-semibold text-white text-sm md:text-base">{q}</span>
        <ChevronDown className={`shrink-0 w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-white/6 pt-4">{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const items = [
    { q: 'Is this a paid position?',                   a: "Not upfront — PARTNERS is an equity/revenue-share arrangement. If a product we build generates revenue, you share in it proportionally based on your contribution. Think of it as co-founding a product rather than taking a job." },
    { q: 'How much time do I need to commit?',         a: "We're async-first. A genuine commitment of 5–15 hours per week is enough to make meaningful progress. We don't do crunch culture — consistency beats intensity." },
    { q: 'Do I need professional experience?',         a: "No. We care far more about what you've built (even personal projects) than where you've worked. If you can show us something real — a GitHub repo, a deployed app, a design — you're in the running." },
    { q: 'What happens after I apply?',               a: "You'll receive a confirmation email. If there's a potential fit, Vishal will reach out within 3–5 days to schedule a short 20-minute intro call. After that, you'll get a clear decision — no ghosting." },
    { q: 'Is this for students or freshers?',          a: "Absolutely. Some of the best builders are self-taught or just starting out. If you have the drive and some foundational skills, this is a fantastic environment to grow fast." },
    { q: "What if I don't know every skill listed?",   a: "That's fine. The skills listed are ideals, not hard requirements. Apply for the role that closest matches what you do and tell us honestly where you are. We value honesty and growth mindset over a checklist." },
  ];

  return (
    <section id="faq" className="px-5 py-28">
      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-700/50 border border-white/10 text-slate-300 text-sm mb-5">
            Common questions
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">FAQ</h2>
          <p className="text-slate-400 text-lg">Everything you want to know before applying.</p>
        </Reveal>
        <div className="space-y-3">
          {items.map(item => <FAQItem key={item.q} {...item} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── Apply Form ──────────────────────────────── */
function ApplySection({ selectedRole, onRoleConsumed }: { selectedRole: string; onRoleConsumed: () => void }) {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', role: 'Full Stack Developer',
    portfolio: '', skills: '', message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (selectedRole) {
      setForm(f => ({ ...f, role: selectedRole }));
      onRoleConsumed();
    }
  }, [selectedRole, onRoleConsumed]);

  const [honeypot, setHoneypot] = useState('');

  const set = (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot check — bots fill hidden fields, humans don't
    if (honeypot) return;
    setSubmitting(true);
    setStatus('idle');
    const trimmed = {
      name:      form.name.trim(),
      email:     form.email.trim().toLowerCase(),
      role:      form.role,
      portfolio: form.portfolio.trim(),
      skills:    form.skills.trim(),
      message:   form.message.trim(),
    };
    try {
      const res = await fetch('https://formspree.io/f/xeepyzjj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(trimmed),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm({ name: '', email: '', role: 'Full Stack Developer', portfolio: '', skills: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = 'w-full rounded-2xl bg-slate-900/80 border border-white/8 text-white placeholder-slate-500 p-4 outline-none focus:border-cyan-400/60 focus:bg-slate-900 transition-all duration-200 text-sm';

  return (
    <section id="join" className="px-5 py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent pointer-events-none" />
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-sm mb-5 animate-badge-pulse">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Applications open
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5">Apply to PARTNERS</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Takes 5 minutes. No CV needed. Just be honest about who you are and what you want to build.
          </p>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/4 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-cyan-400/6 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-violet-400/6 blur-3xl pointer-events-none" />

            {status === 'success' ? (
              <div className="py-12 text-center relative">
                <div className="w-16 h-16 rounded-full bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">You&apos;re in the queue!</h3>
                <p className="text-slate-400 leading-relaxed max-w-sm mx-auto">
                  Application received. Vishal will review it personally and reach out within 3–5 days if there&apos;s a fit.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition text-sm"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative space-y-4">
                {/* Honeypot — hidden from real users, filled by bots */}
                <input
                  type="text" name="_gotcha" value={honeypot}
                  onChange={e => setHoneypot(e.target.value)}
                  tabIndex={-1} aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text"  placeholder="Your full name"     required maxLength={100} value={form.name}  onChange={set('name')}  className={inputCls} />
                  <input type="email" placeholder="Your email address" required maxLength={254} value={form.email} onChange={set('email')} className={inputCls} />
                </div>
                <select value={form.role} onChange={set('role')} className={inputCls}>
                  <option>Full Stack Developer</option>
                  <option>AI / Automation Builder</option>
                  <option>Frontend Developer</option>
                  <option>Mobile Developer</option>
                  <option>UI/UX Designer</option>
                  <option>QA / Tester</option>
                </select>
                <input type="url"  placeholder="GitHub / Portfolio URL (optional)" maxLength={500} value={form.portfolio} onChange={set('portfolio')} className={inputCls} />
                <input type="text" placeholder="Top 3–5 skills (e.g. React, TypeScript, Node.js)" maxLength={200} value={form.skills} onChange={set('skills')} className={inputCls} />
                <textarea
                  rows={5} required maxLength={2000} value={form.message}
                  placeholder="Tell us: what drives you? What have you built? What do you want to build here?"
                  onChange={set('message')} className={`${inputCls} resize-none`}
                />
                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center py-2">Something went wrong. Please try again or email us directly.</p>
                )}
                <button
                  type="submit" disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-black text-base hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Submitting...
                    </span>
                  ) : 'Submit Application →'}
                </button>
                <p className="text-slate-500 text-xs text-center pt-1">
                  By applying, you&apos;re not committing to anything. We&apos;ll have a conversation first.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-white/6 bg-slate-950/80 backdrop-blur-sm px-5 py-14">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-center gap-2.5 text-xl font-black text-white mb-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
              <Layers3 className="w-3.5 h-3.5 text-white" />
            </div>
            PARTNERS
          </div>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            A small, ambitious team building products that people actually use. Remote, async, and driven.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="https://github.com/vishal8291" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/vishal-tiwari-158a5216b" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href="mailto:vishaltiwari101999@gmail.com" className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition">
              <MailIconSVG />
            </a>
          </div>
        </div>

        <div>
          <p className="font-semibold text-white text-sm mb-4">Navigate</p>
          <div className="flex flex-col gap-2.5 text-slate-400 text-sm">
            {[
              { label: 'About Vishal',   href: '#about' },
              { label: 'What We Build',  href: '#build' },
              { label: 'Open Roles',     href: '#roles' },
              { label: 'FAQ',            href: '#faq' },
              { label: 'Apply Now',      href: '#join' },
            ].map(l => (
              <a key={l.href} href={l.href} className="hover:text-cyan-400 transition-colors w-fit">{l.label}</a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-semibold text-white text-sm mb-4">Contact</p>
          <div className="space-y-3 text-slate-400 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={14} className="shrink-0 mt-0.5 text-cyan-400" />
              <span>A-1 Green View, Ground Floor, Borivali West, Mumbai — 400092</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={14} className="shrink-0 text-cyan-400" />
              <a href="tel:+918291569470" className="hover:text-white transition">+91 82915 69470</a>
            </div>
            <div className="flex items-center gap-3">
              <MailIconSVG className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
              <a href="mailto:vishaltiwari101999@gmail.com" className="hover:text-white transition">vishaltiwari101999@gmail.com</a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
        <span>© 2025 PARTNERS. All rights reserved.</span>
        <span className="flex items-center gap-1.5">
          Made with &#10084;&#65039; by Vishal in Mumbai
        </span>
      </div>
    </footer>
  );
}

/* ─── App Root ────────────────────────────────── */
export default function App() {
  const [selectedRole, setSelectedRole] = useState('');

  const handleApply = (role?: string) => {
    if (role) setSelectedRole(role);
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Global background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-cyan-500/8 blur-[140px] animate-pulse-orb" />
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] rounded-full bg-violet-500/8 blur-[140px] animate-pulse-orb-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-fuchsia-500/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Navbar />
      <Hero onApply={handleApply} />
      <StatsStrip />
      <AboutSection />
      <TechTicker />
      <WhatWeBuild />
      <RolesSection onApply={handleApply} />
      <HowItWorks />
      <Benefits />
      <FAQ />
      <ApplySection selectedRole={selectedRole} onRoleConsumed={() => setSelectedRole('')} />
      <Footer />
    </div>
  );
}
