"use client";

import Image from "next/image";
import { useState } from "react";
import { menuImage } from "@/lib/menu-images";

const FALLBACK_SRC = menuImage("photo-1510591509098-f4fdc6d0ff04");

type MenuItemImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

export function MenuItemImage({ src, alt, sizes, className }: MenuItemImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      onError={() => {
        if (imgSrc !== FALLBACK_SRC) setImgSrc(FALLBACK_SRC);
      }}
    />
  );
}