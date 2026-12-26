import { gsap } from "gsap";

// Shake the phone, or double-tap the headline, and Android's desserts rain
// down. iPhones only report motion after a permission prompt, which isn't
// worth showing here, so they get the double-tap.
// Cupcake, Donut, Froyo, Honeycomb, Ice Cream Sandwich, Jelly Bean, KitKat,
// Lollipop, Oreo, Pie.
const DESSERTS = ["🧁", "🍩", "🍦", "🍯", "🍨", "🫘", "🍫", "🍭", "🍪", "🥧"];
const COUNT = 30;
const FORCE = 15; // m/s², gravity excluded: well above walking
const JOLTS = 3; // this many jolts...
const WINDOW_MS = 1000; // ...within this time count as a shake
const JOLT_GAP_MS = 100; // samples closer than this are the same jolt
const DOUBLE_TAP_MS = 400;

let playing = false;

function rainDesserts() {
  if (playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  playing = true;
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(60);

  const sky = document.createElement("div");
  sky.className = "pointer-events-none fixed inset-0 z-10 overflow-hidden";
  sky.ariaHidden = "true";
  const drops = Array.from({ length: COUNT }, (_, i) => {
    const drop = document.createElement("span");
    drop.className = "absolute bottom-0 text-4xl leading-none md:text-5xl";
    drop.style.left = `${gsap.utils.random(0, 92)}%`;
    drop.textContent = DESSERTS[i % DESSERTS.length];
    return drop;
  });
  sky.append(...drops);
  document.body.append(sky);

  gsap
    .timeline({
      onComplete: () => {
        sky.remove();
        playing = false;
      },
    })
    .from(drops, {
      y: () => -innerHeight - 60,
      rotation: () => gsap.utils.random(-270, 270),
      duration: 1.6,
      ease: "bounce.out",
      stagger: { amount: 1, from: "random" },
    })
    .to(drops, { autoAlpha: 0, duration: 0.4 }, "+=0.6");
}

export default function initShake() {
  let jolts = [];
  window.addEventListener("devicemotion", ({ acceleration }) => {
    const { x, y, z } = acceleration ?? {};
    if (!(Math.hypot(x, y, z) > FORCE)) return;

    const now = performance.now();
    if (now - jolts.at(-1) < JOLT_GAP_MS) return;
    jolts = [...jolts.filter((time) => now - time < WINDOW_MS), now];
    if (jolts.length < JOLTS) return;
    jolts = [];
    rainDesserts();
  });

  const headline = document.querySelector("h1");
  let lastTap = -Infinity;
  headline.addEventListener("click", ({ timeStamp }) => {
    if (timeStamp - lastTap < DOUBLE_TAP_MS) rainDesserts();
    lastTap = timeStamp;
  });
  // Don't select the text on a double-click.
  headline.addEventListener("mousedown", (event) => {
    if (event.detail > 1) event.preventDefault();
  });
}
