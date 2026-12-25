(() => {
const S = window.SITE, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t, clamp = v => Math.min(1, Math.max(0, v));
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const waLink = msg => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
const setWa = (a, msg) => { a.href = waLink(msg); a.target = '_blank'; a.rel = 'noopener'; };

/* ---- content ---- */
$$('[data-t]').forEach(e => e.textContent = e.dataset.t.split('.').reduce((o, k) => o[k], S));
document.title = `${S.brand}: CCTV Installation & Service, ${S.city}`;
$$('a.call').forEach(a => { a.href = 'tel:+91' + S.phone; if (!a.textContent) a.textContent = '📞 ' + S.phone; });
$$('a.wa').forEach(a => setWa(a, 'Namaste, mujhe CCTV camera ke baare mein jaankari chahiye.'));
for (let i = 0; i < 4; i++) S.brands.forEach(b => $('#marquee').append(el('span', b + '  ◉')));

const ICONS = {
  cam: '<path d="M8 18h34l8 8v12H8z"/><circle cx="20" cy="29" r="6"/><path d="M50 30h8M30 38v12h-14"/>',
  tool: '<path d="M40 8a14 14 0 0 0-13 19L8 46l10 10 19-19a14 14 0 0 0 19-17l-9 9-9-2-2-9z"/>',
  amc: '<path d="M32 6l22 8v16c0 15-10 24-22 28C20 54 10 45 10 30V14z"/><path d="M21 31l8 8 15-16"/>',
  nvr: '<rect x="6" y="18" width="52" height="28" rx="4"/><path d="M14 38h18"/><circle cx="46" cy="32" r="5"/>',
  phone: '<rect x="18" y="6" width="28" height="52" rx="5"/><path d="M28 50h8M26 24l14 8-14 8z"/>',
  door: '<rect x="16" y="6" width="32" height="52" rx="5"/><circle cx="32" cy="20" r="7"/><path d="M24 36h16M24 44h16"/>',
  bio: '<path d="M14 40V28a18 18 0 0 1 36 0v6M22 52V29a10 10 0 0 1 20 0v13M32 30v26M42 49v6"/>'
};
S.services.forEach(s => {
  const c = el('article', null, 'card'), ic = el('div');
  ic.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[s.icon] || ICONS.cam}</svg>`;
  const words = el('div'); words.append(el('h3', s.title), el('p', s.text)); c.append(ic, words); $('#cards').append(c);
});
S.places.forEach(p => { $('#places').append(el('div', p, 'tile')); $('#jagah').append(el('option', p)); });
S.packages.forEach(p => {
  const c = el('article', null, 'pack' + (p.popular ? ' popular' : '')), ul = el('ul'), a = el('a', 'Quote lein', 'btn');
  if (p.popular) c.append(el('em', 'Popular'));
  S.includes.forEach(x => ul.append(el('li', x)));
  setWa(a, `Namaste, mujhe ${p.cameras} camera wale package ka quote chahiye.`);
  c.append(el('h3', p.title), el('b', String(p.cameras)), el('p', 'camera · ' + p.for), ul, a); $('#packs').append(c);
});
S.photos.forEach((src, i) => { const im = el('img'); im.src = src; im.alt = 'Installation ka kaam ' + (i + 1); im.loading = 'lazy'; $('#photos').append(im); });
$('#gallery').hidden = !S.photos.length;
S.reviews.forEach(r => { const c = el('article', null, 'rev'); c.append(el('p', r.text), el('strong', r.name)); $('#revs').append(c); });
$('#reviews').hidden = !S.reviews.length;

/* ---- planner: Mbps -> GB per din = Mbps * 86400 / 8 / 1000 ---- */
function plan() {
  const n = +$('#n').value, d = +$('#d').value, mp = +$('#q').value, tb = n * d * mp * 10.8 / 1000;
  const size = tb < 1 ? Math.ceil(tb * 1000 / 100) * 100 + ' GB' : (Math.ceil(tb * 10) / 10) + ' TB';
  $('#nOut').textContent = n; $('#dOut').textContent = d; $('#tb').textContent = size;
  setWa($('#planWa'), `Namaste, quote chahiye: ${n} camera (${mp} MP), ${d} din recording, lagbhag ${size} hard disk.`);
}
['n', 'd', 'q'].forEach(id => $('#' + id).addEventListener('input', plan)); plan();

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  window.open(waLink(`Namaste, CCTV quote chahiye.\nNaam: ${f.naam}\nMobile: ${f.phone}\nArea: ${f.area}\nJagah: ${f.jagah}\nCamera: ${f.camera}`), '_blank', 'noopener');
});

/* ---- FAQ: left-right chalte buttons ---- */
const rows = [0, 1, 2].map(r => {
  const row = el('div', null, 'row'), track = el('div', null, 'track2');
  for (let copy = 0; copy < 2; copy++) {
    const set = el('div', null, 'set');
    for (let n = 0; n < Math.max(6, S.faq.length); n++) {
      const f = S.faq[(n + r) % S.faq.length], p = el('button', null, 'pill');
      p.type = 'button'; p.append(el('span', f.q, 'q'), el('span', f.a, 'a'));
      if (copy || r || n >= S.faq.length) { p.tabIndex = -1; p.setAttribute('aria-hidden', 'true'); }
      p.onclick = () => {
        const open = !p.classList.contains('open');
        $$('.pill.open').forEach(x => x.classList.remove('open'));
        p.classList.toggle('open', open);
        if (open) { const b = p.getBoundingClientRect(); o.x += b.left + b.width / 2 - innerWidth / 2; }
      };
      set.append(p);
    }
    track.append(set);
  }
  row.append(track); $('#faqs').append(row);
  const o = { row, track, dir: r % 2 ? 1 : -1, x: r * 160, hold: false };
  row.onpointerenter = e => o.hold = e.pointerType === 'mouse';
  row.onpointerleave = () => o.hold = false;
  return o;
});

/* ---- camera slider ---- */
const g2 = c => c.getContext('2d');
function round(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); }
function circle(g, x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function cone(g, x, y, ang, len) { g.fillStyle = '#19d3ff22'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, ang - .35, ang + .35); g.fill(); }
const lensAt = (g, x, y, r) => { circle(g, x, y, r, '#0b1220'); circle(g, x, y, r * .55, '#19d3ff'); circle(g, x - r * .18, y - r * .18, r * .16, '#fff'); };
const ART = {                                        // canvas 400 x 300
  dome(g, t) { const x = 200 + Math.sin(t) * 45; cone(g, x, 120, Math.PI / 2 + Math.sin(t) * .5, 170); round(g, 100, 40, 200, 34, 10, '#dbe6f5'); g.fillStyle = '#8fa3c0'; g.beginPath(); g.arc(200, 74, 82, 0, Math.PI); g.fill(); lensAt(g, x, 108, 30); },
  bullet(g, t) { g.save(); g.translate(180, 130); g.rotate(Math.sin(t * .8) * .2 + .12); cone(g, 90, 0, 0, 200); round(g, -100, -42, 185, 84, 20, '#dbe6f5'); round(g, -80, -58, 195, 22, 8, '#8fa3c0'); lensAt(g, 80, 0, 32); g.restore(); g.fillStyle = '#8fa3c0'; g.fillRect(105, 170, 18, 65); g.fillRect(55, 232, 120, 16); },
  ptz(g, t) { const a = Math.PI / 2 + Math.sin(t * .9) * 1.1; cone(g, 200, 165, a, 180); round(g, 180, 20, 40, 75, 8, '#8fa3c0'); round(g, 125, 80, 150, 40, 18, '#dbe6f5'); circle(g, 200, 165, 68, '#dbe6f5'); lensAt(g, 200 + Math.cos(a) * 34, 165 + Math.sin(a) * 26, 28); },
  wifi(g, t) { g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(25,211,255,${Math.max(.12, Math.sin(t * 3 - i))})`; g.beginPath(); g.arc(200, 90, 30 + i * 28, -2.4, -.74); g.stroke(); } round(g, 135, 105, 130, 130, 40, '#dbe6f5'); round(g, 155, 240, 90, 22, 10, '#8fa3c0'); lensAt(g, 200, 165, 40); },
  solar(g, t) { circle(g, 330, 55, 30 + Math.sin(t * 2) * 3, '#ffd34d'); g.save(); g.translate(135, 85); g.rotate(-.25); round(g, -90, -40, 180, 80, 8, '#24538f'); g.strokeStyle = '#8fc4ff'; g.lineWidth = 2; for (let i = -60; i <= 60; i += 30) { g.beginPath(); g.moveTo(i, -40); g.lineTo(i, 40); g.stroke(); } g.restore(); g.fillStyle = '#8fa3c0'; g.fillRect(155, 115, 14, 165); cone(g, 290, 190, .25, 110); round(g, 165, 165, 130, 56, 16, '#dbe6f5'); lensAt(g, 278, 193, 22); }
};
const slider = $('#slider'), N = S.cameras.length;
const cards = S.cameras.map((it, i) => {
  const c = el('article', null, 'fcard'), cv = el('canvas'); cv.width = 400; cv.height = 300;
  c.append(cv, el('h3', it.title), el('p', it.text)); slider.append(c); c.onclick = () => go(i);
  const pip = el('button'); pip.type = 'button'; pip.setAttribute('aria-label', it.title); pip.onclick = () => go(i); $('#pips').append(pip);
  return { c, pip, g: g2(cv), kind: it.kind };
});
const drawCam = (k, t) => { k.g.clearRect(0, 0, 400, 300); (ART[k.kind] || ART.bullet)(k.g, t); };
let active = 0;
function go(n) {
  active = (n + N) % N;
  cards.forEach((k, i) => {
    let d = ((i - active) % N + N) % N; if (d > N / 2) d -= N;
    k.c.style.setProperty('--d', d); k.c.classList.toggle('on', !d); k.pip.classList.toggle('on', !d);
    k.c.style.opacity = [1, .45, .2][Math.abs(d)] || 0; k.c.style.zIndex = 5 - Math.abs(d);
    drawCam(k, 1);
  });
}
go(0);
$('#prev').onclick = () => go(active - 1); $('#next').onclick = () => go(active + 1);
slider.onkeydown = e => { if (e.key === 'ArrowLeft') go(active - 1); if (e.key === 'ArrowRight') go(active + 1); };
let downX = null;
slider.addEventListener('pointerdown', e => downX = e.clientX);
addEventListener('pointerup', e => { if (downX !== null && Math.abs(e.clientX - downX) > 45) go(active + (e.clientX < downX ? 1 : -1)); downX = null; });

