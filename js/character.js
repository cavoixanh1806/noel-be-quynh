/* JooJhome (Tấn Công): the creator's own cartoon character for faceless reels. Cute chibi, big head,
   flat cel colour, soft thin outline (Shin-chan drawing style only, never that character).
   Defaults = the canonical JooJhome: messy hair, cheek-bulge face, no glasses, no beard, outfit 'jooj', soft line.
   joojChan({pose, face, hair, shape, glasses, outfit, felt}) -> SVG string (viewBox 0 0 400 520).
   pose: see POSES (stand, wave, point, pointUp, thumbs, cheer, think, facepalm, shrug, cross, present, sign, laptop, walk, run, jump) + head | peek
   sign: text on the board for pose 'sign'   face: 'smile' | 'talk' | 'shock' | 'smug' | 'happy'
   hair: messy (default) | quiff | side | comma | curtain | spiky | buzz | messy | slick | bowl
   shape: cheek | round | mochi | oval | square
   outfit: preset key (jooj, manager, ba, dev, intern, business, po, office) or a layer object
           {top, topColor, print, bottom, bottomColor, shoes, neck, tieColor, item, head}; see WARDROBE / COLORS
   line: soft (default) | medium | bold
   glasses: false | 'gold' | 'round'   felt: bool (paper texture to sit in the paper B-roll) */
