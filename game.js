const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let lang = "en", soundOn = true, musicOn = true;
let state = "MENU", currentLevel = 1, totalScore = 0;
let treeProgress = 0, levelTimer = 0, maxLevelTime = 36 * 60, prepCountdown = 0;
let isDecorating = false, shake = 0, lastFrameTime = 0, spawnCooldown = 140;
let playerAction = "IDLE", playerActionTimer = 0, doorOpenTimer = 0, reachY = 0;
let doorVisitor = "postman", catSpot = { dx: 105, dy: -115 }, dogCurrentX = 0;
let hazards = [], particles = [], ornaments = [];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playBeep(freq, type = "sine", dur = 0.12, vol = 0.12) {
  if (!soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
  g.gain.setValueAtTime(vol, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
}

const JINGLE = [
  {f:659.25,d:210},{f:659.25,d:210},{f:659.25,d:420},
  {f:659.25,d:210},{f:659.25,d:210},{f:659.25,d:420},
  {f:659.25,d:210},{f:783.99,d:210},{f:523.25,d:310},{f:587.33,d:120},{f:659.25,d:750},{f:0,d:120},
  {f:698.46,d:210},{f:698.46,d:210},{f:698.46,d:310},{f:698.46,d:120},
  {f:698.46,d:210},{f:659.25,d:210},{f:659.25,d:210},{f:659.25,d:110},{f:659.25,d:110},
  {f:659.25,d:210},{f:587.33,d:210},{f:587.33,d:210},{f:659.25,d:210},{f:587.33,d:420},{f:783.99,d:450},{f:0,d:250}
];
let bgmStep = 0, bgmTimer = null, bgmActive = false;
function stepJingle() {
  if (!bgmActive) return;
  const n = JINGLE[bgmStep % JINGLE.length]; bgmStep++;
  if (n.f && musicOn) {
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime, sec = n.d / 1000;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(n.f, now);
    g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.055, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, now + sec * 0.94);
    o.connect(g); g.connect(audioCtx.destination); o.start(now); o.stop(now + sec);
  }
  bgmTimer = setTimeout(stepJingle, n.d);
}
function startJingle() { if (!bgmActive) { bgmActive = true; stepJingle(); } }

function toggleMusic() {
  musicOn = !musicOn;
  document.getElementById("btn-music").textContent = musicOn ? "🎵 Music" : "🎵 Off";
  if (!musicOn && bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; bgmActive = false; }
  else if (musicOn) startJingle();
}
function toggleSound() {
  soundOn = !soundOn;
  document.getElementById("btn-sound").textContent = soundOn ? "🔊 SFX" : "🔇 SFX";
}
function toggleLang() {
  lang = lang === "en" ? "it" : "en";
  if (state === "MENU") {
    document.getElementById("ov-badge").textContent = lang === "en" ? "HOLIDAY LIVING ROOM CHALLENGE" : "SFIDA SALOTTO DI NATALE";
    document.getElementById("ov-desc").textContent = lang === "en"
      ? "Decorate the Christmas tree before time runs out while stopping the cat, dog, courier, ringing phone & bathroom emergencies!"
      : "Addobba l'albero di Natale prima che scada il tempo fermando il gatto, il cane, il corriere, il telefono e le corse in bagno!";
    document.getElementById("btn-start").textContent = lang === "en" ? "▶ START LEVEL 1" : "▶ INIZIA LIVELLO 1";
  }
}

const TREE_THEMES = [
  { icons: ["🔴", "🟡", "🔵", "🟣"], topper: "⭐" },
  { icons: ["🍬", "🍭", "🍪", "🎀"], topper: "👼" },
  { icons: ["❄️", "💎", "💠", "🔷"], topper: "👑" },
  { icons: ["🍪", "🔔", "🧸", "🕯️"], topper: "🌟" },
  { icons: ["👑", "💎", "✨", "🎁"], topper: "🏆" }
];
function getTheme(lvl) { return TREE_THEMES[(lvl - 1) % TREE_THEMES.length]; }

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; buildOrnaments(); }
window.addEventListener("resize", resizeCanvas);

