import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CapsuleCollection } from "./js/capsules/collection.jsx";
import { CapsuleForm } from "./js/capsules/create.jsx";
import { CapsuleDetails } from "./js/capsules/details.jsx";
import { capsuleState, loadCapsules, saveCapsules } from "./js/capsules/storage.js";
import { Garden } from "./js/garden/markers.jsx";
import { Help, Navigation, StorageInfo } from "./js/navigation.jsx";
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
  const [filter, setFilter] = useState("All");
  const [dialog, setDialog] = useState(null);
  const [now, setNow] = useState(Date.now);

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
      setFilter("All");
      openCapsule(capsule.id);
    }
  }

  function digUpCapsule(id) {
    save((current) =>
      current.map((capsule) =>
        capsule.id === id ? { ...capsule, opened: true } : capsule,
      ),
    );
  }

  function goHome() {
    setFilter("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const selected = capsules.find((capsule) => capsule.id === dialog?.id);
  let dialogTitle;
  let dialogContent;

  switch (dialog?.type) {
    case "create":
      dialogTitle = "Plant a new capsule";
      dialogContent = <CapsuleForm onCreate={createCapsule} />;
      break;
    case "capsule":
      dialogTitle = selected.title;
      dialogContent = (
        <CapsuleDetails
          key={selected.id}
          capsule={selected}
          status={capsuleState(selected, now)}
          onDig={digUpCapsule}
        />
      );
      break;
    case "help":
      dialogTitle = "How it works";
      dialogContent = <Help />;
      break;
    case "storage":
      dialogTitle = "My garden";
      dialogContent = <StorageInfo />;
      break;
  }

  return (
    <>
      <Navigation
        onHome={goHome}
        onHelp={() => setDialog({ type: "help" })}
        onStorage={() => setDialog({ type: "storage" })}
      />
      <main>
        <section className="intro">
          <div>
            <div className="eyebrow"><span>✳</span> TIME CAPSULE GARDEN</div>
            <h1>My capsule garden<span>.</span></h1>
            <p>A little patch of earth for memories you want to meet again.</p>
          </div>
          <button className="primary" id="new" onClick={() => setDialog({ type: "create" })}>
            + &nbsp;New capsule
          </button>
        </section>
        <Garden capsules={capsules} now={now} onOpen={openCapsule} />
        <CapsuleCollection
          capsules={capsules}
          now={now}
          filter={filter}
          onFilter={setFilter}
          onOpen={openCapsule}
        />
      </main>
      <Dialog title={dialogTitle} onClose={() => setDialog(null)}>
        {dialogContent}
      </Dialog>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <App initialCapsules={loadCapsules()} />,
);
