import { showDialog } from "./shared/dialog.js";
import { drawIcon } from "./shared/icons.js";

export function setupNavigation(goHome) {
  document.querySelector("#logo").append(drawIcon(3));
  document.querySelector("#home").onclick = goHome;
  document.querySelector("#help").onclick = () =>
    showDialog(
      "How it works",
      "<p><b>1. Fill a capsule.</b> Write a note, sketch something, or add a photo.</p><p><b>2. Bury it.</b> Pick a recipient and an unlock time. Your garden keeps the capsule in this browser.</p><p><b>3. Dig it up.</b> Return when the timer ends. For someone else, choose “Download to send” and share the HTML file. They can open it in their browser and dig on the chosen date.</p>",
    );
  document.querySelector("#profile").onclick = () =>
    showDialog(
      "My garden",
      "<p>Your capsules are saved in this browser on this device. Download a capsule to keep a separate copy or send it to someone.</p>",
    );
}
