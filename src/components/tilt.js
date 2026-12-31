// Keep pointer movement out of React renders and limit the tilt to fine pointers.
export const tilt = {
  onPointerMove(event) {
    if (event.pointerType !== "mouse" ||
        !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    element.style.setProperty("--tilt-x", (0.5 - y) * 7 + "deg");
    element.style.setProperty("--tilt-y", (x - 0.5) * 7 + "deg");
    element.style.setProperty("--shine-x", x * 100 + "%");
    element.style.setProperty("--shine-y", y * 100 + "%");
  },
  onPointerLeave(event) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  },
};