function buildOrnaments() {
  ornaments = [];
  const th = getTheme(currentLevel);
  const rows = [
    { y: -125, xs: [0] },
    { y: -82,  xs: [-26, 26] },
    { y: -36,  xs: [-48, 0, 48] },
    { y: 12,   xs: [-72, -24, 24, 72] },
    { y: 60,   xs: [-94, -47, 0, 47, 94] },
    { y: 106,  xs: [-108, -54, 54, 108] }
  ];
  let idx = 0;
  rows.forEach(r => {
    r.xs.forEach(ox => {
      idx++;
      ornaments.push({ ox, oy: r.y, icon: th.icons[idx % th.icons.length], threshold: 16.5 + idx * 4.1 });
    });
  });
}
resizeCanvas();
const HAZARD_TYPES = [
  { id: "cat",   penalty: 14 },
  { id: "dog",   penalty: 14 },
  { id: "door",  penalty: 12 },
  { id: "phone", penalty: 10 },
  { id: "pot",   penalty: 13 },
  { id: "baby",  penalty: 12 },
  { id: "washer", penalty: 13 }
];

function startLevel(lvl) {
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
  if (audioCtx.state === "suspended") audioCtx.resume();
  startJingle();
  currentLevel = lvl;
  if (lvl === 1) totalScore = 0;
  treeProgress = 0;
  buildOrnaments();
  maxLevelTime = Math.max(20, 35 - (lvl - 1) * 1.5) * 60;
  levelTimer = maxLevelTime;
  prepCountdown = 180;
  hazards = [];
  playerAction = "IDLE"; playerActionTimer = 0; doorOpenTimer = 0;
  isDecorating = false;
  spawnCooldown = Math.max(52, 145 - (lvl - 1) * 12);
  state = "PLAYING";
  document.getElementById("overlay").style.display = "none";
}

function addFloatText(x, y, text, color) { particles.push({ x, y, text, color, life: 45 }); }

function getSceneCoords() {
  const W = canvas.width, H = canvas.height, cx = W / 2, baseY = H * 0.78;
  const doorX = Math.max(12, Math.min(34, cx - 235));
  const sofaX = Math.max(168, cx - 190);
  const tableX = Math.max(98, cx - 258);
  const kitW = Math.min(175, Math.max(120, W * 0.30));
  const kitX = W - kitW - 12;
  const cabW = (kitW - 56) / 2;
  const stoveCenterX = kitX + cabW + 28;
  const washerX = Math.max(cx + 115, kitX - 34);
  return {
    W, H, cx, baseY,
    door:   { x: doorX + 28, y: baseY - 76, w: 66, h: 156 },
    phone:  { x: tableX, y: baseY - 56, r: 44 },
    pot:    { x: stoveCenterX, y: baseY - 96, r: 48 },
    washer: { x: washerX, y: baseY - 28, r: 46 },
    cat:    { x: cx + catSpot.dx, y: baseY + catSpot.dy, r: 48 },
    dog:    { x: dogCurrentX || (cx + 102), y: baseY - 16, r: 48 },
    baby:   { x: sofaX + 12, y: baseY - 68, r: 46 }
  };
}

let hazardDeck = [];
function spawnHazard() {
  if (hazardDeck.length === 0) {
    hazardDeck = HAZARD_TYPES.slice().sort(() => Math.random() - 0.5);
  }
  const activeIds = hazards.map(h => h.id);
  const blockedIds = doorOpenTimer > 0 ? activeIds.concat(["door"]) : activeIds;
  const idx = hazardDeck.findIndex(t => !blockedIds.includes(t.id));
  if (idx === -1) return;
  const tpl = hazardDeck.splice(idx, 1)[0];

  const sc = getSceneCoords();
  if (tpl.id === "cat") {
    const spots = [
      { dx: 96, dy: -75 },
      { dx: -96, dy: -70 },
      { dx: 68, dy: -195 },
      { dx: -68, dy: -195 },
      { dx: 92, dy: -135 }
    ];
    catSpot = spots[Math.floor(Math.random() * spots.length)];
  } else if (tpl.id === "dog") {
    dogCurrentX = Math.min(sc.W - 35, sc.cx + 215);
  } else if (tpl.id === "door") {
    const vList = ["postman", "granny", "scout"];
    doorVisitor = vList[Math.floor(Math.random() * vList.length)];
  }
  const pos = getSceneCoords()[tpl.id];
  const maxFuse = Math.max(135, 280 - (currentLevel - 1) * 15);
  hazards.push({ ...tpl, x: pos.x, y: pos.y, fuse: maxFuse, maxFuse });
  playHazardSound(tpl.id);
}

