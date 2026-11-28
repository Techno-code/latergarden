import { showDialog } from "../shared/dialog.js";
import { setupPhoto } from "./photo.js";
import { setupSketch } from "./sketch.js";
import { day } from "./storage.js";

export function showCreateCapsule(onCreate) {
  const inside = showDialog(
    "Plant a new capsule",
    `<form id="form">
      <label for="title">Capsule name</label>
      <input id="title" required maxlength="80" placeholder="A memory to come back to">
      <label for="to">For</label>
      <input id="to" value="Myself" required maxlength="70">
      <label for="when">Unlock date and time</label>
      <input id="when" type="datetime-local" required>
      <label for="note">Your note</label>
      <textarea id="note" placeholder="Dear future me…"></textarea>
      <div class="actions">
        <button type="button" class="secondary" id="draw">✎ Draw</button>
        <button type="button" class="secondary" id="addphoto">▧ Add image</button>
      </div>
      <input type="file" id="file" accept="image/*" hidden>
      <img class="contentimg" id="preview" hidden alt="Selected photo">
      <div id="sketch" hidden>
        <label for="pad">Sketch</label>
        <canvas id="pad" width="720" height="300"></canvas>
        <button type="button" class="secondary" id="clear">Clear sketch</button>
      </div>
      <p id="error" role="alert"></p>
      <button class="primary">Bury capsule</button>
    </form>`,
  );

  const form = inside.querySelector("#form");
  const when = form.querySelector("#when");
  const error = form.querySelector("#error");
  const tomorrow = new Date(Date.now() + day);
  when.value = new Date(tomorrow - tomorrow.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);

  const sketch = setupSketch(form);
  const photo = setupPhoto(form, error);

  form.onsubmit = (event) => {
    event.preventDefault();
    const title = form.querySelector("#title").value.trim();
    const to = form.querySelector("#to").value.trim();
    const note = form.querySelector("#note").value.trim();
    const at = new Date(when.value).getTime();
    const message =
      !title || !to
        ? "Add a name and recipient."
        : !(at > Date.now())
          ? "Choose a future unlock time."
          : photo.loading
            ? "Your image is still loading."
            : !note && !sketch.marked && !photo.data
              ? "Add a note, drawing, or image first."
              : "";

    if (message) {
      error.textContent = message;
      return;
    }

    onCreate({
      title,
      to,
      note,
      at,
      id: crypto.randomUUID(),
      created: Date.now(),
      photo: photo.data,
      drawing: sketch.toDataURL(),
      kind: photo.data || sketch.marked ? 2 : 1,
    });
  };
}
