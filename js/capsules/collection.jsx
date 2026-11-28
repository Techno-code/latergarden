import { useState } from "react";
import { formatDate } from "../shared/format.js";
import { CapsuleThumbnail } from "./thumbnail.jsx";

const sorters = {
  soon: (a, b) => a.at - b.at,
  recent: (a, b) => b.created - a.created,
  title: (a, b) => a.title.localeCompare(b.title),
};

function CapsuleCard({ capsule, onOpen, onDelete }) {
  return (
    <div className="card">
      <button className="open-card" onClick={() => onOpen(capsule.id)}>
        <CapsuleThumbnail capsule={capsule} status="Opened" />
        <div className="cardbody">
          <div className="meta">
            {capsule.sample ? "SAMPLE CAPSULE" : "TO " + capsule.to.toUpperCase()}
          </div>
          <h3>{capsule.title}</h3>
          <div className="cardfoot">
            <span>◷ &nbsp;Unlocked · {formatDate(capsule.at)}</span>
          </div>
        </div>
      </button>
      <button
        type="button"
        className="delete-card"
        aria-label={"Delete " + capsule.title}
        onClick={() => onDelete(capsule.id)}
      >
        Delete
      </button>
    </div>
  );
}

export function CapsuleCollection({ capsules, onOpen, onDelete }) {
  const [sort, setSort] = useState("soon");
  const list = capsules
    .filter((capsule) => capsule.opened)
    .sort(sorters[sort]);

  return (
    <section className="collection">
      <div className="row">
        <h2>Opened capsules <small id="count">{list.length}</small></h2>
        <select id="sort" aria-label="Sort capsules" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="soon">Unlock date</option>
          <option value="recent">Newest first</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
      <div id="cards">
        {list.map((capsule) => (
          <CapsuleCard key={capsule.id} capsule={capsule} onOpen={onOpen} onDelete={onDelete} />
        ))}
        {list.length === 0 && <p className="empty">Memories you dig up will appear here.</p>}
      </div>
    </section>
  );
}
