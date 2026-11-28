const $ = (s) => document.querySelector(s);
const modal = $('#modal');
const inside = $('#inside');
const key = 'latergarden-v1';
const day = 86400000;

const esc = (s) =>
    String(s).replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]),
    );
const fmt = (t) =>
    new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
let data, filter = 'All', now = Date.now();

try {
    data = JSON.parse(localStorage.getItem(key));
} catch {}

if (!Array.isArray(data)) {
    data = ['A note to future me', 'The little things', 'A day worth keeping'].map((title, i) => ({
        id: 'sample' + i,
        title,
        to: 'Myself',
        kind: i,
        at: now + [-1, 7, 30][i] * day,
        created: now - (3 - i) * day,
        note: [
            'Hey, future me. What made you smile today? This little note is the first memory in your garden.',
            'Today I wanted to remember the smell of rain and a long walk home.',
            'Here’s to more days like this one.',
        ][i],
        sample: true,
    }));
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {}
}

function save(next) {
    try {
        localStorage.setItem(key, JSON.stringify(next));
        data = next;
        render();
        return true;
    } catch {
        alert(
            'Your browser could not save this capsule. Try a smaller photo or free up browser storage.',
        );
        return false;
    }
}

function state(c) {
    return c.opened ? 'Opened' : Date.now() >= c.at ? 'Ready' : 'Buried';
}

const colors = ['#e4ead8', '#f2e6cc', '#e0e9e8'];

function thumb(c, large = false) {
    let d = document.createElement('div');
    d.className = 'thumb' + (large ? ' hero' : '');
    d.style.backgroundColor = colors[c.kind];
    d.append(icon(c.kind));
    let s = document.createElement('span');
    s.className = 'status';
    s.textContent = ({ Ready: '✦ Ready to dig', Buried: '◷ Buried', Opened: '✓ Opened' })[state(c)];
    d.append(s);
    return d;
}

function render() {
    let list = data.filter((c) => filter === 'All' || state(c) === filter).sort((a, b) =>
        $('#sort').value === 'title'
            ? a.title.localeCompare(b.title)
            : $('#sort').value === 'recent'
            ? b.created - a.created
            : a.at - b.at
    );
    $('#count').textContent = data.length;

    $('#tabs').replaceChildren();
    for (let f of ['All', 'Buried', 'Ready', 'Opened']) {
        let b = document.createElement('button');
        b.textContent = f === 'All' ? 'All capsules' : f;
        b.className = f === filter ? 'active' : '';
        b.onclick = () => {
            filter = f;
            render();
        };
        $('#tabs').append(b);
    }
    $('#cards').replaceChildren();
    list.forEach((c) => {
        let b = document.createElement('button');
        b.className = 'card';
        b.append(thumb(c));
        let body = document.createElement('div');
        body.className = 'cardbody';
        body.innerHTML = '<div class="meta">' +
            (c.sample ? 'SAMPLE CAPSULE' : 'TO ' + esc(c.to.toUpperCase())) + '</div><h3>' +
            esc(c.title) + '</h3><div class="cardfoot">◷ &nbsp;' + (state(c) === 'Ready'
                ? 'Ready to open'
                : state(c) === 'Opened'
                ? 'Opened'
                : 'Unlocks') +
            ' · ' + fmt(c.at) + '</div>';
        b.append(body);
        b.onclick = () =>
            view(c.id);
        $('#cards').append(b);
    });
    if (!list.length) {
        $('#cards').innerHTML = '<p class="empty">No ' + filter.toLowerCase() +
            ' capsules here yet.</p>';
    }

    $('#markers').replaceChildren();
    let markers = data.slice(-5);
    markers.forEach((c, i) => {
        let b = document.createElement('button');
        b.className = 'marker';
        b.style.left = (markers.length === 1 ? 50 : 21 + i * 58 / (markers.length - 1)) + '%';
        b.textContent = String(data.indexOf(c) + 1).padStart(2, '0');
        b.setAttribute('aria-label', c.title + ', ' + state(c));
        b.title = c.title;
        b.onclick = () => view(c.id);
        $('#markers').append(b);
    });
}

function dialog(title, html) {
    delete inside.dataset.capsule;
    inside.innerHTML = '<button class="close" aria-label="Close">×</button><h2>' + esc(title) +
        '</h2>' + html;
    inside.querySelector('.close').onclick = () => modal.close();
    if (!modal.open) {
        modal.showModal();
    }
}

