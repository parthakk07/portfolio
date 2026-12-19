import { useEffect, useRef } from "react";

const palette = {
  k: "#211923", h: "#423141", m: "#694859", l: "#9b6975",
  r: "#ea4047", d: "#a51c34", a: "#ff8476", w: "#fffaf3", g: "#dfced4",
  s: "#ffe4d6", p: "#ffadac", b: "#254571", c: "#64b5db", y: "#ffcc6c",
};

// Each letter is one pixel. Combine pixels by color so the sprite stays sharp at 2x.
const sprite = `
            kkkkkkk
         kkkrrrrrrrkk
        krrraaaarrrrrkk
       krraarrrrrrrdrrrk
      krrarrrrddddddrrrdk
     krrrggwwwwwwggddrrrdk
    krrgwwwwwwwwwwwwgdrrdk
    krgwwwggggggggwwwgdrrdk
   krgwwggkkhhhhhkkgwwgdrdk
   kgwwgkhmmmmhmmmhkgwwgdrk
   kwwgkhmmlmmhmmlmhkgwgddk
   kwgkhmllmmhmhmlmmhkwgddk
   kgkhmmlmmhmhmmhmmhkgkddk
   kkhhmhmhmmhmhmmhmhhk kdk
   khhmhmhsshmsmhsmhmhk kgwk
   khmhhsppssshsssspshhkwwwgk
   khmhskkkksssskkkkshhkwwggk
   khhskwbbksssskwbbkshk gkk
   khhskbbbksssskbbbkshk
   khhssbccssssssbccsshk
   khhsspppsssssspppsshhk
  khhmhssssskksssssskhmhk
  khmhkksssssssssskkhmmhk
  khmhhrkkggwwggkkrrhhmhk
 khmhhrarrkwggwkrrrdhhhmhk
 khmhkrrrdkwwwwkdrrrdkhmhk
 khhkgwwgdrkyykrdgwwgkhhmhk
 khhkwsswdrrkkrrdwsswkhhmhk
 khhhkkkkrrrrrrrrkkkkhhhmhk
  khmhkdrrrrrrrrrrrdkhhmhk
   khkgwwwwwwwwwwwwwgkhhk
    k kgggggggggggggk kk
       kkssskkkssskk
        kdddk kdddk
        kkkkk kkkkk`.slice(1).split("\n");

const pixels = Object.entries(palette).map(([key, fill]) => {
  const d = sprite.map((line, y) =>
    [...line].map((ch, x) => ch === key ? `M${x} ${y}h1v1h-1z` : "").join("")
  ).join("");
  return <path key={key} fill={fill} d={d} />;
});

const FOLLOW_RADIUS = 220;
const WIDTH = 45;
const HEIGHT = 53;

export default function Waguri() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pet = ref.current!;
    const enabled = matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let frame = 0, last = 0, lastFlash = -Infinity;
    let active = false;

    function move(now: number) {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const dx = targetX - x, dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      if (!active || (distance > FOLLOW_RADIUS && now - lastFlash > 380)) {
        active = true;
        lastFlash = now;
        x = targetX;
        y = targetY;
        pet.hidden = false;
        pet.animate([
          { opacity: 0, scale: "0.4" },
          { opacity: 1, scale: "1.15", offset: 0.55 },
          { opacity: 1, scale: "1" },
        ], { duration: 260, easing: "ease-out" });
        pet.querySelector("svg")!.animate(
          [{ filter: "brightness(2.2)" }, { filter: "brightness(1)" }],
          { duration: 260 }
        );
      } else if (distance <= FOLLOW_RADIUS) {
        const ease = 1 - Math.exp(-1.6 * dt);
        x += dx * ease;
        y += dy * ease;
      }
      pet.style.transform = `translate3d(${Math.round(x - WIDTH / 2)}px, ${Math.round(y - HEIGHT / 2)}px, 0)`;
      frame = Math.hypot(targetX - x, targetY - y) > 0.5 ? requestAnimationFrame(move) : 0;
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !enabled.matches) return;
      // Leave room around links and keep the sprite inside the viewport.
      const { clientX, clientY } = event;
      targetX = clientX + (clientX > innerWidth - 60 ? -34 : 34);
      targetY = clientY + (clientY > innerHeight - 60 ? -32 : 32);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(move);
      }
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      active = false;
      pet.hidden = true;
    }

    window.addEventListener("pointermove", follow);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div ref={ref} hidden aria-hidden="true" className="waguri pointer-events-none fixed left-0 top-0 z-50">
      <svg width={WIDTH} height={HEIGHT} viewBox="0 0 30 35" shapeRendering="crispEdges">
        {pixels}
      </svg>
    </div>
  );
}
