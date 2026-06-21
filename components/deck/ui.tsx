"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/* ---------- text ---------- */
export const H1 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h1 className={cn("font-display text-[88px] font-semibold leading-[1.02] tracking-[-0.02em] text-ink", className)}>{children}</h1>
);
export const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn("font-display text-[64px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink", className)}>{children}</h2>
);
export const H3 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("font-display text-[37px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink", className)}>{children}</div>
);
export const Lead = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("max-w-[52ch] text-[24px] leading-[1.5] text-ink2", className)}>{children}</p>
);
export const Cap = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("text-[15px] leading-[1.45] text-ink2", className)}>{children}</p>
);
export const Body = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("text-[21px] leading-[1.5] text-ink", className)}>{children}</p>
);

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-[15px] font-semibold uppercase tracking-[0.16em] text-plum">
      <span className="h-0.5 w-6 bg-current" />
      {children}
    </div>
  );
}

/* ---------- reveal on scroll ---------- */
export function Reveal({
  children,
  i = 0,
  className,
}: {
  children: ReactNode;
  i?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- count-up ---------- */
export function Counter({
  to,
  format,
  play,
}: {
  to: number;
  format?: (n: number) => string;
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const selfInView = useInView(ref, { once: true, amount: 0.6 });
  const active = play ?? selfInView;
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1150;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);

  return <span ref={ref}>{format ? format(val) : val}</span>;
}

/* ---------- performance bar ---------- */
export function Bar({
  label,
  value,
  accent = false,
  muted = false,
}: {
  label: string;
  value: number;
  accent?: boolean;
  muted?: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.5 });
  return (
    <div ref={rowRef} className="mb-6 flex items-center gap-5">
      <div className={cn("w-[230px] flex-none text-[19px] font-medium", muted && "text-ink2")}>{label}</div>
      <div className="h-[46px] flex-1 overflow-hidden rounded-[9px] bg-[#F1E9D9]">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
          className={cn(
            "flex h-full items-center justify-end rounded-[9px] pr-4 text-[19px] font-bold",
            accent ? "bg-violet text-white" : "text-ink",
          )}
          style={accent ? undefined : { background: "#CDBFB0" }}
        >
          <Counter to={value} play={inView} />
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- cards & chips ---------- */
type Tint = "white" | "violet" | "mint" | "peach";
const tintCard: Record<Tint, string> = {
  white: "bg-white/70 border-line",
  violet: "bg-[#F4ECFC]/70 border-[#E7D8F6]",
  mint: "bg-[#E8F5F1]/70 border-[#D7EDE6]",
  peach: "bg-[#FBEEF3]/70 border-[#F5DAE5]",
};

export function Card({
  children,
  tint = "white",
  i = 0,
  className,
}: {
  children: ReactNode;
  tint?: Tint;
  i?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { type: "spring", stiffness: 320, damping: 24 } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 0.7, 0.2, 1] }}
      className={cn(
        "flex h-full flex-col rounded-2xl border p-8 shadow-[0_6px_22px_rgba(62,15,82,0.05)] backdrop-blur-sm",
        tintCard[tint],
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

const tintBadge: Record<Exclude<Tint, "white">, string> = {
  violet: "bg-violet/10 text-plum",
  mint: "bg-mint/10 text-mint",
  peach: "bg-peach/15 text-peach",
};

export function IconBadge({
  icon: Icon,
  tint = "violet",
  animate,
}: {
  icon: LucideIcon;
  tint?: Exclude<Tint, "white">;
  animate?: "pulse" | "rotate" | "float" | "gauge" | "click" | "shake" | "spin-slow" | "bounce";
}) {
  const inner = animate === "pulse" ? (
    <motion.div
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "rotate" ? (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "spin-slow" ? (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "float" ? (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "bounce" ? (
    <motion.div
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "gauge" ? (
    <motion.div
      animate={{ rotate: [-15, 30, -5, 15, -15] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{ originX: "50%", originY: "50%" }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "click" ? (
    <motion.div
      animate={{ scale: [1, 0.9, 1.1, 1] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : animate === "shake" ? (
    <motion.div
      animate={{ rotate: [-6, 6, -6] }}
      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  ) : (
    <motion.div
      whileHover={{ scale: 1.15, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <Icon size={26} strokeWidth={1.7} />
    </motion.div>
  );

  return (
    <span className={cn("inline-flex h-[52px] w-[52px] items-center justify-center rounded-xl", tintBadge[tint])}>
      {inner}
    </span>
  );
}

export function Chip({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="flex items-center gap-2.5 rounded-xl border border-line bg-white/70 px-[18px] py-4 text-[19px] font-medium shadow-[0_4px_14px_rgba(62,15,82,0.04)] backdrop-blur-sm h-full w-full"
    >
      {Icon && <Icon size={19} strokeWidth={1.8} className="text-plum" />}
      {children}
    </motion.div>
  );
}

export function Pill({ children, kind }: { children: ReactNode; kind: "new" | "contacted" | "done" }) {
  const map = {
    new: "bg-[#F0E0FA] text-plum",
    contacted: "bg-[#F1E9D9] text-ink2",
    done: "bg-[#E2F4F0] text-[#1E7A6E]",
  } as const;
  return <span className={cn("inline-block rounded-full px-3 py-[5px] text-[13px] font-semibold tracking-[0.02em]", map[kind])}>{children}</span>;
}

/* ---------- logos ---------- */
export function JollyMark({ style, className }: { style?: CSSProperties; className?: string }) {
  return <span aria-label="Jolly's Creamery" className={cn("jolly-mark inline-block", className)} style={style} />;
}

/* eslint-disable-next-line @next/next/no-img-element */
export function ArcLogo({ className }: { className?: string }) {
  // multi-colour gradient logo — kept as an image so its blue→violet gradient stays intact
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/arc-ai.png" alt="Arc AI" className={cn("block w-auto", className)} />;
}

/* ---------- floating brand blobs ---------- */
type Blob = { t: string; l: string; s: number; c: string };
const BLOBS_A: Blob[] = [
  { t: "-90px", l: "-70px", s: 340, c: "#9B2FD6" },
  { t: "68%", l: "80%", s: 320, c: "#5FC9BE" },
];
const BLOBS_B: Blob[] = [
  { t: "64%", l: "-80px", s: 320, c: "#F4C2D6" },
  { t: "-100px", l: "74%", s: 360, c: "#9B2FD6" },
];

function Blobs({ even }: { even: boolean }) {
  const set = even ? BLOBS_A : BLOBS_B;
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {set.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ top: b.t, left: b.l, width: b.s, height: b.s, background: b.c, opacity: 0.06, filter: "blur(90px)" }}
          animate={{ x: [0, 28, 0], y: [0, -32, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: i * -5 }}
        />
      ))}
    </div>
  );
}

/* ---------- the 16:9 stage ---------- */
type Variant = "base" | "hero" | "feature" | "closing";
const variantBg: Record<Variant, string> = {
  base: "bg-cream",
  hero: "bg-linear-to-br from-[#FDFBF5] to-[#F3E9FB]",
  feature: "bg-[#F4ECFC]",
  closing: "bg-linear-to-br from-[#FDFBF5] to-[#E9F5F1]",
};

export function SparklesBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {/* Sparkle 1: Top Left */}
      <motion.svg
        className="absolute text-peach/30 w-8 h-8"
        style={{ top: "18%", left: "8%" }}
        animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 90, 180, 270, 360], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </motion.svg>
      {/* Sparkle 2: Bottom Right */}
      <motion.svg
        className="absolute text-violet/25 w-10 h-10"
        style={{ bottom: "22%", right: "10%" }}
        animate={{ scale: [1, 1.3, 1], rotate: [0, -90, -180, -270, -360], opacity: [0.25, 0.65, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </motion.svg>
      {/* Sparkle 3: Middle Right */}
      <motion.svg
        className="absolute text-mint/30 w-7 h-7"
        style={{ top: "32%", right: "32%" }}
        animate={{ scale: [0.7, 1.1, 0.7], rotate: [0, 120, 240, 360], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </motion.svg>
      {/* Sparkle 4: Bottom Middle */}
      <motion.svg
        className="absolute text-plum/20 w-6 h-6"
        style={{ bottom: "15%", left: "45%" }}
        animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 90, 180, 270, 360], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 3.5 }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </motion.svg>
    </div>
  );
}

export function Stage({
  children,
  variant = "base",
  band = false,
  index,
  total,
  sparkles = false,
}: {
  children: ReactNode;
  variant?: Variant;
  band?: boolean;
  index: number;
  total: number;
  sparkles?: boolean;
}) {
  const isDeferred = index > 0;
  return (
    <section className={cn(
      "relative flex h-screen w-screen snap-start snap-always items-center justify-center overflow-hidden",
      variantBg[variant],
      isDeferred && "slide-deferred"
    )}>
      <div className="stage relative shrink-0 overflow-hidden" style={{ width: 1280, height: 720 }}>
        <Blobs even={index % 2 === 0} />
        {sparkles && <SparklesBackground />}
        <div className="grain pointer-events-none absolute inset-0 z-[1] opacity-[0.12] mix-blend-multiply" />
        <div className="relative z-10 flex h-full flex-col justify-center px-[72px] pt-[52px] pb-[100px]">{children}</div>

        <div className="absolute bottom-[34px] left-[72px] z-20">
          <JollyMark style={{ width: 38, height: 52, backgroundColor: "var(--color-ink)" }} />
        </div>
        <div className="absolute bottom-[44px] right-[72px] z-20 text-[14px] tracking-[0.06em] text-ink2">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>

        {band && <div className="band absolute inset-x-0 bottom-0 z-20 h-[12px]" />}
      </div>
    </section>
  );
}
