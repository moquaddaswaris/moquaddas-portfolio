import { animate } from "framer-motion";

export function smoothScrollTo(target, offset = 72) {
  const element =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  if (!element) return;

  const targetY = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - offset
  );

  animate(window.scrollY, targetY, {
    duration: 0.75,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (latest) => {
      window.scrollTo({ top: latest, behavior: "instant" });
    },
  });
}
