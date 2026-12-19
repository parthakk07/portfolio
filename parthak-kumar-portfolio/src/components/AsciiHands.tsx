import { useEffect, useRef } from "react";
import handMap from "../assets/hands.txt?raw";

// The two silhouettes share a 96-column grid. # and + are white and blue pixels.
const cells = handMap.trimEnd().split("\n").flatMap((line, row) =>
  Array.from(line, (glyph, col) => ({
    glyph,
    x: col + 0.5,
    y: row - 14.5,
    side: col < 48 ? 1 : -1,
    flex: (1 - Math.abs(47.5 - col) / 48) ** 1.5,
    phase: (row * 137 + col * 73) % 31,
  })).filter(cell => cell.glyph !== " ")
);

export default function AsciiHands() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const c = context;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let lastDraw = 0;

    function paint(time: number) {
      const unit = canvas.width / 96;
      c.setTransform(unit, 0, 0, unit, 0, canvas.height / 2);
      c.clearRect(0, -24, 96, 48);
      c.font = "bold 1.03px monospace";
      c.textAlign = "center";
      c.textBaseline = "middle";

      // Reach, touch, then draw apart. Pin the wrists at the banner edges.
      const cycle = (time / 8) % 1;
      const reach = Math.cos(2 * Math.PI * (cycle - 0.32));
      const pulse = Math.max(0, 1 - Math.abs(cycle - 0.34) * 7);
      const wave = (cycle - 0.32) * 110;
      for (const { glyph, x, y, side, flex, phase } of cells) {
        const distance = Math.abs(48 - x);
        const px = x + side * flex * (3.4 * reach - 1.1);
        const py = y - side * flex * (0.6 - (1 - reach) * 1.35);
        const shimmer = Math.sin(time * 2.2 + phase);
        const lit = Math.abs(distance - wave) < 2.5;
        c.globalAlpha = lit ? 1 : 0.84 + 0.15 * shimmer;
        c.fillStyle = lit ? "#acdaff" : glyph === "+" ? "#418dff" : "#f5f6fc";
        if (glyph === "#" || glyph === "+") {
          c.fillRect(px - 0.34, py - 0.34, 0.68, 0.68);
        } else {
          const symbol = shimmer > 0.93 ? (glyph === "1" ? "0" : "1") : glyph;
          c.fillText(symbol, px, py);
        }
      }
      c.globalAlpha = 1;
      if (!pulse) return;
      c.globalAlpha = pulse;
      const light = c.createRadialGradient(48, 0, 0, 48, 0, 11);
      light.addColorStop(0, "#eefaff");
      light.addColorStop(0.18, "#509aff99");
      light.addColorStop(1, "#1466ff00");
      c.fillStyle = light;
      c.fillRect(37, -11, 22, 22);
      c.globalAlpha = 1;
    }

    function tick(now: number) {
      if (now - lastDraw >= 1000 / 30) {
        lastDraw = now;
        paint(now / 1000);
      }
      frame = requestAnimationFrame(tick);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      paint(reduced.matches ? 1.2 : performance.now() / 1000);
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", refresh);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hands w-full h-full rounded-2xl" />;
}
