"use client";

import { useEffect, useRef } from "react";

/**
 * EFFECT: Cursor Trail + Repel Grid
 * Spawns a grid of dots that spring away from the cursor, plus a ribbon trail.
 */
export function CursorTrail() {
  const bgRef = useRef<HTMLCanvasElement>(null);
  const fgRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    const fg = fgRef.current;
    if (!bg || !fg) return;

    const bgCtx = bg.getContext("2d");
    const fgCtx = fg.getContext("2d");
    if (!bgCtx || !fgCtx) return;

    let W = 0, H = 0;
    function resize() {
      if (bg && fg) {
        W = bg.width = fg.width = window.innerWidth;
        H = bg.height = fg.height = window.innerHeight;
      }
    }
    resize();
    window.addEventListener("resize", resize);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mx = -9999, my = -9999;
    const handleMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      pts.push({ x: mx, y: my });
      if (pts.length > 100) pts.shift();
    };
    
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", () => {
      mx = -9999; my = -9999;
    });

    // --- Trail State ---
    const pts: {x: number, y: number}[] = [];

    // --- Repel Grid State ---
    let dots: any[] = [];
    function initDots() {
      dots = [];
      const cols = 24, rows = 15;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ bx: (c + .5) * W / cols, by: (r + .5) * H / rows, x: 0, y: 0, vx: 0, vy: 0 });
        }
      }
      dots.forEach(d => { d.x = d.bx; d.y = d.by; });
    }
    initDots();
    let resizeTimer: any;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initDots, 200);
    });

    let animId: number;
    function loop() {
      animId = requestAnimationFrame(loop);
      
      // Draw Grid (bg)
      bgCtx!.clearRect(0, 0, W, H);
      dots.forEach(d => {
        const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy), R = 150;
        if (dist < R) {
          const f = (1 - dist / R) * 10;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.bx - d.x) * 0.05; d.vy += (d.by - d.y) * 0.05; // spring back
        d.vx *= 0.8; d.vy *= 0.8; // damping
        d.x += d.vx; d.y += d.vy;
        
        const disp = Math.hypot(d.x - d.bx, d.y - d.by) / 50;
        bgCtx!.beginPath();
        bgCtx!.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
        bgCtx!.fillStyle = `hsla(${120 + disp * 40}, 80%, ${30 + disp * 40}%, 0.4)`;
        bgCtx!.fill();
      });

      // Draw Trail (fg)
      fgCtx!.clearRect(0, 0, W, H);
      for (let i = 1; i < pts.length; i++) {
        const t = i / pts.length;
        fgCtx!.beginPath();
        fgCtx!.moveTo(pts[i - 1].x, pts[i - 1].y);
        fgCtx!.lineTo(pts[i].x, pts[i].y);
        fgCtx!.strokeStyle = `hsla(${140 + t * 40}, 80%, ${50 + t * 30}%, ${t})`;
        fgCtx!.lineWidth = t * 12;
        fgCtx!.lineCap = "round";
        fgCtx!.stroke();
      }
    }
    loop();

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <canvas ref={bgRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />
      <canvas ref={fgRef} style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }} />
    </>
  );
}
