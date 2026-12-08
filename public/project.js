const p = PROJECTS[new URLSearchParams(location.search).get('id')] || PROJECTS[0];
document.title = p.title;

const slot = (src, color, ratio) =>
  `<div class="slot" style="background:${color};${src ? '' : 'aspect-ratio:' + ratio}">${src ? `<img src="${src}" alt="">` : ''}</div>`;

const render = (b) =>
  b.text ? `<p>${b.text}</p>` :
  b.h3 ? `<h3>${b.h3}</h3>` :
  b.quote ? `<blockquote>“${b.quote}”<cite>${b.by}</cite></blockquote>` :
  `<figure>${slot(b.src, b.color || '#d9d9de', '4/3')}<figcaption>${b.caption || ''}</figcaption></figure>`;

document.querySelector('#page').innerHTML = `
  <div class="kicker">${p.client} • ${p.year}</div>
  <h1>${p.title}</h1>
  <p>${p.summary}</p>
  ${slot(p.cover, p.color, '4/3')}
  <div class="facts">${Object.entries(p.facts).map(([k,v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
  ${p.sections.map((s,i) => `<section class="chapter" id="s${i}">
    <span class="label">${s.name}</span><h2>${s.title}</h2>${s.blocks.map(render).join('')}</section>`).join('')}`;

const nav = document.querySelector('.toc');
nav.innerHTML = '<a href="index.html">← Projects</a><span class="pill"></span>' +
  p.sections.map((s,i) => `<button data-i="${i}">${s.name}</button>`).join('');
const buttons = [...nav.querySelectorAll('button')], pill = nav.querySelector('.pill');
const chapters = [...document.querySelectorAll('.chapter')];
let active = -1;

function setActive(i, force) {
  if (i === active && !force) return;
  active = i;
  const b = buttons[i];
  pill.style.width = b.offsetWidth + 'px';
  pill.style.transform = `translateX(${b.offsetLeft}px)`;
  buttons.forEach(x => x.classList.toggle('active', x === b));
  nav.scrollTo({left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior:'smooth'});
}
function spy() {
  let i = 0;
  chapters.forEach((c,n) => { if (c.getBoundingClientRect().top < innerHeight * .4) i = n; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) i = chapters.length - 1;
  setActive(i);
}
buttons.forEach((b,i) => b.onclick = () => chapters[i].scrollIntoView({behavior:'smooth'}));
addEventListener('scroll', spy, {passive:true});
addEventListener('resize', () => setActive(active, true));
document.fonts.ready.then(() => setActive(Math.max(active,0), true));
spy();