function handleTapAt(x, y) {
  if (state !== "PLAYING" || prepCountdown > 0) return;
  const sc = getSceneCoords();
  if (hazards.some(h => h.id === "dog") && dogCurrentX > sc.cx + 96) { dogCurrentX -= 1.3; }

  for (let i = hazards.length - 1; i >= 0; i--) {
    const h = hazards[i];
    let hit = false;
    if (h.id === "door") {
      hit = Math.abs(x - sc.door.x) < 42 && Math.abs(y - sc.door.y) < 84;
    } else {
      const pos = sc[h.id];
      hit = Math.hypot(x - pos.x, y - pos.y) < 54;
    }
    if (hit) {
      hazards.splice(i, 1);
      totalScore += 120 * currentLevel;
      playBeep(784, "sine", 0.12, 0.14);
      if (h.id === "phone") { playerAction = "TALKING"; playerActionTimer = 180; }
      else if (h.id === "door") { playerAction = "POSTMAN"; playerActionTimer = 120; doorOpenTimer = 120; }
      else { playerAction = "SHOO"; playerActionTimer = 40; }
      addFloatText(sc[h.id].x, sc[h.id].y - 30, "+120", "#4ade80");
      return;
    }
  }

  if (Math.abs(x - sc.cx) < 135 && Math.abs(y - (sc.baseY - 165)) < 175) {
    const step = 4.2;
    treeProgress = Math.min(100, treeProgress + step);
    totalScore += 15;
    playerAction = "DECORATING";
    playerActionTimer = 26;
    reachY = Math.max(-180, Math.min(40, y - (sc.baseY - 90)));
    playBeep(523.25 + treeProgress * 3, "sine", 0.06, 0.08);
    if (Math.random() < 0.45) addFloatText(x, y - 20, "✨", "#facc15");
  }
}

canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  isDecorating = true;
  handleTapAt((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height));
});
canvas.addEventListener("pointerup", () => { isDecorating = false; });

