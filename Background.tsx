/** Fixed, pointer-transparent animated backdrop: soft emerald orbs over a fading grid. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="bg-grid absolute inset-0" />
      <div className="orb-a absolute -left-40 -top-32 h-[34rem] w-[34rem] rounded-full blur-[120px]" style={{ background: "var(--orb)" }} />
      <div className="orb-b absolute -right-32 top-[45%] h-[30rem] w-[30rem] rounded-full blur-[130px]" style={{ background: "var(--orb)" }} />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg-soft/70 to-transparent" />
    </div>
  );
}
