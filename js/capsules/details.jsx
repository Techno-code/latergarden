import { CapsuleMusic } from "./music.jsx";
import { capsulePhotos } from "./photo.js";
import { CapsuleDates } from "./dates.jsx";
import { CapsuleThumbnail } from "./thumbnail.jsx";

export function CapsuleDetails({ capsule }) {
  return (
    <>
      <div id="picture">
        <CapsuleThumbnail capsule={capsule} status="Opened" large />
      </div>
      <div className="meta">
        TO {capsule.to.toUpperCase()}{capsule.sample && " · SAMPLE CAPSULE"}
      </div>
      <CapsuleDates capsule={capsule} />
      <p className="note">{capsule.note}</p>
      {capsule.musicTrack && <CapsuleMusic key={capsule.musicTrack} track={capsule.musicTrack} />}
      {capsule.drawing && <img className="contentimg" alt="Capsule sketch" src={capsule.drawing} />}
      {capsulePhotos(capsule).map((src, index) => (
        <img key={index} className="contentimg" alt={"Capsule photo " + (index + 1)} src={src} />
      ))}
    </>
  );
}
