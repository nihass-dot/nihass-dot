// The cat that lives in the Code Pet card. The card, its streak and its numbers still come from GitSkins.
const TITLES = { nap: 'Napping', work: 'Committed to work', dead: 'Died working' };
const BIG_WEEK = 25; // this many contributions in 7 days wears the cat out

export function readMood(data) {
  const last = Date.parse(`${data.start}T00:00:00Z`) + (data.levels.length - 1) * 864e5;
  const total = days => {
    let sum = 0;
    for (let i = 0; i < days; i++) sum += data.counts[new Date(last - i * 864e5).toISOString().slice(0, 10)] ?? 0;
    return sum;
  };
  if (total(14) === 0) return 'nap'; // two quiet weeks, the same rule as before
  return total(7) >= BIG_WEEK ? 'dead' : 'work';
}

const FUR = '#f8f8f5', SHADE = '#d3dbe4', PAW = '#ffffff', PINK = '#f7a3b8', NOSE = '#f0809c', EYE = '#cfe04a', LINE = '#2b2f38';

const head = (eyes, mouth = '') => `<path d="M-60 -22L-54 -86Q-51 -92 -45 -87L-12 -56ZM60 -22L54 -86Q51 -92 45 -87L12 -56Z" fill="${FUR}"/>
<path d="M-50 -46L-47 -73L-26 -55ZM50 -46L47 -73L26 -55Z" fill="${PINK}"/>
<path d="M0 -62C40 -62 68 -38 68 -4C68 26 40 46 0 46S-68 26 -68 -4C-68 -38 -40 -62 0 -62Z" fill="${FUR}"/>
<path d="M66 -14C70 24 42 46 0 46C-20 46 -38 41 -50 32C-10 42 40 34 66 -14Z" fill="${SHADE}" opacity=".75"/>
${eyes}<path d="M-7 10h14q1 3 -7 9q-8 -6 -7 -9z" fill="${NOSE}"/>${mouth || `<path d="M0 19v5q-6 8 -13 3M0 24q6 8 13 3" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round"/>`}
<path d="M-38 22l-30 -4M-38 28l-29 4M38 22l30 -4M38 28l29 4" stroke="#9fb0bf" stroke-width="1.8" stroke-linecap="round"/>`;

const shirt = `<path d="M-50 46C-52 -20 -30 -44 0 -44S52 -20 50 46Z" fill="#8cc3ec"/><path d="M-24 -34L0 -14L-15 6ZM24 -34L0 -14L15 6Z" fill="#6aa9d8"/><path d="M-7 -14h14l-3 11l8 34l-12 13l-12 -13l8 -34z" fill="#20303c"/>`;
const laptop = `<path d="M-72 0L-64 -66Q-63 -72 -57 -72H57Q63 -72 64 -66L72 0Z" fill="#2b4656" stroke="#7fd6cf" stroke-opacity=".5" stroke-width="1.5"/><g fill="#a7f3d0" opacity=".85"><ellipse cy="-31" rx="9" ry="7.5"/><circle cx="-11" cy="-43" r="3.6"/><circle cx="-4" cy="-48" r="3.6"/><circle cx="4" cy="-48" r="3.6"/><circle cx="11" cy="-43" r="3.6"/></g>`;
const mug = `<path d="M0 0V-26H26V0Q26 5 21 5H5Q0 5 0 0Z" fill="#74e6cf"/><path d="M26 -20q12 0 12 9t-12 9" fill="none" stroke="#74e6cf" stroke-width="4"/>`;
const steam = `<g class="puff" fill="none" stroke="#e8f7f5" stroke-width="2.5" stroke-linecap="round"><path d="M8 -34q-5 -7 0 -13t0 -13"/><path d="M19 -34q-5 -7 0 -13t0 -13"/></g>`;
const desk = `<rect x="-190" y="0" width="380" height="10" rx="5" fill="#3a6272"/>`;

const SCENES = {
  work: `<g class="bob"><g transform="translate(0 -48)">${shirt}</g><g transform="translate(0 -104) scale(.88)">${head(`<g class="wink"><ellipse cx="-27" cy="-6" rx="11" ry="12" fill="${EYE}"/><ellipse cx="27" cy="-6" rx="11" ry="12" fill="${EYE}"/><ellipse cx="-25" cy="-4" rx="4.5" ry="9" fill="${LINE}"/><ellipse cx="25" cy="-4" rx="4.5" ry="9" fill="${LINE}"/><circle cx="-22" cy="-9" r="2.4" fill="#fff"/><circle cx="28" cy="-9" r="2.4" fill="#fff"/></g><path d="M-40 -24l22 5M40 -24l-22 5" stroke="#8b97a5" stroke-width="4" stroke-linecap="round"/>`)}</g></g>
${desk}<g transform="scale(.8 .72)">${laptop}</g><ellipse class="tapa" cx="-68" cy="-6" rx="15" ry="9" fill="${PAW}"/><ellipse class="tapb" cx="68" cy="-6" rx="15" ry="9" fill="${PAW}"/><g transform="translate(118 -5)">${mug}${steam}</g>`,
  nap: `${desk}<path d="M-96 0L-92 -8H100L104 0Z" fill="#2b4656"/>
