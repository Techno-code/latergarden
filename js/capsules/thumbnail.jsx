import { CapsuleArtwork } from "../shared/icons.jsx";

const colors = ["#e4ead8", "#f2e6cc", "#e0e9e8", "#eee8da"];
const labels = {
  Ready: "✦ Ready to dig",
  Buried: "◷ Buried",
  Opened: "✓ Opened",
};

export function CapsuleThumbnail({ capsule, status, large = false }) {
  return (
    <div className={large ? "thumb hero" : "thumb"} style={{ backgroundColor: colors[capsule.kind] }}>
      <CapsuleArtwork capsule={capsule} />
      <span className="status">{labels[status]}</span>
    </div>
  );
}
