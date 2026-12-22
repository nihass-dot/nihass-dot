// Draws mosaic.svg and data.json from GitHub contributions. Runs daily in GitHub Actions.
// Silver tile = quiet day. Colour = a day with contributions, stronger for busier days.
import { readFileSync, writeFileSync } from 'node:fs';
import { readMood, swapPet } from './pet.mjs';

const USER = 'nihass-dot';
const HERE = new URL('./', import.meta.url);

async function fetchDays() {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}
    repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{name languages(first:50){edges{size node{name color}}}}}}}`;
  const reply = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USER } })
  });
  const body = await reply.json();
  const calendar = body.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) throw new Error(`GitHub did not return contributions: ${JSON.stringify(body).slice(0, 300)}`);
  // Add up every language in every public repo. This profile repo is left out: its code only draws the cards.
  const languages = {};
  for (const repo of body.data.user.repositories.nodes) {
    if (repo.name.toLowerCase() === USER.toLowerCase()) continue;
    for (const { size, node } of repo.languages.edges) {
      languages[node.name] ??= { name: node.name, colour: node.color ?? '#94a3b8', bytes: 0 };
      languages[node.name].bytes += size;
    }
  }
  const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
  const days = calendar.weeks.flatMap(w => w.contributionDays);
  return {
    total: calendar.totalContributions,
    languages: Object.values(languages).sort((a, b) => b.bytes - a.bytes),
    start: days[0].date,
    levels: days.map(d => levels.indexOf(d.contributionLevel)).join(''),
    counts: Object.fromEntries(days.filter(d => d.contributionCount).map(d => [d.date, d.contributionCount]))
  };
}

// The same pseudo-random number for the same tile, so the picture does not jump every day.
const rand = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export function draw(data) {
  const WEEKS = 26, PITCH = 16, SIZE = 13, LEFT = 36, TOP = 86; // same grid as the Care Log card
  const levels = [...data.levels].map(Number);
  const start = Math.max(0, levels.length - WEEKS * 7);
  // A quiet day today does not end the streak yet, because the day is not over.
  let streak = 0, best = 0, run = 0;
  for (const level of levels) { run = level ? run + 1 : 0; best = Math.max(best, run); }
  for (let i = levels.length - (levels.at(-1) ? 1 : 2); i >= 0 && levels[i]; i--) streak++;
  const days = n => `${n} day${n === 1 ? '' : 's'}`;
  const mono = `font-family="ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace"`;
  const sans = `font-family="system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"`;
  let quiet = '', bright = '', glints = '';

  for (let i = start; i < levels.length; i++) {
    const col = Math.floor((i - start) / 7), row = (i - start) % 7;
    const x = LEFT + col * PITCH, y = TOP + row * PITCH, level = levels[i], seed = i + 1;
    // Light rolls across the tiles; a random part makes them catch it one by one.
    const wave = ((col * 0.15 + row * 0.11 + rand(seed) * 1.5) % 7).toFixed(2);
    const box = `x="${x}" y="${y}" width="${SIZE}" height="${SIZE}" rx="3"`;
    if (level === 0) {
      quiet += `<rect ${box} fill="url(#m${Math.floor(rand(seed + 400) * 4)})" style="animation-delay:-${wave}s"/>`;
    } else {
      const strength = [0, 0.62, 0.76, 0.9, 1][level];
      bright += `<g class="b" style="animation-delay:-${(rand(seed) * 6).toFixed(2)}s">`
        + (level > 2 ? `<rect x="${x - 5}" y="${y - 5}" width="${SIZE + 10}" height="${SIZE + 10}" rx="7" fill="url(#h${seed % 3})" opacity=".35" filter="url(#g)"/>` : '')
        + `<rect ${box} fill="url(#h${seed % 3})" opacity="${strength}"/><rect ${box} fill="url(#e)"/></g>`;
    }
    if (rand(seed + 900) < 0.09 || level > 2) {
      const gx = x + 3 + rand(seed + 50) * 7, gy = y + 3 + rand(seed + 70) * 7;
      glints += `<path d="M${gx.toFixed(1)} ${(gy - 3.4).toFixed(1)}l.8 2.6 2.6.8-2.6.8-.8 2.6-.8-2.6-2.6-.8 2.6-.8z" style="animation-delay:-${(rand(seed + 5) * 5).toFixed(2)}s"/>`;
    }
  }
  const metal = [['#dfe8ef', '#7d93a3', '#33495a'], ['#b9c9d6', '#e6edf2', '#4a6172'], ['#5b7384', '#c3d2dc', '#8aa0af'], ['#93a8b7', '#40586a', '#cdd9e1']];
  const holo = [['#ff5fa2', '#ffd84d', '#38e8c5'], ['#38b6ff', '#a06bff', '#ff6fb5'], ['#5dff9b', '#2fd0ff', '#8d6bff']];
  const gradient = (id, c) => `<linearGradient id="${id}" x2="1" y2="1">${c.map((v, n) => `<stop offset="${n / 2}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const stat = (y, name, value) => `<text x="520" y="${y}" ${mono} font-size="11" letter-spacing=".1em" fill="#94a3b8">${name}</text><text x="520" y="${y + 25}" ${sans} font-size="22" font-weight="800" fill="#f1f5f9">${value}</text>`;
  const label = `${days(streak)} streak, best ${days(best)}, ${data.total} contributions this year. Coloured tiles are days with contributions, silver tiles are quiet days.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="264" viewBox="0 0 880 264" role="img" aria-label="${label}"><style>
.q rect{animation:q 7s ease-in-out infinite}@keyframes q{0%,60%,100%{opacity:.13}78%{opacity:.72}}
.b{animation:b 6s linear infinite}@keyframes b{to{filter:hue-rotate(360deg)}}
.s path{opacity:0;animation:s 5s ease-in-out infinite}@keyframes s{0%,80%,100%{opacity:0}90%{opacity:.95}}
.fly{animation:fly 6s ease-in-out infinite}@keyframes fly{50%{transform:translate(6px,-12px);opacity:.3}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.q rect{opacity:.3}}</style><defs>
<radialGradient id="k" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#14425a"/><stop offset=".6" stop-color="#0b2433"/><stop offset="1" stop-color="#061219"/></radialGradient>
${metal.map((c, i) => gradient(`m${i}`, c)).join('')}${holo.map((c, i) => gradient(`h${i}`, c)).join('')}
<linearGradient id="e" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="g" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4"/></filter></defs>
<rect width="880" height="264" rx="22" fill="url(#k)"/>
<circle cx="722" cy="79" r="2" fill="#a7f3d0" class="fly"/><circle cx="792" cy="164" r="2" fill="#fde68a" class="fly" style="animation-delay:-2s"/><circle cx="651" cy="221" r="2" fill="#a7f3d0" class="fly" style="animation-delay:-4s"/>
<text x="36" y="52" ${mono} font-size="12" font-weight="700" letter-spacing=".16em" fill="#a7f3d0">CARE LOG · 26 WEEKS</text>
<g class="q">${quiet}</g>${bright}<g class="s" fill="#fff">${glints}</g>
<text x="36" y="227" ${sans} font-size="12" fill="#a9bac5">Colour = days I contributed. Click to play with it.</text>
${stat(92, 'FED IN A ROW', days(streak))}${stat(148, 'BEST STREAK', days(best))}${stat(204, 'MEALS THIS YEAR', data.total)}
</svg>
`;
}

// GitSkins cards that get our ASCII background slipped in behind their text.
const TOYS = ['API-Log-Analytics-ML-Prediction-System', 'Grape-disease-detection', 'pango-warranty-vault', 'QUERYKITT--RAG-VS-CODE-EXTENSION'];
// Your intro line. Change it here, then run the workflow.
const INTRO = 'Backend developer. Interested in useful AI and ML applications.';
const CARDS = [
  { name: 'owner', query: 'pet-about?', intro: INTRO },
  ...TOYS.map((repo, i) => ({ name: `toy${i}`, query: `pet-card?i=${i}&r=${repo}&` }))
];

async function drawCard({ name, query, intro }) {
  const reply = await fetch(`https://www.gitskins.com/api/section/${query}username=${USER}&mode=dark`);
  let card = await reply.text();
  if (!reply.ok || !SLOT.test(card)) throw new Error('the GitSkins card has changed');
  if (intro) {
    const line = /(<text x="36" y="140"[^>]*>)[^<]*(<\/text>)/;
    if (!line.test(card)) throw new Error('the intro line has moved');
    card = card.replace(line, `$1${intro}$2`).replace(/aria-label="[^"]*"/, `aria-label="About Niharika: ${intro}"`);
  }
  if (name.startsWith('toy')) {
    // Build the gaps into the pictures, so the four cards line up with the wide ones.
    const i = +name.slice(3), tall = i < 2 ? 220 : 204;
    card = card.replace('width="430" height="204" viewBox="0 0 430 204"', `width="440" height="${tall}" viewBox="${i % 2 ? -10 : 0} 0 440 ${tall}"`);
  }
  writeFileSync(new URL(`${name}.svg`, HERE), addBackground(card, name));
}

// "What it eats" as a radar. A language lights up when the beam passes over it.
// Closer to the middle = used more. The look follows the Radar component by React Bits.
export function drawStack(languages, card = '') {
  const sum = languages.reduce((n, l) => n + l.bytes, 0);
  if (!sum) throw new Error('no languages found');
  const MOST = 8; // more than this would crowd the radar
  const shares = languages.slice(0, MOST).map(l => ({ ...l, share: l.bytes / sum * 100, percent: l.bytes / sum < 0.01 ? '<1' : Math.round(l.bytes / sum * 100) }));
  const hidden = languages.length - shares.length;
  const safe = text => String(text).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  // Logos come from the GitSkins card when it has one. Any other language gets a badge with its first letters.
  const symbols = [...card.matchAll(/<symbol.*?<\/symbol>/g)].map(m => m[0]).join('');
  const logos = Object.fromEntries([...card.matchAll(/<g class="rv"[^>]*>(.*?)<\/g>/g)].map(m => [m[1].match(/>([^<]+)<\/text>$/)?.[1], m[1].match(/<use href="(#[^"]+)"[^>]*fill="([^"]+)"/)]));
  const sans = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',sans-serif"`;
  const pitch = Math.min(36, 252 / shares.length);
  const row = (language, i) => {
    const y = 104 + i * pitch, logo = logos[language.name];
    const [r, g, b] = [1, 3, 5].map(n => parseInt(language.colour.slice(n, n + 2), 16));
    const icon = logo ? `<use href="${logo[1]}" x="39.7" y="${(y - 7.3).toFixed(1)}" width="14.5" height="14.5" fill="${logo[2]}"/>`
      : `<text x="47" y="${(y + 3.4).toFixed(1)}" text-anchor="middle" ${sans} font-size="9.5" font-weight="800" fill="${r * 0.3 + g * 0.59 + b * 0.11 > 150 ? '#1f2328' : '#fff'}">${safe(language.name.slice(0, 2))}</text>`;
    return `<rect x="36" y="${(y - 11).toFixed(1)}" width="22" height="22" rx="4.8" fill="${language.colour}"/>${icon}<text x="68" y="${(y + 5.5).toFixed(1)}" ${sans} font-size="15" font-weight="700" fill="#f1f5f9">${safe(language.name)}</text>`;
  };
  const colours = ['#5aa9ff', '#6ee7b7', '#c9a7ff', '#f7e463', '#ff9257', '#ff8fb8', '#8be9fd', '#d5dde5'];
  const mono = `font-family="ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace"`;
  const CX = 628, CY = 186, R = 146, TURN = 7, GREEN = '#5eead4';
  const at = (degrees, r) => { const t = degrees * Math.PI / 180; return [CX + Math.sin(t) * r, CY - Math.cos(t) * r]; };
  const p = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  // The beam points up at 0 seconds, so a thing at this bearing is hit this much later.
  const hit = degrees => `animation-delay:${(degrees / 360 * TURN - TURN).toFixed(2)}s`;

  let ticks = '', spokes = '', wedge = '', specks = '', blips = '', list = '';
  for (let d = 0; d < 360; d += 4) ticks += `M${p(at(d, R + 4))}L${p(at(d, R + (d % 30 === 0 ? 12 : 8)))}`;
  for (let d = 0; d < 180; d += 30) spokes += `M${p(at(d, R))}L${p(at(d + 180, R))}`;
  for (let k = 0; k < 30; k++) wedge += `<path d="M${CX} ${CY}L${p(at(-k * 4 - 4.08, R))}A${R} ${R} 0 0 1 ${p(at(-k * 4, R))}Z" opacity="${(0.42 * Math.exp(-k / 8)).toFixed(3)}"/>`;
  for (let k = 0; k < 90; k++) {
    const bearing = rand(k + 300) * 360, [x, y] = at(bearing, R * (0.12 + 0.84 * Math.sqrt(rand(k + 500))));
    specks += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.6 + rand(k) * 0.9).toFixed(1)}" style="${hit(bearing)}"/>`;
  }

  const biggest = shares[0].share;
  shares.forEach((language, i) => {
    const colour = colours[i % colours.length];
    const bearing = (58 + i * 360 / shares.length) % 360;
    const [x, y] = at(bearing, R * (0.86 - 0.52 * Math.sqrt(language.share / biggest)));
    const size = 4 + 6 * Math.sqrt(language.share / biggest);
    const short = language.name.split(' ')[0], label = `${short} ${language.percent}%`, text = safe(label), w = label.length * 7.3 + 14;
    const tx = x >= CX ? x + size + 7 : x - size - 7 - w;
    blips += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size.toFixed(1)}" fill="none" stroke="${colour}" stroke-width="1.5" class="ping" style="${hit(bearing)}"/>`
      + `<g class="blip" style="${hit(bearing)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(size * 1.9).toFixed(1)}" fill="${colour}" opacity=".25"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size.toFixed(1)}" fill="${colour}"/>`
      + `<rect x="${tx.toFixed(1)}" y="${(y - 11).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="4" fill="#05161c" fill-opacity=".88" stroke="${colour}"/><text x="${(tx + w / 2).toFixed(1)}" y="${(y + 4.3).toFixed(1)}" text-anchor="middle" ${mono} font-size="12" font-weight="700" fill="#f4fbff">${text}</text></g>`;
    list += `<rect x="24" y="${(104 + i * pitch - pitch / 2).toFixed(1)}" width="284" height="${pitch.toFixed(1)}" rx="9" fill="${colour}" class="row" style="${hit(bearing)}"/>` + row(language, i)
      + `<text x="296" y="${(109.5 + i * pitch).toFixed(1)}" text-anchor="end" ${mono} font-size="14" font-weight="700" fill="${colour}">${safe(language.percent)}%</text>`;
  });

  const height = 372;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}" role="img" aria-label="What it eats: ${shares.map(l => safe(`${l.name} ${l.percent}%`)).join(', ')}"><style>
