export function setupSketch(form) {
  const sketch = form.querySelector("#sketch");
  const pad = form.querySelector("#pad");
  const ctx = pad.getContext("2d");
  let drawing = false;
  let marked = false;

  form.querySelector("#draw").onclick = () => {
    sketch.hidden = !sketch.hidden;
  };

  function point(event) {
    const rect = pad.getBoundingClientRect();
    return [
      ((event.clientX - rect.left) * pad.width) / rect.width,
      ((event.clientY - rect.top) * pad.height) / rect.height,
    ];
  }

  pad.onpointerdown = (event) => {
    drawing = true;
    marked = true;
    pad.setPointerCapture(event.pointerId);
    ctx.strokeStyle = "#385532";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    const [x, y] = point(event);
    ctx.moveTo(x - 0.1, y);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  pad.onpointermove = (event) => {
    if (drawing) {
      ctx.lineTo(...point(event));
      ctx.stroke();
    }
  };

  pad.onpointerup = pad.onpointercancel = () => {
    drawing = false;
  };

  form.querySelector("#clear").onclick = () => {
    ctx.clearRect(0, 0, pad.width, pad.height);
    marked = false;
  };

  return {
    get marked() {
      return marked;
    },
    toDataURL() {
      return marked ? pad.toDataURL() : "";
    },
  };
}
