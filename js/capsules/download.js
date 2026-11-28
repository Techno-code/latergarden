import { capsulePhotos } from "./photo.js";

export function downloadCapsule(c) {
  const { photo, ...capsule } = c;
  let payload = JSON.stringify({ ...capsule, photos: capsulePhotos(c) }).replace(/</g, "\\u003c");
  let html =
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Latergarden capsule</title><style>body{background:#f6f6ed;color:#345434;font:18px Georgia;max-width:560px;margin:12vh auto;padding:24px}button{background:#345434;color:white;padding:12px;border:0;border-radius:6px}img{max-width:100%}p{white-space:pre-wrap}</style><small>✿ LATERGARDEN</small><h1></h1><p id="to"></p><p id="info"></p><button hidden>Dig up capsule</button><article></article><script>const c=' +
    payload +
    ';document.querySelector("h1").textContent="A garden capsule";const b=document.querySelector("button"),s=document.querySelector("#info");function tick(){let ready=c.opened||Date.now()>=c.at;b.hidden=!ready;s.textContent=ready?"Your capsule is ready.":"This memory is still buried."}tick();let clock=setInterval(tick,1000);b.onclick=()=>{clearInterval(clock);document.querySelector("h1").textContent=c.title;document.querySelector("#to").textContent="For "+c.to;b.hidden=true;s.textContent=c.note;for(let src of [c.drawing,...c.photos])if(src){let im=new Image();im.src=src;document.querySelector("article").append(im)}};<\/script>';
  let u = URL.createObjectURL(new Blob([html], { type: "text/html" })),
    a = document.createElement("a");
  a.href = u;
  a.download = "Latergarden-capsule.html";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 5000);
}
