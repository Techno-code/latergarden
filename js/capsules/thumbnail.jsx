import { CapsuleIcon } from "../shared/icons.jsx";

const colors = ["#e4ead8", "#f2e6cc", "#e0e9e8", "#eee8da"];
const labels = {
  Ready: "✦ Ready to dig",
  Buried: "◷ Buried",
  Opened: "✓ Opened",
};

export function CapsuleThumbnail({ capsule, status }) {
  return (
    <div className="thumb" style={{ backgroundColor: colors[capsule.kind] }}>
      <CapsuleIcon kind={capsule.kind} />
      <span className="status">{labels[status]}</span>
    </div>
  );
}
