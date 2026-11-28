import { renderCollection, resetFilter } from "./js/capsules/collection.js";
import { showCreateCapsule } from "./js/capsules/create.js";
import { refreshReadyCapsule, showCapsule } from "./js/capsules/details.js";
import { capsuleState, loadCapsules, saveCapsules } from "./js/capsules/storage.js";
import { renderMarkers } from "./js/garden/markers.js";
import { drawGarden } from "./js/garden/scene.js";
import { setupNavigation } from "./js/navigation.js";

let capsules = loadCapsules();

function render() {
  renderCollection(capsules, openCapsule);
  renderMarkers(capsules, openCapsule);
}

function save(next) {
  if (!saveCapsules(next)) return false;
  capsules = next;
  render();
  return true;
}

function openCapsule(id) {
  const capsule = capsules.find((entry) => entry.id === id);
  showCapsule(capsule, digUpCapsule);
}

function digUpCapsule(id) {
  const next = capsules.map((entry) =>
    entry.id === id ? { ...entry, opened: true } : entry,
  );
  if (save(next)) openCapsule(id);
}

function createCapsule(capsule) {
  resetFilter();
  if (save([...capsules, capsule])) openCapsule(capsule.id);
}

setupNavigation(() => {
  resetFilter();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector("#new").onclick = () => showCreateCapsule(createCapsule);
document.querySelector("#sort").onchange = render;
drawGarden(document.querySelector("#scene"));
render();

let lastStates = capsules.map(capsuleState).join();
setInterval(() => {
  const states = capsules.map(capsuleState).join();
  if (states === lastStates) return;
  lastStates = states;
  render();
  refreshReadyCapsule(capsules, openCapsule);
}, 1000);
