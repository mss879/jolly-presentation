"use client";

import { motion } from "motion/react";
import {
  SearchX, Inbox, Gem, ShieldCheck, MousePointerClick, TrendingUp,
  Gauge, Database, Bot, Heart, Building2, Briefcase, ShoppingCart,
  CalendarHeart, MessageCircle, Clock, RefreshCw, PhoneCall, LayoutDashboard,
  Wallet, CalendarClock, HardDrive, Home, Info, ConciergeBell, IceCreamCone,
  Images, Store, Star, FileText, Mail, HelpCircle, ShoppingBag, Zap, CheckCircle2,
  ClipboardList, MapPin, Code2, BookOpen,
} from "lucide-react";
import {
  Stage, Reveal, Eyebrow, H1, H2, H3, Lead, Cap, Body, Card, Chip, Pill,
  IconBadge, Bar, Counter, JollyMark, ArcLogo,
} from "./ui";

type P = { index: number; total: number };

/* 1 — HERO */
function Hero({ index, total }: P) {
  return (
    <Stage index={index} total={total} variant="hero" band sparkles>
      <Reveal i={0}><Eyebrow>Website Redesign &amp; Digital Growth Proposal</Eyebrow></Reveal>
      <Reveal i={1}><H1 className="mt-6 text-[72px] leading-[1.05]">A premium platform<br />for a premium brand.</H1></Reveal>
      <Reveal i={2}><Lead className="mt-7">A website &amp; digital growth proposal for Jolly&apos;s Creamery.</Lead></Reveal>
      <Reveal i={3}>
        <div className="mt-11 flex items-center gap-4">
          <Cap>Prepared by</Cap>
          <ArcLogo className="h-[38px]" />
          <Cap>· June 2026</Cap>
        </div>
      </Reveal>
      <Reveal i={2} className="absolute right-[72px] top-[48px]">
        <JollyMark style={{ width: 130, height: 190, backgroundColor: "var(--color-ink)" }} />
      </Reveal>
    </Stage>
  );
}

