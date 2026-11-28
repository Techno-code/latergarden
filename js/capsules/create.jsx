import { useRef, useState } from "react";
import { CapsuleIcon } from "../shared/icons.jsx";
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
  const [unlockDateTime] = useState(defaultUnlockTime);
  const [unlockDate, unlockTime] = unlockDateTime.split("T");
  const [showSketch, setShowSketch] = useState(false);
  const [icon, setIcon] = useState(0);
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

  function removePhoto() {
    photoRequest.current++;
    fileInput.current.value = "";
    setPhoto("");
    setLoadingPhoto(false);
    setError("");
    if (icon === "photo") setIcon(0);
  }

  function removeSketch() {
    setMarked(false);
    setShowSketch(false);
  }

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = fields.get("title").trim();
    const to = fields.get("to").trim();
    const note = fields.get("note").trim();
    const at = new Date(
      `${fields.get("date")}T${fields.get("time")}`,
    ).getTime();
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
      kind: icon === "photo" ? 2 : icon,
      usePhotoIcon: icon === "photo",
    });
  }

  return (
    <form id="form" onSubmit={submit}>
      <label htmlFor="title">Capsule name</label>
      <input
        id="title"
        name="title"
        required
        maxLength={80}
        placeholder="A memory to come back to"
      />
      <label htmlFor="to">For</label>
      <input id="to" name="to" defaultValue="Myself" required maxLength={70} />
      <label htmlFor="date">Unlock date</label>
      <input
        id="date"
        name="date"
        type="date"
        defaultValue={unlockDate}
        required
      />

      <label htmlFor="time">Unlock time</label>
      <input
        id="time"
        name="time"
        type="time"
        defaultValue={unlockTime}
        required
      />
      <label htmlFor="note">Your note</label>
      <textarea id="note" name="note" placeholder="Dear future me…" />
      <div className="actions">
        {!showSketch && (
          <button
            type="button"
            className="secondary"
            id="draw"
            onClick={() => setShowSketch(true)}
          >
            ✎ Draw
          </button>
        )}
        <button
          type="button"
          className="secondary"
          id="addphoto"
          onClick={() => fileInput.current.click()}
        >
          {photo ? "Replace image" : "▧ Add image"}
        </button>
      </div>
      <input
        ref={fileInput}
        type="file"
        id="file"
        accept="image/*"
        hidden
        onChange={selectPhoto}
      />
      {photo && (
        <img
          className="contentimg"
          id="preview"
          src={photo}
          alt="Selected photo"
        />
      )}
      {(photo || loadingPhoto) && (
        <button type="button" className="secondary" onClick={removePhoto}>
          Remove image
        </button>
      )}
      {showSketch && (
        <SketchPad pad={pad} onMark={setMarked} onRemove={removeSketch} />
      )}
      <fieldset className="icon-picker">
        <legend>Garden sign icon</legend>
        <div>
          {["Jar", "Letter", "Snapshot", ...(photo ? ["My photo"] : [])].map(
            (label, index) => {
              const value = index === 3 ? "photo" : index;
              return (
                <label key={label}>
                  <input
                    type="radio"
                    name="signIcon"
                    checked={icon === value}
                    onChange={() => setIcon(value)}
                  />
                  {value === "photo" ? (
                    <img className="photo-icon" src={photo} alt="" />
                  ) : (
                    <CapsuleIcon kind={value} />
                  )}
                  {label}
                </label>
              );
            },
          )}
        </div>
      </fieldset>
      <p id="error" role="alert">
        {error}
      </p>
      <button className="primary" type="submit">
        Bury capsule
      </button>
    </form>
  );
}
