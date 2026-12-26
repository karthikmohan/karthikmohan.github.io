import initScrollAnimations from "./scripts/scrollAnimations";
import initEasterEggs from "./scripts/easterEggs";
import initShake from "./scripts/shake";
import { reveals, motion, smoothScroll } from "./data/animationConfig";

// Wait for the web fonts, so headings are split into words at their final size.
document.fonts.ready.then(() =>
  initScrollAnimations(reveals, motion, smoothScroll),
);

initEasterEggs();
initShake();

document.getElementById("year").textContent = new Date().getFullYear();
