import { useRef, useState } from "react";
import { CapsuleIcon } from "../shared/icons.jsx";
import { appleMusicTrack, MusicPicker } from "./music.jsx";
import { PhotoGallery } from "./photos.jsx";
import { SketchPad } from "./sketch.jsx";
import { UnlockPicker, unlockTimestamp } from "./unlock.jsx";

const templates = [
  {
    name: "Jar",
    prompt: "What would you like your future self to remember?",
    title: "Hello future me!",
    to: "Myself",
    note: "Dear future me,",
  },
  {
    name: "Letter",
    prompt: "Who would you love to surprise with a letter?",
    title: "A letter for you",
    to: "",
    note: "Dear friend,",
  },
  {
    name: "Snapshot",
    prompt:
      "Start with a picture of your life today. What was happening just outside the frame?",
    title: "Life lately",
    to: "Myself",
    note: "",
  },
  { name: "Blank template", prompt: "", title: "", to: "", note: "" },
];

export function CapsuleForm({ onCreate }) {
  const [kind, setKind] = useState(0);
  const [drafts, setDrafts] = useState(templates);
  const [timing, setTiming] = useState({});
  const [custom, setCustom] = useState({ date: "", time: "" });
  const [images, setImages] = useState([]);
  const [track, setTrack] = useState("");
  const [cover, setCover] = useState(null);
  const [showSketch, setShowSketch] = useState(false);
  const [marked, setMarked] = useState(false);
  const [error, setError] = useState("");
  const pad = useRef(null);
  const draft = drafts[kind];
  const choice = timing[kind] ?? (kind === 3 ? "" : "1 week");

  function edit(event) {
    const { name, value } = event.target;
    setDrafts((current) =>
      current.map((item, index) =>
        index === kind ? { ...item, [name]: value } : item,
      ),
    );
  }

  function submit(event) {
    event.preventDefault();
    const created = Date.now();
    const at = unlockTimestamp(choice, custom, created);
    const title = draft.title.trim();
    const to = draft.to.trim();
    const note = draft.note.trim();
    if (!title || !to) return setError("Add a name and recipient.");
    if (!(at > created)) return setError("Choose a future unlock time.");
    if (images.some((image) => image.failed))
      return setError("Remove unreadable images to continue.");
    if (images.some((image) => !image.data))
      return setError("Your images are still loading.");
    const pendingTrack = new FormData(event.currentTarget).get("musicLink")?.trim();
    const song = track || (pendingTrack && appleMusicTrack(pendingTrack)?.href);
    if (pendingTrack && !song) return setError("Check the Apple Music song link.");
    if (!note && !marked && !images.length && !song)
      return setError("Add a note, drawing, image, or song first.");

    const coverIndex = images.findIndex((image) => image.id === cover);
    onCreate({
      id: crypto.randomUUID(),
      kind,
      title,
      to,
      note,
      at,
      created,
      ...(song && { musicTrack: song }),
      photos: images.map((image) => image.data),
      ...(coverIndex >= 0 && { signPhotoIndex: coverIndex }),
      drawing: marked ? pad.current.toDataURL() : "",
    });
  }

  const gallery = (
    <PhotoGallery
      images={images}
      setImages={setImages}
      cover={cover}
      setCover={setCover}
    />
  );

  return (
    <form id="form" onSubmit={submit}>
      <fieldset className="icon-picker">
        <legend>Capsule template</legend>
        <div>
          {templates.map((template, index) => (
            <label key={template.name}>
              <input
                type="radio"
                name="template"
                checked={kind === index}
                onChange={() => {
                  setKind(index);
                  setError("");
                }}
              />
              <CapsuleIcon kind={index} />
              {template.name}
            </label>
          ))}
        </div>
      </fieldset>
      {draft.prompt && <p className="template-prompt">{draft.prompt}</p>}
      {kind === 2 && gallery}
      <div className="draft-fields">
        <div>
          <label htmlFor="title">Capsule name</label>
          <input
            id="title"
            name="title"
            required
            maxLength={80}
            value={draft.title}
            onChange={edit}
          />
        </div>
        <div>
          <label htmlFor="to">For</label>
          <input
            id="to"
            name="to"
            required
            maxLength={70}
            value={draft.to}
            onChange={edit}
            placeholder={kind === 1 ? "Recipient’s name" : undefined}
          />
        </div>
      </div>
      <label htmlFor="note">{kind === 2 ? "Caption" : "Your note"}</label>
      <textarea id="note" name="note" value={draft.note} onChange={edit} />
      {kind !== 2 && gallery}
      {!showSketch && (
        <button
          type="button"
          className="secondary"
          onClick={() => setShowSketch(true)}
        >
          ✎ Draw
        </button>
      )}
      {showSketch && (
        <SketchPad
          pad={pad}
          onMark={setMarked}
          onRemove={() => {
            setMarked(false);
            setShowSketch(false);
          }}
        />
      )}
      <MusicPicker track={track} onChange={setTrack} />
      <UnlockPicker
        choice={choice}
        custom={custom}
        onCustom={setCustom}
        onSelect={(value) =>
          setTiming((current) => ({ ...current, [kind]: value }))
        }
      />
      <p id="error" role="alert">
        {error}
      </p>
      <button className="primary" type="submit">
        Bury capsule
      </button>
    </form>
  );
}
