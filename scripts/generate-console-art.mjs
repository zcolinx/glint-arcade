import fs from 'node:fs';
import path from 'node:path';

// Original, reproducible vector key art. This generator writes only public/thumbs.
const out = path.resolve('public/thumbs');
const rect = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (d, stroke, width = 2, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const label = (x, y, value, size, fill, extra = '') => `<text x="${x}" y="${y}" fill="${fill}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" ${extra}>${value}</text>`;
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const linear = (id, a, b, x2 = '1', y2 = '1') => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const radial = (id, a, b) => `<radialGradient id="${id}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const stars = (n, color = '#b3f9ff') => many(n, (i) => circle((i * 79 + 17) % 400, (i * 43 + 11) % 250, i % 5 === 0 ? 1.5 : .65, color, `opacity="${.3 + i % 4 * .15}"`));
const spark = (x, y, color, size = 5) => line(`M${x - size} ${y}h${size * 2}M${x} ${y - size}v${size * 2}`, color, 1.5);
const hex = (x, y, r, fill, stroke = '#56cda1') => {
  const points = many(6, (i) => `${x + r * Math.cos(Math.PI / 3 * i + Math.PI / 6)} ${y + r * Math.sin(Math.PI / 3 * i + Math.PI / 6)} `);
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
};
const gem = (x, y, size, color, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})">
  <path d="M0 ${-size} ${size} ${-size * .25} ${size * .65} ${size * .7} 0 ${size} ${-size * .65} ${size * .7} ${-size} ${-size * .25}Z" fill="${color}" stroke="#fff" stroke-opacity=".35"/>
  <path d="M0 ${-size} 0 ${size} ${-size * .65} ${size * .7} ${-size} ${-size * .25}Z" fill="#000" opacity=".15"/>
  <path d="M${-size} ${-size * .25} 0 ${-size * .45} ${size} ${-size * .25} 0 0Z" fill="#fff" opacity=".5"/>
</g>`;
const scenes = {};

{
  const tiles = many(8, (row) => many(11, (col) => {
    const x = 10 + col * 39 + (row % 2) * 19.5;
    const y = 8 + row * 32;
    const barrier = [[3, 2], [4, 2], [2, 3], [3, 5], [6, 5], [7, 4], [7, 3]].some(([c, r]) => c === col && r === row);
    return hex(x, y + 4, 21, '#061f24', '#153c39') + hex(x, y, 20, barrier ? 'url(#amber)' : row % 3 === 0 ? '#175649' : '#124238', barrier ? '#ffe8a2' : '#287260');
  }));
  scenes['hex-fox-trap'] = {
    defs: linear('bg', '#06242d', '#164d3c') + linear('amber', '#ffe5a0', '#cc872a', '0', '1') + linear('fox', '#ffdea0', '#ee8b3d'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + tiles +
      `<g transform="translate(203 119) rotate(-12)" filter="url(#shadow)">
      <path d="M-30 5Q-65-33-91-16L-72 23-39 31-14 17Z" fill="#e77e39"/><path d="M-91-16-72 23-66 0Z" fill="#fff0cd"/>
      <path d="M-40 5-14-25 26-20 42 4 18 22-20 28Z" fill="url(#fox)"/>
      <path d="M9-20 6-58 27-37 48-51 51-17 62-2 40 19 17 12Z" fill="#f8bb70"/>
      <path d="M10-49 13-29 23-36Z" fill="#633842"/><path d="M45-42 36-31 48-25Z" fill="#633842"/>
      <path d="M22-5 40 2 59-4 40 19Z" fill="#ffedc7"/><path d="M59-4 64-1 59 3 54 0Z" fill="#142c31"/>
      <path d="M-21 21-40 43-49 42-37 16M10 18 23 36 36 35 22 9" fill="#f1a254"/>
      <path d="M29-13 35-11" stroke="#092d31" stroke-width="4"/></g>` +
      line('M141 173Q182 198 242 179', '#b7f3bd', 2, 'stroke-dasharray="2 7" opacity=".7"') + spark(292, 57, '#ffe2a1', 6) + spark(103, 177, '#ffe2a1', 4),
  };
}

{
  const grid = many(12, (i) => line(`M${i * 50 - 100} 0 200 130 ${i * 50 - 100} 250M0 ${i * 25} 200 130 400 ${i * 25}`, '#533478', .7, 'opacity=".45"'));
  scenes['void-grid'] = {
    defs: radial('bg', '#421f6c', '#100c24') + radial('halo', '#060610', '#a142b1') + linear('cyan', '#c3ffff', '#238fad') + linear('pink', '#ffd5f4', '#b141bc'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(60, '#d2b8ff') + grid +
      `<g transform="translate(205 126) rotate(-24)"><ellipse rx="94" ry="49" fill="#b44ff0" opacity=".12"/><ellipse rx="76" ry="35" fill="none" stroke="#c97cff" stroke-width="2"/><ellipse rx="58" ry="25" fill="none" stroke="#ffa6f5" stroke-width="5" filter="url(#glow)"/><ellipse rx="47" ry="41" fill="url(#halo)"/><ellipse rx="32" ry="32" fill="#060710"/><path d="M-84 8Q-10-38 79 3" fill="none" stroke="#80edff" stroke-width="4"/><path d="M-74 14Q3-23 71 8" fill="none" stroke="#fff" stroke-width="1.5"/></g>` +
      many(9, (i) => {
        const x = [65, 308, 90, 325, 144, 278, 38, 351, 174][i];
        const y = [64, 52, 198, 191, 36, 223, 137, 115, 202][i];
        return line(`M${x} ${y} 205 126`, i % 2 ? '#ef70df' : '#53e1ff', 1, 'opacity=".3"') +
          `<g transform="translate(${x} ${y}) rotate(${i * 21})"><path d="M-13-12 12-12 18-5 18 17-6 17-13 9Z" fill="${i % 2 ? '#7c2c91' : '#1d687f'}"/><path d="M-13-12 12-12 12 10-13 10Z" fill="url(#${i % 2 ? 'pink' : 'cyan'})"/><path d="M-13-12-6-18 18-18 12-12Z" fill="#d2eaff" opacity=".6"/></g>`;
      }),
  };
}

{
  const board = many(5, (r) => many(8, (c) => {
    const x = 34 + c * 42, y = 18 + r * 42;
    const safe = (c < 4 && r > 0) || c === 4 && r === 2;
    const flag = [[5, 1], [6, 3], [1, 0]].some(([cx, ry]) => c === cx && r === ry);
    return rect(x, y + 5, 36, 36, '#122d32', 3) + rect(x, y, 36, 36, safe ? '#24504e' : '#47716c', 3, `stroke="${safe ? '#386966' : '#7aaba0'}" stroke-width="1"`) +
      (!safe ? line(`M${x + 3} ${y + 31}V${y + 3}h28`, '#a0cec1', 1, 'opacity=".6"') : '') +
      (flag ? line(`M${x + 15} ${y + 10}v20h11`, '#d6f4e9', 2) + shape(`M${x + 16} ${y + 8}v14l15-7Z`, '#ff5269') : safe && (c + r) % 3 !== 0 ? label(x + 18, y + 25, (c + r) % 2 ? '1' : '2', 23, (c + r) % 2 ? '#7ce1ff' : '#b0e789') : '');
  }));
  scenes['fair-sweeper'] = {
    defs: linear('bg', '#14312f', '#091b26'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + `<g transform="translate(-2 6) rotate(-7 200 125)" filter="url(#shadow)">${rect(20, 7, 355, 224, '#163b3a', 8)}${board}</g>` +
      spark(323, 39, '#fc8b99', 7) + spark(57, 206, '#85ecd1', 4),
  };
}

{
  scenes['prism-orb'] = {
    defs: linear('bg', '#222569', '#421448') + radial('orb', '#ffffff', '#9d55dc') + linear('crystal', '#6ce6ff', '#833fc3'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      many(7, (i) => shape(`M${i * 69 - 30} 0 ${i * 69 + 8} 52 ${i * 69 - 4} 142 ${i * 69 + 56} 250 ${i * 69 + 8} 250 ${i * 69 - 18} 108Z`, i % 2 ? '#542371' : '#343a83', 'opacity=".65"')) +
      many(15, (i) => {
        const x = 73 + i % 5 * 54, y = 40 + Math.floor(i / 5) * 45;
        const color = ['#f980db', '#52dcf4', '#b8a3ff'][i % 3];
        return circle(x, y + 3, 20, '#100d2b', 'opacity=".5"') + circle(x, y, 20, color, 'stroke="#e9d9ff" stroke-opacity=".5"') +
          shape(`M${x} ${y - 18} ${x + 15} ${y - 8} ${x + 10} ${y + 12} ${x - 12} ${y + 9} ${x - 17} ${y - 7}Z`, '#fff', 'opacity=".16"') + circle(x - 6, y - 7, 5, '#fff', 'opacity=".65"');
      }) +
      line('M154 233 204 154 307 187', '#f3f0ff', 3, 'stroke-dasharray="1 9"') +
      circle(154, 225, 15, 'url(#orb)', 'filter="url(#glow)"') +
      many(8, (i) => gem(288 + (i % 4) * 17, 126 + Math.floor(i / 4) * 35, 6 + i % 3, i % 2 ? '#6eeaff' : '#f3a3f7', i * 25)) +
      spark(291, 130, '#fff', 13),
  };
}

{
  const values = ['2', '4', '8', '16', '4', '32', '64', '128', '8', '256', '512', '64', '16', '128', '1024', '2048'];
  scenes['amber-merge'] = {
    defs: linear('bg', '#612c23', '#c27a36') + linear('stage', '#68311c', '#9b5a27') + linear('tile', '#ffc86b', '#e59a3a') + linear('hot', '#fff3ba', '#ffd05b'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      circle(322, 24, 120, '#ffe8a3', 'opacity=".08"') +
      `<g transform="translate(200 125) rotate(-14) skewX(9) translate(-200 -125)" filter="url(#shadow)">
      ${rect(80, 17, 251, 234, '#57271b', 12)}
      ${rect(75, 5, 251, 234, 'url(#stage)', 12, 'stroke="#e5aa60" stroke-width="2"')}
      ${values.map((v, i) => {
        const x = 86 + i % 4 * 58, y = 16 + Math.floor(i / 4) * 54;
        const hot = Number(v) >= 256;
        return rect(x, y + 5, 49, 45, hot ? '#c07326' : '#774021', 5) + rect(x, y, 49, 45, hot ? 'url(#hot)' : 'url(#tile)', 5, 'stroke="#ffe3a2" stroke-width="1"') +
          line(`M${x + 5} ${y + 5}h39`, '#fff5ce', 1, 'opacity=".65"') + label(x + 24.5, y + 29, v, v.length > 3 ? 14 : v.length > 2 ? 17 : 20, '#653719');
      }).join('')}</g>` +
      line('M15 220Q68 235 93 199M310 36Q356 8 388 20', '#ffdb88', 2, 'stroke-dasharray="1 7"') +
      spark(45, 67, '#ffe4a4', 8) + spark(353, 163, '#fff0b1', 6) + spark(326, 202, '#ffd268', 4),
  };
}

{
  scenes['orbit-drop'] = {
    defs: linear('bg', '#073d50', '#101a37') + radial('sun', '#fffbd0', '#ffb14e') + linear('neptune', '#91ecff', '#387abd') + linear('mars', '#ffb48a', '#bb4963') + linear('saturn', '#fff2bf', '#d59c57'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(75) +
      `<ellipse cx="200" cy="120" rx="155" ry="60" fill="none" stroke="#508d98" stroke-width="1" transform="rotate(-24 200 120)" opacity=".3"/>
      <path d="M115-12V18L92 50v162q0 26 32 26h153q30 0 30-26V50l-23-32v-30" fill="#4aafbd" fill-opacity=".09" stroke="#9ad7df" stroke-width="2" stroke-opacity=".6"/>
      <path d="M101 66v144q0 18 20 18h159" fill="none" stroke="#d7fcff" stroke-width="2" opacity=".35"/>
      <path d="M284 60v113" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".18"/>
      <ellipse cx="200" cy="237" rx="108" ry="8" fill="#6ac4cf" opacity=".15"/>
      <g transform="translate(180 178) rotate(-23)"><circle r="43" fill="url(#saturn)" filter="url(#shadow)"/><path d="M-39-12Q2 0 39 9M-38 8Q0 19 36 19" fill="none" stroke="#b7814d" stroke-width="5" opacity=".4"/><ellipse rx="63" ry="15" fill="none" stroke="#f5db9c" stroke-width="7"/><path d="M-62 0q62 30 124 0" fill="none" stroke="#fff3c4" stroke-width="3"/></g>` +
      circle(249, 120, 33, 'url(#neptune)', 'filter="url(#shadow)"') + line('M221 108q29 20 59 10M220 128q25 16 54 8', '#c5faff', 4, 'opacity=".4"') +
      circle(139, 96, 25, 'url(#mars)', 'filter="url(#shadow)"') + circle(130, 88, 6, '#ffe0ba', 'opacity=".3"') +
      circle(218, 48, 18, 'url(#sun)', 'filter="url(#glow)"') + circle(216, 45, 10, '#fff3c4') +
      line('M218 1v19', '#e8f7e3', 2, 'stroke-dasharray="2 5"') + spark(328, 62, '#a5edff', 6),
  };
}

{
  const colors = ['#ff696e', '#53baff', '#67e5a2', '#ffd26d'];
  scenes['relic-match'] = {
    defs: linear('bg', '#e9cc8b', '#9d7647') + linear('stone', '#b3996c', '#705b3f'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      shape('M0 0h85L30 250H0ZM260 0h63L122 250H70Z', '#fff1c3', 'opacity=".28"') +
      rect(10, -10, 28, 270, '#99784c') + rect(367, -10, 25, 270, '#99784c') +
      many(8, (i) => line(`M12 ${i * 33}h24m333 0h20`, '#d9bc81', 2)) +
      `<g transform="translate(200 125) rotate(-7) translate(-200 -125)" filter="url(#shadow)">
      ${rect(60, 7, 286, 240, '#65573c', 8)}${rect(54, 0, 286, 238, 'url(#stone)', 8, 'stroke="#f2d79d" stroke-width="3"')}
      ${many(5, (r) => many(6, (c) => rect(61 + c * 45, 8 + r * 45, 40, 40, '#4b5043', 4, 'stroke="#b9a475" stroke-width="1"') + gem(81 + c * 45, 28 + r * 45, 16, colors[(c + r * 3) % 4], (c + r) * 12)))}</g>` +
      line('M13 123H390', '#ffd864', 12, 'opacity=".3" filter="url(#glow)"') + line('M12 123h378', '#fff6cb', 3) +
      spark(128, 123, '#fff', 14) + spark(265, 123, '#fff', 10),
  };
}

{
  scenes['blade-leap'] = {
    defs: linear('bg', '#e06b57', '#692847', '0', '1') + linear('slash', '#caffff', '#27b8d0'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + circle(293, 73, 47, '#ffd0a0', 'opacity=".85"') +
      shape('M0 179 48 101 94 152 164 69 249 179 310 125 400 197v53H0Z', '#8c4057') +
      shape('M0 203 58 164 119 207 193 155 290 215 360 155 400 189v61H0Z', '#4a2b44') +
      many(7, (i) => line(`M${i * 70 - 12} 0l15 250m-13-160 21-12m-18 67-20-8m27 74 22-10`, '#342b3d', i % 2 ? 6 : 4, 'opacity=".6"')) +
      shape('M0 214h104l-7 18H0ZM145 178h84l-9 17h-72ZM287 145h115v20H282Z', '#161c2c') +
      line('M0 214h104m42-36h82m60-33h113', '#f1a27d', 2) +
      `<g transform="translate(198 109) rotate(-20)">
      <circle cx="1" cy="-26" r="12" fill="#161c2c"/><path d="M-10-32 9-31 17-26 8-22H-12Z" fill="#273148"/><path d="M7-28h8" stroke="#66f2ef" stroke-width="2"/>
      <path d="M-7-15 13-15 18 16-6 22-18 10Z" fill="#161c2c"/><path d="m-4 15-28 24-20-3m61-21 17 22 27 4M-10-8-35-4-48-17m60 7 28-20 18 7" fill="none" stroke="#161c2c" stroke-width="9" stroke-linecap="round"/>
      <path d="M-9-18Q-46-38-66-21" fill="none" stroke="#ffb467" stroke-width="6"/><path d="m39-27 33-13" stroke="#ddfaff" stroke-width="3"/></g>` +
      line('M120 161Q216 205 291 69', '#51e3ef', 8, 'opacity=".2"') + line('M116 156Q222 192 291 69', '#a3ffff', 3) +
      many(7, (i) => line(`M${126 + i * 19} ${184 - i * 9}l-8 5`, '#7debf3', 1.5)),
  };
}

{
  const cloud = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#fff5ec"><ellipse rx="47" ry="12"/><circle cx="-20" cy="-9" r="17"/><circle cy="-17" r="23"/><circle cx="24" cy="-8" r="15"/></g>`;
  scenes['sky-stack'] = {
    defs: linear('bg', '#3c99cf', '#ffe0b7', '0', '1') + linear('front', '#ffd27c', '#e7995a', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + circle(314, 58, 26, '#ffefd0') +
      cloud(45, 70, .95) + cloud(351, 145, 1.2) + cloud(71, 226, 1.5) +
      many(7, (i) => {
        const x = 141 + i * 3, y = 231 - i * 23, w = 114 - i * 3;
        return shape(`M${x} ${y}v-20l${w} 0v20Z`, i % 2 ? '#f5a25f' : '#ffd186') +
          shape(`M${x + w} ${y}l25-13v-20l-25 13Z`, i % 2 ? '#b85f47' : '#ce8050') +
          shape(`M${x} ${y - 20}l25-13h${w}l-25 13Z`, i % 2 ? '#ffd8a4' : '#ffeac1') +
          line(`M${x + 9} ${y - 5}h${w - 18}`, '#fff0bb', 1, 'opacity=".5"');
      }) +
      `<g transform="translate(233 44) rotate(9)"><path d="M0-70v46m-18-15 18 15 18-15" fill="none" stroke="#515365" stroke-width="2"/><path d="M-47 0h90v24h-90Z" fill="url(#front)"/><path d="m43 0 20-12v24L43 24Z" fill="#d77952"/><path d="m-47 0 20-12h90L43 0Z" fill="#ffe5a7"/></g>` +
      line('M138 106h134', '#fff6d7', 2, 'stroke-dasharray="4 6" opacity=".7"') + spark(121, 146, '#fff6d7', 6),
  };
}

{
  scenes['solstice-dash'] = {
    defs: linear('bg', '#ffc16e', '#7764a5') + linear('road', '#5c5460', '#30293f', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      shape('M222 0h178v250H180Z', '#3e456f', 'opacity=".5"') + circle(91, 66, 34, '#ffe4a2') + circle(328, 43, 14, '#e4dbef') + circle(335, 38, 13, '#70628d') +
      shape('M0 129q61-45 130 0t135-1 135-5v127H0Z', '#be8b69') +
      shape('M0 150q68-47 142-8t130-3 128 1v110H0Z', '#596b64') +
      shape('M177 130h49l150 120H25Z', 'url(#road)') +
      line('M201 137 202 151m0 12 2 24m0 20 2 38', '#ffe7b3', 4) +
      line('M174 140 51 250M233 140l124 110', '#efba81', 2) +
      `<g transform="translate(207 120) rotate(13)">
      <ellipse rx="48" ry="54" fill="#a5f6e1" opacity=".08"/><ellipse rx="44" ry="51" fill="none" stroke="#8ffff0" stroke-width="2" opacity=".8"/>
      <circle cx="4" cy="-35" r="10" fill="#202b37"/><path d="M0-24-10 9 8 11 17-14Z" fill="#253340"/>
      <path d="m-4 9-24 16-19-7M8 9l22 21 16-3M-1-18-23-12-32-25m40 8 20-13 13 11" fill="none" stroke="#202b37" stroke-width="8" stroke-linecap="round"/>
      <path d="m0-22 11 6" stroke="#f2c96d" stroke-width="4"/></g>` +
      many(14, (i) => line(`M${(i * 67) % 400} ${94 + i * 10}h${-20 - i % 4 * 10}`, '#fff4cb', 1, 'opacity=".5"')) +
      rect(280, 186, 25, 33, '#a68b72', 3) + line('M287 190v24', '#fbdba6', 2),
  };
}

{
  scenes['nova-raid'] = {
    defs: radial('bg', '#123d42', '#071822') + linear('ship', '#e7ffff', '#508d9d') + linear('fire', '#e4ff9f', '#32d2ba'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(80) +
      many(5, (i) => circle(190, 137, 27 + i * 32, 'none', `stroke="#4aebc3" stroke-width="1" opacity="${.3 - i * .035}"`)) +
      line('M190 0v250M0 137h400M44 14l292 235M43 250 334 4', '#65dcb8', 1, 'opacity=".12"') +
      `<g transform="translate(327 56) rotate(22)"><circle r="58" fill="#842d4d" opacity=".25"/><circle r="48" fill="none" stroke="#ef627f" stroke-width="10" stroke-dasharray="16 8"/><circle r="30" fill="#542238" stroke="#ffadc2" stroke-width="2"/><path d="m0-20 20 20L0 20-20 0Z" fill="#f36b82"/><circle r="9" fill="#fff3da"/></g>` +
      many(6, (i) => line(`M${210 + i * 17} ${117 - i * 12}l12-17`, '#8fffe6', i % 2 ? 3 : 2, 'filter="url(#glow)"')) +
      `<g transform="translate(167 162) rotate(34)" filter="url(#shadow)">
      <path d="M-17 25-24 70-11 49-6 25M9 25 17 68 25 49 22 23" fill="url(#fire)" filter="url(#glow)"/>
      <path d="M0-62-15-13-47 19-43 32-9 20 0 32 10 20 43 32 47 19 15-13Z" fill="url(#ship)" stroke="#c4f8f0"/>
      <path d="M0-56V26L-9 19-15-13Z" fill="#8dbec6"/><path d="m0-32-8 22L0-3 8-10Z" fill="#143d4d" stroke="#7bfff0"/>
      <path d="M-21 6-34 24m55-18 13 18" stroke="#133e4a" stroke-width="5"/></g>` +
      spark(265, 102, '#e3fff0', 8),
  };
}

{
  scenes['aegis-line'] = {
    defs: linear('bg', '#071d3e', '#154d6d') + radial('earth', '#4aadd1', '#113f69') + linear('meteor', '#ffedbd', '#f26f42'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(80, '#b7dcff') +
      circle(132, 225, 113, '#5abddd', 'opacity=".12"') + circle(132, 225, 102, 'url(#earth)') +
      shape('M66 156 96 141 125 155 143 148 159 162 139 183 115 188 105 207 75 198 82 180ZM157 195l30-12 30 17 3 31-32 19-23-28Z', '#5db3a6', 'opacity=".8"') +
      `<ellipse cx="132" cy="225" rx="101" ry="29" fill="none" stroke="#7cb7d1" opacity=".25"/><ellipse cx="132" cy="225" rx="50" ry="101" fill="none" stroke="#7cb7d1" opacity=".25"/>
      <path d="M26 127Q138 28 268 144" fill="none" stroke="#28c9ef" stroke-width="16" opacity=".15" filter="url(#glow)"/>
      <path d="M26 127Q138 28 268 144" fill="none" stroke="#78f1ff" stroke-width="5"/>
      <path d="M26 127Q138 28 268 144L250 158Q138 58 43 142Z" fill="#62dbff" opacity=".12"/>` +
      many(5, (i) => {
        const x = 128 + i * 51, y = 29 + i % 3 * 27;
        return line(`M${x + 35} ${y - 53}l-46 79`, '#fc854e', 8, 'opacity=".15"') + line(`M${x + 35} ${y - 53}l-46 79`, '#ffc37e', 2) + gem(x - 11, y + 26, 8 + i % 2 * 3, '#ffba76', 30);
      }) +
      line('M219 102l23-31 30 4', '#c7ffff', 2) + spark(219, 102, '#fff9d7', 14) + spark(115, 87, '#fff', 10) +
      many(6, (i) => line(`M${212 + i * 6} ${96 + i * 3}l${12 + i} ${i * 4 - 15}`, '#a0efff', 1.5)),
  };
}

{
  const route = 'M-20 55H280Q322 55 322 96T280 137H126Q84 137 84 178T126 219H420';
  const turret = (x, y, kind, angle) => `<g transform="translate(${x} ${y})">
    <ellipse cy="9" rx="21" ry="12" fill="#030f1b" opacity=".7"/>
    <path d="M-20-3-10-16H10L20-3 10 13H-10Z" fill="#1f3e56" stroke="#557c91"/>
    <circle r="12" fill="${kind === 0 ? '#2cacc1' : kind === 1 ? '#82c7ee' : '#e5ac51'}" stroke="#d6f9ff" stroke-width="1"/>
    <g transform="rotate(${angle})"><path d="M-5 2V-24H5V2Z" fill="${kind === 2 ? '#e8bd79' : '#b0f8fc'}" stroke="#325770" stroke-width="2"/>${kind === 0 ? line('M-8-7h16', '#173b52', 3) : ''}</g></g>`;
  scenes['bastion-grid'] = {
    defs: linear('bg', '#132c3e', '#071424'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + many(17, (i) => line(`M${i * 28} 0v250M0 ${i * 28}h400`, '#325065', .6, 'opacity=".55"')) +
      line(route, '#2de5d7', 35, 'opacity=".08"') + line(route, '#245c6d', 22) + line(route, '#56e8e2', 2) + line(route, '#affff4', 2, 'stroke-dasharray="2 18"') +
      turret(112, 92, 0, 34) + turret(277, 103, 1, -25) + turret(172, 176, 2, 0) + turret(46, 172, 0, 40) + turret(327, 184, 2, -30) +
      many(6, (i) => gem(23 + i * 41, 54, 7, '#ff8a8d', 45)) +
      line('M115 68Q162 30 190 57', '#abfbf6', 1.5, 'stroke-dasharray="2 5"') +
      line('M169 148Q188 84 250 136', '#ffcf78', 2, 'stroke-dasharray="4 5"') +
      circle(249, 136, 12, 'none', 'stroke="#ffcb76" stroke-width="2"') + spark(249, 136, '#fff0b5', 8) +
      circle(278, 103, 39, 'none', 'stroke="#b5e6ff" stroke-dasharray="4 5" opacity=".45"') +
      many(5, (i) => rect(228 + i * 22, 210, 10, 16, '#ff7f89', 2, 'transform="rotate(90 233 218)"')),
  };
}

{
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="4" rx="16" ry="4" fill="#2c6995" opacity=".2"/><path d="M-3-3V-53H3V-3Z" fill="#54809a"/><path d="M0-64-19-25h12L-24-8h48L7-25h12Z" fill="#1b6c77"/><path d="M0-64-5-30-19-25H-8L-24-8-3-14Z" fill="#b5eee8"/></g>`;
  scenes['glacier-roll'] = {
    defs: linear('bg', '#54b6e2', '#dbf6ff', '0', '1') + linear('snow', '#f6fcff', '#8bcbeb', '0', '1') + radial('ball', '#edffff', '#3d8bbd'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + circle(319, 37, 20, '#fff5c7') +
      shape('M0 137 81 27 143 112 215 39 302 136 370 62 400 108v142H0Z', '#97c7e1') +
      shape('m81 27-23 61 24-12 19 6Zm134 12-35 57 37-17 28 11Z', '#eefbff') +
      shape('M182 89h37l164 161H-16Z', 'url(#snow)') +
      line('M186 112 81 250M207 112l73 138', '#71b4db', 2, 'opacity=".6"') +
      pine(41, 202, 1.2) + pine(325, 166, .8) + pine(121, 126, .45) + pine(277, 117, .35) + pine(366, 241, 1.1) +
      `<g transform="translate(205 143) rotate(-13)"><ellipse rx="22" ry="30" fill="none" stroke="#f5d774" stroke-width="5"/><ellipse rx="16" ry="24" fill="none" stroke="#fff5c6" stroke-width="1"/></g>` +
      `<ellipse cx="181" cy="224" rx="40" ry="11" fill="#478bb5" opacity=".3"/>` + circle(191, 202, 29, 'url(#ball)', 'stroke="#d7faff" stroke-width="1"') +
      shape('M171 186q25-15 43 12-10-14-28-4Z', '#fff', 'opacity=".8"') +
      line('M173 221q-13 7-45 8m42-18q-22 3-47 0', '#fff', 3) +
      many(14, (i) => circle(137 + i * 7, 224 + i % 3 * 5, 1.5 + i % 2, '#f4ffff')),
  };
}

{
  const colors = ['#f87f8b', '#ffc96b', '#bce879', '#61d6e4'];
  scenes['prism-breaker'] = {
    defs: linear('bg', '#22213e', '#1c3e53') + linear('paddle', '#e4fbff', '#71d2e2', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      line('M27 250V20H373v230', '#5d5c8d', 2) +
      many(4, (r) => many(8, (c) => {
        if (r === 3 && (c === 3 || c === 4) || r === 2 && c === 5) return '';
        const x = 39 + c * 41, y = 30 + r * 26;
        return rect(x, y + 3, 35, 20, '#101b31', 3) + rect(x, y, 35, 20, colors[r], 3) + line(`M${x + 4} ${y + 3}h27`, '#fff', 1, 'opacity=".65"');
      })) +
      line('M145 215 213 117 290 178 320 141', '#94e8fb', 2, 'opacity=".5"') +
      line('M207 215 161 153 197 117', '#e3f6ad', 2, 'opacity=".5"') +
      line('M202 214 255 161 247 122', '#f6a6e2', 2, 'opacity=".5"') +
      circle(290, 178, 7, '#a4f5ff', 'filter="url(#glow)"') + circle(161, 153, 6, '#efffd5', 'filter="url(#glow)"') + circle(255, 161, 6, '#ffd5ee', 'filter="url(#glow)"') +
      rect(126, 216, 118, 15, 'url(#paddle)', 7, 'stroke="#defbff" stroke-width="1"') + rect(136, 218, 98, 3, '#fff', 2, 'opacity=".65"') +
      spark(219, 110, '#fff5c2', 14) + many(8, (i) => gem(202 + i % 4 * 12, 101 + Math.floor(i / 4) * 18, 3 + i % 2, '#ffc96b', i * 20)),
  };
}

{
  const suit = (kind, x, y, color, scale = 1) => {
    const d = kind === 0 ? 'M0-17C-4-10-16-5-16 3A8 8 0 0 0-2 9L-6 17H6L2 9A8 8 0 0 0 16 3C16-5 4-10 0-17Z'
      : kind === 1 ? 'M0 16C-4 8-17 2-17-7a9 9 0 0 1 17-4A9 9 0 0 1 17-7C17 2 4 8 0 16Z'
      : kind === 2 ? 'M-2 4a9 9 0 1 1-5-13 9 9 0 1 1 14 0A9 9 0 1 1 2 4L6 17H-6Z'
      : 'M0-18 14 0 0 18-14 0Z';
    return `<g transform="translate(${x} ${y}) scale(${scale})">${shape(d, color)}</g>`;
  };
  scenes['emerald-solitaire'] = {
    defs: radial('bg', '#21775b', '#0b3b35') + linear('ivory', '#fffdf2', '#e9e5d6', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') +
      many(14, (i) => line(`M0 ${i * 20}h400`, '#d2f4be', .5, 'opacity=".04"')) +
      line('M20 20h360v210H20Z', '#60a185', 1, 'opacity=".4"') +
      many(4, (i) => {
        const color = i % 2 ? '#b7414f' : '#1b3941';
        return `<g transform="translate(${125 + i * 49} ${132 + (i === 0 || i === 3 ? 8 : 0)}) rotate(${-24 + i * 16})" filter="url(#shadow)">
          ${rect(-51, -85, 104, 166, 'url(#ivory)', 7, 'stroke="#fff7de" stroke-width="1"')}
          ${rect(-45, -79, 92, 154, 'none', 4, 'stroke="#cfcbb7" stroke-width=".6"')}
          ${label(-32, -54, ['A', 'K', 'Q', 'J'][i], 22, color)}
          ${suit(i, -32, -34, color, .44)}${suit(i, 2, 1, color, 1.25)}
          ${label(33, 62, ['A', 'K', 'Q', 'J'][i], 20, color, 'transform="rotate(180 33 54)"')}
        </g>`;
      }) +
      spark(46, 74, '#b8e4c2', 5) + circle(352, 205, 13, '#276b53', 'stroke="#b7cb8a" stroke-width="2"') + circle(352, 205, 8, 'none', 'stroke="#b7cb8a" stroke-width="1"'),
  };
}

{
  scenes['spire-cards'] = {
    defs: linear('bg', '#17202c', '#4c4751', '0', '1') + linear('red', '#743d47', '#2d2535', '0', '1') + linear('blue', '#32617d', '#222a3e', '0', '1') + linear('gold', '#886337', '#392c36', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(38, '#e2c899') +
      shape('M91 250V87l24-10V49l15 12V22l16 27 18-17v58l21 14V71l18-48 18 48v33l24-25V55l16-15 14 28v182Z', '#151c27') +
      circle(204, 73, 38, '#d9b76a', 'opacity=".07"') +
      many(3, (i) => `<g transform="translate(${118 + i * 78} ${147 + (i === 1 ? -8 : 10)}) rotate(${(i - 1) * 16})" filter="url(#shadow)">
        ${rect(-48, -73, 96, 152, ['url(#red)', 'url(#blue)', 'url(#gold)'][i], 6, 'stroke="#b49b68" stroke-width="2"')}
        ${rect(-40, -65, 80, 120, 'none', 3, 'stroke="#bea46c" stroke-width=".6"')}
        ${gem(0, -59, 9, '#ffd17f')}
        ${i === 0 ? shape('M-4-39h8l3 54 9 7-5 6H-11l-5-6 9-7Z', '#ffd8ad') + line('M0 28v18m-8-4H8', '#ffe6b5', 4)
          : i === 1 ? shape('M0-36 27-25 23 6Q21 24 0 36-21 24-23 6l-4-31Z', '#96dbed', 'stroke="#e2fbff" stroke-width="2"') + shape('M0-24v47q-15-9-16-22l-2-21Z', '#477f9e')
            : shape('M5-37-23 8h21l-7 34L25-8H4Z', '#ffe091', 'filter="url(#glow)"')}
        ${many(3, (k) => rect(-26 + k * 19, 60, 14, 3, '#d3bd8b', 1))}
      </g>`) +
      many(6, (i) => gem(29 + i * 68, 217 + i % 2 * 10, 7, '#f4bd65', i * 19)),
  };
}

{
  const rune = (kind, color) => kind === 0 ? line('M0-22 19 10-19 10 0-22Zm0 8v35m-10-7h20', color, 3)
    : kind === 1 ? line('M0-22 17 0 0 22-17 0 0-22Zm-17 0L17 22m0-44-34 44', color, 3)
      : line('M-20-17 20 17M-20 17 20-17M0-24v48m-21-24h42', color, 3);
  scenes['glyph-memory'] = {
    defs: radial('bg', '#253954', '#101a32') + linear('slate', '#526177', '#26364d', '0', '1') + linear('back', '#34435c', '#172a43', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + stars(90, '#d9e0f0') +
      circle(200, 124, 97, 'none', 'stroke="#65718c" stroke-width="1" opacity=".25"') +
      line('M200 17v216M91 124h218', '#6c82a3', 1, 'opacity=".15"') +
      many(6, (i) => {
        const x = 83 + i % 3 * 115, y = 68 + Math.floor(i / 3) * 113;
        const open = i === 0 || i === 4 || i === 2;
        return `<g transform="translate(${x} ${y}) rotate(${[-12, 7, 12, -4, -9, 8][i]})" filter="url(#shadow)">
          ${rect(-40, -47, 80, 94, '#142039', 5)}
          ${rect(-40, -51, 80, 94, open ? 'url(#slate)' : 'url(#back)', 5, `stroke="${open ? '#a6b2ba' : '#5b6f90'}" stroke-width="1.5"`)}
          ${rect(-33, -44, 66, 80, 'none', 3, 'stroke="#a5b0bf" stroke-width=".7" opacity=".45"')}
          ${open ? `<g transform="translate(0 -4)" filter="url(#glow)">${rune(i === 4 ? 0 : i, '#ffda84')}</g>` : `<g transform="translate(0 -4)">${rune(1, '#607d9d')}</g>`}
        </g>`;
      }) +
      spark(197, 132, '#fff3b0', 6) + line('M81 67Q133 141 197 180', '#ffe1a0', 1.5, 'stroke-dasharray="2 7" opacity=".6"'),
  };
}

{
  const letters = ['P', 'E', 'N', 'S', 'O', 'R', 'L', 'T', 'E', 'G', 'S', 'O', 'A', 'T', 'M', 'N', 'O', 'R', 'Y', 'R', 'A', 'B', 'E', 'A', 'D'];
  scenes['lexi-grid'] = {
    defs: linear('bg', '#a6d9cd', '#3b9d9e') + linear('tile', '#fffdf0', '#d4e7db', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + circle(27, 16, 100, '#f4ffde', 'opacity=".2"') +
      `<g transform="translate(200 125) rotate(-9) translate(-200 -125)" filter="url(#shadow)">
      ${rect(84, -1, 238, 257, '#267d80', 10)}${rect(78, -7, 238, 257, '#77b8af', 10, 'stroke="#ceead7" stroke-width="2"')}
      ${many(5, (r) => many(5, (c) => rect(87 + c * 44, 4 + r * 47, 38, 40, 'url(#tile)', 4) + label(106 + c * 44, 32 + r * 47, letters[r * 5 + c], 22, '#23585c')))}
      <path d="M106 24 150 71 194 118 238 165" stroke="#f1b842" stroke-opacity=".65" stroke-width="34" stroke-linecap="round"/>
      <path d="M106 24 150 71 194 118 238 165" stroke="#ffe4a0" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/>
      ${[0, 6, 12, 18].map((i) => label(106 + i % 5 * 44, 32 + Math.floor(i / 5) * 47, letters[i], 22, '#493e25')).join('')}
      </g>` +
      `<g transform="translate(338 169) rotate(13)">${rect(-17, -22, 40, 44, '#f2d17c', 4, 'stroke="#fff1c4" stroke-width="2"')}${label(3, 8, 'A', 25, '#5a4e31')}</g>` +
      spark(47, 180, '#ecffdf', 8) + spark(354, 56, '#fff0b2', 6),
  };
}

{
  const key = (x, y, letter, fill = '#35424d', ink = '#e9efec', w = 37) => rect(x, y + 4, w, 37, '#0b141d', 5) + rect(x, y, w, 37, fill, 5, 'stroke="#7b8991" stroke-width="1"') + label(x + w / 2, y + 26, letter, 21, ink);
  scenes['alpha-guess'] = {
    defs: linear('bg', '#18212b', '#30414a') + linear('amber', '#ffe8a6', '#e8b15a', '0', '1'),
    art: rect(0, 0, 400, 250, 'url(#bg)') + many(13, (i) => line(`M0 ${i * 22}h400M${i * 34} 0v250`, '#799496', .6, 'opacity=".08"')) +
      rect(27, 47, 346, 102, '#111a23', 8, 'stroke="#657985" stroke-width="1"') +
      line('M67 99h267', '#6d8189', 2) + line('M133 99h140', '#f1ba60', 4) +
      many(15, (i) => line(`M${60 + i * 20} 122v${i % 5 === 0 ? -12 : -6}`, '#94a9ae', 1.5)) +
      key(42, 80, 'A', '#293b46', '#b6cdd2', 40) + key(318, 80, 'Z', '#293b46', '#b6cdd2', 40) +
      rect(167, 62, 67, 74, '#9a6a2d', 7) + rect(166, 55, 67, 74, 'url(#amber)', 7, 'stroke="#ffeab0" stroke-width="2"') +
      label(200, 106, '?', 48, '#553e22') +
      line('M150 89 140 99l10 10m100-20 10 10-10 10', '#f2c87a', 2) +
      many(7, (i) => key(49 + i * 44, 174, ['C', 'I', 'P', 'H', 'E', 'R', 'S'][i], i === 3 ? '#dfaf60' : '#35424d', i === 3 ? '#302a1e' : '#d3e1e1')) +
      line('M59 33h47m188 0h47M164 156h72', '#a4b9bc', 2, 'opacity=".6"') + spark(351, 33, '#ffdd8c', 5),
  };
}

fs.mkdirSync(out, { recursive: true });
for (const [slug, scene] of Object.entries(scenes)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
<defs>${scene.defs}<filter id="shadow" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#000" flood-opacity=".35"/></filter><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${scene.art}
</svg>\n`;
  fs.writeFileSync(path.join(out, `${slug}.svg`), svg);
}
console.log(`Generated ${Object.keys(scenes).length} original console covers in public/thumbs/.`);
