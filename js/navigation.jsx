import { CapsuleIcon } from "./shared/icons.jsx";

export function Navigation({ onHome, onHelp, onStorage }) {
  return (
    <header>
      <div className="bar">
        <a className="brand" href="./"><span id="logo"><CapsuleIcon kind={3} /></span>Latergarden</a>
        <nav>
          <button className="current" onClick={onHome}>My garden</button>
          <button onClick={onHelp}>How it works</button>
        </nav>
        <button className="avatar" aria-label="Garden storage details" onClick={onStorage}>
          ✿
        </button>
      </div>
    </header>
  );
}

export function Help() {
  return (
    <>
      <p><b>1. Fill a capsule.</b> Write a note, sketch something, or add a photo.</p>
      <p><b>2. Bury it.</b> Pick a recipient and an unlock time. Your garden keeps the capsule in this browser.</p>
      <p><b>3. Dig it up.</b> Return when the timer ends. For someone else, choose “Download to send” and share the HTML file. They can open it in their browser and dig on the chosen date.</p>
    </>
  );
}

export function StorageInfo() {
  return (
    <p>Your capsules are saved in this browser on this device. Download a capsule to keep a separate copy or send it to someone.</p>
  );
}
