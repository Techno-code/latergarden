import jar from "../../images/jar-icon.png";
import letter from "../../images/letter-icon.png";
import snapshot from "../../images/snapshot-icon.png";
import blank from "../../images/blank-template.png";

const icons = [jar, letter, snapshot, blank];

export function CapsuleIcon({ kind }) {
  return <img className="capsule-icon" src={icons[kind] ?? jar} alt="" draggable="false" />;
}
