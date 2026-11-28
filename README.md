# Latergarden

A pixel-art garden for time capsules. Write a note, draw a sketch, or attach a photo, then choose when the capsule can be dug up. Dig beneath a golden flower to uncover a ready capsule.

## Run locally

Latergarden uses React, Vite, CSS, and the Canvas API. It requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open http://localhost:8000. If you previously ran the Python server at this address, stop it first and use the same browser profile and address to access your existing capsules.

Run `npm run build` to create the static site in `dist/`. After stopping the development server, use `npm run preview` to check the build locally.

## Project files

`index.html` mounts the app. `app.jsx` manages capsule state and connects the React components.

| Feature | Source | CSS |
| --- | --- | --- |
| Settings, help, and storage info | `js/navigation.jsx` | `styles/navigation.css` |
| Garden landscape and plot markers | `js/garden/scene.js`, `js/garden/markers.jsx` | `styles/garden.css` |
| Opened capsule grid and sorting | `js/capsules/collection.jsx` | `styles/collection.css` |
| New capsule form, sketching, and photo uploads | `js/capsules/create.jsx`, `js/capsules/sketch.jsx`, `js/capsules/photo.js` | `styles/capsule-form.css` |
| Viewing, digging, and downloading capsules | `js/capsules/details.jsx`, `js/capsules/download.js` | `styles/capsule-details.css` |
| Capsule thumbnails and badges | `js/capsules/thumbnail.jsx`, `js/shared/icons.jsx` | `styles/thumbnail.css` |

Capsule storage and unlock status live in `js/capsules/storage.js`. The shared dialog and formatting helpers live in `js/shared/`. Shared styles are in `styles/base.css` and `styles/dialog.css`.

## Storage and sharing

Capsules are stored in the browser where they were created. Clearing site data removes them from that garden. Just after burying a capsule or after digging it up, use **Download to send** to export a standalone HTML capsule you can keep or send yourself. Unlock dates are enforced by the browser interface. The exported file contains the memory before the unlock date.