(function (root) {
  const INK = '#2A1E1A', SKIN = '#FBD3B7', SKIN_D = '#EDB497', HAIR = '#1F1A1A', HAIR_HI = '#3A3133',
        BLUSH = '#F5A39A', MOUTH = '#B2443F', TONGUE = '#E9787A', STUB = '#8D7C80',
        SOCK = '#FAF5F2', PHONE = '#2B2D36', SCREEN = '#9CC6EE';
  // outline weight: 'soft' (default, thin warm brown) | 'medium' | 'bold' (original black ink)
  const LINES = { soft: { name: 'Mảnh', w: .6, c: '#7A574B' }, medium: { name: 'Vừa', w: .8, c: '#4F3832' }, bold: { name: 'Đậm (mặc định)', w: 1, c: INK } };
  let LW = LINES.soft.w, LINE = LINES.soft.c;
  const S = (w = 4.5) => `stroke="${LINE}" stroke-width="${(w * LW).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;

  const HAIRS = {
    quiff: { name: 'Vuốt lệch', d: 'M112,172 C94,130 96,78 126,46 C150,20 194,6 238,12 C284,18 316,48 312,98 C311,122 305,142 296,160 C292,136 286,118 274,106 C262,98 250,98 240,102 C232,106 228,112 220,114 C206,116 194,104 184,96 C172,92 160,96 150,104 C140,112 134,128 130,146 C126,156 120,164 112,172 Z',
      hi: [['M146,50 C180,28 230,22 274,42', 6], ['M190,70 C218,56 254,60 282,78', 5], ['M222,110 C224,100 232,96 242,100', 4]] },
    side: { name: 'Rẽ ngôi lệch', d: 'M112,172 C98,132 100,84 128,56 C152,32 196,24 240,28 C282,32 308,58 308,100 C308,124 302,144 294,160 C290,138 284,122 272,110 C250,100 214,98 182,104 C170,106 162,104 160,96 C156,106 146,112 138,124 C132,136 128,150 112,172 Z',
      hi: [['M178,58 C210,44 250,46 280,64', 6], ['M188,82 C214,72 248,74 272,90', 4]], extra: `<path d="M160,96 C162,76 170,58 184,44" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` },
    comma: { name: 'Mái dấu phẩy', d: 'M112,172 C96,130 98,80 128,50 C154,26 200,18 244,24 C286,30 312,60 310,104 C309,128 303,146 294,162 C292,142 286,126 276,116 C262,112 248,112 236,108 C222,112 206,114 190,112 C176,110 164,106 152,108 C144,116 138,128 132,146 C128,156 120,164 112,172 Z',
      hi: [['M170,48 C200,58 222,82 220,108', 4], ['M206,36 C238,46 260,76 258,108', 4], ['M240,34 C270,46 290,74 288,104', 4]],
      extra: `<path d="M290,112 C300,128 294,146 280,146 C270,146 266,136 274,130" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M290,112 C300,128 294,146 280,146 C270,146 266,136 274,130" fill="none" stroke="${HAIR}" stroke-width="5" stroke-linecap="round"/>` },
    curtain: { name: 'Rẽ ngôi giữa', d: 'M112,172 C96,130 98,80 128,50 C150,28 180,20 206,30 C232,20 266,26 288,48 C312,72 312,122 294,162 C290,140 282,122 268,110 C248,96 226,80 206,64 C186,80 164,96 144,108 C136,118 130,134 128,150 C122,158 118,166 112,172 Z',
      hi: [['M134,82 C146,62 166,46 192,38', 5], ['M220,38 C246,46 268,62 282,84', 5]] },
    spiky: { name: 'Vuốt nhọn', d: 'M112,172 C96,130 100,82 130,54 C156,30 200,22 242,28 C284,34 310,62 308,104 C308,128 302,146 294,160 C290,140 284,124 276,114 L262,104 L254,116 L240,102 L228,114 L214,100 L200,112 L188,98 L174,110 L162,98 L150,110 C140,120 134,134 130,150 C124,158 118,166 112,172 Z',
      hi: [['M156,52 C190,36 236,34 276,52', 6], ['M176,74 C204,64 238,66 266,80', 4]] },
    buzz: { name: 'Đầu đinh', fill: '#3E3638', hiCol: '#574E50', d: 'M118,160 C110,120 118,80 148,60 C170,46 196,42 216,42 C254,44 290,66 298,104 C300,120 298,136 294,150 C290,130 282,112 270,102 C246,92 222,90 204,92 C182,92 160,96 146,104 C136,112 130,124 128,138 C126,146 122,154 118,160 Z',
      hi: [['M160,62 C186,52 222,52 250,60', 4], ['M150,80 C180,70 230,70 270,84', 3]] },
    messy: { name: 'Rối xù', d: 'M112,172 C92,150 94,120 104,104 C92,86 104,60 126,58 C126,36 152,22 172,30 C182,12 214,10 226,26 C244,12 274,20 280,40 C302,40 316,62 308,82 C322,98 316,124 302,132 C304,146 300,154 294,162 C290,140 284,124 274,114 C268,120 256,120 250,112 C244,118 232,118 226,110 C218,118 204,118 198,108 C190,116 176,114 172,106 C164,112 154,112 150,106 C142,116 136,130 132,146 C126,156 120,164 112,172 Z',
      hi: [['M140,62 C150,52 162,48 172,50', 5], ['M200,34 C212,30 222,32 230,38', 5], ['M258,44 C272,46 282,54 286,64', 5], ['M180,80 C210,70 240,72 264,86', 4]] },
    slick: { name: 'Vuốt ngược', d: 'M112,172 C98,134 100,92 124,64 C148,36 192,26 236,30 C280,34 310,62 308,106 C308,128 302,146 294,160 C290,138 282,116 268,102 C248,86 222,82 200,84 C178,86 158,92 144,102 C134,114 130,130 128,148 C124,158 118,166 112,172 Z',
      hi: [['M160,92 C170,66 196,50 232,46', 4], ['M190,86 C204,66 230,58 262,62', 4], ['M224,84 C240,72 262,72 284,84', 4]] },
    bowl: { name: 'Đầu nấm', d: 'M108,176 C92,130 96,76 128,48 C156,24 204,16 246,24 C290,32 316,66 314,112 C314,134 310,150 302,166 C298,150 294,130 290,114 C240,118 180,118 130,114 C126,134 122,154 108,176 Z',
      hi: [['M150,50 C184,32 232,30 272,46', 6], ['M150,78 C190,66 240,66 284,80', 4]] },
  };

  const FACES = {
    cheek:  { name: 'Má phính một bên', d: 'M124,120 C124,82 158,58 204,58 C256,58 290,88 292,130 C294,160 292,182 302,198 C320,226 306,262 270,264 C250,265 232,272 204,272 C164,272 132,258 122,228 C114,204 124,170 124,120 Z', blush: [[148, 210], [278, 206]] },
    round:  { name: 'Mặt tròn', d: 'M122,150 C122,96 160,58 208,58 C258,58 296,96 296,152 C296,218 258,272 208,272 C158,272 122,214 122,150 Z', blush: [[152, 210], [268, 208]] },
    mochi:  { name: 'Má bánh bao', d: 'M128,118 C128,80 162,58 208,58 C254,58 288,80 288,118 C288,150 300,176 306,204 C314,244 284,272 246,272 L170,272 C132,272 102,244 110,204 C116,176 128,150 128,118 Z', blush: [[140, 214], [278, 212]] },
    oval:   { name: 'Mặt thon', d: 'M126,128 C126,86 160,58 208,58 C256,58 292,86 292,128 C292,180 278,222 252,250 C236,266 222,272 208,272 C194,272 180,266 164,250 C138,222 126,180 126,128 Z', blush: [[154, 206], [264, 204]] },
    square: { name: 'Hàm vuông', d: 'M124,118 C124,80 158,58 208,58 C258,58 294,80 294,118 L296,224 C296,256 276,270 248,272 L168,272 C140,270 122,256 122,224 Z', blush: [[150, 210], [270, 208]] },
  };
  const GLASSES = {
    gold:  { name: 'Kính vàng', svg: `<g fill="#FFFFFF" fill-opacity=".12" stroke="#C9A35A" stroke-width="5"><rect x="140" y="141" width="60" height="54" rx="20"/><rect x="208" y="139" width="60" height="54" rx="20"/></g><path d="M200,160 Q204,154 208,160" fill="none" stroke="#C9A35A" stroke-width="4"/><path d="M140,160 L124,156" stroke="#C9A35A" stroke-width="4"/>` },
    round: { name: 'Kính tròn đen', svg: `<g fill="#FFFFFF" fill-opacity=".1" stroke="${INK}" stroke-width="6"><circle cx="170" cy="168" r="30"/><circle cx="238" cy="166" r="30"/></g><path d="M200,166 Q204,160 208,166" fill="none" stroke="${INK}" stroke-width="5"/><path d="M140,166 L124,162" stroke="${INK}" stroke-width="5"/>` },
  };

  function head(face, glasses, hair, shape, headwear) {
    const F = FACES[shape] || FACES.cheek;
    let g = '';
    // ear (3/4 view: only the far-left ear shows)
    g += `<path d="M122,168 C104,160 98,184 108,196 C114,204 124,204 128,198" fill="${SKIN}" ${S()}/>`;
    g += `<path d="M114,178 C110,184 112,190 118,192" fill="none" ${S(3)}/>`;
    // face: rounded top, signature cheek bulge low on the right
    g += `<path d="${F.d}" fill="${SKIN}" ${S(5)}/>`;
    // blush
    g += F.blush.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="11" fill="${BLUSH}" opacity=".7"/>`).join('');
    // eyes
    const eye = (cx, cy) => {
      if (face === 'shock') return `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="23" fill="#FFF" ${S(4)}/><circle cx="${cx}" cy="${cy + 2}" r="5" fill="${INK}"/>`;
      if (face === 'happy') return `<path d="M${cx - 16},${cy + 6} Q${cx},${cy - 16} ${cx + 16},${cy + 6}" fill="none" ${S(7)}/>`;
      let e = `<ellipse cx="${cx}" cy="${cy}" rx="17" ry="19.5" fill="#FFF" ${S(4)}/><ellipse cx="${cx}" cy="${cy}" rx="13.5" ry="16" fill="${INK}"/><circle cx="${cx + 4}" cy="${cy - 6}" r="3.2" fill="#FFF"/>`;
      if (face === 'smug') e += `<path d="M${cx - 21},${cy - 1} L${cx + 21},${cy - 3} L${cx + 21},${cy - 24} L${cx - 21},${cy - 24} Z" fill="${SKIN}"/><path d="M${cx - 20},${cy - 1} L${cx + 20},${cy - 3}" ${S(5)}/>`;
      return e;
    };
    g += `<g class="eyes">${eye(170, 168)}${eye(238, 166)}</g>`;
    // brows: thick caterpillar brows (JooJ's own brows are thick and straight)
    const browY = 10 + (face === 'shock' ? -10 : face === 'smug' ? 6 : 0);
    g += `<g class="brows" transform="translate(0 ${browY})">`;
    g += `<path d="M146,124 C156,112 176,110 192,118 C194,124 192,130 186,130 C174,124 160,126 152,132 C146,134 142,128 146,124 Z" fill="${HAIR}" ${S(3)}/>`;
    g += `<path d="M216,118 C232,108 254,110 264,122 C268,128 262,134 256,130 C248,124 234,122 222,128 C214,130 212,122 216,118 Z" fill="${HAIR}" ${S(3)}/>`;
    g += `</g>`;
    // mouth
    const M = {
      smile: `<path d="M202,224 Q211,231 220,223" fill="none" ${S(4)}/>`,
      talk:  `<path d="M202,220 C204,236 220,236 222,220 Z" fill="${MOUTH}" ${S(3.5)}/><path d="M206,230 C209,234 215,234 218,229" fill="${TONGUE}"/>`,
      shock: `<ellipse cx="212" cy="228" rx="7" ry="9" fill="${MOUTH}" ${S(3.5)}/>`,
      smug:  `<path d="M186,224 C204,236 232,232 250,214" fill="none" ${S(4.5)}/><path d="M246,212 L254,220" ${S(4)}/>`,
      happy: `<path d="M198,218 C202,240 224,240 228,216 Z" fill="${MOUTH}" ${S(3.5)}/><path d="M204,232 C210,238 218,238 224,230" fill="${TONGUE}"/>`,
    };
    g += `<g class="mouth">${M[face] || M.smile}</g>`;
    // hair: one of HAIRS; every style keeps the hairline above the brows
    const H = HAIRS[hair] || HAIRS.messy;  // default: JooJ's fluffy messy hair
    g += `<path d="${H.d}" fill="${H.fill || HAIR}" ${S(5)}/>`;
    (H.hi || []).forEach(([d, w]) => { g += `<path d="${d}" fill="none" stroke="${H.hiCol || HAIR_HI}" stroke-width="${w}" stroke-linecap="round"/>`; });
    if (H.extra) g += H.extra;
    if (headwear === 'headphones') g += `<path d="M116,156 C104,30 306,22 302,146" fill="none" stroke="${LINE}" stroke-width="${7 + 8 * LW}" stroke-linecap="round"/><path d="M116,156 C104,30 306,22 302,146" fill="none" stroke="#4A4F5C" stroke-width="7" stroke-linecap="round"/><rect x="98" y="142" width="28" height="48" rx="11" fill="#DD7A51" ${S()}/><rect x="290" y="134" width="28" height="48" rx="11" fill="#DD7A51" ${S()}/>`;
    const G = GLASSES[glasses === true ? 'gold' : glasses];
    if (G) g += G.svg;
    return g;
  }

  // ---- wardrobe: every outfit is a set of layers, presets are just filled-in layer sets ----
  const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
  const WARDROBE = {
    top: { sweater: 'Áo len', tee: 'Áo thun', shirt: 'Sơ mi', polo: 'Polo', hoodie: 'Hoodie', cardigan: 'Cardigan', blazer: 'Vest' },
    print: { none: 'Không', code: '</>', jj: 'JJ' },
    bottom: { shorts: 'Quần đùi', pants: 'Quần tây' },
    shoes: { sneaker: 'Giày cam', white: 'Giày trắng', leather: 'Giày da' },
    neck: { none: 'Không', tie: 'Cà vạt', lanyard: 'Dây đeo thẻ', both: 'Cà vạt + Thẻ' },
    item: { none: 'Tay không', phone: 'Điện thoại', laptop: 'Laptop', clipboard: 'Bảng kẹp', tablet: 'Máy tính bảng', chart: 'Biểu đồ', papers: 'Xấp tài liệu', coffee: 'Cà phê', briefcase: 'Cặp tài liệu' },
    head: { none: 'Không', headphones: 'Tai nghe' },
  };
  const COLORS = {
    top: { grey: '#B4B0AA', white: '#F7F4EE', sky: '#BFD8EE', navy: '#34405A', charcoal: '#55596A', black: '#2E2B2C', beige: '#D9C6A5', olive: '#7D8A5A', terra: '#DD7A51', pink: '#F2B8C0', mustard: '#F5B935' },
    bottom: { navy: '#34405A', black: '#2E2B2C', denim: '#5A7CA8', beige: '#CDB892', grey: '#8A8780' },
    tie: { red: '#C24A3E', navy: '#34405A', mustard: '#E0A52A', green: '#347D53', pink: '#E58CA0' },
  };
  const PRESETS = {
    jooj:     { name: 'JooJ bản gốc', top: 'sweater', topColor: 'grey', print: 'none', bottom: 'shorts', bottomColor: 'navy', shoes: 'sneaker', neck: 'none', tieColor: 'red', item: 'phone', head: 'none' },
    manager:  { name: 'Manager', top: 'blazer', topColor: 'charcoal', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'leather', neck: 'none', tieColor: 'navy', item: 'chart', head: 'none' },
    ba:       { name: 'BA', top: 'shirt', topColor: 'sky', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'leather', neck: 'lanyard', tieColor: 'navy', item: 'clipboard', head: 'none' },
    dev:      { name: 'Dev', top: 'hoodie', topColor: 'black', print: 'code', bottom: 'pants', bottomColor: 'black', shoes: 'white', neck: 'none', tieColor: 'red', item: 'laptop', head: 'headphones' },
    intern:   { name: 'Intern', top: 'polo', topColor: 'mustard', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'white', neck: 'lanyard', tieColor: 'red', item: 'papers', head: 'none' },
    business: { name: 'Business Man', top: 'blazer', topColor: 'navy', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'leather', neck: 'tie', tieColor: 'red', item: 'briefcase', head: 'none' },
    po:       { name: 'PO', top: 'cardigan', topColor: 'olive', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'white', neck: 'none', tieColor: 'red', item: 'tablet', head: 'none' },
    office:   { name: 'Office Man', top: 'shirt', topColor: 'white', print: 'none', bottom: 'pants', bottomColor: 'black', shoes: 'leather', neck: 'both', tieColor: 'navy', item: 'coffee', head: 'none' },
  };
  const resolveOutfit = o => {
    if (!o || o === 'sweater') o = PRESETS.jooj;
    else if (o === 'shirt') o = { ...PRESETS.jooj, top: 'shirt', topColor: 'white' };
    else if (typeof o === 'string') o = PRESETS[o] || PRESETS.jooj;
    else o = { ...PRESETS.jooj, ...o };
    const c = (set, k) => COLORS[set][k] || (k && k[0] === '#' ? k : Object.values(COLORS[set])[0]);
    return { ...o, top: o.top, tc: c('top', o.topColor), bc: c('bottom', o.bottomColor), tiec: c('tie', o.tieColor) };
  };

  function heldItem(item, hx, hy) {
    switch (item) {
      case 'phone': return `<g transform="rotate(-18 ${hx - 8} ${hy - 6})"><rect x="${hx - 22}" y="${hy - 30}" width="28" height="46" rx="6" fill="${PHONE}" ${S(3.5)}/><rect x="${hx - 17}" y="${hy - 24}" width="18" height="32" rx="3" fill="${SCREEN}"/></g>`;
      case 'laptop': return `<rect x="${hx - 64}" y="${hy - 54}" width="66" height="46" rx="5" fill="#3A3F4B" ${S(3.5)}/><rect x="${hx - 59}" y="${hy - 49}" width="56" height="36" rx="2" fill="#1E2430"/>`
        + `<path d="M${hx - 54},${hy - 42} h18 M${hx - 50},${hy - 34} h26 M${hx - 50},${hy - 26} h14 M${hx - 54},${hy - 18} h22" stroke-width="4" stroke-linecap="round" stroke="#7FD08F"/><path d="M${hx - 32},${hy - 42} h10 M${hx - 30},${hy - 26} h12" stroke-width="4" stroke-linecap="round" stroke="#F5B935"/>`
        + `<path d="M${hx - 70},${hy - 8} L${hx + 8},${hy - 8} L${hx + 2},${hy + 2} L${hx - 64},${hy + 2} Z" fill="#C9CDD3" ${S(3.5)}/>`;
      case 'clipboard': return `<rect x="${hx - 46}" y="${hy - 58}" width="44" height="58" rx="5" fill="#B07A4A" ${S(3.5)}/><rect x="${hx - 41}" y="${hy - 49}" width="34" height="44" rx="2" fill="#FFFFFF"/><rect x="${hx - 32}" y="${hy - 63}" width="16" height="9" rx="2" fill="#8E8A83" ${S(2.5)}/>`
        + [0, 1, 2].map(i => `<path d="M${hx - 37},${hy - 40 + i * 12} l3,3 l5,-6" fill="none" stroke="#347D53" stroke-width="2.6" stroke-linecap="round"/><path d="M${hx - 26},${hy - 39 + i * 12} h14" stroke="#B4B0AA" stroke-width="3" stroke-linecap="round"/>`).join('');
      case 'tablet': return `<rect x="${hx - 52}" y="${hy - 64}" width="48" height="64" rx="7" fill="#2B2D36" ${S(3.5)}/><rect x="${hx - 47}" y="${hy - 58}" width="38" height="52" rx="3" fill="#F4F1EA"/>`
        + [['#F5B935', 0, 0], ['#F5B935', 0, 1], ['#F2B8C0', 1, 0], ['#7FD08F', 2, 0], ['#7FD08F', 2, 1], ['#7FD08F', 2, 2]].map(([c, col, row]) => `<rect x="${hx - 44 + col * 12}" y="${hy - 54 + row * 12}" width="9" height="9" rx="1.5" fill="${c}"/>`).join('');
      case 'chart': return `<rect x="${hx - 54}" y="${hy - 58}" width="50" height="52" rx="5" fill="#FFFFFF" ${S(3.5)}/>`
        + [[0, 14], [1, 24], [2, 36]].map(([i, h]) => `<rect x="${hx - 46 + i * 13}" y="${hy - 12 - h}" width="9" height="${h}" fill="${i === 2 ? '#347D53' : '#9CC6EE'}"/>`).join('')
        + `<path d="M${hx - 46},${hy - 30} L${hx - 34},${hy - 38} L${hx - 22},${hy - 44} L${hx - 12},${hy - 52}" fill="none" stroke="#C24A3E" stroke-width="3" stroke-linecap="round"/><path d="M${hx - 18},${hy - 53} l7,0 l-1,7" fill="none" stroke="#C24A3E" stroke-width="3" stroke-linecap="round"/>`;
      case 'papers': return [2, 1, 0].map(i => `<rect x="${hx - 52 + i * 4}" y="${hy - 34 - i * 7}" width="50" height="34" rx="2" fill="${i ? '#F4F1EA' : '#FFFFFF'}" ${S(3)}/>`).join('')
        + `<path d="M${hx - 44},${hy - 24} h30 M${hx - 44},${hy - 16} h22" stroke="#B4B0AA" stroke-width="3" stroke-linecap="round"/>`;
      case 'coffee': return `<path d="M${hx - 13},${hy - 34} L${hx + 13},${hy - 34} L${hx + 9},${hy + 4} L${hx - 9},${hy + 4} Z" fill="#FFFFFF" ${S(3.5)}/><rect x="${hx - 12}" y="${hy - 22}" width="24" height="11" fill="#B07A4A"/><rect x="${hx - 16}" y="${hy - 41}" width="32" height="8" rx="3" fill="#6B4A3A" ${S(3)}/>`
        + `<path d="M${hx - 5},${hy - 48} C${hx - 9},${hy - 54} ${hx - 1},${hy - 58} ${hx - 5},${hy - 64} M${hx + 5},${hy - 48} C${hx + 1},${hy - 54} ${hx + 9},${hy - 58} ${hx + 5},${hy - 64}" fill="none" stroke="#A69E94" stroke-width="3" stroke-linecap="round"/>`;
      case 'briefcase': return `<path d="M${hx - 11},${hy + 6} C${hx - 11},${hy - 8} ${hx + 11},${hy - 8} ${hx + 11},${hy + 6}" fill="none" ${S(5)}/><rect x="${hx - 34}" y="${hy + 4}" width="68" height="46" rx="7" fill="#7A4E2D" ${S()}/><path d="M${hx - 34},${hy + 20} H${hx + 34}" ${S(3)}/><rect x="${hx - 6}" y="${hy + 15}" width="12" height="10" rx="2" fill="#E0B44A" ${S(2.5)}/>`;
      default: return '';
    }
  }

  // ---- poses: jointed limbs. Arms: shoulder -> elbow -> hand; legs: hip -> knee -> foot (body coords, before the 0.84 scale).
  // hand: fist | open | point | thumb. layer 'front' = drawn over the face (chin rest, holding the head).
  const LEGS = {
    stand: [[[184, 384], [183, 416], [182, 446], 0, true], [[222, 384], [223, 416], [224, 446], 0, false]],
    wide:  [[[182, 384], [175, 416], [166, 446], 0, true], [[224, 384], [231, 416], [240, 446], 0, false]],
    walk:  [[[184, 384], [176, 414], [168, 446], 10, false], [[224, 384], [236, 412], [244, 442], -6, false]],
    run:   [[[182, 384], [170, 410], [160, 440], 4, false], [[226, 386], [250, 404], [264, 426], -25, false]],
    jump:  [[[184, 384], [164, 404], [176, 428], 20, true], [[224, 384], [246, 404], [234, 428], -20, false]],
    sit:   [[[186, 388], [140, 410], [196, 426], 0, false], [[222, 388], [268, 410], [214, 428], 0, true]],
  };
  const L_SH = [158, 284], R_SH = [246, 284];
  // Fixed arm proportions (body coords): upper arm + forearm. A resting hand lands at hip level.
  // Poses only give a hand TARGET; the elbow is solved (2-bone IK, elbow bends away from the body)
  // and targets out of reach are pulled in, so no pose can stretch an arm.
  const UPPER = 38, FORE = 34;
  const STAND_L = { hd: [144, 352], hand: 'fist' }, STAND_R = { hd: [260, 352], hand: 'fist' };
  const POSES = {
    stand:    { name: 'Đứng', use: 'Kể chuyện chung', legs: 'stand', l: STAND_L, r: STAND_R, item: true },
    wave:     { name: 'Vẫy tay', use: 'Chào hỏi, mở clip', legs: 'stand', l: STAND_L, r: { hd: [302, 232], hand: 'open', wave: true, layer: 'front' }, item: true, face: 'happy' },
    point:    { name: 'Chỉ ngang', use: 'Chỉ nội dung trên màn', legs: 'stand', l: STAND_L, r: { hd: [316, 290], hand: 'point' }, item: true, face: 'talk' },
    pointL:   { name: 'Chỉ trái', use: 'Chỉ đồ bên trái màn', legs: 'stand', l: { hd: [92, 290], hand: 'point' }, r: STAND_R, face: 'talk' },
    pointUp:  { name: 'Chỉ lên', use: '"Xem này" chỉ tiêu đề', legs: 'stand', l: STAND_L, r: { hd: [284, 214], hand: 'point', layer: 'front' }, item: true, face: 'talk' },
    thumbs:   { name: 'Giơ ngón cái', use: 'Gợi ý, dùng được', legs: 'stand', l: STAND_L, r: { hd: [298, 254], hand: 'thumb', layer: 'front' }, item: true, face: 'smug' },
    cheer:    { name: 'Giơ tay ăn mừng', use: 'Thành công, đạt được', legs: 'wide', l: { hd: [114, 222], hand: 'fist', layer: 'front' }, r: { hd: [290, 222], hand: 'fist', layer: 'front' }, face: 'happy', lift: -8 },
    think:    { name: 'Chống cằm', use: 'Thắc mắc, đặt câu hỏi', legs: 'stand', l: { hd: [204, 328], hand: 'fist' }, r: { hd: [228, 290], hand: 'fist', layer: 'front' }, face: 'smile' },
    facepalm: { name: 'Ôm đầu', use: 'Sự cố, hỏng rồi', legs: 'stand', l: { hd: [134, 216], hand: 'open', layer: 'front' }, r: { hd: [272, 214], hand: 'open', layer: 'front' }, face: 'shock' },
    shrug:    { name: 'Nhún vai', use: '"Thì sao" không biết', legs: 'wide', l: { hd: [100, 300], hand: 'open' }, r: { hd: [304, 300], hand: 'open' }, face: 'smug' },
    cross:    { name: 'Khoanh tay X', use: 'Cấm làm, sai', legs: 'wide', l: { hd: [228, 304], hand: 'fist' }, r: { hd: [178, 304], hand: 'fist' }, face: 'shock' },
    present:  { name: 'Dang tay', use: 'ta-da đáp án', legs: 'wide', l: { hd: [94, 292], hand: 'open' }, r: { hd: [312, 292], hand: 'open' }, face: 'happy' },
    sign:     { name: 'Cầm bảng', use: 'Từ khóa CTA', legs: 'stand', l: { hd: [140, 336], hand: 'fist', layer: 'front' }, r: { hd: [268, 336], hand: 'fist', layer: 'front' }, sign: true, face: 'happy' },
    laptop:   { name: 'Ngồi làm việc', use: 'Minh họa, thực hành', legs: 'sit', l: { hd: [184, 352], hand: 'fist' }, r: { hd: [224, 352], hand: 'fist' }, desk: true, face: 'talk' },
    walk:     { name: 'Đi bộ', use: 'Chuyển cảnh, đi vào', legs: 'walk', l: { hd: [158, 352], hand: 'fist' }, r: { hd: [250, 352], hand: 'fist' }, item: true },
    run:      { name: 'Chạy', use: 'Vội, gấp', legs: 'run', l: { hd: [110, 336], hand: 'fist' }, r: { hd: [300, 252], hand: 'fist', layer: 'front' }, item: true, lift: -6 },
    jump:     { name: 'Giật mình', use: 'Hoảng hốt, sốc', legs: 'jump', l: { hd: [110, 238], hand: 'open', layer: 'front' }, r: { hd: [298, 238], hand: 'open', layer: 'front' }, face: 'shock', lift: -22 },
  };
  function solveArm(sh, target) {
    const vx = target[0] - sh[0], vy = target[1] - sh[1], len = Math.hypot(vx, vy) || 1;
    const D = Math.max(Math.abs(UPPER - FORE) + 1, Math.min(UPPER + FORE - .5, len));
    const hd = [sh[0] + vx / len * D, sh[1] + vy / len * D];
    const base = Math.atan2(vy, vx), bend = Math.acos((UPPER * UPPER + D * D - FORE * FORE) / (2 * UPPER * D));
    const cand = [base + bend, base - bend].map(t => [sh[0] + UPPER * Math.cos(t), sh[1] + UPPER * Math.sin(t)]);
    const el = Math.abs(cand[0][0] - 204) >= Math.abs(cand[1][0] - 204) ? cand[0] : cand[1];   // elbow bends away from the body
    return { el, hd };
  }
  const HEAD_POSES = { head: { name: 'Mặt to', use: 'Hook, reaction' }, peek: { name: 'Ló góc màn', use: 'Người dẫn góc màn' } };

  const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const P = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  function tube(pts, w, fill) {
    const d = 'M' + pts.map(P).join(' L');
    return `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${w + 9 * LW}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  // Hands. Drawn as ONE merged silhouette: every part gets an outline pass first, then every part gets a
  // stroke-less skin pass on top, so there is no line between palm and fingers, only a thin outer edge
  // (thinner than the body lines) plus soft creases. Rules so no single finger reads as the middle finger:
  //  point: side view, index finger along the TOP edge of the fist, thumb tucked under it
  //  thumb: emoji-style thumbs-up, curled fingers stacked facing out, thumb rises from the back-top corner (body side)
  //  open:  palm + 4 fanned fingers + thumb on the side facing the body
  const CREASE = '#C98F74';
  function merged(parts, tf) {
    const ow = (6 * LW).toFixed(2);
    return `<g transform="${tf}">` + parts.map(p => `<${p} fill="${LINE}" stroke="${LINE}" stroke-width="${ow}" stroke-linejoin="round"/>`).join('')
      + parts.map(p => `<${p} fill="${SKIN}"/>`).join('');
  }
  const crease = d => `<path d="${d}" fill="none" stroke="${CREASE}" stroke-width="1.7" stroke-linecap="round"/>`;
  function handShape(type, hd, dir) {
    const inward = hd[0] > 204 ? -1 : 1;                   // global x-direction back toward the body
    if (type === 'point') {
      const flip = Math.cos(dir * Math.PI / 180) < 0 ? ' scale(1 -1)' : '';
      return merged([
        'rect x="2" y="-13" width="28" height="9.5" rx="4.75"',
        'path d="M-12,-6 C-12,-13 -4,-14 6,-13 C12,-12 14,-6 13,0 C14,6 12,13 4,14 C-6,15 -13,10 -12,2 Z"',
      ], `translate(${P(hd)}) rotate(${dir.toFixed(1)})${flip}`)
        + crease('M-2,-5 C4,-7 9,-5 11,-2') + crease('M8,2 C11,3 12,5 10,7') + crease('M7,8 C10,9 10,11 8,12') + '</g>';
    }
    if (type === 'thumb') {
      return merged([
        'path d="M-13,-9 C-15,-19 -13,-30 -6,-32 C1,-34 4,-27 2,-18 L1,-9 Z"',
        'rect x="-14" y="-12" width="29" height="27" rx="9"',
      ], `translate(${P(hd)}) scale(${-inward} 1)`)
        + crease('M3,-5 H13') + crease('M3,1.5 H13') + crease('M3,8 H12') + crease('M-6,-10 C-3,-6 -3,-2 -6,1') + '</g>';
    }
    if (type === 'open') {
      const th = (dir - 90) * Math.PI / 180, c = Math.cos(th);
      const side = Math.abs(c) < .2 ? -inward * Math.sign(Math.sin(th) || 1) : (inward * c > 0 ? 1 : -1);
      const F = [[-8, 16, -16], [-2.7, 20, -5], [2.7, 20, 5], [8, 16, 16]];
      const parts = F.map(([fx, len, r]) => `rect x="${fx - 3.5}" y="2" width="7" height="${len + 2}" rx="3.5" transform="rotate(${r} ${fx} 4)"`);
      parts.push(`ellipse cx="${side * 12}" cy="-2" rx="4.8" ry="9" transform="rotate(${side * -40} ${side * 12} -2)"`);
      parts.push('ellipse cx="0" cy="-1" rx="11.5" ry="10.5"');
      // soft creases where neighbouring fingers meet
      const gaps = [[-5.3, -10.5], [0, 0], [5.3, 10.5]].map(([gx, r]) => crease(`M${gx},9 L${(gx + Math.sin(-r * Math.PI / 180) * -10).toFixed(1)},19`)).join('');
      return merged(parts, `translate(${P(hd)}) rotate(${(dir - 90).toFixed(1)})`) + gaps + '</g>';
    }
    return merged([`circle cx="0" cy="0" r="13"`], `translate(${P(hd)})`) + '</g>';
  }
  function arm(sh, a, T, shortSleeve, cuffC) {
    let g = tube([sh, a.el, a.hd], 20, shortSleeve ? SKIN : T);
    if (shortSleeve) g += tube([sh, lerp(sh, a.el, .62)], 22, T);
    else g += `<path d="M${P(lerp(a.el, a.hd, .74))} L${P(lerp(a.el, a.hd, .84))}" stroke="${cuffC}" stroke-width="20.5"/>`;
    return g;
  }
  function leg([hip, knee, foot, sa, mirror], fill, band, shoe, sole) {
    let g = tube([hip, knee, foot], 22, fill);
    g += `<path d="M${P(lerp(knee, foot, .74))} L${P(lerp(knee, foot, .97))}" stroke="${band}" stroke-width="22"/>`;
    g += shoeAt(foot, sa, mirror, shoe, sole);
    return g;
  }
  const shoeAt = (foot, sa, mirror, shoe, sole) => `<g transform="translate(${foot[0]} ${foot[1] + 5}) rotate(${sa}) scale(${mirror ? -1 : 1} 1)"><path d="M-16,-8 C-22,-6 -24,8 -18,12 L24,12 C26,2 16,-8 4,-8 Z" fill="${shoe}" ${S()}/><path d="M-17,10.5 L23,10.5" stroke="${sole}" stroke-width="4" stroke-linecap="round"/></g>`;

  // returns { back, front }: back sits under the head, front sits over it
  function body(pose, outfit, signText) {
    const PS = POSES[pose] || POSES.stand;
    const O = resolveOutfit(outfit), T = O.tc, TD = shade(T, .84), B = O.bc, BD = shade(B, .8);
    const long = O.bottom === 'pants';
    const shortSleeve = O.top === 'tee' || O.top === 'polo';
    const SH = { sneaker: ['#DD7A51', '#FAF5F2'], white: ['#F4F1EA', '#B4B0AA'], leather: ['#3B2A22', '#1F1714'] }[O.shoes] || ['#DD7A51', '#FAF5F2'];
    const cuffC = O.top === 'blazer' ? '#F7F4EE' : TD;
    let g = '', front = '';
    // legs + hips
    if (long) {
      // slacks: hips + both legs are ONE shape (outline pass, then stroke-less fill pass), so there is no seam
      // across the thigh; slim, equal-width legs, a pressed crease, hems resting on the shoes
      const legsD = LEGS[PS.legs].map(([hip, knee, foot]) => 'M' + [[hip[0], hip[1] - 16], knee, [foot[0], foot[1] - 2]].map(P).join(' L'));
      const LW2 = 24;                                      // slim fit: both legs exactly this wide
      const [lh, rh] = LEGS[PS.legs].map(l => l[0]);
      const hipD = `M152,350 L252,350 L${(Math.max(lh[0], rh[0]) + LW2 / 2).toFixed(1)},396 L${(Math.min(lh[0], rh[0]) - LW2 / 2).toFixed(1)},396 Z`;   // hips taper into the legs' outer edges
      const ow = 9 * LW;
      g += `<path d="${hipD}" fill="${LINE}" stroke="${LINE}" stroke-width="${ow}" stroke-linejoin="round"/>`
        + legsD.map(d => `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${LW2 + ow}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')
        + `<path d="${hipD}" fill="${B}"/>`
        + legsD.map(d => `<path d="${d}" fill="none" stroke="${B}" stroke-width="${LW2}" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
      g += LEGS[PS.legs].map(([hip, knee, foot]) => `<path d="M${P(lerp(hip, knee, .2))} L${P(knee)} L${P(lerp(knee, foot, .86))}" fill="none" stroke="${shade(B, 1.45)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
      g += `<path d="M204,378 L204,394" stroke="${shade(B, .7)}" stroke-width="2" stroke-linecap="round"/>`;
      g += LEGS[PS.legs].map(([, , foot, sa, mirror]) => shoeAt(foot, sa, mirror, SH[0], SH[1])).join('');
    } else {
      LEGS[PS.legs].forEach(L => { g += leg(L, SKIN, SOCK, SH[0], SH[1]); });
      g += `<path d="M152,350 L252,350 L256,390 L208,394 L204,376 L200,394 L148,390 Z" fill="${B}" ${S()}/>`;
    }
    // hood behind the shoulders
    if (O.top === 'hoodie') g += `<path d="M150,276 C144,252 170,240 204,240 C238,240 264,252 258,276 Z" fill="${TD}" ${S()}/>`;
    // torso
    g += `<path d="M158,262 C150,292 148,324 152,360 L252,360 C256,324 254,292 246,262 Z" fill="${T}" ${S()}/>`;
    if (O.top === 'sweater') g += `<path d="M152,348 L252,348" stroke="${TD}" stroke-width="9"/><path d="M170,268 Q202,290 234,268" fill="none" stroke="${TD}" stroke-width="11" stroke-linecap="round"/>`;
    if (O.top === 'tee') g += `<path d="M178,266 Q204,284 230,266" fill="none" stroke="${TD}" stroke-width="7" stroke-linecap="round"/>`;
    if (O.top === 'shirt') g += `<path d="M202,282 L202,358" ${S(3)}/><circle cx="196" cy="306" r="2.6" fill="${LINE}"/><circle cx="196" cy="326" r="2.6" fill="${LINE}"/><circle cx="196" cy="346" r="2.6" fill="${LINE}"/>`
      + `<path d="M178,262 L202,280 L188,290 Z M226,262 L202,280 L216,290 Z" fill="${T}" ${S(3.5)}/>`;
    if (O.top === 'polo') g += `<path d="M204,270 L204,296" ${S(3)}/><circle cx="204" cy="282" r="2.4" fill="${LINE}"/><circle cx="204" cy="292" r="2.4" fill="${LINE}"/><path d="M180,262 L204,272 L190,284 Z M228,262 L204,272 L218,284 Z" fill="${TD}" ${S(3.5)}/>`;
    if (O.top === 'hoodie') g += `<path d="M190,272 L189,292 M218,272 L219,292" stroke="#F7F4EE" stroke-width="3.5" stroke-linecap="round"/><path d="M174,326 L234,326 L242,350 L166,350 Z" fill="${TD}" ${S(3.5)}/>`;
    if (O.top === 'cardigan') g += `<path d="M188,264 L220,264 L216,360 L192,360 Z" fill="#F7F4EE" ${S(3.5)}/><circle cx="187" cy="300" r="2.8" fill="${LINE}"/><circle cx="187" cy="322" r="2.8" fill="${LINE}"/><circle cx="187" cy="344" r="2.8" fill="${LINE}"/>`;
    if (O.top === 'blazer') g += `<path d="M178,262 L204,308 L230,262 Z" fill="#F7F4EE" ${S(3.5)}/><path d="M176,262 L204,308 L194,310 L166,274 Z M232,262 L204,308 L214,310 L242,274 Z" fill="${TD}" ${S(3.5)}/><circle cx="200" cy="326" r="3.2" fill="${LINE}"/><circle cx="200" cy="344" r="3.2" fill="${LINE}"/>`;
    if (O.print !== 'none' && ['tee', 'hoodie', 'sweater', 'polo'].includes(O.top)) {
      const dark = ['#2E2B2C', '#34405A', '#55596A', '#7D8A5A', '#DD7A51'].includes(T);
      const pc = O.print === 'jj' ? (dark ? '#F5B935' : '#DD7A51') : (dark ? '#F7F4EE' : INK);
      g += `<text x="204" y="${O.top === 'hoodie' ? 318 : 324}" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-weight="800" font-size="20" fill="${pc}">${O.print === 'code' ? '&lt;/&gt;' : 'JJ'}</text>`;
    }
    g += `<path d="M152,360 L252,360" ${S()}/>`;
    if (O.neck === 'tie' || O.neck === 'both') {
      const end = O.top === 'blazer' ? 'L212,298 L204,306 L196,298' : 'L214,324 L204,336 L194,324';
      g += `<path d="M200,276 L208,276 ${end} Z" fill="${O.tiec}" ${S(3)}/><path d="M197,266 L211,266 L208,277 L200,277 Z" fill="${shade(O.tiec, .85)}" ${S(3)}/>`;
    }
    if (O.neck === 'lanyard' || O.neck === 'both') {
      g += `<path d="M182,266 L218,312 M226,266 L224,312" stroke="#4A7FC1" stroke-width="4.5" stroke-linecap="round"/><rect x="208" y="310" width="28" height="36" rx="4" fill="#FFFFFF" ${S(3)}/><rect x="213" y="316" width="11" height="11" rx="2" fill="${SKIN_D}"/><path d="M213,334 h18 M213,340 h12" stroke="#B4B0AA" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    // arms (tube over the torso; hands last). 'front' arms go over the face.
    [[L_SH, PS.l], [R_SH, PS.r]].forEach(([sh, spec], i) => {
      const a = { ...spec, ...solveArm(sh, spec.hd) };
      const dir = ang(a.el, a.hd);
      let piece = arm(sh, a, T, shortSleeve, cuffC);
      if (i === 0 && PS.item && O.item !== 'none') piece += heldItem(O.item, a.hd[0], a.hd[1]);
      piece += handShape(a.hand, a.hd, dir);
      if (a.wave) piece = `<g>${piece}<animateTransform attributeName="transform" type="rotate" values="-8 ${P(sh)};12 ${P(sh)};-8 ${P(sh)}" dur=".7s" repeatCount="indefinite"/></g>`;
      if (a.layer === 'front' || PS.sign) front += piece; else g += piece;
    });
    if (PS.sign) {
      const txt = String(signText || 'JooJhome').replace(/[<>&]/g, '');
      front = `<rect x="128" y="292" width="152" height="78" rx="8" fill="#FFFFFF" ${S()}/><text x="204" y="342" text-anchor="middle" font-family="'IBM Plex Sans Thai', 'Noto Sans Thai', sans-serif" font-weight="800" font-size="${txt.length > 8 ? 22 : 28}" fill="${INK}">${txt}</text>` + front;
    }
    if (PS.desk) front += `<rect x="146" y="318" width="116" height="62" rx="7" fill="#C9CDD3" ${S()}/><circle cx="204" cy="348" r="9" fill="#F7F4EE"/><path d="M138,380 L270,380" stroke="${LINE}" stroke-width="${10 + 9 * LW}" stroke-linecap="round"/><path d="M138,380 L270,380" stroke="#9EA3AB" stroke-width="10" stroke-linecap="round"/>`;
    return { back: g, front };
  }

  function joojChan(o = {}) {
    const pose = o.pose || 'stand', outfit = o.outfit;
    const L = LINES[o.line] || LINES.soft; LW = L.w; LINE = L.c;
    const PS = POSES[pose];
    const face = o.face || (PS && PS.face) || 'smile';
    const felt = o.felt ? ' filter="url(#cfelt)"' : '';
    const headOnly = !PS;
    const hw = resolveOutfit(o.outfit).head;
    const headSvg = `<g class="jc-head">${head(face, o.glasses, o.hair, o.shape, hw)}</g>`;
    if (headOnly) {
      const grip = (x, y) => merged([...[-12, -4, 4, 12].map(d => `rect x="${d - 4}" y="-16" width="8" height="18" rx="4"`), 'path d="M-18,-2 C-18,12 18,12 18,-2 Z"'], `translate(${x} ${y})`) + [-8, 0, 8].map(d => crease(`M${d},-14 L${d},-2`)).join('') + '</g>';
      const peek = pose === 'peek' ? grip(158, 280) + grip(258, 278) : '';
      return `<svg class="jc pose-${pose} face-${face}" viewBox="84 -6 244 292" role="img" aria-label="JooJhome ${face}"><g class="jc-body"${felt}>${headSvg}${peek}</g></svg>`;
    }
    const { back, front } = body(pose, outfit, o.sign);
    const lift = PS.lift || 0;
    const feetY = Math.max(...LEGS[PS.legs].map(l => l[2][1]));
    const shY = 262 + (feetY + 18 - 262) * .84;
    const sc = `transform="translate(204 262) scale(.84) translate(-204 -262)"`;
    return `<svg class="jc pose-${pose} face-${face}" viewBox="62 -16 290 470" role="img" aria-label="JooJhome ${PS.name}"><ellipse cx="206" cy="${shY.toFixed(0)}" rx="${lift < -10 ? 48 : 64}" ry="8" fill="${INK}" opacity="${lift < -10 ? .09 : .14}"/><g class="jc-body" transform="translate(0 ${lift})"${felt}><g ${sc}>${back}</g>${headSvg}<g ${sc}>${front}</g></g></svg>`;
  }
  joojChan._raw = { POSES, L_SH, R_SH, solveArm };
  joojChan.POSES = Object.fromEntries([...Object.entries(POSES), ...Object.entries(HEAD_POSES)].map(([k, v]) => [k, { name: v.name, use: v.use, face: v.face || 'smile' }]));
  joojChan.WARDROBE = WARDROBE;
  joojChan.COLORS = COLORS;
  joojChan.PRESETS = PRESETS;
  joojChan.LINES = Object.fromEntries(Object.entries(LINES).map(([k, v]) => [k, v.name]));
  joojChan.FACES = Object.fromEntries(Object.entries(FACES).map(([k, v]) => [k, v.name]));
  joojChan.GLASSES = Object.fromEntries(Object.entries(GLASSES).map(([k, v]) => [k, v.name]));
  joojChan.HAIRS = Object.fromEntries(Object.entries(HAIRS).map(([k, v]) => [k, v.name]));
  joojChan.FELT_DEFS = `<filter id="cfelt" x="-5%" y="-5%" width="110%" height="115%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.45 0 0 0 -0.14" result="na"/><feComposite in="na" in2="SourceAlpha" operator="in" result="tex"/><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dy="5" result="b"/><feComponentTransfer in="b" result="sh"><feFuncA type="linear" slope="0.22"/></feComponentTransfer><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="tex"/></feMerge></filter>`;
  root.joojChan = joojChan;
  root.joojhome = joojChan;   // the character's name: JooJhome (Tấn Công)
})(typeof window !== 'undefined' ? window : globalThis);

