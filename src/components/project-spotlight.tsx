"use client";

import { useEffect, useRef } from "react";

type ProjectSpotlightProps = {
  children: React.ReactNode;
  className?: string;
};

export default function ProjectSpotlight({
  children,
  className = "",
}: ProjectSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const activeRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia("(pointer: fine)");

    if (reducedMotion.matches || !finePointer.matches) {
      return;
    }

    const updatePosition = () => {
      const current = currentRef.current;
      const target = targetRef.current;

      // Faster tracking while keeping a small amount of smoothing.
      current.x += (target.x - current.x) * 0.28;
      current.y += (target.y - current.y) * 0.28;

      container.style.setProperty(
        "--spotlight-x",
        `${current.x}px`
      );

      container.style.setProperty(
        "--spotlight-y",
        `${current.y}px`
      );

      const distance =
        Math.abs(target.x - current.x) +
        Math.abs(target.y - current.y);

      if (activeRef.current || distance > 0.5) {
        frameRef.current = requestAnimationFrame(updatePosition);
      } else {
        frameRef.current = null;
      }
    };

    const startAnimation = () => {
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(updatePosition);
      }
    };

    const handlePointerEnter = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      targetRef.current.x = x;
      targetRef.current.y = y;

      currentRef.current.x = x;
      currentRef.current.y = y;

      activeRef.current = true;

      container.style.setProperty("--spotlight-opacity", "1");

      startAnimation();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();

      targetRef.current.x = event.clientX - rect.left;
      targetRef.current.y = event.clientY - rect.top;

      startAnimation();
    };

    const handlePointerLeave = () => {
      activeRef.current = false;

      container.style.setProperty("--spotlight-opacity", "0");
    };

    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`project-spotlight ${className}`}
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
          "--spotlight-opacity": "0",
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: "var(--spotlight-opacity)",
          background:
            "radial-gradient(420px circle at var(--spotlight-x) var(--spotlight-y), rgba(34, 211, 238, 0.11), transparent 68%)",
        }}
      />

      {children}
    </div>
  );
}