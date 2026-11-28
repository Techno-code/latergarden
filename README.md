# Latergarden

A pixel-art garden for time capsules. Write a note, draw a sketch, or attach a photo, then choose when the capsule can be dug up. Garden marker 01 contains a sample you can open immediately.

## Run locally

From the project directory, run `python3 -m http.server 8000` and open http://localhost:8000 in your browser. The site uses vanilla JavaScript, HTML, CSS, and the Canvas API. No build step or API keys are required.

## Project files

- `index.html` defines the garden page.
- `style.css` styles the garden, capsule cards, and forms.
- `art.js` draws the pixel-art landscape and capsule illustrations.
- `app.js` handles drawing, photo uploads, unlock times, and capsule sharing.

## Storage and sharing

Capsules are stored in the browser where they were created. Clearing site data removes them from that garden. Use **Download to send** to export a standalone HTML capsule you can keep or send yourself. Unlock dates are enforced by the browser interface. The exported file contains the memory before the unlock date.
