export function Settings({ isPlaying, onToggleMusic }) {
  return (
    <section className="settings">
      <button class="music button" type="button" onClick={onToggleMusic}>
        {isPlaying ? "♫ Music playing" : "♪ Play ambient music"}
      </button>
      <h3>How it works</h3>
      <p>
        Write a note, sketch a picture, or tuck in a photo. Choose an unlock
        time and bury your capsule.
      </p>
      <p>
        A mound marks a buried memory. Browse earlier and later plots, then dig
        where a golden flower blooms. An open hollow marks a memory you’ve
        already uncovered.
      </p>
      <h3>Storage and sharing</h3>
      <p>
        Your garden lives in this browser on this device. Choose “Download to
        send” just after burying a capsule or after opening it to keep a
        separate copy.
      </p>
    </section>
  );
}
