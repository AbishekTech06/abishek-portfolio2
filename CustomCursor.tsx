import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

/** Decorative cursor follower for mouse users only. The native cursor stays visible. */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const enabled = finePointer && !reduce;

  useEffect(() => {
    if (!enabled) return;
    let x = -100, y = -100, rx = -100, ry = -100, frame = 0, interactive = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      interactive = !!target?.closest("a, button, input, textarea, [role='button']");
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${interactive ? 1.7 : 1})`;
        ring.current.style.opacity = x < 0 ? "0" : "1";
      }
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70]">
      <div ref={ring} className="absolute h-9 w-9 rounded-full border border-accent/60 opacity-0 transition-[opacity,scale] duration-200" />
      <div ref={dot} className="absolute h-1.5 w-1.5 rounded-full bg-accent" />
    </div>
  );
}