.beam{transform-origin:${CX}px ${CY}px;animation:turn ${TURN}s linear infinite}@keyframes turn{to{transform:rotate(360deg)}}
.blip{animation:blip ${TURN}s linear infinite}@keyframes blip{0%{opacity:0}1.5%,32%{opacity:1}62%,100%{opacity:0}}
.ping{transform-box:fill-box;transform-origin:center;animation:ping ${TURN}s ease-out infinite}@keyframes ping{0%{opacity:1;transform:scale(1)}20%,100%{opacity:0;transform:scale(4.2)}}
.speck circle{opacity:0;animation:speck ${TURN}s linear infinite}@keyframes speck{0%{opacity:0}1%{opacity:.9}35%,100%{opacity:0}}
.row{opacity:0;animation:row ${TURN}s linear infinite}@keyframes row{0%{opacity:0}1.5%,22%{opacity:.2}50%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.ping{display:none}}</style><defs>${symbols}
<radialGradient id="k" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#14425a"/><stop offset=".6" stop-color="#0b2433"/><stop offset="1" stop-color="#061219"/></radialGradient>
<radialGradient id="s"><stop offset="0" stop-color="#0b3a33"/><stop offset="1" stop-color="#04151a"/></radialGradient></defs>
<rect width="880" height="${height}" rx="22" fill="url(#k)"/>
<text x="36" y="52" ${mono} font-size="12" font-weight="700" letter-spacing=".16em" fill="#a7f3d0">WHAT IT EATS</text>${list}
<text x="36" y="${shares.length > 6 ? height - 14 : height - 32}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="13" fill="#a9bac5">Closer to the middle = I use it more${hidden > 0 ? ` (+${hidden} more)` : ''}</text>
<circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#s)"/>
<g fill="none" stroke="${GREEN}"><path d="${spokes}" opacity=".13"/><g opacity=".28">${[0.25, 0.5, 0.75].map(f => `<circle cx="${CX}" cy="${CY}" r="${R * f}"/>`).join('')}</g><circle cx="${CX}" cy="${CY}" r="${R}" opacity=".6"/><path d="${ticks}" opacity=".5"/></g>
<g class="beam" fill="${GREEN}">${wedge}<path d="M${CX} ${CY}V${CY - R}" stroke="#dcfff8" stroke-width="2"/></g>
<g class="speck" fill="${GREEN}">${specks}</g><circle cx="${CX}" cy="${CY}" r="3" fill="#dcfff8"/>${blips}
</svg>
`;
}

// Every card gets the same kind of background, so the page reads as one piece.
const SLOT = /<rect[^>]*rx="22"[^>]*fill="url\([^>]*\/>/;
const addBackground = (svg, name) => svg.replace(SLOT, rect => rect + readFileSync(new URL(`${name}-bg.svgpart`, HERE), 'utf8'));

const offline = process.argv.includes('--offline'); // redraw from the saved data.json
const data = offline ? JSON.parse(readFileSync(new URL('data.json', HERE), 'utf8')) : await fetchDays();
if (!offline) writeFileSync(new URL('data.json', HERE), JSON.stringify(data) + '\n');
writeFileSync(new URL('mosaic.svg', HERE), addBackground(draw(data), 'mosaic'));
console.log(`Drew ${data.levels.length} days, ${data.total} contributions.`);
for (const card of CARDS) {
  try {
    await drawCard(card);
    console.log(`Drew ${card.name}.`);
  } catch (error) {
    console.log(`Kept the old ${card.name} card: ${error.message}`); // never break the README over this
  }
}
try {
  // GitSkins is only asked for logos here. Without it, the languages still draw.
  const logos = await fetch(`https://www.gitskins.com/api/section/pet-stack?username=${USER}&mode=dark`).then(r => r.ok ? r.text() : '').catch(() => '');
  writeFileSync(new URL('stack.svg', HERE), addBackground(drawStack(data.languages ?? [], logos), 'stack'));
  console.log(`Drew ${data.languages.length} languages.`);
} catch (error) {
  console.log(`Kept the old language card: ${error.message}`);
}
try {
  const reply = await fetch(`https://www.gitskins.com/api/section/pet-device?username=${USER}&mode=dark`);
  const mood = readMood(data);
  writeFileSync(new URL('pet.svg', HERE), addBackground(swapPet(await reply.text(), mood), 'pet'));
  console.log(`Drew the pet, mood: ${mood}.`);
} catch (error) {
  console.log(`Kept the old pet card: ${error.message}`);
}
