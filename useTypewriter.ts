import { useEffect, useState } from "react";

export function useTypewriter(words: string[], opts?: { type?: number; erase?: number; hold?: number; enabled?: boolean }) {
  const { type = 70, erase = 38, hold = 1500, enabled = true } = opts ?? {};
  const [text, setText] = useState(enabled ? "" : words[0]);

  useEffect(() => {
    if (!enabled) {
      setText(words[0]);
      return;
    }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = window.setTimeout(tick, hold);
          return;
        }
        timer = window.setTimeout(tick, type);
      } else {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, erase);
      }
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [words, type, erase, hold, enabled]);

  return text;
}
