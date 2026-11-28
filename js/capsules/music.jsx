import { useState } from "react";

const appleHosts = new Set(["music.apple.com", "itunes.apple.com", "embed.music.apple.com"]);

export function appleMusicTrack(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" || !appleHosts.has(url.hostname) ||
      url.username || url.password || url.port) return null;

  const match = url.pathname.match(/^\/([a-z]{2})\/(album|song)\/(?:[^/]+\/)?(\d+)\/?$/);
  if (!match) return null;

  const trackId = url.searchParams.get("i");
  if ((match[2] === "album" || trackId !== null) && !/^\d+$/.test(trackId ?? "")) {
    return null;
  }

  const track = new URL(url.pathname, "https://music.apple.com");
  if (trackId) track.searchParams.set("i", trackId);
  return track;
}

export function MusicPicker({ track, onChange }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function addTrack() {
    const song = appleMusicTrack(input.trim());
    if (!song) {
      setError("Paste a song link from Apple Music or the iTunes Store.");
      return;
    }
    onChange(song.href);
    setInput("");
    setError("");
  }

  return (
    <details className="music-picker" open={track ? true : undefined}>
      <summary>♫ Add music</summary>
      {track ? (
        <div className="actions">
          <a href={track} target="_blank" rel="noreferrer">View attached song</a>
          <button type="button" className="secondary" onClick={() => onChange("")}>Remove song</button>
        </div>
      ) : (
        <>
          <label htmlFor="music-link">Apple Music song link</label>
          <div className="music-link-row">
            <input id="music-link" name="musicLink" type="text" inputMode="url" value={input}
              placeholder="https://music.apple.com/…"
              onChange={(event) => { setInput(event.target.value); setError(""); }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addTrack();
                }
              }} />
            <button type="button" className="secondary" onClick={addTrack}>Attach song</button>
          </div>
          <p>Use the song’s share link from <a href="https://music.apple.com" target="_blank" rel="noreferrer">Apple Music</a>.</p>
          {error && <p role="alert">{error}</p>}
        </>
      )}
    </details>
  );
}

export function CapsuleMusic({ track }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const song = appleMusicTrack(track);
  if (!song) return null;
  const player = new URL(song.pathname + song.search, "https://embed.music.apple.com");

  return (
    <section className="capsule-music" aria-label="Capsule soundtrack">
      {showPlayer ? (
        <iframe
          src={player.href}
          title="Apple Music song preview"
          allow="encrypted-media"
          sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-storage-access-by-user-activation"
        />
      ) : (
        <button type="button" className="secondary" onClick={() => setShowPlayer(true)}>
          ♫ Load music preview
        </button>
      )}
      <a href={song.href} target="_blank" rel="noreferrer">Open in Apple Music</a>
    </section>
  );
}
