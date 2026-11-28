import { useRef, useState } from "react";
import { readPhoto } from "./photo.js";
import { SketchPad } from "./sketch.jsx";
import { day } from "./storage.js";

function defaultUnlockTime() {
  const tomorrow = new Date(Date.now() + day);
  return new Date(tomorrow - tomorrow.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}

export function CapsuleForm({ onCreate }) {
  const [unlockTime] = useState(defaultUnlockTime);
  const [showSketch, setShowSketch] = useState(false);
  const [marked, setMarked] = useState(false);
  const [photo, setPhoto] = useState("");
  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [error, setError] = useState("");
  const pad = useRef(null);
  const fileInput = useRef(null);
  const photoRequest = useRef(0);

  async function selectPhoto(event) {
    const file = event.currentTarget.files[0];
    if (!file) return;

    const request = ++photoRequest.current;
    setLoadingPhoto(true);
    try {
      const data = await readPhoto(file);
      if (request !== photoRequest.current) return;
      setPhoto(data);
      setError("");
    } catch {
      if (request === photoRequest.current) {
        setError("Choose a supported image such as a JPEG or PNG.");
      }
    } finally {
      if (request === photoRequest.current) setLoadingPhoto(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = fields.get("title").trim();
    const to = fields.get("to").trim();
    const note = fields.get("note").trim();
    const at = new Date(fields.get("when")).getTime();
    const message =
      !title || !to
        ? "Add a name and recipient."
        : !(at > Date.now())
          ? "Choose a future unlock time."
          : loadingPhoto
            ? "Your image is still loading."
            : !note && !marked && !photo
              ? "Add a note, drawing, or image first."
              : "";

    if (message) {
      setError(message);
      return;
    }

    onCreate({
      title,
      to,
      note,
      at,
      id: crypto.randomUUID(),
      created: Date.now(),
      photo,
      drawing: marked ? pad.current.toDataURL() : "",
      kind: photo || marked ? 2 : 1,
    });
  }

  return (
    <form id="form" onSubmit={submit}>
      <label htmlFor="title">Capsule name</label>
      <input id="title" name="title" required maxLength={80} placeholder="A memory to come back to" />
      <label htmlFor="to">For</label>
      <input id="to" name="to" defaultValue="Myself" required maxLength={70} />
      <label htmlFor="when">Unlock date and time</label>
      <input id="when" name="when" type="datetime-local" defaultValue={unlockTime} required />
      <label htmlFor="note">Your note</label>
      <textarea id="note" name="note" placeholder="Dear future me…" />
      <div className="actions">
        <button
          type="button"
          className="secondary"
          id="draw"
          aria-controls="sketch"
          aria-expanded={showSketch}
          onClick={() => setShowSketch(!showSketch)}
        >
          ✎ Draw
        </button>
        <button type="button" className="secondary" id="addphoto" onClick={() => fileInput.current.click()}>
          ▧ Add image
        </button>
      </div>
      <input ref={fileInput} type="file" id="file" accept="image/*" hidden onChange={selectPhoto} />
      {photo && <img className="contentimg" id="preview" src={photo} alt="Selected photo" />}
      <SketchPad pad={pad} hidden={!showSketch} onMark={setMarked} />
      <p id="error" role="alert">{error}</p>
      <button className="primary" type="submit">Bury capsule</button>
    </form>
  );
}
