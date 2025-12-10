import React from "react";

type AnimatedMarqueeProps = {
  items: string[];
  speedMs?: number;
  className?: string;
};

const AnimatedMarquee: React.FC<AnimatedMarqueeProps> = ({ items, speedMs = 20000, className }) => {
  const style: React.CSSProperties = {
    ["--marquee-duration" as any]: `${speedMs}ms`,
  };

  return (
    <div className={`relative w-full overflow-hidden ${className || ""}`}> 
      <div className="marquee-track" style={style}>
        <ul className="marquee-row">
          {items.map((text, idx) => (
            <li key={`m1-${idx}`} className="mx-6 whitespace-nowrap opacity-90">
              {text}
            </li>
          ))}
        </ul>
        <ul className="marquee-row" aria-hidden="true">
          {items.map((text, idx) => (
            <li key={`m2-${idx}`} className="mx-6 whitespace-nowrap opacity-90">
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AnimatedMarquee;


