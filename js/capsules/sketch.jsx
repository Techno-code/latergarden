import { useRef } from "react";

function point(event) {
  const canvas = event.currentTarget;
  const rect = canvas.getBoundingClientRect();
  return [
    ((event.clientX - rect.left) * canvas.width) / rect.width,
    ((event.clientY - rect.top) * canvas.height) / rect.height,
  ];
}

export function SketchPad({ pad, onMark, onRemove }) {
  const pointer = useRef(null);

  function startDrawing(event) {
    if (pointer.current !== null || event.button !== 0) return;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    pointer.current = event.pointerId;
    canvas.setPointerCapture(event.pointerId);
    context.strokeStyle = "#385532";
    context.lineWidth = 4;
    context.lineCap = "round";
    context.beginPath();
    const [x, y] = point(event);
    context.moveTo(x - 0.1, y);
    context.lineTo(x, y);
    context.stroke();
    onMark(true);
  }

  function draw(event) {
    if (pointer.current !== event.pointerId) return;
    const context = event.currentTarget.getContext("2d");
    context.lineTo(...point(event));
    context.stroke();
  }

  function stopDrawing(event) {
    if (pointer.current === event.pointerId) pointer.current = null;
  }

  function clear() {
    const canvas = pad.current;
    pointer.current = null;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    onMark(false);
  }

  return (
    <div id="sketch">
      <label htmlFor="pad">Sketch</label>
      <canvas
        ref={pad}
        id="pad"
        width="720"
        height="300"
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        onLostPointerCapture={stopDrawing}
      />
      <div className="actions">
        <button type="button" className="secondary" id="clear" onClick={clear}>
          Clear drawing
        </button>
        <button type="button" className="secondary" onClick={onRemove}>
          Remove sketch
        </button>
      </div>
    </div>
  );
}