/* 2 — OPPORTUNITY */
function Opportunity({ index, total }: P) {
  const items = [
    { icon: SearchX, tint: "violet" as const, animate: "shake" as const, t: "Invisible on Google", d: "Clients searching for premium ice-cream catering can't find you." },
    { icon: Inbox, tint: "mint" as const, animate: "float" as const, t: "Leads slip away", d: "No forms, no capture — inquiries are lost or scattered." },
    { icon: Gem, tint: "peach" as const, animate: "pulse" as const, t: "Doesn't feel premium", d: "The experience online doesn't match the experience in person." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>The opportunity</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 max-w-[20ch]">Your brand is premium.<br />Your website should be too.</H2></Reveal>
      <Reveal i={2}><Lead className="mt-6">A trusted name at weddings, corporate events and hotels — but the site isn&apos;t working as hard as you are.</Lead></Reveal>
      <div className="mt-12 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.t} tint={it.tint} i={i}>
            <IconBadge icon={it.icon} tint={it.tint} animate={it.animate} />
            <H3 className="mt-5 text-[30px]">{it.t}</H3>
            <Cap className="mt-auto pt-3 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 3 — GOALS */
function Goals({ index, total }: P) {
  const items = [
    { n: "01", icon: ShieldCheck, animate: "pulse" as const, t: "Build trust", d: "With corporate clients, event planners, hotels and franchise investors." },
    { n: "02", icon: MousePointerClick, animate: "click" as const, t: "Capture leads", d: "Qualified inquiries through contact, order and franchise forms." },
    { n: "03", icon: TrendingUp, animate: "float" as const, t: "Get found", d: "Rank on Google with SEO structure, schema and the right keywords." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Where we&apos;re headed</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 mb-2">Three goals for the new site.</H2></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.n} i={i}>
            <div className="flex items-center justify-between">
              <span className="font-display text-[30px] font-semibold text-plum">{it.n}</span>
              <IconBadge icon={it.icon} animate={it.animate} />
            </div>
            <H3 className="mt-5">{it.t}</H3>
            <Cap className="mt-auto pt-3.5 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 4 — THE SYSTEM */
function System({ index, total }: P) {
  const items = [
    { icon: Gauge, animate: "gauge" as const, t: "Premium Next.js site", d: "Fast, elegant, mobile-first — engineered to convert and to rank." },
    { icon: Database, animate: "pulse" as const, t: "Supabase lead engine", d: "Custom forms feed one secure backend you fully control." },
    { icon: Bot, animate: "float" as const, t: "AI CRM agent", d: "Qualifies every visitor and hands sales a list of warm leads." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>The solution</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 mb-2 max-w-[22ch]">More than a website —<br />a growth system.</H2></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.t} i={i}>
            <IconBadge icon={it.icon} animate={it.animate} />
            <H3 className="mt-5">{it.t}</H3>
            <Cap className="mt-auto pt-3 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 5 — WEBSITE PAGES */
function Pages({ index, total }: P) {
  const chips = [
    { i: Home, l: "Home" }, { i: Info, l: "About" }, { i: ConciergeBell, l: "Services" }, { i: IceCreamCone, l: "Flavours" },
    { i: Images, l: "Gallery" }, { i: Store, l: "Franchise" }, { i: Star, l: "Testimonials" }, { i: FileText, l: "Blog" },
    { i: Mail, l: "Contact" }, { i: HelpCircle, l: "FAQ" }, { i: ShoppingBag, l: "Order system" }, { i: MessageCircle, l: "WhatsApp" },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>The website</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6">Every page, built to convert.</H2></Reveal>
      <div className="mt-10 grid grid-cols-4 gap-4">
        {chips.map((c, i) => (
          <Reveal key={c.l} i={2 + i * 0.4} className="h-full"><Chip icon={c.i}>{c.l}</Chip></Reveal>
        ))}
      </div>
      <Reveal i={8}>
        <Lead className="mt-9 text-[21px]">
          Every page drives one clear action — <span className="text-plum">book an event</span>, place an order, or explore the franchise.
        </Lead>
      </Reveal>
    </Stage>
  );
}

/* 6 — PERFORMANCE */
function Performance({ index, total }: P) {
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Performance &amp; SEO</Eyebrow></Reveal>
      <Reveal i={1}>
        <div className="mt-6 flex items-center gap-4">
          <IconBadge icon={Gauge} animate="gauge" />
          <H2 className="max-w-[22ch] text-[56px]">Built on Next.js — engineered to be found.</H2>
        </div>
      </Reveal>
      <Reveal i={2}><Lead className="mt-4 text-[20px]">Speed is the #1 driver of Google rankings <em>and</em> conversions.</Lead></Reveal>
      <Reveal i={3}>
        <div className="mt-9 max-w-[880px]">
          <Bar label="Typical template site" value={64} muted />
          <Bar label="Your Next.js site" value={98} accent />
          <Cap className="mt-1.5">Google PageSpeed performance score — mobile (0–100). Higher ranks better.</Cap>
        </div>
      </Reveal>
      <Reveal i={4}>
        <div className="mt-7 flex items-center gap-2.5">
          <motion.span
            animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="text-plum inline-block"
          >
            <Zap size={24} fill="currentColor" />
          </motion.span>
          <Body>
            <span className="text-[24px] font-bold text-plum"><Counter to={53} />%</span> of mobile visitors leave a site that takes over 3 seconds to load. <span className="text-[15px] text-ink2">— Google</span>
          </Body>
        </div>
      </Reveal>
    </Stage>
  );
}

/* 7 — SEO / KEYWORDS */
function SEO({ index, total }: P) {
  const items = [
    { icon: Heart, tint: "violet" as const, animate: "pulse" as const, t: "Events & weddings", k: "ice cream cart for weddings · luxury ice cream cart Colombo" },
    { icon: Building2, tint: "mint" as const, animate: "bounce" as const, t: "Corporate & hotels", k: "ice cream supplier for hotels · corporate dessert catering" },
    { icon: Briefcase, tint: "peach" as const, animate: "float" as const, t: "Franchise", k: "ice cream franchise Sri Lanka · dessert business investment" },
    { icon: ShoppingCart, tint: "violet" as const, animate: "shake" as const, t: "Orders", k: "order premium ice cream · bulk ice cream orders Colombo" },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Get found</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6">Reach the right people, on purpose.</H2></Reveal>
      <div className="mt-9 grid grid-cols-4 gap-7">
        {items.map((it, i) => (
          <Card key={it.t} tint={it.tint} i={i}>
            <IconBadge icon={it.icon} tint={it.tint} animate={it.animate} />
            <H3 className="mt-4 text-[24px]">{it.t}</H3>
            <Cap className="mt-auto pt-3.5 text-[16px] leading-[1.6]">{it.k}</Cap>
          </Card>
        ))}
      </div>
      <Reveal i={6}>
        <Lead className="mt-8 text-[19px]">
          Backed by <span className="text-plum">schema markup</span>, local SEO, Search Console, sitemaps and clean structure — from day one.
        </Lead>
      </Reveal>
    </Stage>
  );
}

/* 7.1 — TECHNICAL SEO */
function TechnicalSEO({ index, total }: P) {
  const items = [
    { icon: Code2, tint: "violet" as const, animate: "pulse" as const, t: "Schema & Metadata", d: "JSON-LD structured data (Local Business, FAQ, Service & Franchise Schema) to claim rich snippets in Google search." },
    { icon: Zap, tint: "mint" as const, animate: "gauge" as const, t: "PageSpeed & Core Web Vitals", d: "Next.js server-side rendering + optimized images ensure instant loads, direct Google ranking boosts, and lower bounce rates." },
    { icon: MapPin, tint: "peach" as const, animate: "float" as const, t: "Local Search Optimization", d: "Google Maps, local citations, and structured landing pages optimized specifically for Colombo and regional Sri Lanka searches." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Technical SEO</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 mb-2">Built for Google algorithms. Optimized for speed.</H2></Reveal>
      <Reveal i={2}><Lead className="mt-5">We weave schema markup and search metrics directly into the codebase, not as an afterthought.</Lead></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.t} tint={it.tint} i={i}>
            <IconBadge icon={it.icon} tint={it.tint} animate={it.animate} />
            <H3 className="mt-5 text-[28px] leading-[1.2]">{it.t}</H3>
            <Cap className="mt-auto pt-3 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 7.2 — SEO CONTENT ENGINE */
function InboundSEO({ index, total }: P) {
  const topics = [
    "Best dessert ideas for corporate events in Sri Lanka",
    "Why live ice cream carts are perfect for weddings",
    "How hotels & cafés can partner with Jolly's Creamery",
    "Popular ice cream flavours for events in Colombo",
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Inbound Engine</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6">Targeting high-intent search terms.</H2></Reveal>
      <div className="mt-10 grid grid-cols-2 gap-12 items-center">
        <Card i={2} className="p-8">
          <div className="flex items-center gap-3.5 mb-6">
            <IconBadge icon={BookOpen} tint="violet" animate="float" />
            <H3 className="text-[26px]">SEO Blog &amp; Content Strategy</H3>
          </div>
          <div className="space-y-4">
            {topics.map((t, idx) => (
              <div key={idx} className="flex items-start gap-3 text-[18px]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/10 text-[13px] font-bold text-plum mt-0.5">{idx + 1}</span>
                <span className="text-ink">{t}</span>
              </div>
            ))}
          </div>
        </Card>
        <div>
          <Reveal i={3}><H3>Capturing Organic Search traffic</H3></Reveal>
          <Reveal i={4}><Lead className="mt-4 text-[20px]">We publish educational blog topics to pull customers searching for event ideas, dessert catering, and investment options.</Lead></Reveal>
          <Reveal i={5}>
            <div className="mt-6 flex items-start gap-3.5">
              <CheckCircle2 size={24} className="text-plum shrink-0 mt-1" />
              <Body className="text-[19px]">FAQ content sections with structured schema markup, boosting chances to rank in Google PAA (People Also Ask).</Body>
            </div>
          </Reveal>
        </div>
      </div>
    </Stage>
  );
}

/* 8 — CAPTURE LEADS */
function Forms({ index, total }: P) {
  const items = [
    { icon: CalendarHeart, animate: "pulse" as const, t: "Event & order form", d: "Flavours, date, guest count, delivery — captured in one go." },
    { icon: Briefcase, animate: "float" as const, t: "Franchise inquiry", d: "Budget, location and background — pre-qualified investors only." },
    { icon: MessageCircle, animate: "click" as const, t: "Contact & WhatsApp", d: "Inquiry type routed instantly to the right place." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Custom forms</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6">Turn visitors into qualified leads.</H2></Reveal>
      <Reveal i={2}><Lead className="mt-5">Tailored forms ask the right questions up front — so every lead arrives sales-ready.</Lead></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.t} i={i}>
            <IconBadge icon={it.icon} animate={it.animate} />
            <H3 className="mt-5 text-[26px]">{it.t}</H3>
            <Cap className="mt-auto pt-3 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
      <Reveal i={6}>
        <div className="mt-8 flex items-center gap-2.5">
          <ClipboardList size={20} className="text-ink2" />
          <Cap className="text-[17px]">Every submission stored, sorted and searchable in your Supabase backend.</Cap>
        </div>
      </Reveal>
    </Stage>
  );
}

/* 9 — AI AGENT */
function AIAgent({ index, total }: P) {
  const items = [
    { icon: Clock, animate: "spin-slow" as const, n: "24/7", d: "Qualifies every visitor automatically" },
    { icon: RefreshCw, animate: "rotate" as const, n: "→ CRM", d: "Hands sales a ready list of interested customers" },
    { icon: PhoneCall, animate: "shake" as const, n: "Close", d: "Calls start warm — and close faster" },
  ];
  return (
    <Stage index={index} total={total} variant="feature">
      <Reveal i={0}><Eyebrow>The difference</Eyebrow></Reveal>
      <Reveal i={1}>
        <div className="mt-6 flex items-center gap-5">
          <motion.span
            className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-violet text-white"
            animate={{ scale: [1, 1.06, 1], boxShadow: ["0 0 0 0 rgba(155,47,214,0.35)", "0 0 0 14px rgba(155,47,214,0)", "0 0 0 0 rgba(155,47,214,0)"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Bot size={38} strokeWidth={1.7} />
          </motion.span>
          <H1 className="text-[68px] leading-[1.02]">An AI agent that<br />never sleeps.</H1>
        </div>
      </Reveal>
      <Reveal i={2}><Lead className="mt-6 text-[23px]">It chats with every visitor, answers questions and qualifies leads — 24/7 — then syncs them straight to your CRM.</Lead></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {items.map((it, i) => (
          <Card key={it.n} i={i}>
            <div className="flex items-center gap-3">
              <IconBadge icon={it.icon} animate={it.animate} />
              <span className="font-display text-[26px] font-semibold text-plum">{it.n}</span>
            </div>
            <Body className="mt-auto pt-4 text-[20px]">{it.d}</Body>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 9.5 — AI AGENT CAPABILITIES */
function AIAgentCapabilities({ index, total }: P) {
  const capabilities = [
    {
      icon: MessageCircle,
      tint: "violet" as const,
      animate: "pulse" as const,
      t: "Smart Customer Support",
      d: "Handles first-line support questions about bookings, ice-cream flavors, and events 24/7, reducing team support load by up to 70%."
    },
    {
      icon: Database,
      tint: "mint" as const,
      animate: "float" as const,
      t: "RAG Knowledge Base",
      d: "Trained on your brand details, FAQ docs, menus, and price sheets to pull 100% accurate info instantly."
    },
    {
      icon: Zap,
      tint: "peach" as const,
      animate: "click" as const,
      t: "Autonomous Workflows",
      d: "Can trigger real-time actions like sending services info emails directly to customers, or updating lead profiles in your CRM."
    }
  ];

  return (
    <Stage index={index} total={total} variant="feature">
      <Reveal i={0}><Eyebrow>Agent Capabilities</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 mb-2">Trained on your brand. Built to take action.</H2></Reveal>
      <Reveal i={2}><Lead className="mt-5">More than a chatbot. It integrates with your files and tools to run workflows autonomously.</Lead></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {capabilities.map((it, i) => (
          <Card key={it.t} tint={it.tint} i={i}>
            <IconBadge icon={it.icon} tint={it.tint} animate={it.animate} />
            <H3 className="mt-5 text-[28px] leading-[1.2]">{it.t}</H3>
            <Cap className="mt-auto pt-3 text-[17px]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 10 — DASHBOARD */
function Dashboard({ index, total }: P) {
  const rows = [
    { n: "Nimasha P.", t: "Wedding cart", k: "new" as const, label: "New" },
    { n: "Hilton Colombo", t: "Corporate", k: "contacted" as const, label: "Contacted" },
    { n: "R. Fernando", t: "Franchise", k: "done" as const, label: "Completed" },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Your backend</Eyebrow></Reveal>
      <Reveal i={1}>
        <div className="mt-6 flex items-center gap-4">
          <IconBadge icon={LayoutDashboard} animate="float" />
          <H2>One dashboard for every inquiry.</H2>
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 items-center gap-12">
        <Card i={2} className="px-8 py-7">
          <table className="w-full border-collapse text-[18px]">
            <thead>
              <tr>
                {["Lead", "Type", "Status"].map((h) => (
                  <th key={h} className="border-b border-line pb-3.5 text-left text-[14px] font-semibold uppercase tracking-[0.06em] text-ink2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.n}>
                  <td className={`py-[18px] text-ink ${i < rows.length - 1 ? "border-b border-line" : ""}`}>{r.n}</td>
                  <td className={`py-[18px] text-ink ${i < rows.length - 1 ? "border-b border-line" : ""}`}>{r.t}</td>
                  <td className={`py-[18px] ${i < rows.length - 1 ? "border-b border-line" : ""}`}><Pill kind={r.k}>{r.label}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div>
          <Reveal i={3}><H3>Contact · Franchise · Orders</H3></Reveal>
          <Reveal i={4}><Lead className="mt-4 text-[20px]">Filter, search and update status — new, contacted, completed — then export anytime.</Lead></Reveal>
          <Reveal i={5}><Body className="mt-6 font-semibold">Not a brochure. <span className="text-plum">A lead machine.</span></Body></Reveal>
        </div>
      </div>
    </Stage>
  );
}

/* 11 — INCLUDED */
function Included({ index, total }: P) {
  const items = [
    "Premium Next.js website — 10+ pages",
    "Supabase backend & admin dashboard",
    "Custom forms — order, franchise, contact",
    "AI agent connected to your CRM",
    "Full SEO + schema + local optimisation",
    "WhatsApp integration",
    "Google Analytics + Search Console",
    "Mobile-first, premium design",
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Scope</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6 mb-2">What&apos;s included.</H2></Reveal>
      <div className="mt-10 grid grid-cols-2 gap-x-16 gap-y-5">
        {items.map((it, i) => (
          <Reveal key={it} i={2 + i * 0.5}>
            <div className="flex items-center gap-3.5 text-[21px] text-ink">
              <CheckCircle2 size={24} className="flex-none text-plum" strokeWidth={2} />
              {it}
            </div>
          </Reveal>
        ))}
      </div>
    </Stage>
  );
}

/* 11.5 — EXPECTED OUTCOMES */
function ExpectedOutcomes({ index, total }: P) {
  const outcomes = [
    { icon: CalendarHeart, tint: "violet" as const, animate: "pulse" as const, t: "More Event Bookings", d: "A seamless booking flow driving inquiries for weddings, private events, and celebrations." },
    { icon: Building2, tint: "mint" as const, animate: "bounce" as const, t: "Corporate Partnerships", d: "Professional branding and trust assets that win over hotel chains, cafés, and event managers." },
    { icon: Store, tint: "peach" as const, animate: "float" as const, t: "Franchise Growth", d: "High-intent franchise investor leads captured and sorted automatically through pre-qualification." },
    { icon: ShoppingCart, tint: "violet" as const, animate: "shake" as const, t: "Streamlined Bulk Orders", d: "Direct orders processed without mixing with general inquiries in the backend." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Outcomes</Eyebrow></Reveal>
      <Reveal i={1}><H2 className="mt-6">The bottom-line business value.</H2></Reveal>
      <div className="mt-9 grid grid-cols-4 gap-7">
        {outcomes.map((it, i) => (
          <Card key={it.t} tint={it.tint} i={i}>
            <IconBadge icon={it.icon} tint={it.tint} animate={it.animate} />
            <H3 className="mt-4 text-[24px] leading-[1.2]">{it.t}</H3>
            <Cap className="mt-auto pt-3.5 text-[16px] leading-[1.6]">{it.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 12 — INVESTMENT */
function Investment({ index, total }: P) {
  const facts = [
    { icon: Wallet, tint: "violet" as const, animate: "shake" as const, t: "65 / 35", d: "65% to start, 35% on completion." },
    { icon: CalendarClock, tint: "mint" as const, animate: "pulse" as const, t: "14–16 days", d: "From content & access to launch." },
    { icon: HardDrive, tint: "peach" as const, animate: "float" as const, t: "500 MB", d: "Backend included · $25/mo only if exceeded." },
  ];
  return (
    <Stage index={index} total={total}>
      <Reveal i={0}><Eyebrow>Investment</Eyebrow></Reveal>
      <Reveal i={1}>
        <div className="mt-5 flex items-end gap-[18px]">
          <span className="font-display text-[34px] font-medium text-ink2">LKR</span>
          <span className="font-display text-[128px] font-semibold leading-[0.9] tracking-[-0.03em] text-plum">
            <Counter to={150000} format={(n) => n.toLocaleString("en-US")} />
          </span>
        </div>
      </Reveal>
      <Reveal i={2}><Lead className="mt-5 text-[22px]">Complete website + Supabase backend + AI CRM agent.</Lead></Reveal>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {facts.map((f, i) => (
          <Card key={f.t} tint={f.tint} i={i}>
            <IconBadge icon={f.icon} tint={f.tint} animate={f.animate} />
            <H3 className="mt-4 text-[26px]">{f.t}</H3>
            <Cap className="mt-auto pt-2.5 text-[17px]">{f.d}</Cap>
          </Card>
        ))}
      </div>
    </Stage>
  );
}

/* 13 — CLOSING */
function Closing({ index, total }: P) {
  return (
    <Stage index={index} total={total} variant="closing" band sparkles>
      <Reveal i={0}><Eyebrow>Next step</Eyebrow></Reveal>
      <Reveal i={1}><H1 className="mt-6 max-w-[16ch]">Let&apos;s launch in two weeks.</H1></Reveal>
      <Reveal i={2}><Lead className="mt-7 text-[24px]">A premium online experience worthy of the brand — and a system that turns visitors into customers.</Lead></Reveal>
      <Reveal i={3}>
        <div className="mt-12 flex items-center gap-5">
          <ArcLogo className="h-[50px]" />
          <span className="text-[20px] text-ink2">arc.ai.agencylk@gmail.com</span>
        </div>
      </Reveal>
      <Reveal i={2} className="absolute right-[72px] top-[48px]">
        <JollyMark style={{ width: 130, height: 190, backgroundColor: "var(--color-ink)" }} />
      </Reveal>
    </Stage>
  );
}

export const SLIDES = [
  Hero, Opportunity, Goals, System, Pages, Performance, SEO,
  TechnicalSEO, InboundSEO,
  Forms, AIAgent, AIAgentCapabilities, Dashboard, Included,
  ExpectedOutcomes,
  Investment, Closing,
];
