import { showDialog, shownCapsuleId } from "../shared/dialog.js";
import { escapeHtml } from "../shared/format.js";
import { downloadCapsule } from "./download.js";
import { capsuleState } from "./storage.js";
import { createThumbnail } from "./thumbnail.js";

export function showCapsule(c, onDig) {
  const st = capsuleState(c);
  const inside = showDialog(
    c.title,
    '<div id="picture"></div><div class="meta">TO ' +
      escapeHtml(c.to.toUpperCase()) +
      (c.sample ? " · SAMPLE CAPSULE" : "") +
      '</div><div id="details"></div><div class="actions" id="ops"></div>',
  );
  inside.dataset.capsule = c.id;
  const picture = inside.querySelector("#picture");
  const details = inside.querySelector("#details");
  const actions = inside.querySelector("#ops");
  picture.append(createThumbnail(c, true));
  details.innerHTML =
    st === "Opened"
      ? '<p class="note">' + escapeHtml(c.note) + "</p>"
      : "<p>" +
        (st === "Ready"
          ? "The wait is over. Dig here to uncover your memory."
          : "Buried until " + escapeHtml(new Date(c.at).toLocaleString()) + ".") +
        "</p>";
  if (st === "Opened")
    for (let src of [c.drawing, c.photo])
      if (src) {
        let im = new Image();
        im.className = "contentimg";
        im.alt = "Capsule keepsake";
        im.src = src;
        details.append(im);
      }
  if (st === "Ready") {
    let b = document.createElement("button");
    b.className = "primary";
    b.textContent = "Dig up capsule";
    b.onclick = () => {
      b.disabled = true;
      b.textContent = "Digging…";
      picture.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(-7px) rotate(-2deg)" },
          { transform: "translateY(0)" },
        ],
        { duration: 200, iterations: 3 },
      );
      setTimeout(() => onDig(c.id), 600);
    };
    actions.append(b);
  }
  if (!c.sample) {
    let b = document.createElement("button");
    b.className = "secondary";
    b.textContent = "Download to send";
    b.onclick = () => downloadCapsule(c);
    actions.append(b);
  }
}

export function refreshReadyCapsule(capsules, openCapsule) {
  const id = shownCapsuleId();
  const capsule = capsules.find((entry) => entry.id === id);
  if (capsule && capsuleState(capsule) === "Ready" && !document.querySelector("#ops .primary")) {
    openCapsule(id);
  }
}
