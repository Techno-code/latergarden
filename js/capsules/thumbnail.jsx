import { CapsuleIcon } from "../shared/icons.jsx";

const colors = ["#e4ead8", "#f2e6cc", "#e0e9e8"];
const labels = {
  Ready: "✦ Ready to dig",
  Buried: "◷ Buried",
  Opened: "✓ Opened",
};

export function CapsuleThumbnail({ kind, status, large = false }) {
  return (
    <div className={large ? "thumb hero" : "thumb"} style={{ backgroundColor: colors[kind] }}>
      <CapsuleIcon kind={kind} />
      <span className="status">{labels[status]}</span>
    </div>
  );
}
