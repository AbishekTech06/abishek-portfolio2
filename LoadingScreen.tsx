import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Brief non-blocking entrance screen with AK monogram; skipped when reduced motion is preferred. */
export function LoadingScreen() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(!reduce);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent-strong via-accent-hot to-accent font-display text-2xl font-bold text-on-accent shadow-[0_0_40px_rgba(255,20,147,0.65)]"
            >
              AK
            </motion.div>
            <div className="h-1 w-28 overflow-hidden rounded-full bg-glass-strong">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-accent-strong to-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
