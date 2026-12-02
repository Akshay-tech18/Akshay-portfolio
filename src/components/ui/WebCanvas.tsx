"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
}

/**
 * Ultra-subtle geometric spider-web lattice rendered across the full viewport.
 * Uses restrained suit red and faint neutral lines with zero neon clutter.
 */
export function WebCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const pointer = { x: -999, y: -999, active: false };
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    let rafId = 0;

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cx = width * 0.74;
      const cy = height * 0.45;
      const rings = 8;
      const spokes = 14;
      const maxR = Math.hypot(width, height) * 0.92;

      nodes.push({ x: cx, y: cy });
      for (let r = 1; r <= rings; r++) {
        const radius = (maxR / rings) * r;
        for (let s = 0; s < spokes; s++) {
          const angle = (Math.PI * 2 * s) / spokes + (r % 2 === 0 ? 0.05 : 0);
          nodes.push({
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.74;
      const cy = height * 0.45;
      const rings = 8;
      const spokes = 14;
      const maxR = Math.hypot(width, height) * 0.92;

      for (let s = 0; s < spokes; s++) {
        const angle = (Math.PI * 2 * s) / spokes;
        const ex = cx + Math.cos(angle) * maxR;
        const ey = cy + Math.sin(angle) * maxR;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let r = 1; r <= rings; r++) {
        const radius = (maxR / rings) * r;
        ctx.beginPath();
        for (let s = 0; s <= spokes; s++) {
          const angle = (Math.PI * 2 * (s % spokes)) / spokes;
          const px = cx + Math.cos(angle) * radius;
          const py = cy + Math.sin(angle) * radius;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle =
          r % 2 === 0
            ? "rgba(220, 38, 38, 0.075)"
            : "rgba(255, 255, 255, 0.025)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (pointer.active && !prefersReduced) {
        const glowRadius = 210;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius
        );
        grad.addColorStop(0, "rgba(220, 38, 38, 0.11)");
        grad.addColorStop(0.6, "rgba(153, 27, 27, 0.04)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        for (const node of nodes) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < glowRadius) {
            const alpha = (1 - dist / glowRadius) * 0.45;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 1.75, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 38, 38, ${alpha.toFixed(2)})`;
            ctx.fill();
          }
        }
      }
    };

    const scheduleDraw = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      scheduleDraw();
    };

    const handleLeave = () => {
      pointer.active = false;
      scheduleDraw();
    };

    const handleResize = () => {
      buildGrid();
      scheduleDraw();
    };

    buildGrid();
    draw();

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
