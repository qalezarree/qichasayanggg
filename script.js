// ✏️ Edit these four lines to make it yours
const HER = "qichaaa";
const HIM = "Shembekk";
const SORRY = "Sorry yaa pasal tadii,ihhh sy sedihh.Sy tiada niat mau buat mcam tuu,sorryy yaa qichaa.Tengo bawahh ada cukingg kitaaa";
const NOTE = "Thank youu sayangkuuu,THANK YOUU.I.LOVE.YOU.VERY.MUCH.I hope this will not the end of my world." + HIM;

const $ = id => document.getElementById(id);
$('title').textContent = HER + ", I’m sorry.";
$('sub').textContent = SORRY;
$('thanks').textContent = "You forgave me!";
$('note').textContent = NOTE;

// stars
for (let i = 0; i < 40; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*45}%;animation-delay:${Math.random()*3}s`;
  document.body.appendChild(s);
}

// flowers
const COLS = ['#ff7aa8','#ffffff','#ffd54a','#c9a2ff','#ff9a6b','#ff5f95','#9fe0ff'];
function flower(col, h, w) {
  const H = h / w * 40;
  let p = '';
  for (let i = 0; i < 6; i++) p += `<circle cx="20" cy="6.5" r="5.6" fill="${col}" transform="rotate(${i*60} 20 14)"/>`;
  return `<svg viewBox="0 0 40 ${H}" width="${w}" height="${h}"><path d="M20 14 Q${16+Math.random()*8} ${H/2} 20 ${H}" stroke="#2f7a4f" stroke-width="2.4" fill="none"/><ellipse cx="26" cy="${H*0.6}" rx="7" ry="3" fill="#3c9462" transform="rotate(-28 26 ${H*0.6})"/>${p}<circle cx="20" cy="14" r="4.2" fill="#ffb300"/></svg>`;
}
function bloom(layer, n, hMin, hMax, grow) {
  for (let i = 0; i < n; i++) {
    const h = hMin + Math.random() * (hMax - hMin), w = h * 0.45;
    const d = document.createElement('div');
    d.className = 'fl' + (grow ? ' grow' : '');
    d.style.cssText = `left:${Math.random()*100}%;margin-left:-${w/2}px;animation-delay:${Math.random()*2}s${grow ? ',' + Math.random()*1.2 + 's' : ''}`;
    d.innerHTML = flower(COLS[Math.floor(Math.random() * COLS.length)], h, w);
    $(layer).appendChild(d);
  }
}
bloom('back', 26, 90, 190);
bloom('front', 18, 50, 100);

// cats
function fl(x, y, r, col) {
  let p = '';
  for (let i = 0; i < 5; i++) p += `<circle cx="${x}" cy="${y-r*.8}" r="${r*.6}" fill="${col}" transform="rotate(${i*72} ${x} ${y})"/>`;
  return p + `<circle cx="${x}" cy="${y}" r="${r*.4}" fill="#ffb300"/>`;
}
function cat(k, body, eye, extra, face, flowerSvg) {
  return `<svg viewBox="0 0 200 230" class="cat">
  <path class="tail" d="M150 200 C200 205 205 140 172 128" fill="none" stroke="${body}" stroke-width="20" stroke-linecap="round"/>
  <ellipse cx="100" cy="182" rx="56" ry="46" fill="${body}"/>${k==='o'?'<ellipse cx="100" cy="192" rx="26" ry="30" fill="#ffe6cc"/>':''}
  <ellipse cx="78" cy="220" rx="17" ry="9" fill="${body}"/><ellipse cx="122" cy="220" rx="17" ry="9" fill="${body}"/>
  <path d="M56 82 L50 30 L92 60Z M144 82 L150 30 L108 60Z" fill="${body}"/>
  <path d="M60 70 L57 44 L80 61Z M140 70 L143 44 L120 61Z" fill="#ff9db5"/>
  <ellipse cx="100" cy="102" rx="54" ry="46" fill="${body}"/>${extra}
  <g class="eyes"><ellipse cx="78" cy="100" rx="9" ry="11" fill="${eye}"/><ellipse cx="122" cy="100" rx="9" ry="11" fill="${eye}"/>
  <ellipse cx="78" cy="100" rx="3" ry="8" fill="#111"/><ellipse cx="122" cy="100" rx="3" ry="8" fill="#111"/>
  <circle cx="81" cy="95" r="2.6" fill="#fff"/><circle cx="125" cy="95" r="2.6" fill="#fff"/></g>
  <path class="hp" d="M68 103q10-13 20 0M112 103q10-13 20 0" stroke="#111" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="62" cy="116" rx="9" ry="5" fill="#ff8fa8" opacity=".45"/><ellipse cx="138" cy="116" rx="9" ry="5" fill="#ff8fa8" opacity=".45"/>
  <path d="M94 114h12l-6 7z" fill="#ff8fa8"/>
  <path d="M100 121q-5 9-13 4M100 121q5 9 13 4" stroke="${face}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M60 114L28 108M60 121L28 126M140 114L172 108M140 121L172 126" stroke="${face}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  ${flowerSvg}</svg>`;
}
const orangeExtra = '<path d="M100 58v14M86 60l3 12M114 60l-3 12" stroke="#d96a12" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="122" rx="20" ry="13" fill="#ffe6cc"/>';
$('cats').innerHTML =
  `<div class="pal o"><div class="say" id="s1">He messed up.</div>${cat('o','#f58a2d','#7ed67f',orangeExtra,'#6b3a12',fl(62,46,12,'#ff7aa8'))}</div>` +
  `<div class="pal k"><div class="say" id="s2">…a lot.</div>${cat('k','#2a2630','#ffd23f','','#d8cfe6',fl(140,46,12,'#ffffff'))}</div>`;

// the runaway No
const yes = $('yes'), no = $('no');
const lines = ['No','Are you sure?','Think of the cats','They’re staring at you','Please? 🥺','Okay, that’s rude'];
let tries = 0;
function dodge(e) {
  e.preventDefault();
  tries++;
  const r = Math.min(110, window.innerWidth / 3);
  no.style.transform = `translate(${(Math.random()*2-1)*r}px,${(Math.random()*2-1)*30 + 28}px) rotate(${(Math.random()*2-1)*12}deg)`;
  no.textContent = lines[Math.min(tries, lines.length - 1)];
  const s = Math.min(1 + tries * 0.12, 1.7);
  yes.style.setProperty('--s', s);
  yes.style.transform = `scale(${s})`;
  if (tries === 2) $('s1').textContent = 'Just press yes.';
  if (tries === 4) $('s2').textContent = 'We’re hungry.';
}
no.addEventListener('pointerenter', dodge);
no.addEventListener('pointerdown', dodge);
no.addEventListener('click', e => e.preventDefault());

// yes!
yes.addEventListener('click', () => {
  document.body.classList.add('yes');
  $('s1').textContent = 'Yay!';
  $('s2').textContent = 'Finally.';
  bloom('back', 40, 110, 230, true);
  bloom('front', 30, 60, 130, true);
  const em = ['🌸','🌼','🌷','💖','🌺','🤍'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = em[i % em.length];
    p.style.cssText = `left:${Math.random()*100}%;font-size:${16+Math.random()*18}px;animation-duration:${6+Math.random()*7}s;animation-delay:${Math.random()*6}s`;
    document.body.appendChild(p);
  }
});
