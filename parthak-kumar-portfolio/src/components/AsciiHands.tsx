import { useEffect, useRef } from "react";
import handMap from "../assets/hands.txt?raw";

// The original artwork uses 96 columns. The first pose is the resting header,
// followed by the reach at 15 poses per second. # and + are solid pixels.
const [rest, ...reach] = handMap.split("\n---\n").map(pose =>
  pose.split("\n").flatMap((line, row) =>
    Array.from(line, (glyph, col) => ({
      glyph,
      x: (col + 0.5) * 702 / 96,
      y: (row + 7.5) * 396 / 54,
      order: ((col * 73 + row * 151 + row * col * 13) % 101) / 101,
    })).filter(cell => cell.glyph !== " ")
  )
);

export default function AsciiHands() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer = 0;
    let step = 0;

    // Match the banner's original crop, grid and stepped motion. Dissolve
    // through the blue pixels to loop without the full-screen white flash.
    function drawPose(c: CanvasRenderingContext2D, pose: typeof rest, amount = 1) {
      for (const { glyph, x, y, order } of pose) {
        if (glyph !== "+" && order > amount) continue;
        c.fillStyle = glyph === "+" ? "#095de0" : "#d7d7d7";
        if (glyph === "#" || glyph === "+") {
          c.fillRect(Math.round(x - 2.5), Math.round(y - 2.5), 5, 5);
        } else {
          c.fillText(glyph, x, y);
        }
      }
    }

    function play() {
      window.clearTimeout(timer);
      if (!ctx || !visible) return;
      ctx.clearRect(0, 0, 702, 396);
      ctx.font = "bold 7.5px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (reduced.matches) {
        drawPose(ctx, rest);
        return;
      }

      const index = step - 10;
      if (index < 0) {
        drawPose(ctx, rest, -index / 10);
      } else if (index < reach.length) {
        drawPose(ctx, reach[index]);
      } else {
        const elapsed = index - reach.length;
        if (elapsed < 6) {
          ctx.globalAlpha = 1 - elapsed / 6;
          drawPose(ctx, reach[reach.length - 1]);
          ctx.globalAlpha = 1;
        }
        drawPose(ctx, rest, (elapsed + 1) / 24);
      }
      // Hold the complete silhouette without repainting it.
      const hold = step === 0;
      step = (step + 1) % (10 + reach.length + 24);
      timer = window.setTimeout(play, hold ? 2750 : 1000 / 15);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", play);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener("change", play);
    };
  }, []);

  return (
    <canvas ref={ref} width={702} height={396} aria-hidden="true"
      className="hands absolute inset-0 w-full h-full object-cover rounded-2xl" />
  );
}