/* ---- demo monitor: 4 animated scenes ---- */
const feeds = ['GATE', 'PARKING', 'DUKAAN', 'RAAT (IR)'].map((name, i) => {
  const cv = el('canvas'); cv.width = 480; cv.height = 300; cv.setAttribute('aria-label', 'Demo camera ' + name); $('#monitor').append(cv);
  return { g: g2(cv), name, i };
});
function person(g, x, y, c) { circle(g, x, y - 52, 13, c); round(g, x - 14, y - 38, 28, 45, 10, c); round(g, x - 11, y, 8, 30, 3, c); round(g, x + 3, y, 8, 30, 3, c); }
function drawFeed(f, t) {
  const g = f.g, night = f.i === 3, ink = night ? '#7dffb0' : '#c9d8ee', x = (t * (50 + f.i * 14) + f.i * 130) % 600 - 60;
  g.fillStyle = night ? '#04170d' : ['#16263b', '#1b222e', '#231c2c'][f.i]; g.fillRect(0, 0, 480, 300);
  g.fillStyle = '#ffffff12'; g.fillRect(0, 215, 480, 85);
  if (f.i === 1) { for (let k = 0; k < 2; k++) { round(g, 50 + k * 220, 160, 150, 50, 16, '#5b6f8e'); circle(g, 80 + k * 220, 215, 17, '#000'); circle(g, 170 + k * 220, 215, 17, '#000'); } }
  else if (f.i === 2) { for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) round(g, 30 + k * 54, 50 + r * 48, 34, 30, 4, '#ffffff1f'); }
  else { g.strokeStyle = '#ffffff44'; g.lineWidth = 5; for (let k = 90; k < 400; k += 34) { g.beginPath(); g.moveTo(k, 70); g.lineTo(k, 215); g.stroke(); } }
  person(g, x, 235, ink);
  g.strokeStyle = '#19d3ff'; g.lineWidth = 2; g.strokeRect(x - 30, 162, 60, 108);
  for (let y = 0; y < 300; y += 4) { g.fillStyle = '#0003'; g.fillRect(0, y, 480, 1); }
  g.font = '700 16px monospace'; g.fillStyle = '#fff'; g.fillText(`CAM ${f.i + 1}  ${f.name}`, 12, 24);
  g.fillText(new Date().toLocaleTimeString('en-IN'), 12, 288);
  if (Math.floor(t * 2) % 2) circle(g, 455, 20, 7, '#ff4d5e');
}

