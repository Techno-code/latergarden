import { useState } from "react";
import { formatDate } from "../shared/format.js";
import { capsuleState } from "./storage.js";
import { CapsuleThumbnail } from "./thumbnail.jsx";

const sorters = {
  soon: (a, b) => a.at - b.at,
  recent: (a, b) => b.created - a.created,
  title: (a, b) => a.title.localeCompare(b.title),
};

const statusLabels = { Ready: "Ready to open", Opened: "Opened", Buried: "Unlocks" };

function CapsuleCard({ capsule, status, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(capsule.id)}>
      <CapsuleThumbnail kind={capsule.kind} status={status} />
      <div className="cardbody">
        <div className="meta">
          {capsule.sample ? "SAMPLE CAPSULE" : "TO " + capsule.to.toUpperCase()}
        </div>
        <h3>{capsule.title}</h3>
        <div className="cardfoot">◷ &nbsp;{statusLabels[status]} · {formatDate(capsule.at)}</div>
      </div>
    </button>
  );
}

export function CapsuleCollection({ capsules, now, filter, onFilter, onOpen }) {
  const [sort, setSort] = useState("soon");
  const list = capsules
    .filter((capsule) => filter === "All" || capsuleState(capsule, now) === filter)
    .sort(sorters[sort]);

  return (
    <section className="collection">
      <div className="row">
        <h2>My capsules <small id="count">{capsules.length}</small></h2>
        <select id="sort" aria-label="Sort capsules" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="soon">Unlock date</option>
          <option value="recent">Newest first</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
      <div className="tabs" id="tabs">
        {["All", "Buried", "Ready", "Opened"].map((label) => (
          <button
            key={label}
            className={label === filter ? "active" : ""}
            aria-pressed={label === filter}
            onClick={() => onFilter(label)}
          >
            {label === "All" ? "All capsules" : label}
          </button>
        ))}
      </div>
      <div id="cards">
        {list.map((capsule) => (
          <CapsuleCard key={capsule.id} capsule={capsule} status={capsuleState(capsule, now)} onOpen={onOpen} />
        ))}
        {list.length === 0 && <p className="empty">No {filter.toLowerCase()} capsules here yet.</p>}
      </div>
    </section>
  );
}
