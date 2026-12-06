// Makes the eyes on the top-left logo follow the cursor.
// Offsets are in the logo's own SVG units (its viewBox is 200 wide).
(() => {
  const eyes = document.querySelector(".brand-eyes");
  if (!eyes) return;
  const icon = eyes.ownerSVGElement;
  const MAX_X = 18, MAX_Y = 14;
  eyes.style.transition = "transform .12s ease-out";
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = icon.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, dist / 150); // full turn once the cursor is ~150px away
    eyes.style.transform = `translate(${(dx / dist) * reach * MAX_X}px, ${(dy / dist) * reach * MAX_Y}px)`;
  }, { passive: true });
})();
