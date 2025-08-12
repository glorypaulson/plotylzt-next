// components/PreloadImages.tsx
import { useEffect } from "react";

const preloadImages = (srcs: string[]) => {
  srcs.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
};

export default function PreloadImages() {
  useEffect(() => {
    preloadImages([
      "/assets/images/hero-banner.png",
      "/assets/images/about-img.png",
      "/assets/images/demo-preview.png",
      // Add more image paths here
    ]);
  }, []);

  return null; // It doesn’t render anything
}
