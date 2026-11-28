import { escapeHtml } from "./format.js";

const modal = document.querySelector("#modal");
const inside = document.querySelector("#inside");

modal.onclick = (event) => {
  if (event.target === modal) modal.close();
};

export function shownCapsuleId() {
  return modal.open ? inside.dataset.capsule : undefined;
}

export function showDialog(title, html) {
  delete inside.dataset.capsule;
  inside.innerHTML =
    '<button class="close" aria-label="Close">×</button><h2>' +
    escapeHtml(title) +
    "</h2>" +
    html;
  inside.querySelector(".close").onclick = () => modal.close();
  if (!modal.open) modal.showModal();
  return inside;
}
