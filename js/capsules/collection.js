import { escapeHtml, formatDate } from "../shared/format.js";
import { capsuleState } from "./storage.js";
import { createThumbnail } from "./thumbnail.js";

const sort = document.querySelector("#sort");
const count = document.querySelector("#count");
const tabs = document.querySelector("#tabs");
const cards = document.querySelector("#cards");
let filter = "All";

export function resetFilter() {
  filter = "All";
}

export function renderCollection(capsules, openCapsule) {
  const list = capsules
    .filter((c) => filter === "All" || capsuleState(c) === filter)
    .sort((a, b) =>
      sort.value === "title"
        ? a.title.localeCompare(b.title)
        : sort.value === "recent"
          ? b.created - a.created
          : a.at - b.at,
    );
  count.textContent = capsules.length;
  tabs.replaceChildren();
  for (let f of ["All", "Buried", "Ready", "Opened"]) {
    let b = document.createElement("button");
    b.textContent = f === "All" ? "All capsules" : f;
    b.className = f === filter ? "active" : "";
    b.onclick = () => {
      filter = f;
      renderCollection(capsules, openCapsule);
    };
    tabs.append(b);
  }
  cards.replaceChildren();
  list.forEach((c) => {
    let b = document.createElement("button");
    b.className = "card";
    b.append(createThumbnail(c));
    let body = document.createElement("div");
    body.className = "cardbody";
    body.innerHTML =
      '<div class="meta">' +
      (c.sample ? "SAMPLE CAPSULE" : "TO " + escapeHtml(c.to.toUpperCase())) +
      "</div><h3>" +
      escapeHtml(c.title) +
      '</h3><div class="cardfoot">◷ &nbsp;' +
      (capsuleState(c) === "Ready"
        ? "Ready to open"
        : capsuleState(c) === "Opened"
          ? "Opened"
          : "Unlocks") +
      " · " +
      formatDate(c.at) +
      "</div>";
    b.append(body);
    b.onclick = () => openCapsule(c.id);
    cards.append(b);
  });
  if (!list.length)
    cards.innerHTML =
      '<p class="empty">No ' + filter.toLowerCase() + " capsules here yet.</p>";
}
