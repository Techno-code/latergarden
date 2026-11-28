import { CapsuleDates } from "./dates.jsx";
import { downloadCapsule } from "./download.js";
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
      {capsule.drawing && <img className="contentimg" alt="Capsule sketch" src={capsule.drawing} />}
      {capsule.photo && <img className="contentimg" alt="Capsule photo" src={capsule.photo} />}
      {!capsule.sample && (
        <div className="actions">
          <button className="secondary" onClick={() => downloadCapsule(capsule)}>Download to send</button>
        </div>
      )}
    </>
  );
}