function view(id) {
    let c = data.find((c) => c.id === id), st = state(c);
    dialog(
        c.title,
        '<div id="picture"></div><div class="meta">TO ' + esc(c.to.toUpperCase()) +
            (c.sample ? ' · SAMPLE CAPSULE' : '') +
            '</div><div id="details"></div><div class="actions" id="ops"></div>',
    );
    inside.dataset.capsule = id;
    $('#picture').append(thumb(c, true));
    $('#details').innerHTML = st === 'Opened'
        ? '<p class="note">' + esc(c.note) + '</p>'
        : '<p>' + (st === 'Ready'
            ? 'The wait is over. Dig here to uncover your memory.'
            : 'Buried until ' + esc(new Date(c.at).toLocaleString()) + '.') +
            '</p>';
    if (st === 'Opened') {
        for (let src of [c.drawing, c.photo]) {
            if (src) {
                let im = new Image();
                im.className = 'contentimg';
                im.alt = 'Capsule keepsake';
                im.src = src;
                $('#details').append(im);
            }
        }
    }
    if (st === 'Ready') {
        let b = document.createElement('button');
        b.className = 'primary';
        b.textContent = 'Dig up capsule';
        b.onclick = () => {
            b.disabled = true;
            b.textContent = 'Digging…';
            $('#picture').animate([{ transform: 'translateY(0)' }, {
                transform: 'translateY(-7px) rotate(-2deg)',
            }, { transform: 'translateY(0)' }], { duration: 200, iterations: 3 });
            setTimeout(() => {
                if (save(data.map((x) => x.id === id ? { ...x, opened: true } : x))) {
                    view(id);
                }
            }, 600);
        };
        $('#ops').append(b);
    }
    if (!c.sample) {
        let b = document.createElement('button');
        b.className = 'secondary';
        b.textContent = 'Download to send';
        b.onclick = () => download(c);
        $('#ops').append(b);
    }
}

function download(c) {
    let payload = JSON.stringify(c).replace(/</g, '\\u003c');
    let html = '<!doctype html>' +
        '<meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width">' +
        '<title>Latergarden capsule</title>' +
        '<style>' +
        'body{background:#f6f6ed;color:#345434;font:18px Georgia;' +
        'max-width:560px;margin:12vh auto;padding:24px}' +
        'button{background:#345434;color:white;padding:12px;border:0;border-radius:6px}' +
        'img{max-width:100%}' +
        'p{white-space:pre-wrap}' +
        '</style>' +
        '<small>✿ LATERGARDEN</small>' +
        '<h1></h1>' +
        '<p id="to"></p>' +
        '<p id="info"></p>' +
        '<button hidden>Dig up capsule</button>' +
        '<article></article>' +
        '<script>const c=' + payload + ';' +
        'document.querySelector("h1").textContent=c.title;' +
        'document.querySelector("#to").textContent="For "+c.to;' +
        'const b=document.querySelector("button"),s=document.querySelector("#info");' +
        'function tick(){let ready=Date.now()>=c.at;b.hidden=!ready;' +
        's.textContent=ready?"Your capsule is ready.":"Buried until "+new Date(c.at).toLocaleString()}' +
        'tick();let clock=setInterval(tick,1000);' +
        'b.onclick=()=>{clearInterval(clock);b.hidden=true;s.textContent=c.note;' +
        'for(let src of [c.drawing,c.photo])if(src){let im=new Image();im.src=src;' +
        'document.querySelector("article").append(im)}};<\/script>';
    let u = URL.createObjectURL(new Blob([html], { type: 'text/html' })),
        a = document.createElement('a');
    a.href = u;
    a.download = 'Latergarden-capsule.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 5000);
}

