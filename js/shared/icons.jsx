import { useEffect, useRef } from "react";

export function CapsuleArtwork({ capsule }) {
  if (capsule.usePhotoIcon && capsule.photo) {
    return <img className="photo-icon" src={capsule.photo} alt="" draggable="false" />;
  }
  return <CapsuleIcon kind={capsule.kind} />;
}

export function CapsuleIcon({ kind }) {
  const canvas = useRef(null);

  useEffect(() => {
    drawIcon(canvas.current, kind);
  }, [kind]);

  return <canvas ref={canvas} width="48" height="48" aria-hidden="true" />;
}

function drawIcon(canvas, kind) {
  const ctx = canvas.getContext("2d");
  ctx.reset();
  let p = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x, y, w, h);
  };
  let dark = "#445439";
  if (kind === 3) {
    p(22, 17, 4, 24, dark);
    p(8, 8, 10, 4, dark);
    p(9, 12, 14, 8, "#66964b");
    p(15, 19, 9, 5, dark);
    p(28, 4, 12, 4, dark);
    p(25, 8, 14, 10, "#759a4c");
    p(23, 16, 9, 5, dark);
    p(13, 37, 24, 5, "#93734a");
    return;
  }
  ctx.translate(24, 24);
  ctx.rotate(kind === 1 ? -0.14 : 0.18);
  ctx.translate(-24, -24);
  if (kind === 1) {
    p(4, 13, 40, 26, "#73583d");
    p(6, 15, 36, 22, "#e3be82");
    for (let i = 0; i < 10; i++) {
      p(6 + i * 2, 15 + i, 3, 2, "#af8655");
      p(39 - i * 2, 15 + i, 3, 2, "#af8655");
    }
    p(21, 23, 7, 7, "#ad6140");
    p(22, 24, 4, 4, "#d48250");
  } else if (kind === 0) {
    p(17, 5, 14, 7, "#77563a");
    p(19, 5, 10, 4, "#ba905e");
    p(15, 11, 18, 5, dark);
    p(17, 16, 14, 4, "#90ab84");
    p(12, 20, 24, 20, dark);
    p(15, 18, 18, 24, dark);
    p(14, 22, 20, 16, "#90ad89");
    p(17, 20, 14, 20, "#aac3a0");
    p(18, 24, 11, 12, "#ede0b4");
    p(20, 26, 7, 1, "#a69870");
    p(20, 29, 5, 1, "#a69870");
    p(15, 22, 2, 9, "#e7ecd0");
  } else {
    p(10, 6, 28, 35, "#5e6253");
    p(12, 8, 24, 31, "#f2e9c9");
    p(14, 11, 20, 21, "#a9c6b2");
    p(25, 14, 4, 4, "#f8dc8a");
    for (let i = 0; i < 10; i++) {
      p(14, 30 - i, 2 + i, 2, "#78977a");
      p(31 - i, 22 + i, 3 + i, 2, "#638561");
    }
    p(17, 35, 12, 1, "#a8a18c");
  }
}
