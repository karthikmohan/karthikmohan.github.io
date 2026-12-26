// Android's hidden developer mode: seven taps on the footer's copyright line
// turn on "Show layout bounds". One more tap turns it off.
const TAPS = 7;
const TOAST_MS = 2000;

let toastTimer;

export function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.remove("opacity-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("opacity-0"), TOAST_MS);
}

export default function initEasterEggs() {
  const trigger = document.getElementById("build-number");
  const root = document.documentElement;
  let taps = 0;

  trigger.addEventListener("click", () => {
    if (root.classList.contains("layout-bounds")) {
      root.classList.remove("layout-bounds");
      taps = 0;
      showToast("Developer mode is off.");
      return;
    }

    taps += 1;
    const left = TAPS - taps;
    if (left === 0) {
      root.classList.add("layout-bounds");
      showToast("You are now a developer!");
    } else if (left <= 3) {
      showToast(
        `You are now ${left} ${left === 1 ? "step" : "steps"} away from being a developer.`,
      );
    }
  });

  console.log(
    "Hello, fellow engineer.\nAndroid people know what to do: tap the copyright line seven times.\nThen shake your phone, or double-click the headline.\n\nPrefer cryptography? This is Vigenère, and the key is the platform I build for:\nIS BFI KDN EHRR BKIF, ZV GPRUYG KOTN. EZDZZ UH WVWY HPH SHEASKW CHSTOSH.",
  );
}
