const track = document.querySelector("#project-track");
const controls = document.querySelector("[data-project-controls]");
const previous = controls.querySelector("[data-project-previous]");
const next = controls.querySelector("[data-project-next]");

function updateControls() {
  const end = track.scrollWidth - track.clientWidth;
  controls.hidden = end <= 1;
  previous.setAttribute("aria-disabled", String(track.scrollLeft <= 1));
  next.setAttribute("aria-disabled", String(track.scrollLeft >= end - 1));
}

function moveOneCard(button, direction) {
  if (button.getAttribute("aria-disabled") === "true") {
    return;
  }

  const [first, second] = track.children;
  const step =
    second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  track.scrollBy({ left: direction * step });
  updateControls();
}

previous.addEventListener("click", () => moveOneCard(previous, -1));
next.addEventListener("click", () => moveOneCard(next, 1));
track.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(track);
updateControls();
