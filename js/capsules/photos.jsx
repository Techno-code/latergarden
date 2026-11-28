import { useRef } from "react";
import { readPhoto } from "./photo.js";

export function PhotoGallery({ images, setImages, cover, setCover }) {
  const input = useRef(null);

  async function addImages(event) {
    const entries = Array.from(event.target.files, (file) => ({
      id: crypto.randomUUID(), name: file.name, file,
    }));
    event.target.value = "";
    setImages((current) => [...current, ...entries.map(({ id, name }) => ({ id, name }))]);
    for (const entry of entries) {
      let result;
      try {
        result = { data: await readPhoto(entry.file) };
      } catch {
        result = { failed: true };
      }
      setImages((current) => current.map((image) =>
        image.id === entry.id ? { ...image, ...result } : image
      ));
    }
  }

  function remove(id) {
    setImages((current) => current.filter((image) => image.id !== id));
    if (cover === id) setCover(null);
  }

  return (
    <section className="photo-gallery" aria-label="Attached images">
      <button type="button" className="secondary" onClick={() => input.current.click()}>▧ Add images</button>
      <input ref={input} type="file" multiple accept="image/*" hidden onChange={addImages} />
      {images.length > 0 && (
        <div className="photo-grid">
          {images.map((image) => (
            <div className="photo-tile" key={image.id}>
              {image.data ? <img src={image.data} alt={image.name} /> :
                <span role="status">{image.failed ? "Couldn’t read " + image.name : "Loading…"}</span>}
              <button type="button" className="remove-image" aria-label={"Remove " + image.name}
                onClick={() => remove(image.id)}>×</button>
              {image.data && (
                <button type="button" className="cover-choice" aria-pressed={cover === image.id}
                  onClick={() => setCover(cover === image.id ? null : image.id)}>
                  {cover === image.id ? "✓ On garden sign" : "Use on garden sign"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