/* ---- 3D ---- */
function world(canvas, dist) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.z = dist;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  return { r, scene, cam };
}
let hero, head, rig, led;
const spin = { y: 0, v: 0, on: false, x: 0 }, mouse = { x: 0, y: 0 };
try {
  hero = world($('#cam3d'), 13);
  hero.scene.add(new THREE.HemisphereLight(0xffffff, 0x223355, .9));
  const d = new THREE.DirectionalLight(0xffffff, .8); d.position.set(3, 5, 6); hero.scene.add(d);
  const d2 = new THREE.DirectionalLight(0x19d3ff, .7); d2.position.set(-6, -1, 2); hero.scene.add(d2);
  const m = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .35, metalness: .25, ...o });
  const white = m(0xdde6f2), grey = m(0x8494ad, { metalness: .6 }), black = m(0x080c14, { roughness: .15 });
  const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); p.add(o); return o; };
  const tube = (r1, r2, h, mat, p, z, y = 0) => { const o = add(p, new THREE.CylinderGeometry(r1, r2, h, 48), mat, 0, y, z); o.rotation.x = Math.PI / 2; return o; };
  rig = new THREE.Group(); head = new THREE.Group(); hero.scene.add(rig); rig.add(head);
  tube(.95, .95, 3, white, head, 0);                         // body (lens +z ki taraf)
  const hood = add(head, new THREE.CylinderGeometry(1.08, 1.08, 3.2, 48, 1, true, Math.PI / 2, Math.PI), m(0xaab8cc, { side: THREE.DoubleSide }), 0, .06, .35);
  hood.rotation.x = Math.PI / 2;
  tube(1, 1, .25, grey, head, 1.55); tube(.82, .82, .1, black, head, 1.7);
  tube(.42, .46, .2, grey, head, 1.8);
  add(head, new THREE.SphereGeometry(.34, 32, 32), m(0x0a3a66, { metalness: .9, roughness: .08 }), 0, 0, 1.82);
  for (let i = 0; i < 12; i++) add(head, new THREE.SphereGeometry(.065, 12, 12), m(0x551018, { emissive: 0x330000 }), Math.cos(i / 12 * TAU) * .63, Math.sin(i / 12 * TAU) * .63, 1.76);
  led = add(head, new THREE.SphereGeometry(.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff4d5e }), .55, -.55, 1.72);
  add(rig, new THREE.CylinderGeometry(.22, .22, 1.5, 24), grey, 0, -1.45, -.5);
  add(rig, new THREE.SphereGeometry(.4, 24, 24), grey, 0, -.95, -.5);
  add(rig, new THREE.CylinderGeometry(.75, .85, .3, 40), white, 0, -2.3, -.5);
} catch (e) { console.warn('WebGL nahi hai:', e); hero = null; }
const c3 = $('#cam3d');
c3.addEventListener('pointerdown', e => { spin.on = true; spin.x = e.clientX; spin.v = 0; });
addEventListener('pointerup', () => spin.on = false); addEventListener('pointercancel', () => spin.on = false);
addEventListener('pointermove', e => {
  mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5;
  if (spin.on) { spin.v = (e.clientX - spin.x) * .012; spin.y += spin.v; spin.x = e.clientX; }
});

