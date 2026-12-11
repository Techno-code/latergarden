import { CapsuleMusic } from "./music.jsx";
import { capsulePhotos } from "./photo.js";
import { CapsuleDates } from "./dates.jsx";
import { CapsuleIcon } from "../shared/icons.jsx";

const layouts = [
  { style: "jar", writing: "Note" },
  { style: "letter", writing: "Letter" },
  { style: "snapshot", writing: "Caption" },
  { style: "blank", writing: "Note" },
];

export function CapsuleDetails({ capsule }) {
  const layout = layouts[capsule.kind] ?? layouts[0];
  const photos = capsulePhotos(capsule);
  const gallery = photos.length > 0 && (
    <section className="capsule-section" aria-labelledby="capsule-images">
      <h3 id="capsule-images">Images</h3>
      <div className="capsule-images">
        {photos.map((src, index) => (
          <img key={index} alt={`Capsule image ${index + 1}`} src={src} />
        ))}
      </div>
    </section>
  );

  return (
    <article className={`capsule-details capsule-details--${layout.style}`}>
      <div className="capsule-byline">
        <CapsuleIcon kind={capsule.kind} />
        <div>
          <div className="meta">
            TO {capsule.to.toUpperCase()}{capsule.sample && " · SAMPLE CAPSULE"}
          </div>
          <CapsuleDates capsule={capsule} />
        </div>
      </div>
      {capsule.musicTrack && <CapsuleMusic track={capsule.musicTrack} />}
      {layout.style === "snapshot" && gallery}
      {capsule.note && (
        <section className="capsule-section capsule-writing" aria-labelledby="capsule-writing">
          <h3 id="capsule-writing">{layout.writing}</h3>
          <p className="note">{capsule.note}</p>
        </section>
      )}
      {layout.style !== "snapshot" && gallery}
      {capsule.drawing && (
        <section className="capsule-section capsule-sketch" aria-labelledby="capsule-sketch">
          <h3 id="capsule-sketch">Sketch</h3>
          <img alt="Capsule sketch" src={capsule.drawing} />
        </section>
      )}
    </article>
  );
}
