"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK = "/images/menu-fallback.jpg";

type MenuImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

export function MenuImage({ src, alt, sizes, className }: MenuImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => {
        if (imgSrc !== FALLBACK) setImgSrc(FALLBACK);
      }}
    />
  );
}