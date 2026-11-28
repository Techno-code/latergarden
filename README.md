# Latergarden

A pixel-art garden for time capsules. Write a note, draw a sketch, or attach a photo, then choose when the capsule can be dug up. Garden marker 01 contains a sample you can open immediately.

## Run locally

From the project directory, run `python3 -m http.server 8000` and open http://localhost:8000 in your browser. The site uses vanilla JavaScript, HTML, CSS, and the Canvas API. No build step or API keys are required.

## Project files

`index.html` contains the page layout. `app.js` starts the app and connects the features. Most feature changes can stay in the corresponding files below.

| Feature | JavaScript | CSS |
| --- | --- | --- |
| Header, help, and storage info | `js/navigation.js` | `styles/navigation.css` |
| Garden landscape and plot markers | `js/garden/scene.js`, `js/garden/markers.js` | `styles/garden.css` |
| Capsule grid, filters, and sorting | `js/capsules/collection.js` | `styles/collection.css` |
| New capsule form, sketching, and photo uploads | `js/capsules/create.js`, `js/capsules/sketch.js`, `js/capsules/photo.js` | `styles/capsule-form.css` |
| Viewing, digging, and downloading capsules | `js/capsules/details.js`, `js/capsules/download.js` | `styles/capsule-details.css` |
| Capsule thumbnails and badges | `js/capsules/thumbnail.js`, `js/shared/icons.js` | `styles/thumbnail.css` |

Capsule storage and unlock status live in `js/capsules/storage.js`. Common dialog behavior and formatting helpers live in `js/shared/`. Shared styles are in `styles/base.css` and `styles/dialog.css`.

## Storage and sharing

Capsules are stored in the browser where they were created. Clearing site data removes them from that garden. Use **Download to send** to export a standalone HTML capsule you can keep or send yourself. Unlock dates are enforced by the browser interface. The exported file contains the memory before the unlock date.
