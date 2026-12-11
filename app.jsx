import ambientMusic from "./ambient-music.mp3";
import gardenLogo from "./images/icon.jpg";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CapsuleCollection } from "./js/capsules/collection.jsx";
import { CapsuleForm } from "./js/capsules/create.jsx";
import { CapsuleDetails } from "./js/capsules/details.jsx";
import { appleMusicTrack } from "./js/capsules/music.jsx";
import { capsulePhotos } from "./js/capsules/photo.js";
import {
  capsuleState,
  loadCapsules,
  saveCapsules,
} from "./js/capsules/storage.js";
import { Garden } from "./js/garden/markers.jsx";
import { Settings } from "./js/navigation.jsx";
import { Dialog } from "./js/shared/dialog.jsx";
import "./styles/base.css";
import "./styles/navigation.css";
import "./styles/garden.css";
import "./styles/collection.css";
import "./styles/thumbnail.css";
import "./styles/dialog.css";
import "./styles/capsule-form.css";
import "./styles/capsule-details.css";

function App({ initialCapsules }) {
  const [capsules, setCapsules] = useState(initialCapsules);
  const savedCapsules = useRef(initialCapsules);
  const [dialog, setDialog] = useState(null);
  const [now, setNow] = useState(Date.now);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function toggleMusic() {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  }

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  function save(update) {
    const next = update(savedCapsules.current);
    if (!saveCapsules(next)) return false;
    savedCapsules.current = next;
    setCapsules(next);
    return true;
  }

  function openCapsule(id) {
    setDialog({ type: "capsule", id });
  }

  function createCapsule(capsule) {
    if (save((current) => [...current, capsule])) {
      setDialog({ type: "planted", id: capsule.id });
    }
  }

  function digUpCapsule(id) {
    const target = savedCapsules.current.find((capsule) => capsule.id === id);
    if (!target || capsuleState(target) !== "Ready") return;
    const openedAt = Date.now();
    const saved = save((current) =>
      current.map((capsule) =>
        capsule.id === id ? { ...capsule, opened: true, openedAt } : capsule,
      ),
    );
    if (saved) openCapsule(id);
  }

  function deleteCapsule(id) {
    setDialog({ type: "delete", id });
  }

  function confirmDeleteCapsule(id) {
    if (save((current) => current.filter((capsule) => capsule.id !== id))) {
      setDialog(null);
    }
  }

  const selected = capsules.find((capsule) => capsule.id === dialog?.id);
  let dialogTitle;
  let dialogContent;
  let dialogExpanded = false;

  switch (dialog?.type) {
    case "create":
      dialogTitle = "Plant a new capsule";
      dialogContent = <CapsuleForm onCreate={createCapsule} />;
      break;
    case "capsule":
      if (selected?.opened) {
        dialogTitle = selected.title;
        dialogContent = <CapsuleDetails capsule={selected} />;
        const items = [
          selected.note?.trim(),
          selected.drawing,
          appleMusicTrack(selected.musicTrack),
        ];
        dialogExpanded =
          capsulePhotos(selected).length + items.filter(Boolean).length > 2;
      }
      break;
    case "planted":
      dialogTitle = "Capsule buried";
      dialogContent = (
        <>
          <p>
            Look for a mound of fresh soil. A flower will bloom when it’s time
            to dig.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => setDialog(null)}>
              Back to garden
            </button>
          </div>
        </>
      );
      break;
    case "settings":
      dialogTitle = "Settings";
      dialogContent = (
        <Settings isPlaying={isPlaying} onToggleMusic={toggleMusic} />
      );
      break;
    case "delete":
      if (selected) {
        dialogTitle = "Delete capsule?";
        dialogContent = (
          <>
            <p>
              “{selected.title}” will be permanently deleted. This cannot be
              undone.
            </p>
            <div className="actions">
              <button className="secondary" onClick={() => setDialog(null)}>
                Cancel
              </button>
              <button
                className="danger"
                onClick={() => confirmDeleteCapsule(selected.id)}
              >
                Delete capsule
              </button>
            </div>
          </>
        );
      }
      break;
  }

  return (
    <>
      <main>
        <section className="intro">
          <div className="header">
            <img
              className="header-icon"
              src={gardenLogo}
              alt="icon"
              style={{ width: 70, height: 70, objectFit: "cover" }}
            />
            <h1>
              Latergarden<span>.</span>
            </h1>
            <audio ref={audioRef} src={ambientMusic} loop preload="metadata" />
          </div>
          <div className="garden-actions">
            <button
              className="primary"
              id="new"
              onClick={() => setDialog({ type: "create" })}
            >
              + &nbsp;New capsule
            </button>
            <button
              className="avatar"
              title="Settings"
              aria-label="Settings"
              onClick={() => setDialog({ type: "settings" })}
            >
              ✿
            </button>
          </div>
        </section>
        <Garden
          capsules={capsules}
          now={now}
          onOpen={openCapsule}
          onDig={digUpCapsule}
        />
        <CapsuleCollection
          capsules={capsules}
          onOpen={openCapsule}
          onDelete={deleteCapsule}
        />
      </main>

      <footer>
        <div id="planted-by">
          <h2>Planted By:</h2>
          <div id="author-names">
            <a
              href="https://github.com/jasontang0706"
              target="_blank"
              rel="noreferrer"
            >
              <p>Songyang Tang 🌱</p>
            </a>
            <a
              href="https://github.com/Techno-code"
              target="_blank"
              rel="noreferrer"
            >
              <p>Sean Yang 🪴</p>
            </a>
          </div>
        </div>
      </footer>

      <Dialog
        title={dialogTitle}
        onClose={() => setDialog(null)}
        closeOnBackdropOrEscape={dialog?.type !== "create"}
        expanded={dialogExpanded}
      >
        {dialogContent}
      </Dialog>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <App initialCapsules={loadCapsules()} />,
);
