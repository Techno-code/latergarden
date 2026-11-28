import { formatDate } from "../shared/format.js";

export function CapsuleDates({ capsule }) {
  return (
    <span className="capsule-dates">
      <span>Buried · {formatDate(capsule.created)}</span>
      <span>{capsule.openedAt ? "Opened · " + formatDate(capsule.openedAt) : "Opening date unknown"}</span>
    </span>
  );
}
