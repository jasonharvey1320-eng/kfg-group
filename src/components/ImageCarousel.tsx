import React, { useEffect, useState } from "react";

type ImageCarouselProps = {
  images: { src: string; alt?: string }[];
  intervalMs?: number;
  className?: string;
};

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, intervalMs = 3500, className }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  if (!images.length) return null;

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className || ""}`}>
      {images.map((img, i) => (
        <img
          key={i}
          src={img.src}
          alt={img.alt || "Slide"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <span key={i} className={`w-2 h-2 rounded-full ${i === index ? "bg-white" : "bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;


