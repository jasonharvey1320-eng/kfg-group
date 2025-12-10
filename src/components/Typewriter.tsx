import React, { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
  typingSpeedMs?: number;
  pauseMs?: number;
  className?: string;
};

const Typewriter: React.FC<TypewriterProps> = ({
  words,
  typingSpeedMs = 60,
  pauseMs = 1000,
  className,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length] || "";
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next.length === current.length) {
          setDeleting(true);
        }
      } else {
        const next = current.slice(0, displayed.length - 1);
        setDisplayed(next);
        if (next.length === 0) {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, deleting ? typingSpeedMs / 2 : typingSpeedMs);

    return () => clearTimeout(timeout);
  }, [words, wordIndex, displayed, deleting, typingSpeedMs]);

  useEffect(() => {
    if (displayed.length === (words[wordIndex] || "").length && !deleting) {
      const pause = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(pause);
    }
  }, [displayed, deleting, pauseMs, wordIndex, words]);

  return (
    <span className={className}>
      {displayed}
      <span className="inline-block w-[2px] h-[1em] align-middle bg-current ml-1 animate-pulse" />
    </span>
  );
};

export default Typewriter;


