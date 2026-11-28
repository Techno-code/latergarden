import { useEffect, useRef } from "react";
import { capsuleState } from "../capsules/storage.js";
import { drawGarden } from "./scene.js";

export function Garden({ capsules, now, onOpen }) {
  const scene = useRef(null);
  const markers = capsules.slice(-5);
  const offset = capsules.length - markers.length;

  useEffect(() => {
    drawGarden(scene.current);
  }, []);

  return (
    <section className="land" aria-label="Interactive capsule garden">
      <canvas ref={scene} id="scene" width="640" height="140" aria-hidden="true" />
      <span className="plot">✿ &nbsp; Garden plot</span>
      <div id="markers">
        {markers.map((capsule, index) => (
          <button
            key={capsule.id}
            className="marker"
            style={{ left: (markers.length === 1 ? 50 : 21 + (index * 58) / (markers.length - 1)) + "%" }}
            aria-label={capsule.title + ", " + capsuleState(capsule, now)}
            title={capsule.title}
            onClick={() => onOpen(capsule.id)}
          >
            {String(offset + index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  );
}