function updateGame() {
  if (prepCountdown > 0) {
    if (prepCountdown === 180 || prepCountdown === 120 || prepCountdown === 60) playBeep(523.25, "sine", 0.12, 0.12);
    prepCountdown--;
    if (prepCountdown === 0) playBeep(1046.5, "sine", 0.22, 0.15);
    return;
  }
  if (playerActionTimer > 0) { playerActionTimer--; if (playerActionTimer === 0) playerAction = "IDLE"; }
  if (doorOpenTimer > 0) doorOpenTimer--;
  if (playerAction !== "TALKING") levelTimer--;

  if (levelTimer <= 0) { state = "GAMEOVER"; playBeep(180, "sawtooth", 0.4, 0.15); showEndScreen(false); return; }

  spawnCooldown--;
  if (spawnCooldown <= 0) { spawnHazard(); spawnCooldown = Math.max(52, 150 - (currentLevel - 1) * 12); }

  const sc = getSceneCoords();
  if (hazards.some(h => h.id === "dog") && dogCurrentX > sc.cx + 96) { dogCurrentX -= 1.3; }
  for (let i = hazards.length - 1; i >= 0; i--) {
    const h = hazards[i]; h.fuse--;
    if (h.fuse <= 0) {
      treeProgress = Math.max(0, treeProgress - h.penalty);
      shake = 12; playBeep(165, "sawtooth", 0.25, 0.15);
      addFloatText(sc[h.id].x, sc[h.id].y - 20, `-${h.penalty}% 🎄`, "#f87171");
      hazards.splice(i, 1);
    }
  }
  if (treeProgress >= 99.5) { treeProgress = 100;
    totalScore += 500 + Math.ceil(levelTimer / 60) * 50;
    state = "LEVEL_UP"; playBeep(1046.5, "triangle", 0.35, 0.16); showEndScreen(true);
  }
}
function drawLivingRoomAndTree() {
  const sc = getSceneCoords(), W = sc.W, H = sc.H, cx = sc.cx, baseY = sc.baseY;
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#172033"); grad.addColorStop(0.55, "#1e293b"); grad.addColorStop(1, "#33180b");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#5c2d16"; ctx.fillRect(0, H * 0.76, W, H * 0.24);
  ctx.fillStyle = "#7c3f1d"; ctx.fillRect(0, H * 0.75, W, 12);

  ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.ellipse(cx, baseY + 12, 165, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, baseY + 12, 152, 28, 0, 0, Math.PI * 2); ctx.stroke();



  ctx.fillStyle = "#b91c1c";
  ctx.beginPath(); ctx.moveTo(cx - 34, baseY - 24); ctx.lineTo(cx + 34, baseY - 24); ctx.lineTo(cx + 26, baseY + 10); ctx.lineTo(cx - 26, baseY + 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#facc15"; ctx.fillRect(cx - 36, baseY - 27, 72, 6);

  [
    { yTop: baseY - 135, yBot: baseY - 22,  w: 142, c1: "#14532d", c2: "#166534" },
    { yTop: baseY - 190, yBot: baseY - 82,  w: 120, c1: "#166534", c2: "#15803d" },
    { yTop: baseY - 240, yBot: baseY - 140, w: 96,  c1: "#15803d", c2: "#16a34a" },
    { yTop: baseY - 285, yBot: baseY - 195, w: 72,  c1: "#16a34a", c2: "#22c55e" },
    { yTop: baseY - 325, yBot: baseY - 245, w: 46,  c1: "#15803d", c2: "#22c55e" }
  ].forEach(b => {
    ctx.fillStyle = b.c1;
    ctx.beginPath(); ctx.moveTo(cx, b.yTop); ctx.quadraticCurveTo(cx - b.w * 0.55, (b.yTop + b.yBot) * 0.52, cx - b.w, b.yBot);
    ctx.quadraticCurveTo(cx - b.w * 0.5, b.yBot + 14, cx, b.yBot + 4); ctx.quadraticCurveTo(cx + b.w * 0.5, b.yBot + 14, cx + b.w, b.yBot);
    ctx.quadraticCurveTo(cx + b.w * 0.55, (b.yTop + b.yBot) * 0.52, cx, b.yTop); ctx.fill();
    ctx.fillStyle = b.c2;
    ctx.beginPath(); ctx.moveTo(cx, b.yTop + 6); ctx.quadraticCurveTo(cx - b.w * 0.42, (b.yTop + b.yBot) * 0.5, cx - b.w * 0.78, b.yBot - 3);
    ctx.quadraticCurveTo(cx, b.yBot + 8, cx + b.w * 0.78, b.yBot - 3); ctx.quadraticCurveTo(cx + b.w * 0.42, (b.yTop + b.yBot) * 0.5, cx, b.yTop + 6); ctx.fill();
  });

  const bulbColors = ["#fef08a", "#f87171", "#38bdf8", "#4ade80"], tick = Math.floor(Date.now() / 320);
  [
    { minP: 4,  y1: baseY - 235, y2: baseY - 210, x1: -42,  x2: 46 },
    { minP: 8,  y1: baseY - 180, y2: baseY - 150, x1: -72,  x2: 76 },
    { minP: 12, y1: baseY - 120, y2: baseY - 88,  x1: -98,  x2: 102 },
    { minP: 16, y1: baseY - 62,  y2: baseY - 32,  x1: -120, x2: 122 }
  ].forEach((g, gi) => {
    if (treeProgress >= g.minP) {
      ctx.strokeStyle = "rgba(254, 240, 138, 0.78)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + g.x1, g.y1); ctx.quadraticCurveTo(cx, (g.y1 + g.y2) / 2 + 18, cx + g.x2, g.y2); ctx.stroke();
      for (let step = 0; step <= 6; step++) {
        const t = step / 6;
        ctx.fillStyle = bulbColors[(step + gi + tick) % bulbColors.length];
        ctx.beginPath(); ctx.arc(cx + g.x1 + (g.x2 - g.x1) * t, g.y1 + (g.y2 - g.y1) * t + Math.sin(t * Math.PI) * 10, 4.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  });

  const th = getTheme(currentLevel);
  ornaments.forEach(o => {
    if (treeProgress >= o.threshold) {
      ctx.font = "20px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(o.icon, cx + o.ox, (baseY - 165) + o.oy);
    }
  });
  if (treeProgress >= 95) { ctx.font = "46px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(th.topper, cx, baseY - 332); }

  const doorActive = hazards.some(h => h.id === "door");
  const phoneActive = hazards.some(h => h.id === "phone");
  const babyActive = hazards.some(h => h.id === "baby");
  drawCozyDecorAndSofa(cx, baseY, babyActive);
  const potActive = hazards.some(h => h.id === "pot");
  const washerActive = hazards.some(h => h.id === "washer");
  drawKitchenStoveAndPot(cx, baseY, potActive);
  drawWashingMachine(cx, baseY, washerActive);
  drawLivingRoomDoorAndPerson(cx, baseY, doorActive, phoneActive);
}

function drawHUD() {
  const sc = getSceneCoords(), W = sc.W, H = sc.H, hudW = Math.min(410, W - 16), hudX = W / 2 - hudW / 2;
  ctx.fillStyle = "rgba(15,23,42,0.92)"; ctx.fillRect(hudX, 54, hudW, 82);
  ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.5; ctx.strokeRect(hudX, 54, hudW, 82);
  ctx.font = "bold 13px monospace"; ctx.textAlign = "left"; ctx.fillStyle = "#facc15"; ctx.fillText(`LVL ${currentLevel}`, hudX + 12, 75);
  ctx.textAlign = "center"; ctx.fillStyle = playerAction === "TALKING" ? "#38bdf8" : (levelTimer < 420 ? "#ef4444" : "#f8fafc");
  ctx.fillText(playerAction === "TALKING" ? `⏸ ${Math.ceil(levelTimer / 60)}s` : `⏱ ${Math.ceil(levelTimer / 60)}s`, W / 2, 75);
  ctx.textAlign = "right"; ctx.fillStyle = "#38bdf8"; ctx.fillText(`${totalScore} PT`, hudX + hudW - 12, 75);

  const barW = hudW - 24, barX = hudX + 12;
  ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(barX, 88, barW, 24, 8); ctx.fill();
  ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(barX, 88, barW * (treeProgress / 100), 24, 8); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`🎄 ${Math.floor(treeProgress)}% ${lang === "en" ? "DECORATED (TAP TREE!)" : "ADDOBBATO (TOCCA L'ALBERO!)"}`, W / 2, 100);

  const wig = Math.sin(Date.now() * 0.02) * 6;
  hazards.forEach(h => {
    const ratio = h.fuse / h.maxFuse;
    const pos = sc[h.id];
    if (h.id === "cat") {
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(pos.x + 34 + wig * 0.6, pos.y - 12, 9, 0, Math.PI * 2); ctx.fill();
      drawCartoonCat(pos.x, pos.y, wig);
      ctx.fillStyle = ratio < 0.35 ? "#ef4444" : "#facc15"; ctx.fillRect(pos.x - 24, pos.y + 24, 48 * ratio, 4);
    } else if (h.id === "dog") {
      drawCartoonDog(pos.x, pos.y, wig, sc.cx, sc.baseY);
      ctx.fillStyle = ratio < 0.35 ? "#ef4444" : "#facc15"; ctx.fillRect(pos.x - 24, pos.y + 24, 48 * ratio, 4);
    } else if (h.id === "pot" || h.id === "baby" || h.id === "washer") {
      ctx.fillStyle = ratio < 0.35 ? "#ef4444" : "#facc15"; ctx.fillRect(pos.x - 24, pos.y - 36, 48 * ratio, 4);
    }
  });

  if (prepCountdown > 0) {
    const sec = Math.ceil(prepCountdown / 60);
    ctx.fillStyle = "rgba(15,23,42,0.78)"; ctx.beginPath(); ctx.roundRect(W/2 - 135, H/2 - 70, 270, 130, 18); ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText(lang === "en" ? "TAP TREE & STOP CHAOS!" : "ADDOBBA E FERMA I GUAI!", W/2, H/2 - 34);
    ctx.fillStyle = "#facc15"; ctx.font = "900 60px sans-serif"; ctx.fillText(String(sec), W/2, H/2 + 24);
  }
}

function showEndScreen(cleared) {
  document.getElementById("overlay").style.display = "flex";
  document.getElementById("stats-card").style.display = "block";
  document.getElementById("share-row").style.display = "grid";
  document.getElementById("res-score").textContent = totalScore;
  document.getElementById("res-rank").textContent = cleared ? (lang === "en" ? `🎄 LEVEL ${currentLevel} CLEARED!` : `🎄 LIVELLO ${currentLevel} COMPLETATO!`) : (lang === "en" ? "⏰ TIME'S UP!" : "⏰ TEMPO SCADUTO!");
  document.getElementById("res-detail").textContent = `Tree: ${Math.floor(treeProgress)}% • Level ${currentLevel}`;
  const btn = document.getElementById("btn-start");
  btn.textContent = cleared ? (lang === "en" ? `▶ START LEVEL ${currentLevel + 1}` : `▶ INIZIA LIVELLO ${currentLevel + 1}`) : (lang === "en" ? "🔄 TRY AGAIN" : "🔄 RIPROVA");
  btn.onclick = () => startLevel(cleared ? currentLevel + 1 : 1);
}

function downloadScoreCard() {
  const c = document.getElementById("cardCanvas"), g = c.getContext("2d");
  g.fillStyle = "#0f172a"; g.fillRect(0, 0, 1080, 1080); g.strokeStyle = "#22c55e"; g.lineWidth = 10; g.strokeRect(45, 45, 990, 990);
  g.fillStyle = "#ef4444"; g.font = "bold 40px sans-serif"; g.fillText("🎄 CHRISTMAS TREE CHAOS", 95, 145);
  g.fillStyle = "#22c55e"; g.font = "bold 210px sans-serif"; g.fillText(String(totalScore), 95, 450);
  g.fillStyle = "#facc15"; g.font = "bold 46px sans-serif"; g.fillText(`Level ${currentLevel} • ${Math.floor(treeProgress)}% Tree`, 95, 555);
  const a = document.createElement("a"); a.download = `Tree-Chaos-${totalScore}.png`; a.href = c.toDataURL("image/png"); a.click();
}

function copyShare() {
  const txt = `🎄 I scored ${totalScore} pts (Level ${currentLevel}) in Christmas Tree Chaos! ${window.location.href}`;
  navigator.clipboard.writeText(txt); alert("Copied!");
}

function mainLoop(now) {
  requestAnimationFrame(mainLoop);
  if (!now) now = performance.now();
  if (now - lastFrameTime < 15.5) return;
  lastFrameTime = now;
  ctx.save();
  if (shake > 0) { ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= 0.85; if (shake < 0.5) shake = 0; }
  drawLivingRoomAndTree();
  if (state === "PLAYING") { updateGame(); drawHUD(); }
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]; p.y -= 1.2; p.life--;
    ctx.fillStyle = p.color; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center"; ctx.fillText(p.text, p.x, p.y);
    if (p.life <= 0) particles.splice(i, 1);
  }
  ctx.restore();
}
requestAnimationFrame(mainLoop);