function create() {
    dialog(
        'Plant a new capsule',
        '<form id="form">' +
            '<label for="title">Capsule name</label>' +
            '<input id="title" required maxlength="80" placeholder="A memory to come back to">' +
            '<label for="to">For</label>' +
            '<input id="to" value="Myself" required maxlength="70">' +
            '<label for="when">Unlock date and time</label>' +
            '<input id="when" type="datetime-local" required>' +
            '<label for="note">Your note</label>' +
            '<textarea id="note" placeholder="Dear future me…"></textarea>' +
            '<div class="actions">' +
            '<button type="button" class="secondary" id="draw">✎ Draw</button>' +
            '<button type="button" class="secondary" id="addphoto">▧ Add image</button>' +
            '</div>' +
            '<input type="file" id="file" accept="image/*" hidden>' +
            '<img class="contentimg" id="preview" hidden alt="Selected photo">' +
            '<div id="sketch" hidden>' +
            '<label for="pad">Sketch</label>' +
            '<canvas id="pad" width="720" height="300"></canvas>' +
            '<button type="button" class="secondary" id="clear">Clear sketch</button>' +
            '</div>' +
            '<p id="error" role="alert"></p>' +
            '<button class="primary">Bury capsule</button>' +
            '</form>',
    );
    let t = new Date(Date.now() + day);
    $('#when').value = new Date(t - t.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    let pad = $('#pad'),
        ctx = pad.getContext('2d'),
        drawing = false,
        marked = false,
        photo = '',
        busy = false;
    $('#draw').onclick = () => {
        $('#sketch').hidden = !$('#sketch').hidden;
    };
    function point(e) {
        let r = pad.getBoundingClientRect();
        return [(e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 300 / r.height];
    }
    pad.onpointerdown = (e) => {
        drawing = marked = true;
        pad.setPointerCapture(e.pointerId);
        ctx.strokeStyle = '#385532';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        let [x, y] = point(e);
        ctx.moveTo(x - .1, y);
        ctx.lineTo(x, y);
        ctx.stroke();
    };
    pad.onpointermove = (e) => {
        if (drawing) {
            ctx.lineTo(...point(e));
            ctx.stroke();
        }
    };
    pad.onpointerup = pad.onpointercancel = () => drawing = false;
    $('#clear').onclick = () => {
        ctx.clearRect(0, 0, 720, 300);
        marked = false;
    };
    $('#addphoto').onclick = () => $('#file').click();
    $('#file').onchange = async (e) => {
        let f = e.target.files[0];
        if (!f) {
            return;
        }
        busy = true;
        try {
            let im = await createImageBitmap(f),
                c = document.createElement('canvas'),
                scale = Math.min(1, 1000 / Math.max(im.width, im.height));
            c.width = Math.max(1, im.width * scale);
            c.height = Math.max(1, im.height * scale);
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            photo = c.toDataURL('image/jpeg', .76);
            $('#preview').src = photo;
            $('#preview').hidden = false;
            $('#error').textContent = '';
        } catch {
            $('#error').textContent = 'Choose a supported image such as a JPEG or PNG.';
        } finally {
            busy = false;
        }
    };
    $('#form').onsubmit = (e) => {
        e.preventDefault();
        let title = $('#title').value.trim(),
            to = $('#to').value.trim(),
            note = $('#note').value.trim(),
            at = new Date($('#when').value).getTime();
        let error = !title || !to
            ? 'Add a name and recipient.'
            : !(at > Date.now())
            ? 'Choose a future unlock time.'
            : busy
            ? 'Your image is still loading.'
            : !note && !marked && !photo
            ? 'Add a note, drawing, or image first.'
            : '';
        if (error) {
            $('#error').textContent = error;
            return;
        }
        let c = {
            title,
            to,
            note,
            at,
            id: crypto.randomUUID(),
            created: Date.now(),
            photo,
            drawing: marked ? pad.toDataURL() : '',
            kind: photo || marked ? 2 : 1,
        };
        filter = 'All';
        if (save([...data, c])) {
            view(c.id);
        }
    };
}

$('#new').onclick = create;
$('#help').onclick = () =>
    dialog(
        'How it works',
        '<p><b>1. Fill a capsule.</b> Write a note, sketch something, or add a photo.</p>' +
            '<p><b>2. Bury it.</b> Pick a recipient and an unlock time. ' +
            'Your garden keeps the capsule in this browser.</p>' +
            '<p><b>3. Dig it up.</b> Return when the timer ends. For someone else, choose ' +
            '“Download to send” and share the HTML file. They can open it in their browser ' +
            'and dig on the chosen date.</p>',
    );
$('#profile').onclick = () =>
    dialog(
        'My garden',
        '<p>Your capsules are saved in this browser on this device. ' +
            'Download a capsule to keep a separate copy or send it to someone.</p>',
    );
$('#home').onclick = () => {
    filter = 'All';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
$('#sort').onchange = render;
modal.onclick = (e) => {
    if (e.target === modal) {
        modal.close();
    }
};

render();
let lastStates = data.map(state).join();
setInterval(() => {
    let states = data.map(state).join();
    if (states === lastStates) {
        return;
    }
    lastStates = states;
    render();
    let c = data.find((x) => x.id === inside.dataset.capsule);
    if (modal.open && c && state(c) === 'Ready' && !$('#ops .primary')) {
        view(c.id);
    }
}, 1000);
