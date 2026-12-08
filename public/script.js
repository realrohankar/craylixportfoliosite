const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Projects: [title, client, background, inner blocks as [left, top, width, height, color]]
const projects = [
  ['Making financial data easier to understand', 'Aviera • 2026', 'linear-gradient(160deg,#a8c8e8 45%,#f7a6d0 75%,#ff7d95)',
    [[6,10,88,80,'#f1f2f4'],[7,11,42,36,'#1f2f63'],[51,11,41,14,'#fff'],[51,27,41,27,'#fff'],[7,48,10,7,'#3b82f6'],[7,57,86,32,'#fff']]],
  ['Creating a music discovery app', 'Lumix • 2025', 'linear-gradient(135deg,#a8c8e8 20%,#ff9ac4 50%,#b9d3ee 80%)',
    [[-4,22,20,90,'#fff'],[19,15,23,90,'#fff'],[45,7,23,90,'#fff'],[72,-3,28,80,'#f1f2f4'],[22,27,17,30,'#a8432b'],[48,17,17,32,'#e9e7b8']]],
  ['Designing a portfolio', 'Personal project • 2025', 'linear-gradient(160deg,#b3cbea 10%,#ff8f6b 35%,#ffc4e4 65%,#bfd0ee)',
    [[4,8,92,84,'#fafafa'],[8,23,20,14,'#f1f2f4'],[29,23,20,14,'#f1f2f4'],[50,23,20,14,'#f1f2f4'],[71,23,20,14,'#f1f2f4'],
     [8,59,16,29,'#ec6724'],[25,59,16,29,'#34343a'],[42,59,16,29,'#f2c52e'],[59,59,16,29,'#d8272d'],[76,59,16,29,'#2d78b5']]],
  ['Expanding Aviera for finance teams', 'Aviera • 2024', 'linear-gradient(150deg,#ff8f6b,#e3e7ea 30%,#ffc0dc 70%,#b9d0ee)',
    [[8,14,100,100,'#f1f2f4'],[10,22,100,25,'#1b2840'],[10,49,100,60,'#fff'],[13,58,4,5,'#1b2840'],[13,68,4,5,'#1b2840'],[13,78,4,5,'#1b2840'],[13,88,4,5,'#1b2840']]]
];

$('#projectGrid').innerHTML = projects.map(([, , bg, blocks], i) => {
  const p = PROJECTS[i];
  const art = p.cover ? `<img src="${p.cover}" alt="">` : blocks.map(([x,y,w,h,c]) =>
    `<i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${c}"></i>`).join('');
  return `<a class="card" href="project.html?id=${i}" target="_blank" rel="noopener">
    <div class="shot" style="background:${bg}">${art}</div>
    <div class="meta"><span>${p.title}</span><span>${p.client} • ${p.year}</span></div>
  </a>`;
}).join('');

// Experiments: [title, color, aspect ratio] per column
const columns = [
  [['Movement through type','#111','371/429'],['Flower illustration collection','#e9a23b','371/368'],['Abstract forms','#ef6a2f','371/463']],
  [['Exploring Procreate','#8a9a52','371/279'],['Mood and texture','#16402f','371/492'],['Shapes and color systems','#f6a6c8','371/494']],
  [['Color and digital brushwork','#1272c4','371/278'],['Concepts for a social impact campaign','#f3c3bd','371/247'],['Digital Painting','#c9cccf','371/492']]
];

$('#expGrid').innerHTML = columns.map(col => `<div class="stack">${col.map(([t,c,r]) =>
  `<div><div class="tile" style="background:${c};aspect-ratio:${r}"></div><p>${t}</p></div>`).join('')}</div>`).join('');

$('#chips').innerHTML = [
  ['AI tools','#4d8fc4'],['Minimal interfaces','#e5cfc4'],['Street photography','#7fb0b8'],['Design systems','#a994e8'],
  ['Matcha','#a9b56b'],['Long walks','#4a3b1f'],['Matcha deserts','#8fae35'],['Sketching in coffee shops','#f0a9b8'],
  ['Tokyo cafés','#cf6f6a'],['Ambient music','#b8480f'],['Interior design','#3f7a68']
].map(([t,c]) => `<div class="chip"><i style="background:${c}"></i>${t}</div>`).join('');

$('#books').innerHTML = ['#ec6724','#34343a','#f2c52e','#d8272d','#2d78b5']
  .map(c => `<div style="background:${c}"></div>`).join('');

// Photo slider
const photos = [['Tokyo streets','#c4736a'],['Japanese countryside','#6f8bab'],['Quiet mornings','#9aab8c'],['At the studio','#b9a48d']];
$('.slides').innerHTML = photos.map(([,c]) => `<div style="background:${c}"></div>`).join('');
$('.dots').innerHTML = photos.map(([t]) => `<button aria-label="${t}"></button>`).join('');
let slide = 1;
function showSlide(i) {
  slide = i;
  $('.slides').style.transform = `translateX(-${i * 100}%)`;
  $('figcaption').textContent = photos[i][0];
  $$('.dots button').forEach((d, n) => d.classList.toggle('active', n === i));
}
$$('.dots button').forEach((d, i) => d.onclick = () => showSlide(i));
showSlide(slide);
setInterval(() => showSlide((slide + 1) % photos.length), 4000);

// Tabs
const nav = $('nav'), main = $('main'), pill = $('.pill');
let current = 'projects', timer;

function movePill() {
  const btn = nav.querySelector(`[data-tab="${current}"]`);
  pill.style.width = btn.offsetWidth + 'px';
  pill.style.transform = `translateX(${btn.offsetLeft}px)`;
  $$('nav button').forEach(b => b.classList.toggle('active', b === btn));
}

function openTab(name, instant) {
  if (!document.getElementById(name)?.classList.contains('panel')) return;
  const changed = name !== current;
  current = name;
  movePill();
  $('.pink').classList.toggle('on', name === 'projects');
  $('.blue').classList.toggle('on', name !== 'projects');
  if (!changed && !instant) return;

  clearTimeout(timer);
  main.style.height = main.offsetHeight + 'px';
  $$('.panel').forEach(p => p.classList.remove('show'));

  timer = setTimeout(() => {
    $$('.panel').forEach(p => p.classList.toggle('active', p.id === name));
    const next = document.getElementById(name);
    next.offsetHeight; // force reflow so the fade-in runs
    next.classList.add('show');
    main.style.height = next.offsetHeight + 'px';
    timer = setTimeout(() => main.style.height = '', 460);
  }, instant ? 0 : 220);

  history.replaceState(null, '', '#' + name);
}

$$('[data-tab]').forEach(b => b.onclick = () => openTab(b.dataset.tab));
$$('[data-go]').forEach(b => b.onclick = () => {
  openTab(b.dataset.go);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

addEventListener('resize', movePill);
document.fonts.ready.then(movePill);
const start = location.hash.slice(1);
openTab($$('.panel').some(p => p.id === start) ? start : 'projects', true);
