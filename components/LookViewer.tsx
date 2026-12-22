"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import { LOOKS } from "@/lib/looks";

const START = "sunbleach";
const src = (slug: string) => asset(`/looks/${slug}.webp`);
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * One photo in every look. The ring works like the focusing ring in the app icon: inside it is the
 * photo as shot, outside it is the look. Drag it, or move it with the arrow keys.
 */
export function LookViewer() {
  const [slug, setSlug] = useState(START);
  const [shown, setShown] = useState(START);
  const [pos, setPos] = useState({ x: 60, y: 46 });
  const frame = useRef<HTMLDivElement>(null);
  const grab = useRef<{ dx: number; dy: number } | null>(null);
  const wanted = useRef(START);
  const look = LOOKS.find((l) => l.slug === slug)!;

  // Swap only once the new photo has loaded, so the frame never flashes empty.
  const pick = useCallback((next: string) => {
    setSlug(next);
    wanted.current = next;
    const img = new Image();
    img.src = src(next);
    const show = () => {
      if (wanted.current === next) setShown(next);
    };
    img.decode().then(show, show);
  }, []);

  useEffect(() => {
    const end = () => (grab.current = null);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, []);

  const at = (e: React.PointerEvent) => {
    const r = frame.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    };
  };
  const move = (x: number, y: number) =>
    setPos({ x: clamp(x, 8, 92), y: clamp(y, 8, 92) });

  const comparing = shown !== "none";

  return (
    <div className="viewer">
      <div ref={frame} className="viewer-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src(shown)}
          alt={`A coast road seen from above, ${
            shown === "none"
              ? "as shot"
              : `in the ${LOOKS.find((l) => l.slug === shown)!.name} look`
          }`}
          width={1120}
          height={1400}
          fetchPriority="high"
          draggable={false}
        />
        {comparing && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src("none")}
              alt=""
              width={1120}
              height={1400}
              draggable={false}
              className="viewer-original"
              style={{ clipPath: `circle(var(--ring-r) at ${pos.x}% ${pos.y}%)` }}
            />
            <button
              type="button"
              className="viewer-ring"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-label="Compare ring. Inside it is the photo as shot. Move it with the arrow keys."
              onPointerDown={(e) => {
                const p = at(e);
                grab.current = { dx: pos.x - p.x, dy: pos.y - p.y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!grab.current) return;
                const p = at(e);
                move(p.x + grab.current.dx, p.y + grab.current.dy);
              }}
              onKeyDown={(e) => {
                const step = (
                  {
                    ArrowLeft: [-4, 0],
                    ArrowRight: [4, 0],
                    ArrowUp: [0, -4],
                    ArrowDown: [0, 4],
                  } as Record<string, [number, number]>
                )[e.key];
                if (!step) return;
                e.preventDefault();
                move(pos.x + step[0], pos.y + step[1]);
              }}
            />
          </>
        )}
      </div>

      <p className="viewer-caption" aria-live="polite">
        <strong>{look.name}</strong>
        <span>
          {slug === "none"
            ? "The photo as shot, no look applied."
            : `${look.free ? "Free." : "Part of the unlock."} Drag the ring to see it as shot.`}
        </span>
      </p>

      <div className="viewer-strip" role="group" aria-label="Looks">
        {LOOKS.map((l) => (
          <button
            key={l.slug}
            type="button"
            aria-pressed={l.slug === slug}
            onClick={() => pick(l.slug)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(`/looks/${l.slug}-thumb.webp`)}
              alt=""
              width={128}
              height={160}
              loading="lazy"
            />
            <span>{l.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
