const scene = document.querySelector('#scene');
const g = scene.getContext('2d');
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
        let y = base + Math.sin(x * k + phase) * amp + Math.sin(x * k * 2 + .4) * amp * .33;
        box(x, y, 1, 140 - y, color);
    }
}

function cloud(x, y, s) {
    for (const [a, b, w, h] of [[0, 6, 30, 4], [4, 3, 19, 5], [8, 0, 10, 9], [19, 4, 6, 5]]) {
        box(x + a * s, y + b * s, w * s, h * s, '#eff4d9');
    }
}

function pine(x, y, s, c) {
    box(x, y - 17 * s, 2 * s, 18 * s, c);
    for (let k = 0; k < 3; k++) {
        for (let j = 0; j < 6; j++) {
            box(x - j * s, y - (19 - k * 5 - j) * s, (j * 2 + 2) * s, s, c);
        }
    }
}

box(0, 0, 640, 140, '#aed8df');
[
    [21, 13, 1],
    [84, 18, 1],
    [202, 7, 2],
    [343, 19, 1],
    [444, 8, 2],
    [568, 18, 1],
].forEach((a) => cloud(...a));
hill(45, 9, .022, '#9fc8ab', 1);
hill(55, 9, .028, '#85b593', 2);
for (let x = 0; x < 640; x += 5 + rnd() * 8) {
    pine(x, 67 + Math.sin(x / 23) * 3, .6 + rnd() * .4, '#80ae8c');
}
hill(70, 7, .024, '#689c78', 0);
for (let x = 0; x < 640; x += 8 + rnd() * 9) {
    pine(x, 80, 1 + rnd() * .6, '#609573');
}
hill(81, 4, .018, '#92b972', 3);
for (let i = 0; i < 950; i++) {
    box(
        rnd() * 640,
        79 + rnd() * 22,
        1 + rnd() * 4,
        1,
        ['#aec878', '#739e5b', '#b6cf80'][i % 3],
    );
}

function crown(x, y, r, col) {
    for (let j = -r; j <= r; j += 2) {
        let w = Math.round(Math.sqrt(r * r - j * j) / 2) * 2;
        box(x - w, y + j, 2 * w, 2, col);
    }
}

function tree(x, y, s) {
    box(x - 3 * s, y - 28 * s, 7 * s, 28 * s, '#654e36');
    box(x - 1 * s, y - 28 * s, 2 * s, 28 * s, '#96754b');
    for (let i = 0; i < 8; i++) {
        box(x + 2 * s + i * s, y - 15 * s - i * s, 3 * s, 3 * s, '#70583a');
        box(x - i * s, y - 19 * s - i * s, 2 * s, 3 * s, '#70583a');
    }
    let clusters = [[-13, -32, 12], [0, -36, 17], [12, -31, 13], [-6, -45, 12], [5, -46, 11]];
    for (let [a, b, r] of clusters) {
        crown(x + a * s, y + b * s, Math.round(r * s), '#466e45');
    }
    for (let [a, b, r] of clusters) {
        crown(x + (a - 2) * s, y + (b - 3) * s, Math.round(r * s * .88), '#638847');
        crown(x + (a - 4) * s, y + (b - 6) * s, Math.round(r * s * .65), '#83a652');
    }
    for (let i = 0; i < 100; i++) {
        let a = rnd() * 6.28, rr = Math.sqrt(rnd());
        box(
            x + Math.cos(a) * rr * 21 * s,
            y - 40 * s + Math.sin(a) * rr * 13 * s,
            2 * s,
            s,
            ['#9bb65c', '#71954a', '#a7bc68'][i % 3],
        );
    }
}

tree(39, 87, 1.18);
tree(76, 83, .64);
tree(596, 87, 1.18);
tree(624, 90, .86);

for (let i = 0; i < 95; i++) {
    let x = rnd() * 640, y = 86 + rnd() * 11;
    box(x, y, 1, 3, '#60834c');
    if (i % 3 === 0) {
        box(x - 1, y - 1, 3, 2, ['#f9d189', '#fff4be', '#eaa989'][i % 5 % 3]);
        box(x, y - 2, 1, 3, '#f8dc82');
    }
}

for (let x = 0; x < 640; x++) {
    let y = 99 + Math.floor(Math.sin(x / 21) * 1.4 + rnd() * 1.5);
    box(x, y, 1, 141 - y, '#8a6042');
    box(x, y, 1, 3, '#587239');
    box(x, y - 2, 1, 3, '#b0bf67');
    box(x, y + 3, 1, 4 + Math.floor(rnd() * 3), '#b08550');
}

for (let i = 0; i < 1800; i++) {
    box(
        rnd() * 640,
        110 + rnd() * 30,
        1 + Math.floor(rnd() * 3),
        1 + Math.floor(rnd() * 2),
        ['#775238', '#98704d', '#ad8258', '#634d38'][i % 4],
    );
}

for (let i = 0; i < 43; i++) {
    let x = rnd() * 640, y = 112 + rnd() * 26;
    box(x, y, 4, 2, '#645344');
    box(x + 1, y - 1, 2, 2, '#ba9d76');
}

function icon(kind) {
    let c = document.createElement('canvas');
    c.width = c.height = 48;
    let ctx = c.getContext('2d');
    let p = (x, y, w, h, col) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    };
    let dark = '#445439';
    if (kind === 3) {
        p(22, 17, 4, 24, dark);
        p(8, 8, 10, 4, dark);
        p(9, 12, 14, 8, '#66964b');
        p(15, 19, 9, 5, dark);
        p(28, 4, 12, 4, dark);
        p(25, 8, 14, 10, '#759a4c');
        p(23, 16, 9, 5, dark);
        p(13, 37, 24, 5, '#93734a');
        return c;
    }
    ctx.translate(24, 24);
    ctx.rotate(kind === 1 ? -.14 : .18);
    ctx.translate(-24, -24);
    if (kind === 1) {
        p(4, 13, 40, 26, '#73583d');
        p(6, 15, 36, 22, '#e3be82');
        for (let i = 0; i < 10; i++) {
            p(6 + i * 2, 15 + i, 3, 2, '#af8655');
            p(39 - i * 2, 15 + i, 3, 2, '#af8655');
        }
        p(21, 23, 7, 7, '#ad6140');
        p(22, 24, 4, 4, '#d48250');
    } else if (kind === 0) {
        p(17, 5, 14, 7, '#77563a');
        p(19, 5, 10, 4, '#ba905e');
        p(15, 11, 18, 5, dark);
        p(17, 16, 14, 4, '#90ab84');
        p(12, 20, 24, 20, dark);
        p(15, 18, 18, 24, dark);
        p(14, 22, 20, 16, '#90ad89');
        p(17, 20, 14, 20, '#aac3a0');
        p(18, 24, 11, 12, '#ede0b4');
        p(20, 26, 7, 1, '#a69870');
        p(20, 29, 5, 1, '#a69870');
        p(15, 22, 2, 9, '#e7ecd0');
    } else {
        p(10, 6, 28, 35, '#5e6253');
        p(12, 8, 24, 31, '#f2e9c9');
        p(14, 11, 20, 21, '#a9c6b2');
        p(25, 14, 4, 4, '#f8dc8a');
        for (let i = 0; i < 10; i++) {
            p(14, 30 - i, 2 + i, 2, '#78977a');
            p(31 - i, 22 + i, 3 + i, 2, '#638561');
        }
        p(17, 35, 12, 1, '#a8a18c');
    }
    return c;
}

document.querySelector('#logo').append(icon(3));