<g class="rest"><path d="M-84 -9C-96 -62 -46 -98 18 -96C88 -94 126 -58 116 -9Z" fill="${FUR}"/><path d="M116 -9C120 -34 112 -58 94 -74C104 -44 86 -20 20 -9Z" fill="${SHADE}" opacity=".8"/></g>
<path d="M112 -22C122 -4 70 -14 6 -14" fill="none" stroke="${FUR}" stroke-width="17" stroke-linecap="round"/><path d="M6 -23C50 -23 90 -24 108 -30" fill="none" stroke="${SHADE}" stroke-width="2.5" stroke-linecap="round"/>
<g transform="translate(-60 -48) rotate(-6) scale(.86)">${head(`<path d="M-39 -5q12 11 24 0M15 -5q12 11 24 0" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>`)}</g>
<g font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-weight="800" fill="#bfe9f2"><text x="16" y="-112" font-size="20" class="zz">z</text><text x="36" y="-128" font-size="27" class="zz" style="animation-delay:-1s">z</text><text x="60" y="-146" font-size="35" class="zz" style="animation-delay:-2s">z</text></g>`,
  dead: `<path d="M-52 2C-58 -62 -26 -96 14 -94C58 -92 80 -50 74 2Z" fill="#8cc3ec"/><path d="M62 -58C98 -72 108 -100 98 -126" fill="none" stroke="${FUR}" stroke-width="15" stroke-linecap="round"/>
${desk}<g transform="translate(-126 0) scale(.72)">${laptop}</g><g transform="translate(-126 -60)" class="puff" fill="none" stroke="#cfe3ea" stroke-width="4" stroke-linecap="round"><path d="M-20 0q-8 -9 0 -18t0 -18"/><path d="M0 -3q-8 -9 0 -18t0 -18"/><path d="M20 0q-8 -9 0 -18t0 -18"/></g>
<g transform="translate(8 -38) rotate(5) scale(.92)">${head(`<path d="M-36 -14l18 17M-18 -14l-18 17M18 -14l18 17M36 -14l-18 17" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>`, `<path d="M0 19v5M-12 25q12 7 24 0" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round"/><path d="M1 28h12v11q0 7 -6 7t-6 -7z" fill="#f07f8c"/>`)}</g>
<path d="M-62 -4H-84M80 -4H104" stroke="${FUR}" stroke-width="19" stroke-linecap="round"/><path d="M-84 -4h-5M104 -4h5" stroke="${PINK}" stroke-width="11" stroke-linecap="round" opacity=".55"/>
<ellipse class="lift" cx="2" cy="-140" rx="30" ry="8" fill="none" stroke="#ffe48a" stroke-width="5"/><g transform="translate(140 -5)">${mug}</g>`
};

const STYLE = `.bob{animation:bob 3s ease-in-out infinite}@keyframes bob{50%{transform:translateY(3px)}}.tapa,.tapb{animation:tap .6s ease-in-out infinite}.tapb{animation-delay:-.3s}@keyframes tap{50%{transform:translateY(-5px)}}.wink{transform-box:fill-box;transform-origin:center;animation:wink 4.5s steps(1) infinite}@keyframes wink{96%{transform:scaleY(.1)}}.rest{transform-box:fill-box;transform-origin:bottom;animation:rest 4s ease-in-out infinite}@keyframes rest{50%{transform:scale(1.01,1.04)}}.zz{animation:zz 3s ease-in-out infinite}@keyframes zz{0%,100%{opacity:.25}50%{opacity:1}}.puff{animation:puff 3s ease-in-out infinite}@keyframes puff{0%,100%{opacity:.3}50%{opacity:.85}}.lift{animation:lift 3s ease-in-out infinite}@keyframes lift{50%{transform:translateY(-6px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

// Takes the live GitSkins card and swaps only the creature. Everything else stays.
export function swapPet(card, mood) {
  const from = card.indexOf('<g transform="translate(440 188)">'), to = card.indexOf('<text x="42" y="54"');
  const outer = /<rect width="880" height="480" rx="24"[^>]*\/>/, scene = /<rect x="20" y="20" width="840" height="330" fill="url\(#habitat\)"\/>/;
  if (from < 0 || to < from || !outer.test(card) || !scene.test(card)) throw new Error('the GitSkins card has changed');
  const cat = `<text x="440" y="82" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',sans-serif" font-size="24" font-weight="800" letter-spacing="-.01em" fill="#f1f5f9">${TITLES[mood]}</text><g transform="translate(440 284)">${SCENES[mood]}</g>`;
  return (card.slice(0, from) + cat + card.slice(to))
    .replace('height="480" viewBox="0 0 880 480"', 'height="450" viewBox="0 0 880 450"')
    .replace(outer, '<rect width="880" height="450" rx="22" fill="url(#k)"/>') // the same frame as the other cards
    .replace(scene, '')
    .replace(/<ellipse cx="440" cy="390"[^>]*\/>/, '')
    .replace(' to go vivid', '')
    // Line the edges up with the other cards.
    .replace('<text x="42" y="54"', '<text x="36" y="52"').replaceAll('<text x="24" y', '<text x="36" y').replace('<text x="64" y="396"', '<text x="76" y="396"')
    .replace('<text x="522" y="374"', '<text x="512" y="374"').replace(/<rect x="(\d+)" y="384"/g, (_, x) => `<rect x="${x - 10}" y="384"`).replace('<text x="858"', '<text x="844"')
    .replace(/(<svg[^>]*>)/, `$1<style>${STYLE}</style><defs><radialGradient id="k" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#14425a"/><stop offset=".6" stop-color="#0b2433"/><stop offset="1" stop-color="#061219"/></radialGradient></defs>`)
    .replace(/aria-label="([^"]*)"/, `aria-label="$1, mood: ${TITLES[mood]}"`);
}
