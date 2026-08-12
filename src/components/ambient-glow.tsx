"use client";

import { useEffect, useRef } from "react";

export default function AmbientGlow() {
  const coreRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);

  const frameRef = useRef<number | null>(null);

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const core = coreRef.current;
    const ambient = ambientRef.current;

    if (!core || !ambient) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotion.matches) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      targetRef.current.x = event.clientX;
      targetRef.current.y = event.clientY;

      if (frameRef.current !== null) return;

      const animate = () => {
        const target = targetRef.current;
        const current = currentRef.current;

        // Core follows the cursor closely.
        current.x += (target.x - current.x) * 0.16;
        current.y += (target.y - current.y) * 0.16;

        core.style.transform = `translate3d(
          ${current.x}px,
          ${current.y}px,
          0
        ) translate(-50%, -50%)`;

        // Atmospheric glow follows slightly more slowly.
        const ambientX =
          current.x + (target.x - current.x) * 0.18;

        const ambientY =
          current.y + (target.y - current.y) * 0.18;

        ambient.style.transform = `translate3d(
          ${ambientX}px,
          ${ambientY}px,
          0
        ) translate(-50%, -50%)`;

        const distance =
          Math.abs(target.x - current.x) +
          Math.abs(target.y - current.y);

        if (distance > 0.5) {
          frameRef.current = requestAnimationFrame(animate);
        } else {
          frameRef.current = null;
        }
      };

      frameRef.current = requestAnimationFrame(animate);
    };

    const handlePointerLeave = () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handlePointerLeave);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      {/* Large atmospheric bloom */}
      <div
        ref={ambientRef}
        className="absolute left-0 top-0 h-[520px] w-[520px]
        rounded-full bg-cyan-400/[0.055] blur-[110px]
        will-change-transform"
        style={{
          transform:
            "translate3d(50vw, 45vh, 0) translate(-50%, -50%)",
        }}
      />

      {/* Focused inner glow */}
      <div
        ref={coreRef}
        className="absolute left-0 top-0 h-[260px] w-[260px]
        rounded-full bg-cyan-400/[0.07] blur-[70px]
        will-change-transform"
        style={{
          transform:
            "translate3d(50vw, 45vh, 0) translate(-50%, -50%)",
        }}
      />

      {/* Very subtle center light */}
      <div
        className="absolute left-0 top-0 h-[90px] w-[90px]
        rounded-full bg-cyan-300/[0.035] blur-[35px]"
        style={{
          transform:
            "translate3d(50vw, 45vh, 0) translate(-50%, -50%)",
        }}
      />
    </div>
  );
}