/* ---- dots: phone, ghar, list, camera, shield ---- */
let dots, stepNow = -1;
const STEPS = S.steps;
STEPS.forEach((s, i) => {
  const b = el('button', s.title); b.type = 'button';
  b.onclick = () => { const sec = $('#steps'); scrollTo(0, sec.offsetTop + (sec.offsetHeight - innerHeight) * i / (STEPS.length - 1)); };
  $('#stepNav').append(b);
});
function showStep(i) {
  if (i === stepNow) return; stepNow = i;
  $('#stepText b').textContent = '0' + (i + 1); $('#stepText h2').textContent = STEPS[i].title; $('#stepText p').textContent = STEPS[i].text;
  $$('#stepNav button').forEach((b, n) => b.classList.toggle('on', n === i));
}
try {
  const COUNT = innerWidth > 800 ? 6000 : 3000;
  // shape ko 2D canvas par banao, phir uske pixels se dots lo
  const shape = paint => {
    const cv = el('canvas'); cv.width = cv.height = 200; const g = g2(cv); g.fillStyle = g.strokeStyle = '#fff'; g.lineWidth = 14; g.lineJoin = g.lineCap = 'round'; paint(g);
    const px = g.getImageData(0, 0, 200, 200).data, pts = [];
    for (let i = 3; i < px.length; i += 4) if (px[i] > 128) pts.push((i - 3) / 4);
    const a = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) { const p = pts[Math.random() * pts.length | 0]; a.set([(p % 200 + Math.random() - 100) / 38, (100 - (p / 200 | 0) + Math.random()) / 38, (Math.random() - .5) * .5], i * 3); }
    return a;
  };
  const line = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const shapes = [
    g => { round(g, 55, 10, 90, 180, 18, '#fff'); g.clearRect(68, 34, 64, 120); circle(g, 100, 94, 18, '#fff'); },
    g => { line(g, [[20, 95], [100, 25], [180, 95]]); line(g, [[42, 85], [42, 175], [158, 175], [158, 85]]); g.fillRect(85, 120, 30, 55); },
    g => { g.strokeRect(45, 20, 110, 160); for (const y of [60, 100, 140]) line(g, [[75, y], [130, y]]); },
    g => { round(g, 20, 55, 130, 70, 16, '#fff'); g.clearRect(105, 75, 30, 30); circle(g, 120, 90, 12, '#fff'); g.fillRect(150, 75, 30, 30); line(g, [[70, 125], [70, 165], [30, 165]]); },
    g => { line(g, [[100, 15], [170, 42], [165, 115], [100, 185], [35, 115], [30, 42], [100, 15]]); line(g, [[68, 98], [92, 124], [136, 74]]); }
  ].map(shape);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3));
  const w = world($('#dots'), 13), pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x19d3ff, size: .045 }));
  w.scene.add(pts);
  const scatter = Float32Array.from({ length: COUNT * 3 }, () => Math.random() - .5);
  dots = { ...w, pts, geo, shapes, scatter, at: 0 };
} catch (e) { console.warn('Dots nahi chalenge:', e); }

