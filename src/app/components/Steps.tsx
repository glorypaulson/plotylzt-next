"use client";

import { useLayoutEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  "Connect your ECG device",
  "Upload time-series data",
  "Visualize in real-time",
  "Annotate key events",
  "Collaborate securely",
  "Export insights to JSON"
];

export default function Steps() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      steps.forEach((_, i) => {
        gsap.fromTo(
          `.step-${i}`,
          {
            x: i % 2 === 0 ? "-100vw" : "100vw",
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: `.step-${i}`,
              start: "top center",
              end: "top center",
              scrub: true,
              // markers: true, // uncomment this for debugging scroll behavior
            },
          }
        );
      });

      // pin the image
      ScrollTrigger.create({
        trigger: ".image-section",
        start: "top top",
        end: "bottom+=3000 top",
        pin: true,
        pinSpacing: false,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative steps-wrapper min-h-[500vh] bg-black text-white overflow-hidden">
      {/* Fixed Image in the Center */}
      <div className="image-section fixed inset-0 flex items-center justify-center z-10 pointer-events-none">
        <Image
          src="/assets/ecgmonitor.png"
          alt="ECG Monitor"
          width={400}
          height={400}
          className="w-[400px] h-[400px] opacity-90"
        />
      </div>

      {/* Steps Text Content */}
      <div className="relative z-20 flex flex-col justify-center">
        {steps.map((text, i) => (
          <div
            key={i}
            className={`step-${i} w-full px-8 py-[20vh] text-4xl font-bold`}
            style={{ textAlign: i % 2 === 0 ? "left" : "right" }}
          >
            {text}
          </div>
        ))}
      </div>
    </section>
  );
}
