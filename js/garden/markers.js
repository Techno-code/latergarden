import { capsuleState } from "../capsules/storage.js";

export function renderMarkers(capsules, openCapsule) {
  const container = document.querySelector("#markers");
  container.replaceChildren();
  const markers = capsules.slice(-5);
  markers.forEach((c, i) => {
    let b = document.createElement("button");
    b.className = "marker";
    b.style.left =
      (markers.length === 1 ? 50 : 21 + (i * 58) / (markers.length - 1)) + "%";
    b.textContent = String(capsules.indexOf(c) + 1).padStart(2, "0");
    b.setAttribute("aria-label", c.title + ", " + capsuleState(c));
    b.title = c.title;
    b.onclick = () => openCapsule(c.id);
    container.append(b);
  });
}
