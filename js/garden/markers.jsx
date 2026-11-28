import { CapsuleDates } from "../capsules/dates.jsx";
import { CapsuleArtwork } from "../shared/icons.jsx";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { capsuleState } from "../capsules/storage.js";
import { drawGarden } from "./scene.js";
import buriedArt from "./art/buried.png";
import readyArt from "./art/ready.png";
import openedArt from "./art/opened.png";

const signs = {
  Buried: { image: buriedArt, label: "Buried" },
  Ready: { image: readyArt, label: "Dig here" },
  Opened: { image: openedArt, label: "Opened" },
};

function Plot({ capsule, number, status, onDig, onOpen }) {
  const sign = signs[status];
  const marker = (
    <>
      <img alt="" src={sign.image} draggable="false" />
      {status === "Opened" && (
        <span className="unearthed-capsule">
          <CapsuleArtwork capsule={capsule} />
        </span>
      )}
      <span className="plot-sign">
        <span className="sign-heading">
          <CapsuleArtwork capsule={capsule} />
          <span>{sign.label}</span>
        </span>
        {status === "Opened" && <CapsuleDates capsule={capsule} />}
      </span>
    </>
  );

  return (
    <div className="plot">
      {status === "Buried" ? (
        <div className="marker buried">{marker}</div>
      ) : (
        <button
          className={"marker " + status.toLowerCase()}
          aria-label={
            status === "Ready" ? "Dig up capsule " + number : undefined
          }
          title={status === "Opened" ? "Revisit " + capsule.title : undefined}
          onClick={() =>
            status === "Ready" ? onDig(capsule.id) : onOpen(capsule.id)
          }
        >
          {marker}
        </button>
      )}
    </div>
  );
}

export function Garden({ capsules, now, onOpen, onDig }) {
  const viewport = useRef(null);
  const track = useRef(null);
  const previousCount = useRef(capsules.length);
  const [edges, setEdges] = useState({ first: true, last: true });
  const ordered = useMemo(
    () =>
      capsules
        .map((capsule, index) => ({ capsule, number: index + 1 }))
        .sort((a, b) => a.capsule.at - b.capsule.at),
    [capsules],
  );

  useLayoutEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 140;
    drawGarden(canvas);
    track.current.style.backgroundImage = "url(" + canvas.toDataURL() + ")";
  }, []);

  useEffect(() => {
    const view = viewport.current;
    function updateEdges() {
      setEdges({
        first: view.scrollLeft <= 1,
        last: view.scrollLeft + view.clientWidth >= view.scrollWidth - 1,
      });
    }
    function wheel(event) {
      if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY)
        return;
      const scale = [1, 16, view.clientWidth][event.deltaMode] ?? 1;
      const before = view.scrollLeft;
      view.scrollLeft += event.deltaY * scale;
      if (view.scrollLeft !== before) event.preventDefault();
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(view);
    observer.observe(track.current);
    view.addEventListener("scroll", updateEdges);
    view.addEventListener("wheel", wheel, { passive: false });
    updateEdges();
    return () => {
      observer.disconnect();
      view.removeEventListener("scroll", updateEdges);
      view.removeEventListener("wheel", wheel);
    };
  }, []);

  useLayoutEffect(() => {
    if (capsules.length > previousCount.current) {
      const index = ordered.findIndex(
        (plot) => plot.number === capsules.length,
      );
      const plot = track.current?.children[index];
      if (!plot || !viewport.current) return;

      viewport.current.scrollLeft =
        plot.offsetLeft +
        plot.offsetWidth / 2 -
        viewport.current.clientWidth / 2;
    }
    previousCount.current = capsules.length;
  }, [ordered, capsules]);

  const readyPlots = ordered.filter(({ capsule }) => capsuleState(capsule, now) === "Ready");
  const readyIndex = ordered.indexOf(readyPlots[0]);
  const readyMessage = readyPlots.length === 1 ? "A capsule is ready to dig up!"
    : readyPlots.length > 1 ? readyPlots.length + " capsules are ready to dig up!" : "";

  function goToReady() {
    const plot = track.current.children[readyIndex];
    const button = plot.querySelector(".marker");
    button.focus({ preventScroll: true });
    const view = viewport.current;
    view.scrollTo({
      left: plot.offsetLeft + plot.offsetWidth / 2 - view.clientWidth / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function browse(direction) {
    const view = viewport.current;
    view.scrollBy({
      left: direction * view.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section className="land" aria-label="Capsule garden">
      <div
        className="garden-scroll"
        ref={viewport}
        tabIndex={0}
        aria-label="Scroll through garden plots"
        role="region"
      >
        <div className="garden-track" ref={track}>
          {ordered.map(({ capsule, number }) => (
            <Plot
              key={capsule.id}
              number={number}
              capsule={capsule}
              status={capsuleState(capsule, now)}
              onDig={onDig}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
      <div className="garden-unlock">
        <span role="status">{readyMessage}</span>
        {readyIndex >= 0 && <button className="secondary" onClick={goToReady}>Go to unlocked capsule</button>}
      </div>
      <div className="garden-controls">
        <button
          disabled={edges.first}
          onClick={() => browse(-1)}
          aria-label="Earlier plots"
        >
          ← Earlier
        </button>
        <button
          disabled={edges.last}
          onClick={() => browse(1)}
          aria-label="Later plots"
        >
          Later →
        </button>
      </div>
    </section>
  );
}
