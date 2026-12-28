import { useEffect, useRef } from "react";

const TRAILS = 20;
const NODES = 36;

type Node = { x: number; y: number; vx: number; vy: number };

/** Fine accent-coloured threads that follow the mouse behind the page. */
export default function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const wanted = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!canvas || !ctx || !wanted) return;

    const pointer = { x: 0, y: 0 };
    let trails: { spring: number; nodes: Node[] }[] = [];
    let frame = 0;
    let lastMove = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Fade out and stop working once the mouse has been still for a while.
      const idle = now - lastMove;
      if (idle > 2000) {
        frame = 0;
        return;
      }
      ctx.globalAlpha = 0.35 * Math.min(1, (2000 - idle) / 800);
      ctx.strokeStyle = getComputedStyle(canvas).color;
      for (const { spring, nodes } of trails) {
        let pull = spring;
        nodes.forEach((node, i) => {
          const lead = i ? nodes[i - 1] : { ...pointer, vx: 0, vy: 0 };
          node.vx = (node.vx + (lead.x - node.x) * pull + lead.vx * 0.2) * 0.5;
          node.vy = (node.vy + (lead.y - node.y) * pull + lead.vy * 0.2) * 0.5;
          node.x += node.vx;
          node.y += node.vy;
          pull *= 0.98;
        });
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let i = 1; i < nodes.length - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      lastMove = performance.now();
      if (frame) return;
      trails = Array.from({ length: TRAILS }, (_, i) => ({
        spring: 0.4 + (i / TRAILS) * 0.1,
        nodes: Array.from({ length: NODES }, () => ({
          ...pointer,
          vx: 0,
          vy: 0,
        })),
      }));
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 text-accent"
    />
  );
}
