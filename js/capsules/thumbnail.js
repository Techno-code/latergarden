import { drawIcon } from "../shared/icons.js";
import { capsuleState } from "./storage.js";

const colors = ["#e4ead8", "#f2e6cc", "#e0e9e8"];
export function createThumbnail(c, large = false) {
  let d = document.createElement("div");
  d.className = "thumb" + (large ? " hero" : "");
  d.style.backgroundColor = colors[c.kind];
  d.append(drawIcon(c.kind));
  let s = document.createElement("span");
  s.className = "status";
  s.textContent = {
    Ready: "✦ Ready to dig",
    Buried: "◷ Buried",
    Opened: "✓ Opened",
  }[capsuleState(c)];
  d.append(s);
  return d;
}
