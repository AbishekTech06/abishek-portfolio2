const PARTICLES = [
  { left: "10%", top: "18%", size: 4, delay: "0s", dur: "6.5s" },
  { left: "24%", top: "72%", size: 3, delay: "1.2s", dur: "8s" },
  { left: "42%", top: "28%", size: 5, delay: "0.6s", dur: "7.2s" },
  { left: "66%", top: "16%", size: 3, delay: "2.1s", dur: "6.8s" },
  { left: "78%", top: "64%", size: 4, delay: "1.5s", dur: "7.8s" },
  { left: "90%", top: "36%", size: 3, delay: "0.9s", dur: "6.2s" },
  { left: "54%", top: "82%", size: 4, delay: "2.6s", dur: "8.4s" },
];

/** Fixed, pointer-transparent futuristic Pink + Black backdrop. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      {/* Subtle dot-grid pattern */}
      <div className="bg-grid absolute inset-0" />

      {/* Animated neon pink gradient orbs */}
      <div
        className="orb-a absolute -left-40 -top-36 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        style={{ background: "var(--orb)" }}
      />
      <div
        className="orb-b absolute -right-36 top-[42%] h-[32rem] w-[32rem] rounded-full blur-[140px]"
        style={{ background: "var(--orb)" }}
      />
      <div
        className="absolute bottom-[-12rem] left-[28%] h-[24rem] w-[24rem] rounded-full blur-[120px]"
        style={{ background: "var(--orb-soft)" }}
      />

      {/* Subtle pink glowing wave lines */}
      <svg
        className="absolute inset-x-0 top-0 h-[520px] w-full opacity-30"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="pink-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff1493" stopOpacity="0" />
            <stop offset="35%" stopColor="#ff2e9f" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#ff80c8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff1493" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 280 C 260 170, 520 390, 860 240 C 1120 125, 1300 260, 1480 190"
          stroke="url(#pink-wave)"
          strokeWidth="1.25"
        />
        <path
          d="M-40 330 C 310 220, 590 420, 920 290 C 1160 195, 1320 310, 1480 250"
          stroke="url(#pink-wave)"
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Abstract geometric ring accent */}
      <div className="hidden md:block">
        <div className="absolute right-[8%] top-[14%] h-72 w-72 rounded-full border border-accent-strong/10" />
        <div className="absolute right-[10%] top-[16%] h-56 w-56 rotate-45 rounded-3xl border border-accent/10" />
      </div>

      {/* Subtle floating pink particles (desktop only for mobile performance) */}
      <div className="hidden md:block">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle absolute rounded-full bg-accent-hot/60 shadow-[0_0_10px_rgba(255,20,147,0.8)]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg-soft/80 to-transparent" />
    </div>
  );
}
