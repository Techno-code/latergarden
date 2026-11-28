export function drawGarden(scene) {
  const g = scene.getContext("2d");
  let seed = 24591;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function box(x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  function hill(base, amp, k, color, phase) {
    for (let x = 0; x < 640; x++) {
      let y =
        base +
        Math.sin(x * k + phase) * amp +
        Math.sin(x * k * 2 + 0.4) * amp * 0.33;
      box(x, y, 1, 140 - y, color);
    }
  }
  function cloud(x, y, s) {
    for (const [a, b, w, h] of [
      [0, 6, 30, 4],
      [4, 3, 19, 5],
      [8, 0, 10, 9],
      [19, 4, 6, 5],
    ])
      box(x + a * s, y + b * s, w * s, h * s, "#eff4d9");
  }
  function pine(x, y, s, c) {
    box(x, y - 17 * s, 2 * s, 18 * s, c);
    for (let k = 0; k < 3; k++)
      for (let j = 0; j < 6; j++)
        box(x - j * s, y - (19 - k * 5 - j) * s, (j * 2 + 2) * s, s, c);
  }
  box(0, 0, 640, 140, "#aed8df");
  [
    [21, 13, 1],
    [84, 18, 1],
    [202, 7, 2],
    [343, 19, 1],
    [444, 8, 2],
    [568, 18, 1],
  ].forEach((a) => cloud(...a));
  hill(45, 9, 0.022, "#9fc8ab", 1);
  hill(55, 9, 0.028, "#85b593", 2);
  for (let x = 0; x < 640; x += 5 + rnd() * 8)
    pine(x, 67 + Math.sin(x / 23) * 3, 0.6 + rnd() * 0.4, "#80ae8c");
  hill(70, 7, 0.024, "#689c78", 0);
  for (let x = 0; x < 640; x += 8 + rnd() * 9)
    pine(x, 80, 1 + rnd() * 0.6, "#609573");
  hill(81, 4, 0.018, "#92b972", 3);
  for (let i = 0; i < 950; i++)
    box(
      rnd() * 640,
      79 + rnd() * 22,
      1 + rnd() * 4,
      1,
      ["#aec878", "#739e5b", "#b6cf80"][i % 3],
    );
  function crown(x, y, r, col) {
    for (let j = -r; j <= r; j += 2) {
      let w = Math.round(Math.sqrt(r * r - j * j) / 2) * 2;
      box(x - w, y + j, 2 * w, 2, col);
    }
  }
  function tree(x, y, s) {
    box(x - 3 * s, y - 28 * s, 7 * s, 28 * s, "#654e36");
    box(x - 1 * s, y - 28 * s, 2 * s, 28 * s, "#96754b");
    for (let i = 0; i < 8; i++) {
      box(x + 2 * s + i * s, y - 15 * s - i * s, 3 * s, 3 * s, "#70583a");
      box(x - i * s, y - 19 * s - i * s, 2 * s, 3 * s, "#70583a");
    }
    let clusters = [
      [-13, -32, 12],
      [0, -36, 17],
      [12, -31, 13],
      [-6, -45, 12],
      [5, -46, 11],
    ];
    for (let [a, b, r] of clusters)
      crown(x + a * s, y + b * s, Math.round(r * s), "#466e45");
    for (let [a, b, r] of clusters) {
      crown(
        x + (a - 2) * s,
        y + (b - 3) * s,
        Math.round(r * s * 0.88),
        "#638847",
      );
      crown(
        x + (a - 4) * s,
        y + (b - 6) * s,
        Math.round(r * s * 0.65),
        "#83a652",
      );
    }
    for (let i = 0; i < 100; i++) {
      let a = rnd() * 6.28,
        rr = Math.sqrt(rnd());
      box(
        x + Math.cos(a) * rr * 21 * s,
        y - 40 * s + Math.sin(a) * rr * 13 * s,
        2 * s,
        s,
        ["#9bb65c", "#71954a", "#a7bc68"][i % 3],
      );
    }
  }
  tree(39, 87, 1.18);
  tree(76, 83, 0.64);
  tree(596, 87, 1.18);
  tree(624, 90, 0.86);
  for (let i = 0; i < 95; i++) {
    let x = rnd() * 640,
      y = 86 + rnd() * 11;
    box(x, y, 1, 3, "#60834c");
    if (i % 3 === 0) {
      box(x - 1, y - 1, 3, 2, ["#f9d189", "#fff4be", "#eaa989"][(i % 5) % 3]);
      box(x, y - 2, 1, 3, "#f8dc82");
    }
  }
  for (let x = 0; x < 640; x++) {
    let y = 99 + Math.floor(Math.sin(x / 21) * 1.4 + rnd() * 1.5);
    box(x, y, 1, 141 - y, "#8a6042");
    box(x, y, 1, 3, "#587239");
    box(x, y - 2, 1, 3, "#b0bf67");
    box(x, y + 3, 1, 4 + Math.floor(rnd() * 3), "#b08550");
  }
  for (let i = 0; i < 1800; i++)
    box(
      rnd() * 640,
      110 + rnd() * 30,
      1 + Math.floor(rnd() * 3),
      1 + Math.floor(rnd() * 2),
      ["#775238", "#98704d", "#ad8258", "#634d38"][i % 4],
    );
  for (let i = 0; i < 43; i++) {
    let x = rnd() * 640,
      y = 112 + rnd() * 26;
    box(x, y, 4, 2, "#645344");
    box(x + 1, y - 1, 2, 2, "#ba9d76");
  }
}
