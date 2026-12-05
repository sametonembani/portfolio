/* Portrait 3D — inclinaison douce au survol (CSS 3D, sans dépendance) */
(function () {
  "use strict";
  const zone = document.getElementById("portrait3d");
  if (!zone) return;
  const stage = zone.querySelector(".portrait3d__stage");
  if (!stage) return;

  const MAX = 8; // inclinaison maximale en degrés
  const hoverable = window.matchMedia("(hover: hover) and (pointer: fine)");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let rx = 0;
  let ry = 0;

  function apply() {
    frame = 0;
    stage.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
  }

  function onMove(event) {
    if (!hoverable.matches || still.matches || event.pointerType !== "mouse") return;
    const rect = zone.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    ry = Math.max(-MAX, Math.min(MAX, px * MAX * 2));
    rx = Math.max(-MAX, Math.min(MAX, -py * MAX * 2));
    stage.style.transitionDuration = ".15s";
    if (!frame) frame = requestAnimationFrame(apply);
  }

  function reset() {
    rx = 0;
    ry = 0;
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    stage.style.transitionDuration = ""; // retour au neutre en 0.4s ease-out
    stage.style.transform = "";
  }

  zone.addEventListener("pointermove", onMove);
  zone.addEventListener("pointerleave", reset);
  zone.addEventListener("pointercancel", reset);
})();
