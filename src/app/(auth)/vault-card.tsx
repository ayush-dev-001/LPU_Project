"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const authSubmitButtonClass =
  "h-12 w-full cursor-pointer rounded-xl bg-electric-deep text-on-color shadow-[0_12px_30px_-14px_rgb(77_141_255/0.8)] hover:bg-electric focus-visible:outline-electric motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_14px_34px_-12px_rgb(77_141_255/0.55)]";

export function VaultCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = rect.width > 0 ? (x / rect.width - 0.5) * 2 : 0;
    const ny = rect.height > 0 ? (y / rect.height - 0.5) * 2 : 0;
    setSpot({ x, y, rx: -ny * 4, ry: nx * 4, active: true });
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, rx: 0, ry: 0, active: false }))}
      className={cn(
        "group relative w-full max-w-[420px] overflow-hidden border border-electric/20 shadow-soft backdrop-blur-md motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-out hover:border-electric/40 hover:shadow-[0_28px_70px_-12px_rgb(77_141_255/0.22)]",
        className,
      )}
      style={{
        transform: spot.active
          ? `perspective(900px) rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)`
          : "perspective(900px) rotateX(0deg) rotateY(0deg)",
      }}
    >
      {/* Vault radial spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 motion-safe:transition-opacity motion-safe:duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgb(77 141 255 / 0.16), transparent 70%)`,
        }}
      />
      {/* Top vault rim highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent opacity-60 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
