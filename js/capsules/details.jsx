import { useRef, useState } from "react";
import { downloadCapsule } from "./download.js";
import { CapsuleThumbnail } from "./thumbnail.jsx";

export function CapsuleDetails({ capsule, status, onDig }) {
  const picture = useRef(null);
  const [digging, setDigging] = useState(false);

  function dig() {
    setDigging(true);
    picture.current.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-7px) rotate(-2deg)" },
        { transform: "translateY(0)" },
      ],
      { duration: 200, iterations: 3 },
    );
    window.setTimeout(() => {
      onDig(capsule.id);
      setDigging(false);
    }, 600);
  }

  return (
    <>
      <div id="picture" ref={picture}>
        <CapsuleThumbnail kind={capsule.kind} status={status} large />
      </div>
      <div className="meta">
        TO {capsule.to.toUpperCase()}{capsule.sample && " · SAMPLE CAPSULE"}
      </div>
      <div id="details">
        {status === "Opened" ? (
          <>
            <p className="note">{capsule.note}</p>
            {capsule.drawing && <img className="contentimg" alt="Capsule keepsake" src={capsule.drawing} />}
            {capsule.photo && <img className="contentimg" alt="Capsule keepsake" src={capsule.photo} />}
          </>
        ) : (
          <p>
            {status === "Ready"
              ? "The wait is over. Dig here to uncover your memory."
              : "Buried until " + new Date(capsule.at).toLocaleString() + "."}
          </p>
        )}
      </div>
      <div className="actions" id="ops">
        {status === "Ready" && (
          <button className="primary" disabled={digging} onClick={dig}>
            {digging ? "Digging…" : "Dig up capsule"}
          </button>
        )}
        {!capsule.sample && (
          <button className="secondary" onClick={() => downloadCapsule(capsule)}>
            Download to send
          </button>
        )}
      </div>
    </>
  );
}