/* ---- scroll + animation loop ---- */
const services = $('#services'), track = $('#cards');
let travel = 0;
const size = () => { travel = Math.max(0, track.scrollWidth - innerWidth); services.style.height = innerHeight + travel * 1.1 + 'px'; };
size(); addEventListener('resize', size); addEventListener('load', size);
const progress = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight || 1)); };
const seen = e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
let t0 = 0, mx = 0;
function frame(ms) {
  const t = calm ? 1 : ms / 1000, dt = Math.min(.05, (ms - t0) / 1000) || .016; t0 = ms;
  $('.progress').style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight) || 0})`;
  if (!calm) { mx -= dt * 60; const half = $('#marquee').scrollWidth / 2; if (-mx > half) mx += half; $('#marquee').style.transform = `translateX(${mx}px)`; }
  track.style.transform = `translateX(${-progress(services) * travel}px)`;
  if (seen($('#home'))) {
    $('#clock').textContent = new Date().toLocaleTimeString('en-IN');
    if (hero) {
      if (!spin.on) { spin.y += spin.v; spin.v *= .94; }
      rig.rotation.y = -.75 + spin.y + scrollY * .004;
      head.rotation.y = lerp(head.rotation.y, spin.on ? 0 : mouse.x * .9 + Math.sin(t * .6) * .15, .08);
      head.rotation.x = lerp(head.rotation.x, mouse.y * .5 + .08, .08);
      rig.scale.setScalar(Math.min(1, hero.cam.aspect * 1.05)); rig.position.y = .25;
      led.visible = Math.floor(t * 2) % 2 === 0;
      hero.r.render(hero.scene, hero.cam);
    }
  }
  if (seen(slider) && !calm) drawCam(cards[active], t);
  if (seen($('#monitor'))) feeds.forEach(f => drawFeed(f, t));
  const sec = $('#steps'), want = progress(sec) * (STEPS.length - 1);
  showStep(Math.round(want));
  if (dots && seen(sec)) {
    dots.at = calm ? Math.round(want) : lerp(dots.at, want, .12);
    const i = Math.min(Math.floor(dots.at), dots.shapes.length - 2);
    let k = clamp((dots.at - i - .2) / .6); k = k * k * (3 - 2 * k);
    const a = dots.shapes[i], b = dots.shapes[i + 1], burst = Math.sin(k * Math.PI) * 1.4, p = dots.geo.attributes.position.array;
    for (let n = 0; n < p.length; n++) p[n] = a[n] + (b[n] - a[n]) * k + dots.scatter[n] * burst;
    dots.geo.attributes.position.needsUpdate = true;
    const vh = 2 * Math.tan(15 * Math.PI / 180) * 13, vw = vh * dots.cam.aspect, wide = innerWidth > 800;
    dots.pts.position.set(wide ? vw * .22 : 0, wide ? 0 : vh * .2, 0);
    dots.pts.scale.setScalar(wide ? Math.min(1, vw / 13) : Math.min(.65, vw / 6.5));
    dots.pts.rotation.y = Math.sin(t * .5) * .3 + mouse.x * .5;
    dots.r.render(dots.scene, dots.cam);
  }
  rows.forEach(o => {
    const w = o.track.firstChild.offsetWidth;
    if (!calm && !o.hold && !o.row.querySelector('.open')) o.x += o.dir * dt * 50;
    o.x = ((o.x % w) + w) % w; o.track.style.transform = `translateX(${-o.x}px)`;
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
