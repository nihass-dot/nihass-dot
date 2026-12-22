// The cat that lives in the Code Pet card. The card, its streak and its numbers still come from GitSkins.
const TITLES = { nap: 'Napping', work: 'Committed to work', magic: 'Close to being a magician' };
const BIG_WEEK = 25; // this many contributions in 7 days turns the cat into a magician

export function readMood(data) {
  const last = Date.parse(`${data.start}T00:00:00Z`) + (data.levels.length - 1) * 864e5;
  const total = days => {
    let sum = 0;
    for (let i = 0; i < days; i++) sum += data.counts[new Date(last - i * 864e5).toISOString().slice(0, 10)] ?? 0;
    return sum;
  };
  if (total(14) === 0) return 'nap'; // two quiet weeks, the same rule as before
  return total(7) >= BIG_WEEK ? 'magic' : 'work';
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
magic: `<path d="M-30 -62C-74 -48 -84 -20 -88 2H88C84 -20 74 -48 30 -62Z" fill="#27348b"/><path d="M-28 -60C-52 -42 -56 -16 -56 2H56C56 -16 52 -42 28 -60Z" fill="#74e6cf"/><g transform="translate(0 -40) scale(.86)">${shirt}</g>
<g class="bob"><g transform="translate(0 -88) scale(.8)">${head(`<g class="wink"><ellipse cx="-27" cy="-8" rx="13" ry="14" fill="${EYE}"/><ellipse cx="27" cy="-8" rx="13" ry="14" fill="${EYE}"/><ellipse cx="-25" cy="-8" rx="6.5" ry="10" fill="${LINE}"/><ellipse cx="29" cy="-8" rx="6.5" ry="10" fill="${LINE}"/><circle cx="-22" cy="-13" r="3" fill="#fff"/><circle cx="32" cy="-13" r="3" fill="#fff"/></g>`, `<path d="M0 19v3M-13 22q13 5 26 0q-2 14 -13 14t-13 -14z" fill="#c9506e" stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round"/>`)}
<g transform="translate(0 -56) rotate(-5)"><path d="M-23 0L-26 -44Q0 -52 26 -44L23 0Z" fill="#1c2336"/><path d="M-23.5 -5L-24.300 -16Q0 -11 24.300 -16L23.500 -5Q0 0 -23.500 -5Z" fill="#74e6cf"/><ellipse cx="0" cy="0" rx="40" ry="7.500" fill="#1c2336"/><ellipse cx="0" cy="-45.500" rx="26" ry="4.500" fill="#2f3a57"/></g></g></g>
${desk}<g class="lift"><g transform="translate(-128 -38) rotate(-7) scale(.66)">${laptop}</g></g>
<ellipse cx="-58" cy="-7" rx="14" ry="9" fill="${PAW}"/><path d="M46 -26Q66 -40 74 -66" fill="none" stroke="${FUR}" stroke-width="18" stroke-linecap="round"/><g class="cast"><path d="M68 -58L100 -116" stroke="#1c2336" stroke-width="7" stroke-linecap="round"/><path d="M94.500 -106L100 -116M68 -58l4.500 -8" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g><circle cx="75" cy="-68" r="10.500" fill="${PAW}"/>
<g fill="#fff0a8"><path class="spark" style="animation-delay:-0s" d="M104 -161Q104 -150 115 -150Q104 -150 104 -139Q104 -150 93 -150Q104 -150 104 -161Z"/><path class="spark" style="animation-delay:-0.7s" d="M126 -135Q126 -128 133 -128Q126 -128 126 -121Q126 -128 119 -128Q126 -128 126 -135Z"/><path class="spark" style="animation-delay:-1.3s" d="M82 -174Q82 -168 88 -168Q82 -168 82 -162Q82 -168 76 -168Q82 -168 82 -174Z"/><path class="spark" style="animation-delay:-1.9s" d="M136 -165Q136 -160 141 -160Q136 -160 136 -155Q136 -160 131 -160Q136 -160 136 -165Z"/><path class="spark" style="animation-delay:-0.4s" d="M-150 -32Q-150 -26 -144 -26Q-150 -26 -150 -20Q-150 -26 -156 -26Q-150 -26 -150 -32Z"/><path class="spark" style="animation-delay:-1.1s" d="M-122 -19Q-122 -14 -117 -14Q-122 -14 -122 -9Q-122 -14 -127 -14Q-122 -14 -122 -19Z"/><path class="spark" style="animation-delay:-1.7s" d="M-96 -31Q-96 -24 -89 -24Q-96 -24 -96 -17Q-96 -24 -103 -24Q-96 -24 -96 -31Z"/><path class="spark" style="animation-delay:-0.9s" d="M-168 -97Q-168 -92 -163 -92Q-168 -92 -168 -87Q-168 -92 -173 -92Q-168 -92 -168 -97Z"/><path class="spark" style="animation-delay:-2.2s" d="M-78 -117Q-78 -112 -73 -112Q-78 -112 -78 -107Q-78 -112 -83 -112Q-78 -112 -78 -117Z"/></g>`
};

const STYLE = `.bob{animation:bob 3s ease-in-out infinite}@keyframes bob{50%{transform:translateY(3px)}}.tapa,.tapb{animation:tap .6s ease-in-out infinite}.tapb{animation-delay:-.3s}@keyframes tap{50%{transform:translateY(-5px)}}.wink{transform-box:fill-box;transform-origin:center;animation:wink 4.5s steps(1) infinite}@keyframes wink{96%{transform:scaleY(.1)}}.rest{transform-box:fill-box;transform-origin:bottom;animation:rest 4s ease-in-out infinite}@keyframes rest{50%{transform:scale(1.01,1.04)}}.zz{animation:zz 3s ease-in-out infinite}@keyframes zz{0%,100%{opacity:.25}50%{opacity:1}}.puff{animation:puff 3s ease-in-out infinite}@keyframes puff{0%,100%{opacity:.3}50%{opacity:.85}}.lift{animation:lift 3s ease-in-out infinite}@keyframes lift{50%{transform:translateY(-6px)}}.spark{transform-box:fill-box;transform-origin:center;animation:spark 2.6s ease-in-out infinite}@keyframes spark{0%,100%{opacity:.15;transform:scale(.5)}50%{opacity:1;transform:scale(1.15)}}.cast{transform-origin:75px -68px;animation:cast 2.6s ease-in-out infinite}@keyframes cast{50%{transform:rotate(9deg)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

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
