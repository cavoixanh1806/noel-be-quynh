(() => {
  'use strict';
  const cv = document.getElementById('c'), ctx = cv.getContext('2d');
  const W = 1080, H = 1920, SH = 1360, CW = 9, CHH = 15, COLS = 120, ROWS = Math.floor(SH / CHH);
  const NC = COLS * ROWS;
  const FONT = '"JetBrains Mono", Menlo, Consolas, monospace';
  const qs = new URLSearchParams(location.search);
  if (qs.get('clean') === '1') document.getElementById('hint').style.display = 'none';

  // ---------- Cá nhân hóa tại đây (chỉnh nội dung cho bé Quỳnh)
  const DEMO_CONFIG = {
    to: 'bé Quỳnh',
    from: 'cavoixanh',
    year: '2026',
    introCopy: 'Một cây thông Noel vẽ bằng từng dòng code từ cavoixanh · Bật âm lượng để nghe nhạc hộp.',
    prompt: [
      'Vẽ cây thông Noel thật lung linh',
      'gửi riêng bé Quỳnh mùa Giáng Sinh 2026'
    ],
    greeting: ['Giáng Sinh Vui Vẻ', 'bé Quỳnh'],
    letter: {
      to: 'Gửi bé Quỳnh,',
      body:
        'Giáng Sinh 2026 đến rồi, chúc bé Quỳnh luôn thật nhiều sức khỏe, lúc nào cũng cười tươi và giữ được sự dễ thương nìii.\n\n' +
        'Mong mọi điều dịu dàng, may mắn và bình yên nhất đến với em bé không chỉ trong đêm Noel này mà suốt cả năm mới phía trước.\n\n' +
        'Cảm ơn bé Quỳnh vì đã xuất hiện và làm mùa đông năm nay ấm áp hơn rất nhiều❤️❤️💖. Merry Christmas!',
      date: '24 · 12 · 2026',
      from: '— Khoa'
    },
    gifts: [
      {
        stamp: 'globe',
        closed: 'Phiếu quà 01',
        title: 'Quả cầu tuyết Giáng Sinh',
        sub: 'Ngôi nhà gỗ nhỏ giữa rừng thông và bông tuyết xoay trong lồng kính.',
        type: 'media',
        theme: 'dark',
        video: 'assets/snow-globe/reel.mp4',
        gif: 'assets/snow-globe/preview.gif',
        desc: 'Quả cầu tuyết được dựng từng điểm 3D bằng ký tự ASCII: căn nhà gỗ sáng đèn vàng, dây đèn mái hiên và tuyết rơi chậm rãi gửi riêng bé Quỳnh.'
      },
      {
        stamp: 'flower',
        closed: 'Phiếu quà 02',
        title: 'Bó hoa hồng đêm Noel',
        sub: '19 bông hồng đỏ rượu vang và kem ấm gói bằng giấy thư cũ.',
        type: 'media',
        theme: 'dark',
        video: 'assets/flower-bouquet/reel.mp4',
        gif: 'assets/flower-bouquet/preview.gif',
        desc: 'Bó hoa hồng nở dần từ dưới lên với dải ruy-băng đỏ và tấm thẻ nhỏ đung đưa trong ánh đèn ấm — tặng bé Quỳnh mùa Giáng Sinh 2026.'
      },
      {
        stamp: 'scarf',
        closed: 'Phiếu quà 03',
        title: 'Một chiếc khăn quàng cổ',
        sub: 'Khăn len kẻ caro đỏ ấm áp cho những tối trời se lạnh.',
        type: 'image',
        theme: 'paper',
        image: 'khanlen.png',
        alt: 'Chiếc khăn quàng cổ len kẻ caro đỏ nâu tặng bé Quỳnh',
        desc: 'Một chiếc khăn len kẻ caro đỏ nâu thật ấm áp. Ra ngoài trời lạnh mùa đông này nhớ quàng thật kỹ nhé bé Quỳnh.'
      },
      {
        stamp: 'meal',
        closed: 'Phiếu quà 04',
        title: 'Một bữa ăn Jollibee',
        sub: 'Gà giòn vui vẻ, mì Ý hay khoai lắc - chụp màn hình gửi Khoa đổi ngay.',
        type: 'voucher',
        theme: 'paper',
        code: 'NOEL-JB-2026',
        items: [
          'Gà giòn vui vẻ + mì Ý sốt bò bằm hoặc cơm gà tự chọn',
          'Khoai tây lắc + nước ngọt hoặc kem sundae tráng miệng',
          'Hiệu lực bất cứ ngày nào bé Quỳnh rảnh · Không giới hạn hạn dùng'
        ],
        desc: 'Chụp màn hình phiếu này gửi cavoixanh bất cứ lúc nào em bé thèm Jollibee nhé.'
      }
    ]
  };

  // Dev-only break-ui fixtures (?data=worst or ?data=empty) — never alters production default
  const DATA_MODE = qs.get('data') || 'demo';
  const GIFT_CONFIG = DATA_MODE === 'worst' ? {
    to: 'Nguyễn Thị Ngọc Quỳnh - Công Chúa Tuyết Mùa Đông',
    from: 'cavoixanh',
    year: '2026',
    introCopy: 'Một cây thông Noel viết bằng từng dòng code kèm bộ phiếu hẹn dài bất thường để kiểm tra tràn dòng, dấu tiếng Việt chồng tầng (Ấ, Ể, Ữ, Ỵ) và chuỗi không khoảng trắng.',
    prompt: [
      'Vẽ cây thông Noel thật lung linh',
      'gửi Nguyễn Ngọc Phương Quỳnh mùa Noel 2026'
    ],
    greeting: ['Giáng Sinh Vui Vẻ', 'Nguyễn Thị Ngọc Quỳnh'],
    letter: {
      to: 'Thân gửi Nguyễn Thị Ngọc Quỳnh — người nhận bức thư dài nhất đêm Giáng Sinh,',
      body:
        'Đây là dữ liệu kiểm thử biên độ dài (worst-case fixture): kiểm tra ngắt dòng tiếng Việt có dấu thanh chồng cao như Ấm Áp, Tuyệt Đẹp, Rực Rỡ, Bình Yên và chuỗi URL không có khoảng trắng:\n' +
        'https://noel-keepsake-2026.cavoixanh-archive-winter.example/redeem?voucher=NOEL_QUYNH_2026_SUPER_LONG_TOKEN_9988776655\n\n' +
        'Dù nội dung dài nhiều đoạn, khung giấy thư vẫn cuộn mượt bên trong sheet mà không đẩy thanh tiêu đề hay làm lệch nút đóng.',
      date: '24 · 12 · 2026 · 23:59',
      from: '— cavoixanh (phiên bản kiểm thử)'
    },
    gifts: [
      { stamp: 'cup', closed: 'Phiếu quà đặc biệt số 01', title: 'Combo trà sữa nướng trân châu hoàng kim kem trứng khè lửa size đại không giới hạn topping', sub: 'Mã đổi thưởng: VOUCHER-TRASUA-QUYNH-2026-KHONG-KHOANG-TRANG-000192837465' },
      { stamp: 'lights', closed: 'Phiếu 02', title: 'Chuyến dạo phố Nhà Thờ Lớn & chụp bộ ảnh phim 36 kiểu', sub: 'Bao trọn gói từ đầu tối tới khuya.' },
      { stamp: 'star', closed: 'Phiếu 03', title: 'Điều ước', sub: 'Ngắn.' },
      { stamp: 'snow', closed: 'Phiếu 04', title: 'Bữa tối ấm áp đêm 24/12', sub: 'Tự chọn quán yêu thích.' },
      { stamp: 'cup', closed: 'Phiếu 05', title: 'Hộp bánh quy bơ gừng quế nướng thủ công', sub: 'Giao tận tay kèm thiệp.' },
      { stamp: 'star', closed: 'Phiếu 06', title: 'Một năm 2026 rực rỡ, bình an, may mắn mọi điều', sub: 'Hiệu lực 365 ngày liên tục không hết hạn.' }
    ]
  } : DATA_MODE === 'empty' ? {
    ...DEMO_CONFIG,
    to: 'Q',
    letter: {
      to: 'Gửi Q,',
      body: 'Giáng Sinh an lành nhé.',
      date: '',
      from: ''
    },
    gifts: []
  } : DEMO_CONFIG;

  // ---------- Web Audio API: nhạc hộp Giáng Sinh + hiệu ứng âm thanh thuần JS
  const SFX = (() => {
    let ac = null, master = null, musicTimer = null, step = 0, muted = false, musicRunning = false;
    const NOTE = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50
    };
    // Jingle Bells + We Wish You a Merry Christmas (note, beats)
    const MELODY = [
      ['E5',1],['E5',1],['E5',2], ['E5',1],['E5',1],['E5',2],
      ['E5',1],['G5',1],['C5',1.5],['D5',0.5], ['E5',4],
      ['F5',1],['F5',1],['F5',1.5],['F5',0.5], ['F5',1],['E5',1],['E5',1],['E5',0.5],['E5',0.5],
      ['E5',1],['D5',1],['D5',1],['E5',1], ['D5',2],['G5',2],
      ['E5',1],['E5',1],['E5',2], ['E5',1],['E5',1],['E5',2],
      ['E5',1],['G5',1],['C5',1.5],['D5',0.5], ['E5',4],
      ['F5',1],['F5',1],['F5',1.5],['F5',0.5], ['F5',1],['E5',1],['E5',1],['E5',0.5],['E5',0.5],
      ['G5',1],['G5',1],['F5',1],['D5',1], ['C5',4],
      // We Wish You a Merry Christmas
      ['D5',1], ['G5',1],['G5',0.5],['A5',0.5],['G5',0.5],['F5',0.5],
      ['E5',1],['E5',1],['E5',1], ['A5',1],['A5',0.5],['B5',0.5],['A5',0.5],['G5',0.5],
      ['F5',1],['D5',1],['D5',1], ['B5',1],['B5',0.5],['C6',0.5],['B5',0.5],['A5',0.5],
      ['G5',1],['E5',1],['D5',0.5],['D5',0.5], ['E5',1],['A5',1],['F5',1], ['G5',3], [null,1]
    ];
    function ensure() {
      if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      ac = new Ctx();
      master = ac.createGain();
      master.gain.value = muted ? 0 : 0.34;
      master.connect(ac.destination);
      return ac;
    }
    function bell(freq, dur = 1.1, vol = 0.24, delay = 0) {
      const ctxA = ensure(); if (!ctxA || muted || !freq) return;
      const now = ctxA.currentTime + delay;
      const o1 = ctxA.createOscillator(), o2 = ctxA.createOscillator(), g = ctxA.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(freq, now);
      o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2, now);
      const g2 = ctxA.createGain(); g2.gain.value = 0.16;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      o1.start(now); o2.start(now); o1.stop(now + dur + 0.05); o2.stop(now + dur + 0.05);
    }
    function scheduleNext() {
      if (!musicRunning) return;
      const [n, beats] = MELODY[step % MELODY.length];
      step++;
      if (n && !muted) {
        const f = NOTE[n];
        bell(f, Math.max(0.55, beats * 0.42), 0.22, 0);
        if (beats >= 2) bell(f * 0.5, 1.4, 0.11, 0.02);
      }
      musicTimer = setTimeout(scheduleNext, beats * 320);
    }
    return {
      startMusic() {
        ensure();
        if (musicRunning) return;
        musicRunning = true;
        scheduleNext();
      },
      toggleMute() {
        muted = !muted;
        if (master && ac) master.gain.setTargetAtTime(muted ? 0 : 0.34, ac.currentTime, 0.04);
        return muted;
      },
      isMuted: () => muted,
      typeTick() {
        if (muted || !ac || ac.state !== 'running') return;
        const now = ac.currentTime;
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(900 + Math.random() * 450, now);
        g.gain.setValueAtTime(0.028, now);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.028);
        o.connect(g); g.connect(master);
        o.start(now); o.stop(now + 0.032);
      },
      chime(big = false) {
        if (muted) return;
        const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [783.99, 1046.5, 1318.5];
        notes.forEach((f, i) => bell(f, 0.9, big ? 0.22 : 0.14, i * 0.055));
      },
      sleighJingle() {
        if (muted || !ac || ac.state !== 'running') return;
        [1567.98, 1760, 2093, 1567.98].forEach((f, i) => bell(f, 0.45, 0.06, i * 0.08));
      }
    };
  })();

  // ---------- typing timeline: the code panel decides when each block is born
  const SRC = (window.TREE_SOURCE || '').replace(/^\s*\n/, '').replace(/\s+$/, '');
  const LINES = SRC.split('\n');
  const PROMPT_ON = qs.get('prompt') !== '0';
  const T_P0 = 0.25, T_P1 = 2.35, T_ENTER = 2.75, T_START = PROMPT_ON ? 3.05 : 0.15;
  const T_END = +(qs.get('type') || 19.5), HOLD = 7.0, LOOP = T_END + HOLD;
  const GREET0 = T_END + 0.5;   // the code fades and the snow falls into the Vietnamese greeting
  const IND = LINES.map(l => l.length - l.trimStart().length);
  const BODY = LINES.map(l => l.trim());
  // the lines before the first block land together when Claude writes the file; typing opens on the trunk
  const FIRST = BODY.findIndex(b => b.startsWith('// ---'));
  const pauseU = BODY.map((b, i) => (i <= FIRST ? 0 : b.startsWith('// ---') ? 13 : 3));
  const bodyU = BODY.map((b, i) => (i < FIRST ? 0 : b.length));
  const totalU = bodyU.reduce((s, n, i) => s + n + pauseU[i], 0);
  // the trunk block types fast (TRUNK_DUR s) so the bare trunk rises quickly; the rest share the remaining time
  const TRUNK_DUR = 0.75;
  let TB0 = BODY.findIndex(b => b.startsWith('// --- trunk')), TB1 = TB0 + 1;
  while (TB0 >= 0 && TB1 < LINES.length && !BODY[TB1].startsWith('// ---') && LINES[TB1] !== '}') TB1++;
  let trunkU = 0;
  for (let i = TB0; TB0 >= 0 && i < TB1; i++) trunkU += bodyU[i] + (i === TB0 ? 0 : pauseU[i]);
  const SPU = (T_END - T_START - (trunkU ? TRUNK_DUR : 0)) / (totalU - trunkU);
  const SPL = BODY.map((b, i) => (i >= TB0 && i < TB1 && trunkU ? TRUNK_DUR / trunkU : SPU));
  const LS = [], LE = [];
  {
    let acc = T_START;
    BODY.forEach((b, i) => {
      if (i < FIRST) { LS[i] = LE[i] = PROMPT_ON ? T_START : 0; return; }
      acc += pauseU[i] * (i === TB0 ? 0 : SPL[i]); LS[i] = acc; acc += bodyU[i] * SPL[i]; LE[i] = acc;
    });
  }
  function win(name) {
    const i = BODY.findIndex(b => b.startsWith('// --- ' + name));
    if (i < 0) return [0, 0];
    let j = i + 1;
    while (j < LINES.length && !BODY[j].startsWith('// ---') && LINES[j] !== '}') j++;
    return [LS[i], LE[j - 1]];
  }

  // ---------- build the tree with the very code shown on screen
  const q = new Parts();
  build(q, win, makeRng(7));
  const N = q.all.length;
  const KINDS = ['trunk', 'needle', 'snow', 'garland', 'ball', 'light', 'star', 'ray-', 'ray/', 'ray|', 'ray\\', 'gift'];
  const GROW = [0.3, 0.55, 0, 0, 0.4, 0, 0.7, 0, 0, 0, 0, 0.5];
  const BIAS = [0, 0, -0.03, -0.04, -0.05, -0.15, -3, -3, -3, -3, -3, 0];
  const PX = new Float32Array(N), PY = new Float32Array(N), PZ = new Float32Array(N);
  const AX = new Float32Array(N), AY = new Float32Array(N), AZ = new Float32Array(N);
  const NX = new Float32Array(N), NY = new Float32Array(N), NZ = new Float32Array(N);
  const R0 = new Float32Array(N), G0 = new Float32Array(N), B0 = new Float32Array(N);
  const T0 = new Float32Array(N), PH = new Float32Array(N), K = new Uint8Array(N);
  q.all.forEach((o, i) => {
    PX[i] = o.p[0]; PY[i] = o.p[1]; PZ[i] = o.p[2];
    AX[i] = o.anchor[0]; AY[i] = o.anchor[1]; AZ[i] = o.anchor[2];
    NX[i] = o.n[0]; NY[i] = o.n[1]; NZ[i] = o.n[2];
    R0[i] = o.col[0]; G0[i] = o.col[1]; B0[i] = o.col[2];
    T0[i] = o.t0; PH[i] = (i * 2.39996) % TAU; K[i] = KINDS.indexOf(o.kind);
  });
  const LIGHTS = q.all.filter(o => o.kind === 'light').map(o => o.t0).sort((a, b) => a - b);

  // ---------- camera
  const CAM_H = 1.9, CAM_D = 6.5, TGT_Y = 1.35, F = 1970, CX = 540, CY = 760;   // tree sits low enough that the star clears the IG top bar
  const PHI = Math.atan2(CAM_H - TGT_Y, CAM_D), SP = Math.sin(PHI), CP = Math.cos(PHI);
  const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const [LX, LY, LZ] = norm([-0.5, 0.6, 0.62]);
  const [HX, HY, HZ] = norm([LX, LY + 0.15, LZ + 1]);
  const ROT0 = 200;

  // ---------- cell buffers
  const DEP = new Float32Array(NC), CHR = new Uint16Array(NC);
  const CR = new Float32Array(NC), CG = new Float32Array(NC), CB = new Float32Array(NC), GLW = new Float32Array(NC);
  const code = s => s.charCodeAt(0);
  const RAMP = {
    trunk: ':-=+#%', needle: '.-=+**##%%', snow: '-=*#%@', ball: '.:o*#%@@', gift: ':-=+#%%',
  };
  const RC = {};
  for (const k in RAMP) RC[k] = [...RAMP[k]].map(code);
  const pick = (arr, l) => arr[Math.max(0, Math.min(arr.length - 1, (l * arr.length) | 0))];
  const RAYC = ['-', '/', '|', '\\'].map(code);
  const C_O = code('o'), C_AT = code('@'), C_DOT = code('.'), C_STAR = code('*'), C_HASH = code('#'), C_TIL = code('~'), C_DASH = code('-'), C_EQ = code('=');

  // star: drawn in fine letters (4x6 px) so the facets and points read
  const FW2 = 4, FH2 = 6, STW = 130, STH = 90, NST = STW * STH, STAR_Y = Y1 + 0.12;
  const SC0 = (() => { const ry = STAR_Y - CAM_H, rz = -CAM_D; return [CX, CY - F * (ry * CP - rz * SP) / (-ry * SP - rz * CP)]; })();
  const SOX = SC0[0] - STW * FW2 / 2, SOY = SC0[1] - STH * FH2 / 2;
  const SD = new Float32Array(NST), SCH = new Uint16Array(NST), SBODY = new Uint8Array(NST);
  const SRr = new Float32Array(NST), SGg = new Float32Array(NST), SBb = new Float32Array(NST), SGL = new Float32Array(NST);
  const SRAMP2 = [...':-=+*#%@'].map(code);
  let STAR_T0 = Infinity;
  for (let i = 0; i < N; i++) if (K[i] === 6) STAR_T0 = Math.min(STAR_T0, T0[i]);
  let starPulse = 1, rayPulse = 1;
  function starPoint(k, x, y, nx, ny, nz, zc, sx, sy) {
    const fc = ((sx - SOX) / FW2) | 0, fr = ((sy - SOY) / FH2) | 0;
    if (fc < 0 || fc >= STW || fr < 0 || fr >= STH) return;
    const fi = fr * STW + fc;
    if (k === 6) {
      const d = zc - 1;
      if (d >= SD[fi]) return;
      const lam = Math.max(0, nx * LX + ny * LY + nz * LZ), spec = Math.max(0, nx * HX + ny * HY + nz * HZ) ** 18;
      const m = Math.min(1, 0.12 + 1.0 * lam);
      SD[fi] = d; SBODY[fi] = 1;
      SCH[fi] = SRAMP2[Math.min(7, ((0.35 + 0.6 * m + spec) * 8) | 0)];
      SRr[fi] = (0.78 + 0.22 * m + 0.2 * spec) * starPulse;
      SGg[fi] = (0.36 + 0.54 * m + 0.3 * spec) * starPulse;
      SBb[fi] = (0.05 + 0.4 * m * m + 0.6 * spec) * starPulse;
      SGL[fi] = 0.06 + 0.12 * m;
    } else {
      const f = (Math.hypot(x, y - STAR_Y) - 0.12) / 0.44;
      const b = Math.max(0, 1 - f / (0.65 + 0.35 * rayPulse)) ** 1.4;
      const d = zc - 0.5;
      if (b < 0.06 || d >= SD[fi]) return;
      SD[fi] = d; SBODY[fi] = 0; SCH[fi] = RAYC[k - 7];
      SRr[fi] = b; SGg[fi] = 0.86 * b; SBb[fi] = 0.5 * b; SGL[fi] = 0.1 * b;
    }
  }

  // ground: ray-cast every cell below the horizon once
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const GROUND = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const sx = col * CW + CW / 2, sy = row * CHH + CHH / 2;
      const dx = (sx - CX) / F, dy = (CY - sy) / F;
      const dirY = dy * CP - SP, dirZ = -dy * SP - CP;
      if (dirY >= -1e-4) continue;
      const s = -CAM_H / dirY, x = s * dx, z = CAM_D + s * dirZ;
      if (z < -2.4 || z > 2.3) continue;
      const pool = Math.exp(-(x * x + z * z) / 0.7), nz = hash(col, row);
      const back = Math.min(1, (z + 2.4) / 0.9);
      const b = (0.22 + 0.14 * nz + 0.4 * pool) * back;
      const ch = b < 0.1 ? '.' : b < 0.3 ? '-' : b < 0.48 ? '=' : '+';
      const m = (0.7 + 0.3 * nz) * back;
      GROUND.push([row * COLS + col, s, code(ch),
        (0.4 + 0.48 * pool) * m, (0.42 + 0.47 * pool) * m, (0.5 + 0.43 * pool) * m]);
    }
  }
  const sr = makeRng(99);
  const STARS = Array.from({ length: 280 }, () => {
    const row = (sr() * 60) | 0, col = (sr() * COLS) | 0, u = sr();
    return [row * COLS + col, code(u < 0.85 ? '.' : u < 0.95 ? '+' : '*'), 0.25 + 0.5 * sr(), sr() * TAU];
  });
  const FLAKES = Array.from({ length: 650 }, () => [
    -3.6 + 7.2 * sr(), sr() * 4, -3 + 5.6 * sr(), 0.16 + 0.24 * sr(), sr() * TAU]);

  // ---------- offscreen layers
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const BG = mk(W, H);
  {
    const b = BG.getContext('2d');
    const g = b.createLinearGradient(0, 0, 0, SH);
    g.addColorStop(0, '#060a18'); g.addColorStop(0.65, '#0b1226'); g.addColorStop(1, '#0a0f1c');
    b.fillStyle = g; b.fillRect(0, 0, W, SH);
    const halo = b.createRadialGradient(540, 780, 40, 540, 780, 520);
    halo.addColorStop(0, 'rgba(255,196,110,0.13)'); halo.addColorStop(0.55, 'rgba(255,170,80,0.05)'); halo.addColorStop(1, 'rgba(255,170,80,0)');
    b.fillStyle = halo; b.fillRect(0, 0, W, SH);
    b.fillStyle = '#070a11'; b.fillRect(0, SH, W, H - SH);
    b.fillStyle = '#161c2a'; b.fillRect(0, SH + 6, W, 2);
  }
  const G1 = mk(W / 4, SH / 4), G2 = mk(W / 8, SH / 8), G3 = mk(W / 16, Math.ceil(SH / 16));
  const g1 = G1.getContext('2d'), g2 = G2.getContext('2d'), g3 = G3.getContext('2d');


  // ---------- Santa sleigh: drawn in small letters behind the tree, returns periodically
  const SPW = 460, SPH = 252, FW = 4, FH = 6, SCOLS = SPW / FW, SROWS = Math.floor(SPH / FH);
  const PASS0 = +(qs.get('sleigh') || 13.0), PASS_DUR = 9.5, PASS_REPEAT = 28;
  const SPR = mk(SPW, SPH), sp = SPR.getContext('2d');
  const SMALL = mk(SCOLS, SROWS), sm = SMALL.getContext('2d', { willReadFrequently: true });
  const SRAMP = [...'.:-=+*#%@'].map(code);
  let JIMG = null;
  if (window.joojhome) {
    const svg = joojhome({ pose: 'wave', face: 'happy' })
      .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="290" height="470" ');
    const im = new Image();
    im.onload = () => { JIMG = im; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  // character box inside the sprite (svg viewBox 62 -16 290 470)
  const JX = 70, JY = 34, JS = 0.45, jx = x => JX + (x - 62) * JS, jy = y => JY + (y + 16) * JS;
  const NOSE = { x: 0, y: 0 };

  function paintSleigh(tt) {
    const c = sp, bob = Math.sin(tt * 6) * 3;
    c.clearRect(0, 0, SPW, SPH);
    c.lineCap = 'round'; c.lineJoin = 'round';
    // reins
    c.strokeStyle = '#e8b94a'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(214, 150); c.quadraticCurveTo(270, 140 + bob, 318, 136 + bob); c.lineTo(400, 128 - bob); c.stroke();
    // two reindeer, the lead one has the red nose
    [[300, bob], [384, -bob]].forEach(([rx, rb], k) => {
      const ry = 160 + rb - k * 8, leg = Math.sin(tt * 11 + k * 1.4);
      c.strokeStyle = '#6e4428'; c.lineWidth = 6;
      [[-18, 1], [-8, -1], [14, 1], [24, -1]].forEach(([lx, s]) => {
        c.beginPath(); c.moveTo(rx + lx, ry + 6); c.lineTo(rx + lx + s * leg * 10 - 4, ry + 32); c.stroke();
      });
      c.fillStyle = '#9a6238'; c.beginPath(); c.ellipse(rx, ry, 34, 15, -0.06, 0, TAU); c.fill();
      c.fillStyle = '#d9b48a'; c.beginPath(); c.ellipse(rx + 2, ry + 7, 22, 6, 0, 0, TAU); c.fill();
      c.fillStyle = '#f2ece2'; c.beginPath(); c.ellipse(rx - 34, ry - 6, 6, 4, -0.5, 0, TAU); c.fill();
      c.fillStyle = '#9a6238'; c.beginPath(); c.moveTo(rx + 18, ry - 8); c.quadraticCurveTo(rx + 30, ry - 24, rx + 36, ry - 38);
      c.lineTo(rx + 46, ry - 34); c.quadraticCurveTo(rx + 40, ry - 14, rx + 30, ry + 2); c.fill();
      c.beginPath(); c.ellipse(rx + 46, ry - 40, 13, 9, 0.25, 0, TAU); c.fill();
      c.fillStyle = '#2a1d16'; c.beginPath(); c.arc(rx + 47, ry - 43, 2, 0, TAU); c.fill();
      c.strokeStyle = '#d8b07a'; c.lineWidth = 3.5; c.beginPath();
      c.moveTo(rx + 40, ry - 48); c.lineTo(rx + 34, ry - 66); c.lineTo(rx + 26, ry - 72);
      c.moveTo(rx + 35, ry - 62); c.lineTo(rx + 42, ry - 72);
      c.moveTo(rx + 46, ry - 49); c.lineTo(rx + 50, ry - 66); c.lineTo(rx + 58, ry - 70); c.stroke();
      if (k === 1) { NOSE.x = rx + 58; NOSE.y = ry - 37; c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(NOSE.x, NOSE.y, 6, 0, TAU); c.fill(); }
      else { c.fillStyle = '#3a2418'; c.beginPath(); c.arc(rx + 58, ry - 37, 4, 0, TAU); c.fill(); }
    });
    // gift sack behind JooJhome
    c.fillStyle = '#7a3fc0'; c.beginPath(); c.ellipse(52, 118, 30, 36, -0.3, 0, TAU); c.fill();
    c.fillStyle = '#e8b94a'; c.fillRect(30, 70, 22, 22); c.fillStyle = '#2f6fd0'; c.fillRect(54, 64, 20, 26);
    // JooJhome waving, in a Santa hat
    if (JIMG) { c.save(); c.beginPath(); c.rect(0, 0, SPW, 180); c.clip(); c.drawImage(JIMG, JX, JY + bob * 0.3, 290 * JS, 470 * JS); c.restore(); }
    const hy = bob * 0.3;
    c.fillStyle = '#d62a2a'; c.beginPath();
    c.moveTo(jx(118), jy(118) + hy); c.quadraticCurveTo(jx(170), jy(-10) + hy, jx(250), jy(14) + hy);
    c.quadraticCurveTo(jx(318), jy(30) + hy, jx(330), jy(108) + hy);
    c.quadraticCurveTo(jx(300), jy(70) + hy, jx(296), jy(104) + hy); c.closePath(); c.fill();
    c.fillStyle = '#f6f2ea';
    c.beginPath(); c.ellipse(jx(208), jy(108) + hy, 98 * JS, 20 * JS, -0.05, 0, TAU); c.fill();
    c.beginPath(); c.arc(jx(332), jy(114) + hy, 17 * JS, 0, TAU); c.fill();
    // the sleigh in front
    c.fillStyle = '#c4202a'; c.beginPath();
    c.moveTo(36, 104); c.quadraticCurveTo(26, 186, 70, 196); c.lineTo(196, 196);
    c.quadraticCurveTo(240, 192, 240, 146); c.quadraticCurveTo(240, 126, 222, 130);
    c.quadraticCurveTo(206, 156, 172, 158); c.lineTo(76, 158); c.quadraticCurveTo(58, 154, 56, 112); c.closePath(); c.fill();
    c.strokeStyle = '#f0c24f'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(56, 112); c.quadraticCurveTo(58, 154, 76, 158); c.lineTo(172, 158); c.quadraticCurveTo(206, 156, 222, 130); c.stroke();
    c.beginPath(); c.moveTo(40, 178); c.lineTo(226, 178); c.stroke();
    c.lineWidth = 5; c.beginPath();
    c.moveTo(60, 214); c.lineTo(222, 214); c.quadraticCurveTo(250, 212, 250, 194); c.quadraticCurveTo(250, 182, 240, 186);
    c.moveTo(86, 196); c.lineTo(86, 214); c.moveTo(180, 196); c.lineTo(180, 214); c.stroke();
  }
  const sleighAt = tt => {
    const q = (tt - PASS0) / PASS_DUR;
    return [-SPW + (W + SPW) * q, 390 - 46 * Math.sin(q * Math.PI) + 10 * Math.sin(q * TAU * 2)];
  };
  const SL_CELLS = [], SL_COVER = new Uint8Array(NC);
  let lastSleighPass = -1;
  function rasterSleigh(t) {
    SL_CELLS.length = 0; SL_COVER.fill(0);
    if (t < PASS0 || qs.get('sleigh') === 'off') return;
    const passIdx = Math.floor((t - PASS0) / PASS_REPEAT);
    const localT = t - passIdx * PASS_REPEAT;
    if (localT < PASS0 || localT > PASS0 + PASS_DUR) return;
    if (passIdx !== lastSleighPass) { lastSleighPass = passIdx; SFX.sleighJingle(); }
    paintSleigh(t);
    sm.clearRect(0, 0, SCOLS, SROWS); sm.imageSmoothingQuality = 'high';
    sm.drawImage(SPR, 0, 0, SCOLS, SROWS);
    let px;
    try { px = sm.getImageData(0, 0, SCOLS, SROWS).data; } catch (e) { return; }
    const [ox, oy] = sleighAt(localT);
    for (let j = 0; j < SROWS; j++) {
      for (let i = 0; i < SCOLS; i++) {
        const o = (j * SCOLS + i) * 4, a = px[o + 3] / 255;
        if (a < 0.3) continue;
        const x = ox + i * FW, y = oy + j * FH;
        if (x < -FW || x >= W || y < 0 || y >= SH - 8) continue;
        const idx = ((y + FH / 2) / CHH | 0) * COLS + ((x + FW / 2) / CW | 0);
        SL_COVER[idx] = 1;
        if (DEP[idx] < 1e8) continue;
        const r = px[o] / 255, g = px[o + 1] / 255, b = px[o + 2] / 255;
        const lum = 0.3 * r + 0.59 * g + 0.11 * b;
        if (lum < 0.12) continue;
        const boost = lum < 0.42 ? Math.min(1.6, 0.42 / lum) : 1;
        SL_CELLS.push(x, y, SRAMP[Math.min(8, ((0.25 + 0.75 * lum) * 9) | 0)], r * boost, g * boost, b * boost);
      }
    }
    // gold sparkle trail behind the runners
    for (let k = 1; k < 46; k++) {
      const tk = localT - k * 0.035;
      if (tk < PASS0) break;
      const [tx, ty] = sleighAt(tk), h1 = hash(k, Math.floor(tk * 30)), h2 = hash(k + 7, Math.floor(tk * 30));
      const x = tx + 40 + (h1 - 0.5) * 26, y = ty + 205 + (h2 - 0.5) * 22 + k * 0.8;
      if (x < 0 || x >= W || y < 0 || y >= SH - 8) continue;
      const idx = ((y + FH / 2) / CHH | 0) * COLS + ((x + FW / 2) / CW | 0);
      if (DEP[idx] < 1e8) continue;
      const f = 1 - k / 46;
      SL_CELLS.push(x, y, h1 > 0.6 ? C_STAR : C_DOT, f, 0.8 * f, 0.35 * f);
    }
    const [nx0, ny0] = [ox + NOSE.x, oy + NOSE.y];
    const nIdx = ((ny0 / CHH) | 0) * COLS + ((nx0 / CW) | 0);
    if (nx0 > 0 && nx0 < W && ny0 > 0 && ny0 < SH && DEP[nIdx] >= 1e8) SL_CELLS.push(-1, nx0, ny0, 0, 0, 0);
  }

  const colorCache = new Map();
  function rgb(r, g, b) {
    const R = Math.min(63, (r * 63) | 0), Gq = Math.min(63, (g * 63) | 0), Bq = Math.min(63, (b * 63) | 0);
    const key = (R << 12) | (Gq << 6) | Bq;
    let s = colorCache.get(key);
    if (!s) { s = `rgb(${R * 4 + 2},${Gq * 4 + 2},${Bq * 4 + 2})`; colorCache.set(key, s); }
    return s;
  }
  const CHARS = [];
  const chr = c => CHARS[c] || (CHARS[c] = String.fromCharCode(c));
  const easeOutBack = x => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2; };

  // ---------- Prompt & closing greeting made of falling snow
  const TFONT = '"Be Vietnam Pro", "JetBrains Mono", sans-serif';
  const SFONT = '"Dancing Script", "Be Vietnam Pro", cursive';
  const SEG = new Intl.Segmenter('vi', { granularity: 'grapheme' });
  const PROMPT = GIFT_CONFIG.prompt;
  const PG = PROMPT.map(s => [...SEG.segment(s)].map(x => x.segment));
  const PG_TOTAL = PG.reduce((s, g) => s + g.length, 0);
  const GR = [];
  function buildGreeting() {
    GR.length = 0;
    const PH_ = H, c = mk(W, PH_), g = c.getContext('2d', { willReadFrequently: true });
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const LINES_G = [
      { txt: GIFT_CONFIG.greeting[0], px: 112, cy: SH + 52, col: [0.93, 0.96, 1], ramp: '#%@&8', font: TFONT, gw: 6, gh: 8, thr: 0.35 },
      { txt: GIFT_CONFIG.greeting[1], px: 122, cy: SH + 168, col: [1, 0.8, 0.36], ramp: '#%@$&', font: SFONT, gw: 5, gh: 7, thr: 0.24 }];
    LINES_G.forEach(({ txt, px, cy, col, ramp, font, gw, gh, thr }, li) => {
      let s = px; g.font = `700 ${s}px ${font}`;
      while (g.measureText(txt).width > 880 && s > 44) { s -= 4; g.font = `700 ${s}px ${font}`; }
      g.clearRect(0, 0, W, PH_);
      g.fillStyle = '#fff';
      if (li === 1) {
        // Slight stroke thickening so calligraphic thin hairlines stay crisp in ASCII snow
        g.lineWidth = Math.max(1.5, s * 0.022);
        g.lineJoin = 'round';
        g.strokeStyle = '#fff';
        g.strokeText(txt, W / 2, cy);
      }
      g.fillText(txt, W / 2, cy);
      const y0 = Math.max(0, Math.floor(cy - s * 1.15)), y1 = Math.min(PH_, Math.ceil(cy + s * 1.15));
      const d = g.getImageData(0, y0, W, y1 - y0).data;
      for (let y = 0; y + gh <= y1 - y0; y += gh) {
        for (let x = 0; x + gw <= W; x += gw) {
          const a = d[((y + gh / 2 | 0) * W + (x + gw / 2 | 0)) * 4 + 3] / 255;
          if (a < thr) continue;
          const tx = x, ty = y0 + y, h1 = hash(x, y + li * 997), h2 = hash(y, x + 3), h3 = hash(x + 11, y + 5), h4 = hash(y + 17, x + 29);
          const ch = a > 0.78 ? ramp[(h1 * ramp.length) | 0] : '*+='[(h2 * 3) | 0];
          const ts = GREET0 + 0.15 + 1.2 * h1 + 0.35 * (x / W) + li * 0.45, dur = 1.25 + 0.6 * h2;
          GR.push({ tx, ty, ts, dur, x0: tx + (h4 - 0.5) * 200, y0: ty - 320 - 520 * h3, ch, col, a: 0.78 + 0.22 * a, h: h1 });
        }
      }
    });
  }

  // ---------- Interactive ASCII fireworks & manual tree rotation (respects prefers-reduced-motion)
  const reduceMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let REDUCED_MOTION = reduceMotionMQ.matches;
  reduceMotionMQ.addEventListener?.('change', e => { REDUCED_MOTION = e.matches; });

  const SPARKS = [];
  const SPARK_COLS = [[1, 0.82, 0.34], [1, 0.45, 0.52], [0.68, 0.88, 1], [0.46, 0.96, 0.66], [1, 0.95, 0.82]];
  const SPARK_GLYPHS = ['*', '+', 'o', '#', '.'];
  function spawnFirework(x, y, count = 42, silent = false) {
    const n = REDUCED_MOTION ? Math.min(14, count) : count;
    const col = SPARK_COLS[(Math.random() * SPARK_COLS.length) | 0];
    const col2 = SPARK_COLS[(Math.random() * SPARK_COLS.length) | 0];
    const speedScale = REDUCED_MOTION ? 0.38 : 1;
    for (let i = 0; i < n; i++) {
      const a = (TAU * i) / n + (Math.random() - 0.5) * 0.25;
      const spd = (120 + Math.random() * 290) * speedScale;
      SPARKS.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 40 * speedScale,
        age: 0, life: (0.95 + Math.random() * 0.7) * (REDUCED_MOTION ? 0.65 : 1),
        ch: SPARK_GLYPHS[(Math.random() * SPARK_GLYPHS.length) | 0],
        col: i % 3 === 0 ? col2 : col
      });
    }
    if (!silent) SFX.chime(false);
  }
  let rotExtra = 0, rotVel = 0, autoBurstDone = false, lastTypedCur = -1, lastTickAt = 0;

  // ---------- syntax colours for the code panel
  const KW = new Set(['const', 'let', 'for', 'of', 'if', 'else', 'return', 'function', 'class', 'new', 'this', 'constructor']);
  const BI = new Set(['Math', 'Array', 'q', 'rng', 'TAU', 'Y0', 'Y1']);
  const TOK = /(\/\/.*$)|('(?:[^'\\]|\\.)*')|(0x[0-9a-f]+|\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|(.)/g;
  const TOKENS = LINES.map(line => {
    const out = []; let m; TOK.lastIndex = 0;
    while ((m = TOK.exec(line))) {
      let c = '#a9b4cc';
      if (m[1]) c = m[1].startsWith('// ---') ? '#8792ab' : '#566179';
      else if (m[2]) c = '#c3e88d';
      else if (m[3]) c = '#f78c6c';
      else if (m[4]) c = KW.has(m[4]) ? '#c792ea' : BI.has(m[4]) ? '#ffcb6b' : line[TOK.lastIndex] === '(' ? '#82aaff' : '#dfe6f3';
      else if (m[6]) c = /[=+\-*/<>!?:%|&^]/.test(m[6]) ? '#89ddff' : '#8b95ad';
      out.push([m.index, m[0], c]);
    }
    return out;
  });

  // ---------- one frame
  let scroll = 0, fpsAvg = 60, LOD = Math.max(1, +(qs.get('lod') || 1)), lodAt = 0;
  function frame(t, dt, snap) {
    DEP.fill(1e9); CHR.fill(0); GLW.fill(0);
    for (const [idx, d, ch, r, g, b] of GROUND) { DEP[idx] = d; CHR[idx] = ch; CR[idx] = r; CG[idx] = g; CB[idx] = b; }

    const rotDeg = ROT0 + 18 * t + rotExtra, th = rotDeg * Math.PI / 180, ct = Math.cos(th), st = Math.sin(th);
    const tw2 = 0.85 + 0.15 * Math.sin(t * 2.4);
    const sway = 0.35 * Math.sin(t * 0.9), swc = Math.cos(sway), sws = Math.sin(sway);
    starPulse = 0.92 + 0.08 * Math.sin(t * 2.4); rayPulse = 0.5 + 0.5 * Math.sin(t * 1.8);
    if (t >= STAR_T0) { SD.fill(1e9); SCH.fill(0); SBODY.fill(0); }
    for (let i = 0; i < N; i++) {
      const age = t - T0[i];
      if (age < 0) continue;
      const k = K[i];
      if (LOD > 1 && k <= 2 && i % LOD) continue;
      let x = PX[i], y = PY[i], z = PZ[i];
      const gd = GROW[k];
      if (gd > 0 && age < gd) {
        const e = easeOutBack(age / gd);
        x = AX[i] + (x - AX[i]) * e; y = AY[i] + (y - AY[i]) * e; z = AZ[i] + (z - AZ[i]) * e;
      }
      let nx = NX[i], ny = NY[i], nz = NZ[i];
      if (k < 6 || k === 11) {
        const xr = x * ct + z * st; z = -x * st + z * ct; x = xr;
        const nr = nx * ct + nz * st; nz = -nx * st + nz * ct; nx = nr;
      } else if (k === 6) {
        const xr = x * swc + z * sws; z = -x * sws + z * swc; x = xr;
        const nr = nx * swc + nz * sws; nz = -nx * sws + nz * swc; nx = nr;
      }
      const ry = y - CAM_H, rz = z - CAM_D;
      const zc = -ry * SP - rz * CP;
      if (zc < 0.5) continue;
      const yc = ry * CP - rz * SP;
      if (k >= 6 && k <= 10) { starPoint(k, x, y, nx, ny, nz, zc, CX + F * x / zc, CY - F * yc / zc); continue; }
      const col = ((CX + F * x / zc) / CW) | 0, row = ((CY - F * yc / zc) / CHH) | 0;
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
      const idx = row * COLS + col, depth = zc + BIAS[k];
      if (depth >= DEP[idx]) continue;

      const lam = Math.max(0, nx * LX + ny * LY + nz * LZ);
      let r = R0[i], g = G0[i], b = B0[i], ch, glow = 0;
      switch (k) {
        case 0: { const m = 0.55 + 0.7 * lam; r *= m; g *= m; b *= m; ch = pick(RC.trunk, 0.35 + 0.65 * lam); break; }
        case 1: {
          const m = 0.42 + 0.9 * lam; r *= m; g *= m; b *= m;
          ch = pick(RC.needle, 0.15 + 0.85 * lam);
          if (age < 0.35) { const a = (1 - age / 0.35) * 0.85; r += (0.8 - r) * a; g += (1 - g) * a; b += (0.85 - b) * a; if (a > 0.3) ch = C_STAR; }
          break;
        }
        case 2: { const m = 0.55 + 0.5 * lam; r *= m; g *= m; b *= m; ch = pick(RC.snow, 0.5 + 0.5 * lam); break; }
        case 3: {
          const sh = Math.max(0, Math.sin(t * 4 + PH[i] * 6)) ** 6;
          const m = 0.45 + 0.4 * lam + 0.45 * sh; r *= m; g *= m; b *= m;
          ch = sh > 0.6 ? C_STAR : lam > 0.55 ? C_TIL : lam > 0.25 ? C_EQ : C_DASH; glow = 0.04 + 0.2 * sh; break;
        }
        case 4: {
          const spec = Math.max(0, nx * HX + ny * HY + nz * HZ) ** 30;
          const m = 0.25 + 0.85 * lam; r = r * m + spec * 0.9; g = g * m + spec * 0.9; b = b * m + spec * 0.9;
          ch = pick(RC.ball, 0.12 + 0.7 * lam + spec); glow = spec * 0.5;
          if (age < 0.25) { glow += 0.6 * (1 - age / 0.25); }
          break;
        }
        case 5: {
          const tw = 0.5 + 0.5 * Math.sin(t * (2 + (PH[i] % 1.6)) + PH[i] * 5);
          const m = 0.5 + 0.55 * tw; r *= m; g *= m; b *= m;
          ch = tw > 0.75 ? C_AT : tw > 0.35 ? C_O : C_STAR; glow = 0.12 + 0.35 * tw;
          if (age < 0.3) { ch = C_AT; glow = 0.8; }
          break;
        }
        default: {
          const m = 0.3 + 0.85 * lam; r *= m; g *= m; b *= m; ch = pick(RC.gift, 0.2 + 0.8 * lam);
          if (age < 0.25) glow = 0.5 * (1 - age / 0.25);
        }
      }
      DEP[idx] = depth; CHR[idx] = ch; CR[idx] = r; CG[idx] = g; CB[idx] = b; GLW[idx] = glow;
    }

    if (t >= STAR_T0) {
      for (let fi = 0; fi < NST; fi++) {
        if (!SBODY[fi]) continue;
        const x = SOX + (fi % STW) * FW2 + 2, y = SOY + ((fi / STW) | 0) * FH2 + 3;
        const ci = ((y / CHH) | 0) * COLS + ((x / CW) | 0);
        if (ci >= 0 && ci < NC) { CHR[ci] = 0; DEP[ci] = -1; }
      }
    }
    // falling snow (world space, does not spin with the tree)
    for (const [x0, y0, z, v, ph] of FLAKES) {
      const y = 3.9 - ((3.9 - y0 + v * t) % 4.0);
      if (y < 0.02) continue;
      const x = x0 + 0.1 * Math.sin(t * 0.6 + ph);
      const ry = y - CAM_H, rz = z - CAM_D, zc = -ry * SP - rz * CP;
      if (zc < 0.5) continue;
      const yc = ry * CP - rz * SP;
      const col = ((CX + F * x / zc) / CW) | 0, row = ((CY - F * yc / zc) / CHH) | 0;
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
      const idx = row * COLS + col;
      if (zc >= DEP[idx]) continue;
      const m = Math.max(0.35, Math.min(1, 1.6 - zc * 0.12));
      DEP[idx] = zc; CHR[idx] = zc < 5.3 ? C_STAR : C_DOT; CR[idx] = 0.85 * m; CG[idx] = 0.9 * m; CB[idx] = m; GLW[idx] = 0;
    }
    rasterSleigh(t);
    for (const [idx, ch, b, ph] of STARS) {
      if (DEP[idx] < 1e9 || SL_COVER[idx]) continue;
      const m = b * (0.6 + 0.4 * Math.sin(t * 1.3 + ph));
      CHR[idx] = ch; CR[idx] = 0.8 * m; CG[idx] = 0.85 * m; CB[idx] = m; GLW[idx] = 0;
    }

    // ---- paint
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(BG, 0, 0);
    ctx.font = `15px ${FONT}`; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    g1.clearRect(0, 0, G1.width, G1.height);
    let last = '', letters = 0;
    for (let idx = 0; idx < NC; idx++) {
      const c = CHR[idx];
      if (!c) continue;
      const style = rgb(CR[idx], CG[idx], CB[idx]);
      if (style !== last) { ctx.fillStyle = style; last = style; }
      const col = idx % COLS, row = (idx / COLS) | 0;
      ctx.fillText(chr(c), col * CW, row * CHH);
      letters++;
      const gl = GLW[idx];
      if (gl > 0) {
        g1.fillStyle = `rgba(${(Math.min(1, CR[idx]) * 255) | 0},${(Math.min(1, CG[idx]) * 255) | 0},${(Math.min(1, CB[idx]) * 255) | 0},${Math.min(1, gl)})`;
        g1.fillRect((col * CW) / 4 - 0.5, (row * CHH) / 4, 3, 4);
      }
    }
    if (t >= STAR_T0) {
      const gIn = Math.min(1, (t - STAR_T0) / 0.8), [hx, hy] = SC0;
      ctx.globalCompositeOperation = 'lighter';
      const hal = ctx.createRadialGradient(hx, hy, 4, hx, hy, 170);
      hal.addColorStop(0, `rgba(255,212,120,${(0.2 * gIn * starPulse).toFixed(3)})`);
      hal.addColorStop(0.35, `rgba(255,180,80,${(0.1 * gIn).toFixed(3)})`); hal.addColorStop(1, 'rgba(255,170,60,0)');
      ctx.fillStyle = hal; ctx.fillRect(hx - 170, hy - 170, 340, 340);
      ctx.globalCompositeOperation = 'source-over';
      ctx.font = `600 7.4px ${FONT}`;
      for (let fi = 0; fi < NST; fi++) {
        const c = SCH[fi];
        if (!c) continue;
        const x = SOX + (fi % STW) * FW2, y = SOY + ((fi / STW) | 0) * FH2;
        ctx.fillStyle = rgb(SRr[fi], SGg[fi], SBb[fi]);
        ctx.fillText(chr(c), x, y);
        letters++;
        g1.fillStyle = `rgba(255,${(200 * Math.min(1, SGg[fi] + 0.2)) | 0},90,${SGL[fi].toFixed(2)})`;
        g1.fillRect(x / 4, y / 4, 1.2, 1.6);
      }
      ctx.font = `600 13px ${FONT}`;
      for (let i = 0; i < 8; i++) {
        const tw = Math.max(0, Math.sin(t * 1.6 + i * 2.1)) ** 10 * gIn;
        if (tw < 0.08) continue;
        const a = i * 2.4 + 0.5, r = 70 + 55 * hash(i, 3), x = hx + Math.cos(a) * r, y = hy - Math.sin(a) * r * 0.9;
        ctx.fillStyle = rgb(tw, 0.93 * tw, 0.72 * tw);
        ctx.fillText(tw > 0.5 ? '*' : '+', x - 4, y - 7);
        g1.fillStyle = `rgba(255,230,160,${(0.8 * tw).toFixed(2)})`; g1.fillRect(x / 4 - 1.5, y / 4 - 1.5, 3, 3);
      }
      ctx.font = `15px ${FONT}`;
    }
    if (SL_CELLS.length) {
      ctx.font = `500 6.8px ${FONT}`;
      for (let i = 0; i < SL_CELLS.length; i += 6) {
        if (SL_CELLS[i] === -1) {
          g1.fillStyle = 'rgba(255,60,48,0.95)'; g1.fillRect(SL_CELLS[i + 1] / 4 - 2, SL_CELLS[i + 2] / 4 - 2, 4, 4);
          continue;
        }
        ctx.fillStyle = rgb(SL_CELLS[i + 3], SL_CELLS[i + 4], SL_CELLS[i + 5]);
        ctx.fillText(chr(SL_CELLS[i + 2]), SL_CELLS[i], SL_CELLS[i + 1]);
        letters++;
      }
      ctx.font = `15px ${FONT}`;
    }
    if (SPARKS.length) {
      ctx.font = `700 18px ${FONT}`;
      for (let i = SPARKS.length - 1; i >= 0; i--) {
        const spk = SPARKS[i];
        spk.age += dt;
        if (spk.age >= spk.life) { SPARKS.splice(i, 1); continue; }
        spk.x += spk.vx * dt; spk.y += spk.vy * dt;
        spk.vx *= Math.exp(-dt * 1.9); spk.vy = spk.vy * Math.exp(-dt * 1.4) + 190 * dt;
        const a = Math.max(0, 1 - spk.age / spk.life);
        const tw = 0.7 + 0.3 * Math.sin(spk.age * 28 + i);
        const m = a * tw;
        ctx.fillStyle = rgb(spk.col[0] * m, spk.col[1] * m, spk.col[2] * m);
        ctx.fillText(spk.ch, spk.x, spk.y);
        if (spk.y < SH) {
          g1.fillStyle = `rgba(${(spk.col[0] * 255) | 0},${(spk.col[1] * 255) | 0},${(spk.col[2] * 255) | 0},${(0.85 * a).toFixed(2)})`;
          g1.fillRect(spk.x / 4 - 1.5, spk.y / 4 - 1.5, 3.5, 3.5);
        }
      }
      ctx.font = `15px ${FONT}`;
    }
    g2.clearRect(0, 0, G2.width, G2.height); g2.drawImage(G1, 0, 0, G2.width, G2.height);
    g3.clearRect(0, 0, G3.width, G3.height); g3.drawImage(G2, 0, 0, G3.width, G3.height);
    ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = 0.55; ctx.drawImage(G1, 0, 0, W, SH);
    ctx.globalAlpha = 0.8; ctx.drawImage(G2, 0, 0, W, SH);
    ctx.globalAlpha = 0.75; ctx.drawImage(G3, 0, 0, W, G3.height * 16);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;

    // ---- HUD
    let nl = 0; while (nl < LIGHTS.length && LIGHTS[nl] <= t) nl++;
    const rotShow = ((rotDeg % 360) + 360) % 360;
    ctx.font = `22px ${FONT}`; ctx.fillStyle = '#8a93a8';
    ctx.globalAlpha = 1 - 0.8 * Math.min(1, Math.max(0, (t - GREET0) / 0.5));   // the greeting takes over the bottom
    ctx.fillText(`${GIFT_CONFIG.from} · ${GIFT_CONFIG.year}`, 104, SH - 92);
    ctx.fillText(`rotation ${rotShow.toFixed(2).padStart(6, '0')}°`, 104, SH - 62);
    ctx.fillText(`lights  ${nl}`, 460, SH - 62);
    ctx.fillText(`letters ${letters.toLocaleString('en-US')}`, 104, SH - 32);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'right'; ctx.fillStyle = '#c8d2e6';
    ctx.fillText(`t ${t.toFixed(2).padStart(5, '0')}s`, W - 104, 232);

    // ---- code panel: prompt → ⏺ Write(cay_thong_cho_quynh.js) → code types line by line
    const TOP = SH + 56, LH = 36;
    const codeA = 1 - Math.min(1, Math.max(0, (t - GREET0) / 0.5));
    ctx.font = `22px ${FONT}`; ctx.textAlign = 'left'; ctx.globalAlpha = codeA;
    if (PROMPT_ON && t < T_START) {
      ctx.fillStyle = '#ffce76'; ctx.fillText('❄', 22, SH + 20);
      ctx.fillStyle = '#8a93a8'; ctx.fillText(`${GIFT_CONFIG.from} · xmas`, 52, SH + 20);
    } else { ctx.fillStyle = '#8a93a8'; ctx.fillText('js  cay_thong_cho_quynh.js', 104, SH + 18); }
    ctx.textAlign = 'right'; ctx.fillStyle = '#8a93a8';
    ctx.fillText(PROMPT_ON && t < T_START ? '~/for-be-quynh' : t < T_END ? `typing · ${Math.round(fpsAvg)} fps` : `running · ${Math.round(fpsAvg)} fps`, W - 104, SH + 18);
    ctx.textAlign = 'left'; ctx.globalAlpha = 1;

    if (codeA > 0) {
      ctx.globalAlpha = codeA;
      let WY = TOP - 58;
      if (PROMPT_ON) {
      // the prompt: big in its input box while typed, then it shrinks to a grey transcript line that stays on top
      const typing = t < T_ENTER, k = typing ? 0 : Math.min(1, (t - T_ENTER) / 0.22), ke = k * k * (3 - 2 * k);
      const fs = 34 - 6 * ke, lh = 58 - 18 * ke;
      if (ke < 1) {
        ctx.globalAlpha = codeA * (1 - ke); ctx.strokeStyle = '#5b6479'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(18, TOP - 18, W - 36, 2 * 58 + 30, 16); ctx.stroke();
        ctx.globalAlpha = codeA;
      }
      const nG = typing ? Math.floor(Math.min(1, Math.max(0, (t - T_P0) / (T_P1 - T_P0))) * PG_TOTAL) : PG_TOTAL;
      ctx.font = `500 ${fs}px ${TFONT}`;
      let left = nG, cx = -1, cy = 0;
      PG.forEach((g, li) => {
        const n = Math.min(g.length, Math.max(0, left)); left -= g.length;
        const y = TOP - 4 + li * lh;
        if (li === 0) { ctx.fillStyle = '#8a93a8'; ctx.fillText('>', 40, y); }
        const r = Math.round(241 - 78 * ke), gg = Math.round(243 - 72 * ke), b = Math.round(248 - 59 * ke);
        ctx.fillStyle = `rgb(${r},${gg},${b})`;
        const s = g.slice(0, n).join('');
        if (s) ctx.fillText(s, 76, y);
        if (typing && cx < 0 && (n < g.length || li === PG.length - 1)) { cx = 76 + ctx.measureText(s).width + 3; cy = y; }
      });
      if (typing && cx >= 0 && (t < T_P1 || Math.floor(t * 4) % 2 === 0)) { ctx.fillStyle = '#e8ecf4'; ctx.fillRect(cx, cy - 1, fs * 0.5, fs + 6); }
      // the tool call Claude makes
      WY = TOP - 4 + 2 * 40 + 6;
      if (t >= T_ENTER + 0.08) {
        const a = Math.min(1, (t - T_ENTER - 0.08) / 0.12);
        ctx.globalAlpha = codeA * a;
        ctx.font = `26px ${FONT}`; ctx.fillStyle = '#4ec98a'; ctx.fillText('⏺', 34, WY);
        ctx.font = `700 26px ${FONT}`; ctx.fillStyle = '#eef1f7'; ctx.fillText('Write', 72, WY);
        const ww = ctx.measureText('Write').width;
        ctx.font = `26px ${FONT}`; ctx.fillStyle = '#8a93a8'; ctx.fillText('(cay_thong_cho_quynh.js)', 72 + ww, WY);
        ctx.globalAlpha = codeA;
      }
      }

      // the code, scrolling under the prompt
      const CTOP = WY + 54;
      let cur = -1; while (cur + 1 < LINES.length && LS[cur + 1] <= t) cur++;
      if (cur > lastTypedCur && t >= T_START && t < T_END) {
        const nowMs = performance.now();
        if (nowMs - lastTickAt > 75) { SFX.typeTick(); lastTickAt = nowMs; }
        lastTypedCur = cur;
      }
      const target = Math.max(0, cur - 2);   // keep the typing line in the top rows, above the IG caption
      scroll = snap ? target : scroll + (target - scroll) * Math.min(1, dt * 9);
      if (t >= T_START || !PROMPT_ON) {
        ctx.save();
        ctx.beginPath(); ctx.rect(0, CTOP - 8, W, H - CTOP + 8); ctx.clip();
        ctx.font = `22px ${FONT}`;
        const cw = ctx.measureText('0').width;
        const first = Math.max(0, Math.floor(scroll) - 1), lastL = Math.min(LINES.length - 1, first + 14);
        for (let i = first; i <= lastL; i++) {
          const y = CTOP + (i - scroll) * LH;
          if (i === cur && t < GREET0) {
            ctx.fillStyle = 'rgba(218,228,246,0.085)'; ctx.fillRect(0, y - 7, W, LH);
            ctx.fillStyle = '#cdd6e6'; ctx.fillRect(96, y - 7, 4, LH);
          }
          ctx.textAlign = 'right'; ctx.fillStyle = i === cur ? '#e2e8f5' : '#4a5368';
          ctx.fillText(String(i + 1), 150, y);
          ctx.textAlign = 'left';
          if (i > cur) continue;
          const shown = i < cur || i < FIRST ? LINES[i].length : IND[i] + Math.min(BODY[i].length, Math.max(0, Math.floor((t - LS[i]) / SPL[i])));
          for (const [at, s, c] of TOKENS[i]) {
            if (at >= shown) break;
            ctx.fillStyle = c;
            ctx.fillText(at + s.length > shown ? s.slice(0, shown - at) : s, 168 + at * cw, y);
          }
          if (i === cur) {
            const on = t < T_END || Math.floor(t * 2) % 2 === 0;
            if (on) { ctx.fillStyle = '#d8e2f4'; ctx.fillRect(168 + shown * cw + 2, y - 3, 3.5, 27); }
          }
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    // ---- the greeting: snowflakes fall out of the scene and settle into letters
    if (t >= GREET0 && GR.length) {
      ctx.font = `700 11.5px ${FONT}`; ctx.textBaseline = 'top';
      for (const o of GR) {
        if (t < o.ts) continue;
        const p = Math.min(1, (t - o.ts) / o.dur), e = 1 - (1 - p) ** 3;
        const x = o.x0 + (o.tx - o.x0) * e + Math.sin(t * 3 + o.h * 40) * 18 * (1 - e);
        const y = o.y0 + (o.ty - o.y0) * e;
        if (y < 0) continue;
        if (p < 1) {
          const m = 0.45 + 0.55 * p;
          ctx.fillStyle = rgb(0.82 * m, 0.88 * m, m); ctx.fillText(p < 0.85 ? '*' : '.', x, y);
          continue;
        }
        const since = t - o.ts - o.dur, flash = Math.max(0, 1 - since / 0.35);
        const tw = Math.sin(t * 2.3 + o.h * 60) > 0.985;
        const m = o.a * (1 + 0.5 * flash) * (tw ? 1.35 : 1);
        ctx.fillStyle = rgb(o.col[0] * m, o.col[1] * m, o.col[2] * m);
        ctx.fillText(tw || flash > 0.6 ? '*' : o.ch, x, y);
      }
    }

    // ---- Santa drops a drifting ASCII letter from his sleigh around mid-sky
    drawDroppedLetter(t);

    if (qs.get('sprite') === '1') { paintSleigh(t); ctx.fillStyle = '#334'; ctx.fillRect(20, 20, SPW * 2, SPH * 2); ctx.drawImage(SPR, 20, 20, SPW * 2, SPH * 2); }
    // Celebration fireworks once snow greeting settles
    if (t >= GREET0 + 2.3 && !autoBurstDone) {
      autoBurstDone = true;
      spawnFirework(300, 320, 44, false);
      setTimeout(() => spawnFirework(780, 350, 44, true), 380);
    }
    if (qs.get('loop') === '1') {
      const fade = (t - (LOOP - 0.8)) / 0.8;
      if (fade > 0) { ctx.fillStyle = `rgba(3,5,11,${Math.min(1, fade)})`; ctx.fillRect(0, 0, W, H); }
    }
  }

  // ---------- Santa's falling high-density ASCII envelope (same fine-cell raster technique as sleigh & star)
  const DROP_T0 = PASS0 + PASS_DUR * 0.48;
  const DROP_DUR = 5.2;
  const DROP_LAND_X = W / 2;
  const DROP_LAND_Y = SH + 340; // 1700 — cleanly below "bé Quỳnh" snow greeting
  const dropPos = { visible: false, landed: false, x: DROP_LAND_X, y: DROP_LAND_Y };
  let dropChimePlayed = false;

  // Pre-rasterize a richly shaded folded cream envelope + crimson wax seal into fine 4x6px ASCII cells
  const ENV_FW = 4.2, ENV_FH = 6.2, ENV_COLS = 46, ENV_ROWS = 22;
  const ENV_CELLS = [];
  {
    const ew = ENV_COLS * 4, eh = ENV_ROWS * 6;
    const hi = mk(ew, eh), hc = hi.getContext('2d');
    const pad = 6, rx = pad, ry = pad, rw = ew - pad * 2, rh = eh - pad * 2;
    // Cream paper body with soft directional shading (lit top-left -> warm bottom-right)
    const bodyG = hc.createLinearGradient(rx, ry, rx + rw, ry + rh);
    bodyG.addColorStop(0, '#fff7e8');
    bodyG.addColorStop(0.55, '#f0e2c8');
    bodyG.addColorStop(1, '#d3be9c');
    hc.fillStyle = bodyG;
    hc.beginPath(); hc.roundRect(rx, ry, rw, rh, 10); hc.fill();
    // Side gussets (warmer shadow tone)
    hc.fillStyle = '#dec9a8';
    hc.beginPath(); hc.moveTo(rx, ry); hc.lineTo(rx + rw * 0.44, ry + rh * 0.52); hc.lineTo(rx, ry + rh); hc.closePath(); hc.fill();
    hc.beginPath(); hc.moveTo(rx + rw, ry); hc.lineTo(rx + rw * 0.56, ry + rh * 0.52); hc.lineTo(rx + rw, ry + rh); hc.closePath(); hc.fill();
    // Bottom fold triangle (brightest cream paper)
    const botG = hc.createLinearGradient(rx, ry + rh * 0.46, rx, ry + rh);
    botG.addColorStop(0, '#fff8eb');
    botG.addColorStop(1, '#e8d8bc');
    hc.fillStyle = botG;
    hc.beginPath(); hc.moveTo(rx, ry + rh); hc.lineTo(rx + rw * 0.5, ry + rh * 0.45); hc.lineTo(rx + rw, ry + rh); hc.closePath(); hc.fill();
    // Crisp fold seam lines
    hc.strokeStyle = '#9a8263'; hc.lineWidth = 3;
    hc.beginPath();
    hc.moveTo(rx, ry + rh); hc.lineTo(rx + rw * 0.5, ry + rh * 0.45); hc.lineTo(rx + rw, ry + rh);
    hc.stroke();
    // Top flap shadow + top flap triangle
    hc.fillStyle = 'rgba(72, 48, 28, 0.34)';
    hc.beginPath(); hc.moveTo(rx, ry + 5); hc.lineTo(rx + rw * 0.5, ry + rh * 0.62); hc.lineTo(rx + rw, ry + 5); hc.closePath(); hc.fill();
    const flapG = hc.createLinearGradient(rx, ry, rx, ry + rh * 0.58);
    flapG.addColorStop(0, '#fff9ee');
    flapG.addColorStop(1, '#e7d5b7');
    hc.fillStyle = flapG;
    hc.beginPath(); hc.moveTo(rx, ry); hc.lineTo(rx + rw, ry); hc.lineTo(rx + rw * 0.5, ry + rh * 0.57); hc.closePath(); hc.fill();
    hc.strokeStyle = '#a88f6e'; hc.lineWidth = 3;
    hc.beginPath(); hc.moveTo(rx, ry); hc.lineTo(rx + rw * 0.5, ry + rh * 0.57); hc.lineTo(rx + rw, ry); hc.stroke();
    // Outer warm gold-cream edge highlight
    hc.strokeStyle = '#fff5dc'; hc.lineWidth = 2.5;
    hc.beginPath(); hc.roundRect(rx + 1, ry + 1, rw - 2, rh - 2, 9); hc.stroke();
    // Embossed crimson wax seal right at the center
    const sx = ew / 2, sy = ry + rh * 0.53, sr0 = 20;
    const sealG = hc.createRadialGradient(sx - 6, sy - 6, 2, sx, sy, sr0);
    sealG.addColorStop(0, '#ff5c5c');
    sealG.addColorStop(0.55, '#d62c32');
    sealG.addColorStop(1, '#85161b');
    hc.fillStyle = sealG;
    hc.beginPath(); hc.arc(sx, sy, sr0, 0, TAU); hc.fill();
    // Bright gold/white star stamp on the wax seal
    hc.fillStyle = '#fff6de';
    hc.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * TAU / 10, rad = k % 2 ? 4.5 : 10.5;
      if (k === 0) hc.moveTo(sx + Math.cos(a) * rad, sy + Math.sin(a) * rad);
      else hc.lineTo(sx + Math.cos(a) * rad, sy + Math.sin(a) * rad);
    }
    hc.closePath(); hc.fill();

    // Downsample to fine ASCII cells mapped through SRAMP (exact sleigh technique)
    const lo = mk(ENV_COLS, ENV_ROWS), lc = lo.getContext('2d', { willReadFrequently: true });
    lc.imageSmoothingQuality = 'high';
    lc.drawImage(hi, 0, 0, ENV_COLS, ENV_ROWS);
    const data = lc.getImageData(0, 0, ENV_COLS, ENV_ROWS).data;
    const ox = -(ENV_COLS * ENV_FW) / 2, oy = -(ENV_ROWS * ENV_FH) / 2;
    for (let j = 0; j < ENV_ROWS; j++) {
      for (let i = 0; i < ENV_COLS; i++) {
        const o = (j * ENV_COLS + i) * 4, a = data[o + 3] / 255;
        if (a < 0.35) continue;
        const r = data[o] / 255, g = data[o + 1] / 255, b = data[o + 2] / 255;
        const lum = 0.3 * r + 0.59 * g + 0.11 * b;
        const isSeal = r > 0.45 && g < 0.32 && b < 0.32;
        const ch = isSeal ? SRAMP[Math.min(8, 5 + ((lum * 5) | 0))] : SRAMP[Math.min(8, ((0.22 + 0.78 * lum) * 9) | 0)];
        const boost = isSeal ? 1.25 : 1.02;
        ENV_CELLS.push(
          ox + i * ENV_FW, oy + j * ENV_FH, ch,
          Math.min(1, r * boost), Math.min(1, g * boost), Math.min(1, b * boost),
          isSeal ? 1 : 0, hash(i, j)
        );
      }
    }
  }

  function dropCoordAt(tt) {
    const [sx0, sy0] = sleighAt(DROP_T0);
    const startX = sx0 + 52, startY = sy0 + 124;
    const p = Math.min(1, Math.max(0, (tt - DROP_T0) / DROP_DUR));
    const easeY = 1 - Math.pow(1 - p, 2.35);
    const easeX = 1 - Math.pow(1 - p, 1.8);
    const swayAmp = (REDUCED_MOTION ? 26 : 135) * Math.sin(p * Math.PI);
    const sway = Math.sin(p * Math.PI * 3.2) * swayAmp;
    const x = startX + (DROP_LAND_X - startX) * easeX + sway;
    const y = startY + (DROP_LAND_Y - startY) * easeY + (p >= 1 && !REDUCED_MOTION ? Math.sin(tt * 2.1) * 5.5 : 0);
    const tilt = p < 1 ? Math.cos(p * Math.PI * 3.2) * (REDUCED_MOTION ? 0.05 : 0.24) * (1 - p * 0.5) : (REDUCED_MOTION ? 0 : Math.sin(tt * 1.4) * 0.03);
    return { p, x, y, tilt };
  }

  function drawDroppedLetter(t) {
    if (t < DROP_T0 || qs.get('sleigh') === 'off') {
      dropPos.visible = false;
      dropPos.landed = false;
      if (asciiLetterHit.dataset.ready === 'true') asciiLetterHit.dataset.ready = 'false';
      return;
    }
    const { p, x, y, tilt } = dropCoordAt(t);
    dropPos.visible = true;
    dropPos.landed = p >= 1;
    dropPos.x = x;
    dropPos.y = y;

    if (!dropChimePlayed && p >= 0.02 && t < DROP_T0 + 0.5) {
      dropChimePlayed = true;
      SFX.chime(false);
    }

    // Soft golden ASCII sparkle ribbon trailing behind the drifting envelope
    if (p < 1) {
      ctx.save();
      ctx.font = `600 11px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let k = 1; k <= 24; k++) {
        const tk = t - k * 0.048;
        if (tk < DROP_T0) break;
        const pt = dropCoordAt(tk);
        const f = (1 - k / 25) * (1 - p * 0.25);
        const jx0 = (hash(k, Math.floor(tk * 18)) - 0.5) * 42;
        const jy0 = (hash(k + 9, Math.floor(tk * 18)) - 0.5) * 24;
        ctx.fillStyle = rgb(f, 0.84 * f, 0.44 * f);
        ctx.fillText(k % 3 === 0 ? '*' : k % 3 === 1 ? '+' : '.', pt.x + jx0, pt.y + jy0);
      }
      ctx.restore();
    }

    const pulse = 0.88 + 0.12 * Math.sin(t * 2.6);
    const scale = 0.56 + 0.44 * Math.min(1, p * 1.25);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Multi-layered additive candle + crimson seal glow (matches tree star & sleigh bloom)
    ctx.globalCompositeOperation = 'lighter';
    const halo = ctx.createRadialGradient(0, 0, 8, 0, 0, 150);
    halo.addColorStop(0, `rgba(255, 214, 132, ${(0.22 * pulse).toFixed(3)})`);
    halo.addColorStop(0.45, `rgba(255, 175, 92, ${(0.09 * pulse).toFixed(3)})`);
    halo.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(-150, -150, 300, 300);
    const sealHalo = ctx.createRadialGradient(0, 4, 2, 0, 4, 48);
    sealHalo.addColorStop(0, `rgba(255, 78, 72, ${(0.34 * pulse).toFixed(3)})`);
    sealHalo.addColorStop(1, 'rgba(255, 60, 54, 0)');
    ctx.fillStyle = sealHalo;
    ctx.fillRect(-48, -44, 96, 96);
    ctx.globalCompositeOperation = 'source-over';

    // Crisp fine-grid ASCII envelope glyphs (6.8px monospace, identical density to Santa's sleigh)
    ctx.font = `600 6.8px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    let lastCol = '';
    for (let i = 0; i < ENV_CELLS.length; i += 8) {
      const h = ENV_CELLS[i + 7];
      const tw = Math.sin(t * 3.1 + h * 50) > 0.985;
      const boost = tw ? 1.32 : (ENV_CELLS[i + 6] ? 0.94 + 0.14 * pulse : 1);
      const col = rgb(
        Math.min(1, ENV_CELLS[i + 3] * boost),
        Math.min(1, ENV_CELLS[i + 4] * boost),
        Math.min(1, ENV_CELLS[i + 5] * boost)
      );
      if (col !== lastCol) { ctx.fillStyle = col; lastCol = col; }
      ctx.fillText(tw ? '*' : chr(ENV_CELLS[i + 2]), ENV_CELLS[i], ENV_CELLS[i + 1]);
    }

    // Subtle orbiting ASCII sparkles around the landed envelope
    if (p >= 0.95) {
      ctx.font = `600 12px ${FONT}`;
      for (let i = 0; i < 6; i++) {
        const tw = Math.max(0, Math.sin(t * 1.9 + i * 2.3)) ** 8;
        if (tw < 0.08) continue;
        const ang = i * (TAU / 6) + 0.35;
        const sx0 = Math.cos(ang) * (108 + 14 * hash(i, 4));
        const sy0 = Math.sin(ang) * (68 + 12 * hash(i, 7));
        ctx.fillStyle = rgb(tw, 0.88 * tw, 0.56 * tw);
        ctx.fillText(tw > 0.5 ? '*' : '+', sx0 - 4, sy0 - 6);
      }
    }
    ctx.restore();

    // Tap cue directly underneath once landed (no bottom pill button)
    if (p >= 0.96) {
      const cueA = Math.min(1, (t - (DROP_T0 + DROP_DUR * 0.96)) / 0.45);
      ctx.save();
      ctx.globalAlpha = cueA;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 26px ${TFONT}`;
      const cuePulse = 0.86 + 0.14 * Math.sin(t * 2.6);
      ctx.fillStyle = `rgba(237, 192, 114, ${cuePulse.toFixed(3)})`;
      ctx.fillText('Chạm vào lá thư ông già Noel gửi', DROP_LAND_X, DROP_LAND_Y + 98);
      ctx.font = `400 19px ${TFONT}`;
      ctx.fillStyle = 'rgba(164, 178, 206, 0.65)';
      ctx.fillText('Kéo ngang xoay cây · Chạm bầu trời thả pháo sáng', DROP_LAND_X, DROP_LAND_Y + 136);
      ctx.restore();
      if (asciiLetterHit.dataset.ready !== 'true') asciiLetterHit.dataset.ready = 'true';
    } else if (asciiLetterHit.dataset.ready === 'true') {
      asciiLetterHit.dataset.ready = 'false';
    }
  }

  // ---------- Authored monochrome 1.65px SVG stamps (replaces all emoji icons)
  const STAMP_SVGS = {
    seal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8v12M4 13h16M12 8c-2.2 0-4-1.3-4-3 0-1.2 1-2 2.2-1.4C11.3 4.2 12 6.2 12 8Zm0 0c2.2 0 4-1.3 4-3 0-1.2-1-2-2.2-1.4C12.7 4.2 12 6.2 12 8Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17a7 7 0 1 1 14 0"/><path d="M4 17h16l-1 3H5l-1-3Z"/><path d="M12 10.5 9.5 14h5L12 10.5Z"/><circle cx="9.2" cy="8.8" r=".7" fill="currentColor"/><circle cx="15" cy="9.2" r=".7" fill="currentColor"/></svg>',
    flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 13v8"/><path d="M12 17c-2.5 0-4-1.2-4-3 2 0 3.4.9 4 2.2"/><path d="M12 15.8c.6-1.3 2-2.2 4-2.2 0 1.8-1.5 3-4 3"/><path d="M12 4.2c1.8 1.4 3 3.2 3 5.2a3 3 0 1 1-6 0c0-2 1.2-3.8 3-5.2Z"/></svg>',
    scarf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="6" rx="2.5"/><path d="M7 11v8M12 11v8M7 17h5M15 11v5a1.5 1.5 0 0 0 3 0v-5"/></svg>',
    meal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4v7a2.5 2.5 0 0 0 5 0V4M8.5 4v16"/><path d="M16 4v16M16 4c2.2 0 3.2 1.8 3.2 4.2S18.2 12 16 12"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9h10l-1.2 11H8.2L7 9Z"/><path d="M6 9h12M13 4l-1.5 5"/><circle cx="10.2" cy="16.8" r=".8" fill="currentColor"/><circle cx="13.5" cy="17.2" r=".8" fill="currentColor"/></svg>',
    lights: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L6 11h4l-3 7h10l-3-7h4L12 3Z"/><path d="M12 18v3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 2.6 5.4 6 .8-4.3 4.2 1 5.9L12 17l-5.3 2.8 1-5.9-4.3-4.2 6-.8L12 3.5Z"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>'
  };

  // ---------- UI wiring: Star Intro, Dock, ASCII Letter Hitbox, 3D Envelope Modal & Stationery Sheet
  const introEl = document.getElementById('intro');
  const dockEl = document.getElementById('dock');
  const asciiLetterHit = document.getElementById('asciiLetterHit');
  const envModalEl = document.getElementById('envModal');
  const envOpenBtn = document.getElementById('envOpenBtn');
  const envSparks = document.getElementById('envSparks');
  const modalBg = document.getElementById('modalBg');
  const sheetEl = document.getElementById('sheet');
  const sheetScroll = document.getElementById('sheetScroll');
  const tabsShell = document.getElementById('tabsShell');
  const toastEl = document.getElementById('toast');

  // Interruptible toast with visibility pause (Sonner principle #4)
  let toastTimer = null, toastRemain = 0, toastStart = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.dataset.open = 'true';
    clearTimeout(toastTimer);
    toastRemain = 1900;
    toastStart = performance.now();
    if (!document.hidden) {
      toastTimer = setTimeout(() => { toastEl.dataset.open = 'false'; }, toastRemain);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (toastEl.dataset.open !== 'true') return;
    if (document.hidden) {
      clearTimeout(toastTimer);
      toastRemain = Math.max(400, toastRemain - (performance.now() - toastStart));
    } else {
      toastStart = performance.now();
      toastTimer = setTimeout(() => { toastEl.dataset.open = 'false'; }, toastRemain);
    }
  });

  // Dev-only break-ui bar (?debug=1 or ?data=...)
  if (qs.get('debug') === '1' || qs.has('data')) {
    const devBar = document.getElementById('devFixtureBar');
    devBar.dataset.show = 'true';
    devBar.querySelectorAll('a').forEach(a => {
      if (a.dataset.mode === DATA_MODE) a.setAttribute('aria-current', 'true');
    });
  }

  // Populate personalized copy defensively (handles long/short/empty fields cleanly)
  document.getElementById('introRecipient').textContent = GIFT_CONFIG.to;
  document.getElementById('envModalRecipient').textContent = GIFT_CONFIG.to;
  document.getElementById('introCopy').textContent = GIFT_CONFIG.introCopy;
  document.getElementById('envLetterTo').textContent = GIFT_CONFIG.letter.to;
  document.getElementById('letterTo').textContent = GIFT_CONFIG.letter.to;
  document.getElementById('letterBody').textContent = GIFT_CONFIG.letter.body;

  const dateEl = document.getElementById('letterDate');
  const fromEl = document.getElementById('letterFrom');
  const signEl = document.getElementById('letterSign');
  dateEl.textContent = GIFT_CONFIG.letter.date || '';
  fromEl.textContent = GIFT_CONFIG.letter.from || '';
  dateEl.style.display = GIFT_CONFIG.letter.date ? '' : 'none';
  fromEl.style.display = GIFT_CONFIG.letter.from ? '' : 'none';
  signEl.style.display = (GIFT_CONFIG.letter.date || GIFT_CONFIG.letter.from) ? '' : 'none';

  const giftList = Array.isArray(GIFT_CONFIG.gifts) ? GIFT_CONFIG.gifts : [];
  const giftCountLabel = giftList.length > 0 ? `Phiếu quà (${giftList.length})` : 'Phiếu quà';
  document.getElementById('tabBtnGifts').textContent = giftCountLabel;
  document.getElementById('tabOverlayGifts').textContent = giftCountLabel;

  // ---------- Gift Showcase Modal wiring (Snow Globe, Flower Bouquet, Scarf Photo, Jollibee Ticket)
  const giftModalBg = document.getElementById('giftModalBg');
  const giftModalEl = document.getElementById('giftModal');
  const giftModalNum = document.getElementById('giftModalNum');
  const giftModalTitle = document.getElementById('giftModalTitle');
  const giftModalStage = document.getElementById('giftModalStage');
  const giftModalDesc = document.getElementById('giftModalDesc');
  let giftModalOpen = false, giftTriggerEl = null, activeGiftVideo = null;

  function openGiftModal(g, idx, trigger = null) {
    if (trigger) giftTriggerEl = trigger;
    if (activeGiftVideo) { activeGiftVideo.pause(); activeGiftVideo = null; }
    giftModalStage.textContent = '';
    giftModalEl.dataset.theme = g.theme || 'paper';
    giftModalNum.textContent = String(idx + 1).padStart(2, '0');
    giftModalTitle.textContent = g.title;
    giftModalDesc.textContent = g.desc || g.sub || '';

    if (g.type === 'media') {
      const frameBox = document.createElement('div');
      frameBox.className = 'gift-media-frame';
      const mountGifFallback = () => {
        frameBox.textContent = '';
        const img = document.createElement('img');
        img.src = g.gif;
        img.alt = g.title;
        frameBox.appendChild(img);
      };
      if (g.video) {
        const vid = document.createElement('video');
        vid.src = g.video;
        vid.autoplay = true;
        vid.loop = true;
        vid.muted = true;
        vid.playsInline = true;
        vid.setAttribute('aria-label', g.title);
        vid.addEventListener('click', () => { if (vid.paused) vid.play().catch(() => {}); else vid.pause(); });
        vid.addEventListener('error', mountGifFallback, { once: true });
        frameBox.appendChild(vid);
        activeGiftVideo = vid;
        vid.play().catch(() => {});
      } else {
        mountGifFallback();
      }
      giftModalStage.appendChild(frameBox);
    } else if (g.type === 'image') {
      const photoBox = document.createElement('div');
      photoBox.className = 'gift-photo-frame';
      const img = document.createElement('img');
      img.src = g.image;
      img.alt = g.alt || g.title;
      photoBox.appendChild(img);
      giftModalStage.appendChild(photoBox);
    } else {
      const ticket = document.createElement('div');
      ticket.className = 'gift-ticket';

      const top = document.createElement('div');
      top.className = 'gift-ticket-top';
      const brand = document.createElement('div');
      brand.className = 'gift-ticket-brand';
      const seal = document.createElement('span');
      seal.className = 'gift-ticket-seal';
      seal.innerHTML = STAMP_SVGS[g.stamp] || STAMP_SVGS.meal;
      const bText = document.createElement('div');
      const bName = document.createElement('div');
      bName.className = 'gift-ticket-name';
      bName.textContent = 'Jollibee';
      const bTag = document.createElement('div');
      bTag.className = 'gift-ticket-tag';
      bTag.textContent = `Phiếu ăn dành cho ${GIFT_CONFIG.to}`;
      bText.append(bName, bTag);
      brand.append(seal, bText);

      const code = document.createElement('span');
      code.className = 'gift-ticket-code';
      code.textContent = g.code || 'NOEL-2026';
      top.append(brand, code);
      ticket.appendChild(top);

      if (Array.isArray(g.items) && g.items.length) {
        const ul = document.createElement('ul');
        ul.className = 'gift-ticket-items';
        g.items.forEach(itemTxt => {
          const li = document.createElement('li');
          li.textContent = itemTxt;
          ul.appendChild(li);
        });
        ticket.appendChild(ul);
      }

      const foot = document.createElement('div');
      foot.className = 'gift-ticket-foot';
      const fNote = document.createElement('span');
      fNote.textContent = `Giáng Sinh ${GIFT_CONFIG.year}`;
      const fSign = document.createElement('span');
      fSign.className = 'gift-ticket-sign';
      fSign.textContent = `— ${GIFT_CONFIG.from}`;
      foot.append(fNote, fSign);
      ticket.appendChild(foot);

      giftModalStage.appendChild(ticket);
    }

    giftModalOpen = true;
    giftModalBg.dataset.open = 'true';
    giftModalEl.dataset.open = 'true';
    giftModalBg.setAttribute('aria-hidden', 'false');
  }

  function closeGiftModal() {
    if (!giftModalOpen) return;
    giftModalOpen = false;
    if (activeGiftVideo) {
      activeGiftVideo.pause();
      activeGiftVideo = null;
    }
    giftModalBg.dataset.open = 'false';
    giftModalEl.dataset.open = 'false';
    giftModalBg.setAttribute('aria-hidden', 'true');
    if (giftTriggerEl && typeof giftTriggerEl.focus === 'function') {
      giftTriggerEl.focus({ preventScroll: true });
    }
  }
  document.getElementById('closeGiftModal').addEventListener('click', closeGiftModal);
  giftModalBg.addEventListener('click', closeGiftModal);

  const giftGrid = document.getElementById('giftGrid');
  if (giftList.length === 0) {
    document.getElementById('giftsIntro').style.display = 'none';
    const empty = document.createElement('div');
    empty.className = 'gifts-empty';
    empty.textContent = 'Món quà lớn nhất nằm trọn trong lá thư tay gửi em bên cạnh.';
    giftGrid.replaceWith(empty);
  } else {
    giftList.forEach((g, idx) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'voucher-row';
      row.dataset.opened = 'false';

      const stamp = document.createElement('span');
      stamp.className = 'v-stamp';
      stamp.innerHTML = STAMP_SVGS.seal;

      const copy = document.createElement('span');
      copy.className = 'v-copy';
      const title = document.createElement('div');
      title.className = 'v-title';
      title.textContent = g.closed;
      const sub = document.createElement('div');
      sub.className = 'v-sub';
      sub.textContent = 'Chạm để bóc tem niêm phong';
      copy.append(title, sub);

      const badge = document.createElement('span');
      badge.className = 'v-badge';
      badge.textContent = 'Mở phiếu';

      row.append(stamp, copy, badge);
      if (qs.get('openall') === '1') {
        row.dataset.opened = 'true';
        stamp.innerHTML = STAMP_SVGS[g.stamp] || STAMP_SVGS.star;
        title.textContent = g.title;
        sub.textContent = g.sub;
        badge.textContent = 'Xem quà';
      }
      row.addEventListener('click', () => {
        if (row.dataset.opened !== 'true') {
          row.dataset.opened = 'true';
          row.dataset.revealing = 'true';
          setTimeout(() => {
            stamp.innerHTML = STAMP_SVGS[g.stamp] || STAMP_SVGS.star;
            title.textContent = g.title;
            sub.textContent = g.sub;
            badge.textContent = 'Xem quà';
            row.dataset.revealing = 'false';
          }, 90);
          SFX.chime(true);
          spawnFirework(240 + (idx % 2) * 600, 320 + (idx % 3) * 140, 36, true);
          setTimeout(() => openGiftModal(g, idx, row), 130);
        } else {
          SFX.chime(false);
          openGiftModal(g, idx, row);
        }
      });
      giftGrid.appendChild(row);
    });
  }

  // Sheet open / close / tab switch (fully interruptible, restores focus)
  let sheetOpen = false, lastTriggerEl = null;
  function selectTab(tabName) {
    tabsShell.dataset.active = tabName;
    document.querySelectorAll('.tabs-base .tab-btn').forEach(b => {
      b.setAttribute('aria-selected', String(b.dataset.tab === tabName));
    });
    document.querySelectorAll('.pane').forEach(p => {
      p.dataset.active = String(p.id === 'pane-' + tabName);
    });
  }
  function openSheet(tabName = 'letter', trigger = null) {
    if (trigger) lastTriggerEl = trigger;
    selectTab(tabName);
    sheetOpen = true;
    sheetEl.dataset.dragging = 'false';
    modalBg.dataset.dragging = 'false';
    sheetEl.style.transform = '';
    modalBg.style.opacity = '';
    modalBg.dataset.open = 'true';
    sheetEl.dataset.open = 'true';
    modalBg.setAttribute('aria-hidden', 'false');
    SFX.chime(false);
  }
  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false;
    sheetEl.dataset.dragging = 'false';
    modalBg.dataset.dragging = 'false';
    sheetEl.style.transform = '';
    modalBg.style.opacity = '';
    /* Immediate pointer-events: none via data-open="false" so clicks behind are never blocked */
    modalBg.dataset.open = 'false';
    sheetEl.dataset.open = 'false';
    modalBg.setAttribute('aria-hidden', 'true');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll('.tabs-base .tab-btn').forEach(b => {
    b.addEventListener('click', () => selectTab(b.dataset.tab));
  });
  document.getElementById('closeModal').addEventListener('click', closeSheet);
  modalBg.addEventListener('click', closeSheet);

  // 1:1 Direct Manipulation Drag-to-Dismiss on Sheet (track phase + velocity/distance release + mid-flight catch)
  let sheetPtrId = null, sheetStartY = 0, sheetBaseY = 0, sheetCurY = 0, sheetSamples = [];
  function startSheetDrag(e) {
    if (sheetPtrId !== null) return;
    if (e.target.closest('button, a')) return;
    sheetPtrId = e.pointerId;
    /* Catch mid-flight current Y offset if grabbed during an active transition */
    const m = new DOMMatrixReadOnly(getComputedStyle(sheetEl).transform);
    sheetBaseY = Number.isFinite(m.m42) && sheetOpen ? Math.max(0, m.m42) : 0;
    sheetStartY = e.clientY;
    sheetCurY = sheetBaseY;
    sheetSamples = [[performance.now(), sheetCurY]];
    sheetEl.dataset.dragging = 'true';
    modalBg.dataset.dragging = 'true';
    sheetEl.setPointerCapture(e.pointerId);
  }
  document.getElementById('sheetHandle').addEventListener('pointerdown', startSheetDrag);
  document.getElementById('sheetHead').addEventListener('pointerdown', startSheetDrag);

  sheetEl.addEventListener('pointermove', e => {
    if (e.pointerId !== sheetPtrId) return;
    const raw = sheetBaseY + (e.clientY - sheetStartY);
    /* Rubber-band resistance when dragging upward past top boundary */
    sheetCurY = raw >= 0 ? raw : -Math.pow(-raw, 0.72) * 0.32;
    sheetEl.style.transform = `translate3d(0, ${sheetCurY.toFixed(1)}px, 0)`;
    const h = Math.max(220, sheetEl.offsetHeight);
    const prog = Math.min(1, Math.max(0, sheetCurY) / h);
    modalBg.style.opacity = String((1 - prog * 0.85).toFixed(3));
    const now = performance.now();
    sheetSamples.push([now, sheetCurY]);
    while (sheetSamples.length > 6 && now - sheetSamples[0][0] > 90) sheetSamples.shift();
  });

  function endSheetDrag(e) {
    if (e.pointerId !== sheetPtrId) return;
    sheetPtrId = null;
    const now = performance.now();
    while (sheetSamples.length > 2 && now - sheetSamples[0][0] > 100) sheetSamples.shift();
    const first = sheetSamples[0];
    const dtMs = Math.max(1, now - (first ? first[0] : now));
    const vy = first ? (sheetCurY - first[1]) / dtMs : 0; // px/ms
    const h = Math.max(220, sheetEl.offsetHeight);
    sheetEl.dataset.dragging = 'false';
    modalBg.dataset.dragging = 'false';
    if (sheetCurY > h * 0.34 || vy > 0.45) {
      closeSheet();
    } else {
      sheetEl.style.transform = '';
      modalBg.style.opacity = '';
    }
  }
  sheetEl.addEventListener('pointerup', endSheetDrag);
  sheetEl.addEventListener('pointercancel', endSheetDrag);

  // Top-right dock controls
  const btnAudio = document.getElementById('btnAudio');
  const iconWaves = document.getElementById('iconAudioWaves');
  const iconMute = document.getElementById('iconAudioMute');
  btnAudio.addEventListener('click', () => {
    SFX.startMusic();
    const isMuted = SFX.toggleMute();
    btnAudio.dataset.swapping = 'true';
    btnAudio.setAttribute('aria-pressed', String(!isMuted));
    setTimeout(() => {
      iconWaves.style.display = isMuted ? 'none' : '';
      iconMute.style.display = isMuted ? '' : 'none';
      btnAudio.dataset.swapping = 'false';
    }, 75);
    showToast(isMuted ? 'Đã tắt nhạc hộp' : 'Đã bật nhạc hộp Giáng Sinh');
  });
  document.getElementById('btnCard').addEventListener('click', e => openEnvelopeModal(e.currentTarget));
  asciiLetterHit.addEventListener('click', e => openEnvelopeModal(e.currentTarget));
  document.getElementById('btnSpark').addEventListener('click', () => {
    spawnFirework(220 + Math.random() * 640, 220 + Math.random() * 480, 48, false);
  });
  document.getElementById('btnReplay').addEventListener('click', () => {
    t = 0; snap = true; autoBurstDone = false; lastTypedCur = -1; lastSleighPass = -1; dropChimePlayed = false;
    playing = true;
    showToast(`Đang vẽ lại cây thông cho ${GIFT_CONFIG.to}`);
  });

  // ---------- Star Intro + Closable 3D Envelope Modal (with X exit) + Unseal -> Sheet
  const EXPORT = qs.get('export') === '1';
  const AUTOPLAY = qs.get('autoplay') === '1' || EXPORT || qs.get('t') !== null;
  let started = AUTOPLAY, envModalOpen = false, envUnsealing = false, envUnsealTimer = null, envTriggerEl = null;
  let t = Math.max(0, +(qs.get('t') || 0)), playing = AUTOPLAY && qs.get('pause') !== '1', prev = performance.now(), snap = true;

  const starStartBtn = document.getElementById('starStartBtn');
  const starSparks = document.getElementById('starSparks');

  // ---------- Shimmering winter snowflakes behind the opening screen
  const introSky = document.getElementById('introSky');
  const skyCtx = introSky ? introSky.getContext('2d') : null;
  let skyW = 0, skyH = 0, skyFlakes = [], skyDust = [], skyLastSec = null;
  let skyHeadBox = null, skyCueBox = null;

  function drawStarGlint(ctx, x, y, arm, r, g, b, alpha, diag = false) {
    if (alpha < 0.03) return;
    const haloR = Math.max(3.5, arm * 0.72);
    const hal = ctx.createRadialGradient(x, y, 0, x, y, haloR);
    hal.addColorStop(0, `rgba(${r},${g},${b},${(alpha * 0.42).toFixed(3)})`);
    hal.addColorStop(0.35, `rgba(${r},${g},${b},${(alpha * 0.14).toFixed(3)})`);
    hal.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = hal;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, TAU);
    ctx.fill();

    const drawSpike = (ang, len, lw, aMul) => {
      const dx = Math.cos(ang) * len;
      const dy = Math.sin(ang) * len;
      const grad = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      grad.addColorStop(0.38, `rgba(${r},${g},${b},${(alpha * aMul * 0.34).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(255,253,248,${Math.min(1, alpha * aMul).toFixed(3)})`);
      grad.addColorStop(0.62, `rgba(${r},${g},${b},${(alpha * aMul * 0.34).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    };

    const lw = arm > 10 ? 1.05 : 0.85;
    drawSpike(0, arm, lw, 0.88);
    drawSpike(Math.PI / 2, arm * 1.12, lw, 0.92);
    if (diag) {
      drawSpike(Math.PI / 4, arm * 0.44, 0.7, 0.42);
      drawSpike(-Math.PI / 4, arm * 0.44, 0.7, 0.42);
    }

    const coreR = Math.min(1.35, Math.max(0.75, arm * 0.1));
    ctx.fillStyle = `rgba(255,254,250,${Math.min(1, alpha * 1.08).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, coreR, 0, TAU);
    ctx.fill();
  }

  // Delicate, sharp ASCII snowflakes (small dainty scale + natural R2 quasirandom distribution)
  const SNOW_RAMP = '.:+*#%@';
  function makeSnowflakeSprite(variant) {
    const S = 72;
    const cx = S / 2, cy = S / 2, R = 27;

    // Step 1: Clean dainty 6-arm crystal silhouette
    const maskCv = mk(S, S);
    const m = maskCv.getContext('2d', { willReadFrequently: true });
    m.save();
    m.translate(cx, cy);
    m.lineCap = 'round';
    m.lineJoin = 'round';
    m.strokeStyle = '#ffffff';
    m.fillStyle = '#ffffff';

    for (let k = 0; k < 6; k++) {
      m.save();
      m.rotate((k * TAU) / 6);
      m.lineWidth = variant === 2 ? 2.6 : 2.4;
      m.beginPath();
      m.moveTo(0, 0);
      m.lineTo(0, -R);
      m.stroke();

      if (variant === 0) {
        m.lineWidth = 2.0;
        for (const [f, bl] of [[0.46, 9.5], [0.74, 7.0]]) {
          const y0 = -R * f;
          m.beginPath();
          m.moveTo(0, y0); m.lineTo(-bl * 0.78, y0 - bl * 0.62);
          m.moveTo(0, y0); m.lineTo(bl * 0.78, y0 - bl * 0.62);
          m.stroke();
        }
      } else if (variant === 1) {
        m.lineWidth = 2.0;
        const y0 = -R * 0.56;
        m.beginPath();
        m.moveTo(0, y0); m.lineTo(-8.5, y0 - 7.0);
        m.moveTo(0, y0); m.lineTo(8.5, y0 - 7.0);
        m.stroke();
      } else {
        m.lineWidth = 1.9;
        const y0 = -R * 0.62;
        m.beginPath();
        m.moveTo(0, y0); m.lineTo(-7.2, y0 - 6.0);
        m.moveTo(0, y0); m.lineTo(7.2, y0 - 6.0);
        m.stroke();
        m.beginPath();
        m.arc(0, -R * 0.96, 2.2, 0, TAU);
        m.fill();
      }
      m.restore();
    }
    m.beginPath();
    m.arc(0, 0, 3.2, 0, TAU);
    m.fill();
    m.restore();

    // Step 2: Crisp fine ASCII rasterization tailored for dainty 12-28px display scale
    const out = mk(S, S);
    const g = out.getContext('2d');
    const glowBuf = mk(S / 2, S / 2);
    const gb = glowBuf.getContext('2d');
    const px = m.getImageData(0, 0, S, S).data;

    const cw = 3.8, ch = 4.8;
    const cols = Math.floor(S / cw), rows = Math.floor(S / ch);
    g.font = `700 6.8px ${FONT}`;
    g.textBaseline = 'top';
    g.textAlign = 'left';

    for (let j = 0; j < rows; j++) {
      const py = j * ch;
      const sy = Math.min(S - 1, Math.floor(py + ch * 0.5));
      for (let i = 0; i < cols; i++) {
        const px0 = i * cw;
        const sx = Math.min(S - 1, Math.floor(px0 + cw * 0.5));
        const a = px[(sy * S + sx) * 4 + 3] / 255;
        if (a < 0.24) continue;

        const dist = Math.hypot((sx - cx) / R, (sy - cy) / R);
        const lum = Math.min(1, 0.42 + 0.58 * a * Math.max(0.25, 1 - dist * 0.55));
        const glyph = SNOW_RAMP[Math.min(SNOW_RAMP.length - 1, (lum * SNOW_RAMP.length) | 0)];
        const rC = Math.min(255, Math.round((0.76 + 0.24 * lum) * 255));
        const gC = Math.min(255, Math.round((0.88 + 0.12 * lum) * 255));
        g.fillStyle = `rgb(${rC},${gC},255)`;
        g.fillText(glyph, px0, py);

        gb.fillStyle = `rgba(${rC},${gC},255,${(0.32 * lum).toFixed(2)})`;
        gb.fillRect(px0 / 2, py / 2, 2.0, 2.4);
      }
    }

    g.globalCompositeOperation = 'lighter';
    g.imageSmoothingEnabled = true;
    g.globalAlpha = 0.72;
    g.drawImage(glowBuf, 0, 0, S, S);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    return out;
  }

  let SNOW_SPRITES_ICE = [0, 1, 2].map(v => makeSnowflakeSprite(v));
  function rebuildSnowSprites() {
    SNOW_SPRITES_ICE = [0, 1, 2].map(v => makeSnowflakeSprite(v));
  }

  function buildIntroSky() {
    if (!introSky || !skyCtx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    skyW = window.innerWidth;
    skyH = window.innerHeight;
    introSky.width = Math.max(1, Math.round(skyW * dpr));
    introSky.height = Math.max(1, Math.round(skyH * dpr));
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    skyHeadBox = introEl.querySelector('.intro-head')?.getBoundingClientRect() || null;
    skyCueBox = introEl.querySelector('.intro-cue')?.getBoundingClientRect() || null;

    const rngSky = makeRng(2026);
    const area = skyW * skyH;
    const isNarrow = skyW < 620;

    // 2D R2 quasirandom sequence (plastic constant): zero clumping, zero diagonal lines, completely organic sky
    const A1 = 0.7548776662, A2 = 0.5698402910;
    const fract = v => v - Math.floor(v);

    // Layer 1: Fine drifting ASCII snow specks (., :, +, *) naturally spread across the sky
    const dustChars = ['.', '.', ':', '+', '*'];
    const dustCount = Math.max(65, Math.min(130, Math.round(area / 8200)));
    skyDust = [];
    for (let i = 0; i < dustCount; i++) {
      const ch = dustChars[(rngSky() * dustChars.length) | 0];
      const u = fract(0.31 + (i + 1) * A1 + (rngSky() - 0.5) * 0.04);
      const v = fract(0.17 + (i + 1) * A2 + (rngSky() - 0.5) * 0.04);
      skyDust.push({
        x: u * skyW,
        y: v * skyH,
        ch,
        fontPx: ch === '.' || ch === ':' ? (8.5 + rngSky() * 2.2) : (8 + rngSky() * 2.2),
        vy: 10 + rngSky() * 14,
        swayAmp: 5 + rngSky() * 9,
        swaySpd: 0.5 + rngSky() * 0.6,
        swayPh: rngSky() * TAU,
        base: 0.26 + rngSky() * 0.46,
        twSpd: 1.35 + rngSky() * 1.25,
        twPh: rngSky() * TAU,
        col: rngSky() < 0.14 ? [255, 236, 192] : [208, 232, 255]
      });
    }

    // Layer 2: Dainty ASCII snowflakes (12-28px) distributed organically across the entire night sky
    const flakeCount = isNarrow ? 18 : Math.max(24, Math.min(38, Math.round(area / 28000)));
    skyFlakes = [];
    for (let i = 0; i < flakeCount; i++) {
      const u = fract(0.13 + (i + 1) * A1 + (rngSky() - 0.5) * 0.05);
      const v = fract(0.47 + (i + 1) * A2 + (rngSky() - 0.5) * 0.05);
      const tier = rngSky();
      const hero = tier > 0.82;
      const size = isNarrow
        ? (hero ? (21 + rngSky() * 5) : tier > 0.4 ? (15 + rngSky() * 5) : (11 + rngSky() * 4))
        : (hero ? (23 + rngSky() * 6) : tier > 0.4 ? (16 + rngSky() * 6) : (12 + rngSky() * 4));
      const variant = hero ? 0 : (i % 3);

      skyFlakes.push({
        x: u * skyW,
        y: v * skyH,
        size,
        hero,
        variant,
        vy: hero ? (20 + rngSky() * 12) : (12 + rngSky() * 12),
        swayAmp: hero ? (10 + rngSky() * 10) : (6 + rngSky() * 8),
        swaySpd: 0.45 + rngSky() * 0.5,
        swayPh: rngSky() * TAU,
        rot: rngSky() * TAU,
        rotSpd: (rngSky() < 0.5 ? -1 : 1) * (0.16 + rngSky() * 0.28),
        base: hero ? (0.68 + rngSky() * 0.26) : (0.42 + rngSky() * 0.34),
        twSpd: 1.45 + rngSky() * 1.15,
        twPh: rngSky() * TAU
      });
    }
    skyLastSec = null;
  }

  function renderIntroSky(tsSec) {
    if (!skyCtx || started || !skyW) return;
    const dt = skyLastSec === null ? 0 : Math.min(0.06, Math.max(0, tsSec - skyLastSec));
    skyLastSec = tsSec;

    skyCtx.clearRect(0, 0, skyW, skyH);
    const cx0 = skyW / 2, cy0 = skyH / 2;
    const minSide = Math.min(skyW, skyH);
    const clearStarR = minSide * 0.24;

    const smoothstep = (e0, e1, v) => {
      const k = Math.max(0, Math.min(1, (v - e0) / Math.max(1e-4, e1 - e0)));
      return k * k * (3 - 2 * k);
    };
    const inQuietBox = (x, y, r, padX = 24, padY = 14) =>
      !!r && x > r.left - padX && x < r.right + padX && y > r.top - padY && y < r.bottom + padY;

    const quietMask = (x, y, isFlake) => {
      const dist = Math.hypot(x - cx0, y - cy0);
      let m = isFlake
        ? (0.06 + 0.94 * smoothstep(clearStarR * 0.72, clearStarR * 1.35, dist))
        : (0.18 + 0.82 * smoothstep(clearStarR * 0.5, clearStarR * 1.15, dist));
      if (inQuietBox(x, y, skyHeadBox) || inQuietBox(x, y, skyCueBox)) m *= isFlake ? 0.1 : 0.2;
      return m;
    };

    // Layer 1: Falling glistening ASCII snow specks
    skyCtx.textAlign = 'center';
    skyCtx.textBaseline = 'middle';
    for (let i = 0; i < skyDust.length; i++) {
      const s = skyDust[i];
      if (dt > 0) {
        s.y += s.vy * dt;
        if (s.y > skyH + 8) s.y = -8;
      }
      const x = (s.x + Math.sin(tsSec * s.swaySpd + s.swayPh) * s.swayAmp + skyW) % skyW;
      const tw = 0.5 + 0.5 * Math.sin(tsSec * s.twSpd + s.twPh);
      const a = s.base * (0.45 + 0.55 * tw) * quietMask(x, s.y, false);
      if (a < 0.04) continue;
      const [r, g, b] = s.col;
      skyCtx.font = `600 ${s.fontPx.toFixed(1)}px ${FONT}`;
      skyCtx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
      skyCtx.fillText(s.ch, x, s.y);
    }

    // Layer 2: Dainty, naturally scattered ASCII snowflakes
    for (let i = 0; i < skyFlakes.length; i++) {
      const f = skyFlakes[i];
      const pad = f.size * 0.75 + 10;
      if (dt > 0) {
        f.y += f.vy * dt;
        f.rot += f.rotSpd * dt;
        if (f.y > skyH + pad) f.y = -pad;
      }
      const x = ((f.x + Math.sin(tsSec * f.swaySpd + f.swayPh) * f.swayAmp) % (skyW + pad * 2) + (skyW + pad * 2)) % (skyW + pad * 2) - pad;
      const m = quietMask(x, f.y, true);
      if (m < 0.04) continue;
      const wave = 0.5 + 0.5 * Math.sin(tsSec * f.twSpd + f.twPh);
      const a = Math.min(0.95, f.base * (0.48 + 0.52 * wave) * m);
      if (a < 0.04) continue;

      const sprite = SNOW_SPRITES_ICE[f.variant];
      const drawSz = f.size * (0.95 + 0.08 * wave);

      skyCtx.save();
      skyCtx.globalAlpha = a;
      skyCtx.translate(x, f.y);
      skyCtx.rotate(f.rot);
      skyCtx.drawImage(sprite, -drawSz / 2, -drawSz / 2, drawSz, drawSz);
      skyCtx.restore();

      if (f.hero && wave > 0.76 && a > 0.35) {
        const glA = ((wave - 0.76) / 0.24) * a * 0.65;
        drawStarGlint(skyCtx, x, f.y, drawSz * 0.4, 220, 240, 255, glA, false);
      }
    }
  }
  function updateIntroSkyBoxes() {
    skyHeadBox = introEl.querySelector('.intro-head')?.getBoundingClientRect() || null;
    skyCueBox = introEl.querySelector('.intro-cue')?.getBoundingClientRect() || null;
  }
  buildIntroSky();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      rebuildSnowSprites();
      if (!started) updateIntroSkyBoxes();
    });
  }
  addEventListener('resize', () => {
    if (!started) {
      buildIntroSky();
      renderIntroSky(performance.now() / 1000);
    }
  });

  // ---------- High-craft 3D Faceted ASCII Star renderer on the opening screen (same shader & ramp as the tree star)
  const starCv = document.getElementById('starCv');
  const sCtx = starCv ? starCv.getContext('2d') : null;
  const SW_ = 440, SH_ = 440, SFW = 4.6, SFH = 6.8;
  const SCOLS_ = Math.floor(SW_ / SFW), SROWS_ = Math.floor(SH_ / SFH), SN_ = SCOLS_ * SROWS_;
  const SDEP_ = new Float32Array(SN_), SCH_ = new Uint16Array(SN_);
  const SR_ = new Float32Array(SN_), SG_ = new Float32Array(SN_), SB_ = new Float32Array(SN_);
  const SG1 = mk(110, 110), sg1 = SG1.getContext('2d');
  const INTRO_STAR_PTS = [];
  {
    const rngS = makeRng(24);
    const ro = 1.0, ri = 0.41, apex = [0, 0, 0.34];
    const vtx = k => {
      const a = Math.PI / 2 + k * TAU / 10, r = k % 2 ? ri : ro;
      return [r * Math.cos(a), r * Math.sin(a), 0];
    };
    for (let k = 0; k < 10; k++) {
      const e1 = vtx(k).map((v, j) => v - apex[j]), e2 = vtx(k + 1).map((v, j) => v - apex[j]);
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      if (n[2] < 0) n.forEach((v, j) => { n[j] = -v; });
      const nl = Math.hypot(...n) || 1;
      n[0] /= nl; n[1] /= nl; n[2] /= nl;
      for (let i = 0; i < 340; i++) {
        let u = rngS(), v = rngS();
        if (u + v > 1) { u = 1 - u; v = 1 - v; }
        INTRO_STAR_PTS.push([
          apex[0] + e1[0] * u + e2[0] * v,
          apex[1] + e1[1] * u + e2[1] * v,
          apex[2] + e1[2] * u + e2[2] * v,
          n[0], n[1], n[2], 0
        ]);
      }
    }
    // 8 animated light rays matching the tree-top star
    for (let j = 0; j < 8; j++) {
      const a = j * TAU / 8, len = j % 2 ? 0.56 : 1.02;
      for (let i = 0; i < 64; i++) {
        const r = 0.72 + len * i / 64;
        INTRO_STAR_PTS.push([r * Math.cos(a), r * Math.sin(a), 0.1, 0, 0, 1, 1 + (j % 4)]);
      }
    }
  }

  function renderIntroStar(tsSec) {
    if (!sCtx || started) return;
    SDEP_.fill(1e9); SCH_.fill(0);
    const sway = (REDUCED_MOTION ? 0.14 : 0.28) * Math.sin(tsSec * 0.62);
    const swc = Math.cos(sway), sws = Math.sin(sway);
    const pulse = 0.94 + 0.06 * Math.sin(tsSec * 1.15);
    const rPulse = 0.5 + 0.5 * Math.sin(tsSec * 0.95);
    const cx0 = SW_ / 2, cy0 = SH_ / 2, sc = 112;

    for (let i = 0; i < INTRO_STAR_PTS.length; i++) {
      const pt = INTRO_STAR_PTS[i];
      let x = pt[0], y = pt[1], z = pt[2], nx = pt[3], ny = pt[4], nz = pt[5];
      const kind = pt[6];
      if (kind === 0) {
        const xr = x * swc + z * sws; z = -x * sws + z * swc; x = xr;
        const nr = nx * swc + nz * sws; nz = -nx * sws + nz * swc; nx = nr;
      }
      const persp = 4.2 / (4.2 - z);
      const col = ((cx0 + x * sc * persp) / SFW) | 0;
      const row = ((cy0 - y * sc * persp) / SFH) | 0;
      if (col < 0 || col >= SCOLS_ || row < 0 || row >= SROWS_) continue;
      const idx = row * SCOLS_ + col;
      if (kind === 0) {
        const d = -z - 1;
        if (d >= SDEP_[idx]) continue;
        const lam = Math.max(0, nx * LX + ny * LY + nz * LZ);
        const spec = Math.max(0, nx * HX + ny * HY + nz * HZ) ** 18;
        const m = Math.min(1, 0.15 + 0.98 * lam);
        SDEP_[idx] = d;
        SCH_[idx] = SRAMP2[Math.min(7, ((0.35 + 0.6 * m + spec) * 8) | 0)];
        SR_[idx] = (0.8 + 0.2 * m + 0.2 * spec) * pulse;
        SG_[idx] = (0.38 + 0.52 * m + 0.3 * spec) * pulse;
        SB_[idx] = (0.06 + 0.4 * m * m + 0.58 * spec) * pulse;
      } else {
        const f = (Math.hypot(x, y) - 0.72) / 1.05;
        const b = Math.max(0, 1 - f / (0.62 + 0.38 * rPulse)) ** 1.45;
        const d = 0.5;
        if (b < 0.08 || d >= SDEP_[idx]) continue;
        SDEP_[idx] = d;
        SCH_[idx] = RAYC[kind - 1];
        SR_[idx] = b; SG_[idx] = 0.85 * b; SB_[idx] = 0.48 * b;
      }
    }

    sCtx.clearRect(0, 0, SW_, SH_);
    sg1.clearRect(0, 0, 110, 110);

    // Warm golden radial halo (identical palette to tree star)
    sCtx.globalCompositeOperation = 'lighter';
    const hal = sCtx.createRadialGradient(cx0, cy0, 6, cx0, cy0, 185);
    hal.addColorStop(0, `rgba(255, 214, 122, ${(0.28 * pulse).toFixed(3)})`);
    hal.addColorStop(0.4, `rgba(255, 180, 82, ${(0.12 * pulse).toFixed(3)})`);
    hal.addColorStop(1, 'rgba(255, 170, 60, 0)');
    sCtx.fillStyle = hal;
    sCtx.fillRect(0, 0, SW_, SH_);
    sCtx.globalCompositeOperation = 'source-over';

    sCtx.font = `600 8px ${FONT}`;
    sCtx.textBaseline = 'top';
    sCtx.textAlign = 'left';
    for (let idx = 0; idx < SN_; idx++) {
      const c = SCH_[idx];
      if (!c) continue;
      const px = (idx % SCOLS_) * SFW, py = ((idx / SCOLS_) | 0) * SFH;
      sCtx.fillStyle = rgb(SR_[idx], SG_[idx], SB_[idx]);
      sCtx.fillText(chr(c), px, py);
      sg1.fillStyle = `rgba(255,${(205 * Math.min(1, SG_[idx] + 0.15)) | 0},95,0.22)`;
      sg1.fillRect(px / 4, py / 4, 1.4, 1.8);
    }

    // Lively shimmering diffraction glints orbiting the hero star
    for (let i = 0; i < 6; i++) {
      const wave = 0.5 + 0.5 * Math.sin(tsSec * (1.1 + 0.24 * (i % 3)) + i * 1.85);
      const a = 0.32 + 0.62 * wave;
      const ang = i * (TAU / 6) + 0.45 + 0.28 * hash(i, 7);
      const r = 122 + 46 * hash(i, 3);
      const sx0 = cx0 + Math.cos(ang) * r, sy0 = cy0 - Math.sin(ang) * r * 0.92;
      const arm = (7.2 + 4.4 * hash(i, 5)) * (0.84 + 0.28 * wave);
      drawStarGlint(sCtx, sx0, sy0, arm, 255, 229, 168, a, i % 3 === 0);
    }

    // Additive bloom pass
    sCtx.globalCompositeOperation = 'lighter';
    sCtx.imageSmoothingEnabled = true;
    sCtx.globalAlpha = 0.72;
    sCtx.drawImage(SG1, 0, 0, SW_, SH_);
    sCtx.globalCompositeOperation = 'source-over';
    sCtx.globalAlpha = 1;
  }

  function burstSparksIn(container, countOverride = null) {
    container.textContent = '';
    const count = countOverride || (REDUCED_MOTION ? 6 : 12);
    const colors = ['#edc072', '#f6efe3', '#d95757', '#ffe2a8'];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'env-spark';
      dot.style.background = colors[i % colors.length];
      container.appendChild(dot);
      const angle = (TAU * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = (REDUCED_MOTION ? 44 : 78) + Math.random() * 52;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 18;
      dot.animate([
        { transform: 'translate(-50%, -50%) scale(0.95)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(0.2)`, opacity: 0 }
      ], {
        duration: REDUCED_MOTION ? 300 : 480,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
        fill: 'forwards'
      });
    }
  }

  function startExperience() {
    if (started) return;
    started = true;
    starStartBtn.dataset.lit = 'true';
    burstSparksIn(starSparks);
    SFX.startMusic();
    SFX.chime(true);
    setTimeout(() => {
      introEl.dataset.open = 'true';
      dockEl.dataset.visible = 'true';
      t = 0; snap = true; playing = true; prev = performance.now();
    }, REDUCED_MOTION ? 120 : 240);
  }
  starStartBtn.addEventListener('click', startExperience);

  function openEnvelopeModal(trigger = null) {
    if (trigger) envTriggerEl = trigger;
    clearTimeout(envUnsealTimer);
    envUnsealTimer = null;
    envUnsealing = false;
    envModalOpen = true;
    envOpenBtn.style.transform = '';
    envOpenBtn.dataset.state = 'idle';
    envModalEl.dataset.unsealing = 'false';
    envModalEl.dataset.open = 'true';
    SFX.chime(false);
  }

  function closeEnvelopeModal(restoreFocus = true) {
    if (!envModalOpen) return;
    clearTimeout(envUnsealTimer);
    envUnsealTimer = null;
    envModalOpen = false;
    envUnsealing = false;
    envOpenBtn.style.transform = '';
    envOpenBtn.dataset.state = 'idle';
    envModalEl.dataset.unsealing = 'false';
    envModalEl.dataset.open = 'false';
    if (restoreFocus && envTriggerEl && typeof envTriggerEl.focus === 'function') {
      envTriggerEl.focus({ preventScroll: true });
    }
  }

  function finishUnsealToSheet() {
    clearTimeout(envUnsealTimer);
    envUnsealTimer = null;
    closeEnvelopeModal(false);
    openSheet('letter', envTriggerEl);
  }

  function unsealEnvelope() {
    if (!envModalOpen) return;
    if (envUnsealing) {
      finishUnsealToSheet();
      return;
    }
    envUnsealing = true;
    envOpenBtn.style.transform = '';
    envOpenBtn.dataset.state = 'opening';
    envModalEl.dataset.unsealing = 'true';
    SFX.chime(true);
    burstSparksIn(envSparks);
    envUnsealTimer = setTimeout(finishUnsealToSheet, REDUCED_MOTION ? 440 : 600);
  }

  document.getElementById('closeEnvModal').addEventListener('click', () => closeEnvelopeModal(true));
  envModalEl.addEventListener('click', e => { if (e.target === envModalEl) closeEnvelopeModal(true); });
  envOpenBtn.addEventListener('click', unsealEnvelope);

  /* Subtle 3D tilt on fine desktop pointer only (skipped on touch & reduced motion) */
  const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
  envOpenBtn.addEventListener('pointermove', e => {
    if (!envModalOpen || envUnsealing || REDUCED_MOTION || !finePointerMQ.matches) return;
    const r = envOpenBtn.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    envOpenBtn.style.transform = `translateY(-4px) rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
  });
  envOpenBtn.addEventListener('pointerleave', () => {
    if (!envUnsealing) envOpenBtn.style.transform = '';
  });

  if (AUTOPLAY) {
    introEl.dataset.open = 'true';
    dockEl.dataset.visible = 'true';
  }
  if (qs.get('envelope') === '1') {
    openEnvelopeModal();
    if (qs.get('unseal') === '1') {
      envOpenBtn.dataset.state = 'opening';
      envModalEl.dataset.unsealing = 'true';
    }
  }
  if (qs.get('sheet') === 'letter' || qs.get('sheet') === 'gifts') {
    openSheet(qs.get('sheet'));
  }
  const giftParam = Number(qs.get('gift'));
  if (giftParam >= 1 && giftParam <= giftList.length) {
    openSheet('gifts');
    openGiftModal(giftList[giftParam - 1], giftParam - 1);
  }

  function tick(now) {
    const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
    if (dt > 0) fpsAvg += (Math.min(60, 1 / dt) - fpsAvg) * 0.05;
    if (playing) {
      t += dt;
      if (qs.get('loop') === '1' && t > LOOP) { t = 0; snap = true; autoBurstDone = false; lastTypedCur = -1; lastSleighPass = -1; dropChimePlayed = false; }
    }
    if (Math.abs(rotVel) > 0.05) {
      rotExtra += rotVel * dt;
      rotVel *= Math.exp(-dt * (REDUCED_MOTION ? 10 : 4.5));
    } else {
      rotVel = 0;
    }
    // slow phone: thin the needles and snow (never in export)
    lodAt += dt; if (lodAt > 2.5) { lodAt = 0; if (fpsAvg < 30 && LOD < 2) LOD++; }
    if (!started) { renderIntroSky(now / 1000); renderIntroStar(now / 1000); }
    frame(t, dt, snap); snap = false;
    requestAnimationFrame(tick);
  }

  // Multi-touch protected 1:1 horizontal tree spin + direct tap on falling/landed ASCII letter or sky fireworks
  let treePtrId = null, dragMoved = 0, lastPX = 0, spinSamples = [];
  function canvasCoords(e) {
    const r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
  }
  cv.addEventListener('pointerdown', e => {
    if (!started || treePtrId !== null) return;
    treePtrId = e.pointerId;
    dragMoved = 0;
    lastPX = e.clientX;
    rotVel = 0;
    spinSamples = [[performance.now(), rotExtra]];
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerId !== treePtrId) return;
    const dx = e.clientX - lastPX;
    lastPX = e.clientX;
    dragMoved += Math.abs(dx);
    rotExtra += dx * 0.45;
    const now = performance.now();
    spinSamples.push([now, rotExtra]);
    while (spinSamples.length > 6 && now - spinSamples[0][0] > 85) spinSamples.shift();
  });
  function endTreeDrag(e, cancelled = false) {
    if (e.pointerId !== treePtrId) return;
    treePtrId = null;
    const now = performance.now();
    while (spinSamples.length > 1 && now - spinSamples[0][0] > 95) spinSamples.shift();
    if (!cancelled && dragMoved < 10) {
      const [cx, cy] = canvasCoords(e);
      if (dropPos.visible && Math.abs(cx - dropPos.x) < 165 && cy > dropPos.y - 90 && cy < dropPos.y + 135) {
        openEnvelopeModal(asciiLetterHit);
        return;
      }
      spawnFirework(cx, Math.min(cy, SH - 40), 42, false);
      return;
    }
    if (!REDUCED_MOTION && spinSamples.length >= 1) {
      const first = spinSamples[0];
      const dtS = (now - first[0]) / 1000;
      rotVel = dtS > 0.008 && dtS < 0.14 ? (rotExtra - first[1]) / dtS : 0;
    }
  }
  cv.addEventListener('pointerup', e => endTreeDrag(e, false));
  cv.addEventListener('pointercancel', e => endTreeDrag(e, true));

  // Keyboard actions: instant response, Esc exits gift modal -> sheet -> envelope modal
  const toggle = () => { playing = !playing; showToast(playing ? 'Tiếp tục' : 'Tạm dừng'); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && giftModalOpen) { e.preventDefault(); closeGiftModal(); return; }
    if (e.key === 'Escape' && sheetOpen) { e.preventDefault(); closeSheet(); return; }
    if (e.key === 'Escape' && envModalOpen) { e.preventDefault(); closeEnvelopeModal(true); return; }
    if (!started && (e.code === 'Space' || e.key === 'Enter')) { e.preventDefault(); startExperience(); return; }
    if (giftModalOpen || sheetOpen || envModalOpen) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    else if (e.key === 'r' || e.key === 'R') { t = 0; snap = true; autoBurstDone = false; lastTypedCur = -1; lastSleighPass = -1; dropChimePlayed = false; playing = true; }
    else if (e.key === 'ArrowRight') { t += 2; snap = true; }
    else if (e.key === 'ArrowLeft') { t = Math.max(0, t - 2); snap = true; }
  });
  window.__tree = { points: N, loop: LOOP, seek: s => { t = s; snap = true; }, frame: () => t,
    ready: false, renderAt: (tt, first) => { fpsAvg = 30; frame(tt, 1 / 30, !!first); } };

  let rafStarted = false;
  const go = () => {
    if (EXPORT) { setTimeout(() => { window.__tree.ready = !!(JIMG || !window.joojhome); }, 300); return; }
    if (rafStarted) return;
    rafStarted = true;
    requestAnimationFrame(now => { prev = now; tick(now); });
  };
  const fontsIn = Promise.all([
    document.fonts.load(`26px ${FONT}`),
    document.fonts.load(`700 26px ${FONT}`),
    document.fonts.load(`500 34px "Be Vietnam Pro"`, 'Vẽ cây thông Noel'),
    document.fonts.load(`700 112px "Be Vietnam Pro"`, 'Giáng Sinh Vui Vẻ'),
    document.fonts.load(`700 122px "Dancing Script"`, 'bé Quỳnh')
  ]);
  if (!started) {
    renderIntroSky(0.4);
    renderIntroStar(0.4);
    go();
  }
  const start = () => { buildGreeting(); if (!started) updateIntroSkyBoxes(); go(); };
  Promise.race([fontsIn, new Promise(r => setTimeout(r, 2500))]).then(start, start);
})();
