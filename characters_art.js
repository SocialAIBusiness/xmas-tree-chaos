function drawCartoonCat(x, y, wig) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-16, 12); ctx.quadraticCurveTo(-30, -4 + wig, -22, -16); ctx.stroke();
  ctx.fillStyle = "#fb923c";
  ctx.beginPath(); ctx.ellipse(0, 8, 16, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -8, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-6, -16); ctx.lineTo(-9, -28); ctx.lineTo(1, -20); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, -20); ctx.lineTo(15, -28); ctx.lineTo(14, -15); ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath(); ctx.arc(1, -9, 2, 0, Math.PI * 2); ctx.arc(10, -9, 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(6, -5, 2, 0, Math.PI * 2); ctx.fill();
  const pawLift = Math.abs(wig) * 1.5;
  ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(12, 2); ctx.lineTo(28, -8 - pawLift); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(30, -9 - pawLift, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCartoonDog(x, y, wig, treeX, baseY) {
  ctx.save();
  const reachedTree = x <= treeX + 106;
  if (reachedTree) {
    // Cord is grabbed ONLY once the dog reaches the tree!
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(treeX + 42, baseY - 30);
    ctx.quadraticCurveTo((treeX + x) / 2, y + 18 + wig * 0.6, x - 14, y - 4);
    ctx.stroke();
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc((treeX + x) / 2, y + 12 + wig * 0.3, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(x - 24, y - 1, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.translate(x + wig * 0.4, y);
  const legSwing = Math.sin(Date.now() * 0.025) * 4;
  ctx.fillStyle = "#78350f";
  ctx.fillRect(-8 + legSwing, 14, 5, 10);
  ctx.fillRect(8 - legSwing, 14, 5, 10);
  ctx.strokeStyle = "#92400e"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(18, 6); ctx.lineTo(28, -8 - wig); ctx.stroke();
  ctx.fillStyle = "#b45309";
  ctx.beginPath(); ctx.ellipse(2, 8, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -7, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#78350f";
  ctx.beginPath(); ctx.ellipse(0, -6, 5, 10, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath(); ctx.arc(-12, -9, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-20, -5, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawVisitorFigure(x, y, kind) {
  ctx.save();
  if (kind === "granny") {
    ctx.fillStyle = "#6b21a8"; ctx.beginPath(); ctx.roundRect(x - 13, y - 68, 26, 52, 8); ctx.fill();
    ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(x, y - 62, 14, 0, Math.PI); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(x, y - 80, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(x, y - 84, 12, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(x - 10, y - 88, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.roundRect(x - 18, y - 132, 68, 26, 9); ctx.fill();
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(lang === "en" ? "🧂 SALT?" : "🧂 SALE?", x + 16, y - 119);
  } else if (kind === "scout") {
    ctx.fillStyle = "#78350f"; ctx.fillRect(x - 8, y - 32, 6, 32); ctx.fillRect(x + 2, y - 32, 6, 32);
    ctx.fillStyle = "#15803d"; ctx.beginPath(); ctx.roundRect(x - 12, y - 66, 24, 36, 6); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(x - 8, y - 66); ctx.lineTo(x + 8, y - 66); ctx.lineTo(x, y - 54); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(x, y - 78, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#166534"; ctx.fillRect(x - 15, y - 88, 30, 4); ctx.fillRect(x - 9, y - 95, 18, 8);
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.moveTo(x + 12, y - 54); ctx.lineTo(x + 26, y - 54); ctx.lineTo(x + 24, y - 38); ctx.lineTo(x + 14, y - 38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#facc15"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("🪙", x + 19, y - 46);
  } else {
    ctx.fillStyle = "#1e3a8a"; ctx.fillRect(x - 9, y - 36, 7, 36); ctx.fillRect(x + 2, y - 36, 7, 36);
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.roundRect(x - 13, y - 74, 26, 40, 7); ctx.fill();
    ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(x, y - 87, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1d4ed8"; ctx.fillRect(x - 12, y - 98, 24, 6); ctx.fillRect(x - 6, y - 103, 18, 6);
    ctx.fillStyle = "#d97706"; ctx.fillRect(x + 10, y - 66, 22, 18);
    ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 2; ctx.strokeRect(x + 10, y - 66, 22, 18);
  }
  ctx.restore();
}

function drawLivingRoomDoorAndPerson(cx, baseY, doorRinging, phoneRinging) {
  const W = canvas.width;
  const doorX = Math.max(12, Math.min(34, cx - 235));
  const doorY = baseY - 152, doorW = 56, doorH = 152;
  ctx.fillStyle = "#451a03"; ctx.fillRect(doorX - 4, doorY - 4, doorW + 8, doorH + 4);

  if (doorOpenTimer > 0) {
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(doorX, doorY, doorW, doorH);
    ctx.fillStyle = "#78350f"; ctx.fillRect(doorX - 14, doorY + 4, 14, doorH - 4);
    drawVisitorFigure(doorX + 34, baseY, doorVisitor);
  } else {
    ctx.fillStyle = "#92400e"; ctx.fillRect(doorX, doorY, doorW, doorH);
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 2; ctx.strokeRect(doorX + 7, doorY + 10, doorW - 14, 56);
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(doorX + doorW - 10, doorY + 78, 4, 0, Math.PI * 2); ctx.fill();
  }

  if (doorRinging) {
    const buzz = Math.sin(Date.now() * 0.045) * 4;
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(doorX - 4 + buzz, doorY - 34, 78, 24, 8); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("🔔 DRIIINN!", doorX + 35 + buzz, doorY - 22);
  }

  const kitW = Math.min(175, Math.max(120, W * 0.30));
  const kitX = W - kitW - 12;
  const tableX = Math.max(98, cx - 258), tableY = baseY - 44;
  ctx.fillStyle = "#78350f";
  ctx.fillRect(tableX - 24, tableY, 48, 8);
  ctx.fillRect(tableX - 18, tableY + 8, 6, 36);
  ctx.fillRect(tableX + 12, tableY + 8, 6, 36);
  if (playerAction !== "TALKING") {
    const ringJiggle = phoneRinging ? Math.sin(Date.now() * 0.05) * 5 : 0;
    ctx.font = "28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("☎️", tableX + ringJiggle, tableY - 14);
    if (phoneRinging) {
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(tableX - 34, tableY - 46, 68, 20, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif";
      ctx.fillText("DRIN! DRIN!", tableX, tableY - 36);
    }
  }

  const px = playerAction === "POSTMAN" ? doorX + 86 : cx - 92;
  const py = baseY;
  ctx.save();
  ctx.fillStyle = "#1e3a8a"; ctx.fillRect(px - 10, py - 38, 8, 38); ctx.fillRect(px + 2, py - 38, 8, 38);
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(px - 14, py - 78, 28, 42, 8); ctx.fill();
  ctx.fillStyle = "#22c55e"; ctx.fillRect(px - 14, py - 62, 28, 6);
  ctx.fillStyle = "#fed7aa"; ctx.beginPath(); ctx.arc(px, py - 92, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(px - 13, py - 97); ctx.lineTo(px + 13, py - 97); ctx.lineTo(px + 2, py - 115); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px + 2, py - 116, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(px + 4, py - 93, 2, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 7; ctx.lineCap = "round";
  if (playerAction === "DECORATING") {
    const armTargetY = py - 85 + reachY * 0.45;
    ctx.beginPath(); ctx.moveTo(px + 10, py - 70); ctx.lineTo(px + 48, armTargetY); ctx.stroke();
    ctx.font = "18px sans-serif"; ctx.fillText("✨", px + 54, armTargetY);
  } else if (playerAction === "TALKING") {
    ctx.beginPath(); ctx.moveTo(px + 8, py - 70); ctx.lineTo(px + 16, py - 90); ctx.stroke();
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(px + 13, py - 98, 6, 12);
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.roundRect(px - 24, py - 152, 56, 26, 10); ctx.fill();
    const dotPhase = Math.floor(Date.now() / 220) % 3;
    for (let d = 0; d < 3; d++) {
      ctx.fillStyle = d === dotPhase ? "#dc2626" : "#64748b";
      ctx.beginPath(); ctx.arc(px - 8 + d * 12, py - 139 + (d === dotPhase ? -3 : 0), 3.2, 0, Math.PI * 2); ctx.fill();
    }
  } else if (playerAction === "POSTMAN") {
    ctx.beginPath(); ctx.moveTo(px - 10, py - 68); ctx.lineTo(px - 24, py - 64); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(px + 10, py - 70); ctx.lineTo(px + 20, py - 50); ctx.stroke();
  }
  ctx.restore();
}

function drawKitchenStoveAndPot(cx, baseY, potBoiling) {
  const W = canvas.width;
  const kitW = Math.min(175, Math.max(120, W * 0.30));
  const kitX = W - kitW - 12;
  const counterY = baseY - 82;
  const upperY = baseY - 235;
  ctx.save();
  ctx.fillStyle = "#1e293b"; ctx.fillRect(kitX, upperY + 55, kitW, counterY - (upperY + 55));
  const cabW = (kitW - 56) / 2;
  ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.roundRect(kitX + 4, upperY, cabW, 56, 4); ctx.fill();
  ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.strokeRect(kitX + 7, upperY + 4, cabW - 6, 48);
  const hoodX = kitX + cabW + 8, hoodW = 40;
  ctx.fillStyle = "#64748b"; ctx.fillRect(hoodX + 11, upperY - 12, 18, 34);
  ctx.beginPath(); ctx.moveTo(hoodX + 8, upperY + 22); ctx.lineTo(hoodX + hoodW - 8, upperY + 22); ctx.lineTo(hoodX + hoodW, upperY + 40); ctx.lineTo(hoodX, upperY + 40); ctx.closePath(); ctx.fill();
  const rCabX = hoodX + hoodW + 4;
  ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.roundRect(rCabX, upperY, cabW, 56, 4); ctx.fill();
  ctx.strokeStyle = "#94a3b8"; ctx.strokeRect(rCabX + 3, upperY + 4, cabW - 6, 48);
  ctx.fillStyle = "#94a3b8"; ctx.fillRect(kitX, counterY + 6, kitW, 76);
  ctx.fillStyle = "#d97706"; ctx.fillRect(kitX - 3, counterY, kitW + 6, 7);
  const stoveCenterX = hoodX + hoodW / 2;
  ctx.fillStyle = "#1e293b"; ctx.fillRect(stoveCenterX - 20, counterY + 14, 40, 56);
  ctx.fillStyle = "#0f172a"; ctx.fillRect(stoveCenterX - 24, counterY - 3, 48, 4);

  if (potBoiling) {
    const fl = Math.sin(Date.now() * 0.04) * 3;
    ctx.fillStyle = "#f97316";
    ctx.beginPath(); ctx.moveTo(stoveCenterX - 16, counterY - 3); ctx.lineTo(stoveCenterX - 8, counterY - 14 - fl); ctx.lineTo(stoveCenterX, counterY - 4); ctx.lineTo(stoveCenterX + 8, counterY - 15 + fl); ctx.lineTo(stoveCenterX + 16, counterY - 3); ctx.fill();
  } else {
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(stoveCenterX - 14, counterY - 5, 28, 2.5);
  }

  const shakePot = potBoiling ? Math.sin(Date.now() * 0.05) * 2.5 : 0;
  const px = stoveCenterX + shakePot, py = counterY - 23;
  ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.roundRect(px - 19, py, 38, 20, 4); ctx.fill();
  ctx.fillStyle = "#475569"; ctx.fillRect(px - 24, py + 4, 5, 4); ctx.fillRect(px + 19, py + 4, 5, 4);

  if (potBoiling) {
    const t = Date.now() * 0.008;
    ctx.fillStyle = "#ffffff";
    [{ bx: px - 13, by: py - 3 + Math.sin(t) * 2, r: 5.5 }, { bx: px - 3, by: py - 6 + Math.cos(t * 1.3) * 2, r: 7 }, { bx: px + 7, by: py - 5 + Math.sin(t * 1.1) * 2, r: 6.5 }, { bx: px + 15, by: py - 2 + Math.cos(t) * 2, r: 5 }].forEach(b => { ctx.beginPath(); ctx.arc(b.bx, b.by, b.r, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(px - 17, py - 12 - Math.abs(Math.sin(t) * 4), 34, 3);
  } else {
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(px - 19, py - 3, 38, 3);
  }
  ctx.restore();
}

function drawCozyDecorAndSofa(cx, baseY, babyCrying) {
  const W = canvas.width;
  ctx.save();

  // 1. Lower two-pane window with red & gold curtains
  const winW = Math.min(104, W * 0.24), winH = 88;
  const winX = Math.max(14, cx - 185), winY = Math.max(175, baseY - 265);

  // Night sky & falling snow inside window
  ctx.fillStyle = "#0b132b"; ctx.fillRect(winX, winY, winW, winH);
  ctx.fillStyle = "#fff";
  for (let s = 0; s < 10; s++) {
    ctx.beginPath(); ctx.arc(winX + 8 + ((s * 27) % (winW - 16)), winY + 8 + ((Date.now() * 0.028 + s * 17) % (winH - 16)), 2, 0, Math.PI * 2); ctx.fill();
  }
  // Two-pane window frame & center mullion
  ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 4;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.beginPath();
  ctx.moveTo(winX + winW / 2, winY); ctx.lineTo(winX + winW / 2, winY + winH);
  ctx.moveTo(winX, winY + winH * 0.48); ctx.lineTo(winX + winW, winY + winH * 0.48);
  ctx.stroke();

  // Red & gold curtains at sides
  ctx.fillStyle = "#dc2626";
  ctx.beginPath(); ctx.moveTo(winX - 8, winY - 4); ctx.lineTo(winX + 16, winY - 4);
  ctx.quadraticCurveTo(winX + 5, winY + winH * 0.5, winX + 14, winY + winH + 4);
  ctx.lineTo(winX - 8, winY + winH + 4); ctx.closePath(); ctx.fill();

  ctx.beginPath(); ctx.moveTo(winX + winW + 8, winY - 4); ctx.lineTo(winX + winW - 16, winY - 4);
  ctx.quadraticCurveTo(winX + winW - 5, winY + winH * 0.5, winX + winW - 14, winY + winH + 4);
  ctx.lineTo(winX + winW + 8, winY + winH + 4); ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#facc15"; ctx.fillRect(winX - 12, winY - 8, winW + 24, 4);

  // 2. Two framed holiday paintings lower & spaced apart on the wall
  const frames = [
    { fx: cx + 62,  fy: Math.max(185, baseY - 255), fw: 42, fh: 34, icon: "🦌" },
    { fx: cx + 124, fy: Math.max(192, baseY - 248), fw: 38, fh: 32, icon: "❄️" }
  ];
  frames.forEach(f => {
    if (f.fx + f.fw < W - 155) {
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(f.fx, f.fy, f.fw, f.fh);
      ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3; ctx.strokeRect(f.fx, f.fy, f.fw, f.fh);
      ctx.font = "18px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(f.icon, f.fx + f.fw / 2, f.fy + f.fh / 2 + 1);
    }
  });

  // 3. Cozy Sofa shifted further left away from the tree + Cute Baby
  const sofaX = Math.max(168, cx - 190), sofaY = baseY - 46;
  ctx.fillStyle = "#7f1d1d";
  ctx.beginPath(); ctx.roundRect(sofaX - 42, sofaY - 24, 84, 34, 10); ctx.fill();
  ctx.fillStyle = "#991b1b";
  ctx.beginPath(); ctx.roundRect(sofaX - 46, sofaY, 92, 24, 8); ctx.fill();
  ctx.fillStyle = "#451a03";
  ctx.fillRect(sofaX - 38, sofaY + 24, 6, 12);
  ctx.fillRect(sofaX + 32, sofaY + 24, 6, 12);
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.roundRect(sofaX - 34, sofaY - 12, 18, 16, 5); ctx.fill();

  const bx = sofaX + 12, by = sofaY - 4;
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath(); ctx.roundRect(bx - 10, by - 12, 20, 18, 7); ctx.fill();
  ctx.fillStyle = "#fed7aa";
  ctx.beginPath(); ctx.arc(bx, by - 22, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx, by - 33, 4, 0, Math.PI); ctx.stroke();

  if (babyCrying) {
    const sob = Math.sin(Date.now() * 0.035) * 2;
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(bx, by - 18, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#60a5fa";
    ctx.beginPath(); ctx.arc(bx - 7, by - 20 + Math.abs(sob), 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(bx + 7, by - 20 + Math.abs(sob), 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(bx - 30, by - 58, 60, 20, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(lang === "en" ? "😭 WAAAH!" : "😭 UÈÈÈ!", bx, by - 48);
  } else {
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.arc(bx - 4, by - 23, 1.6, 0, Math.PI * 2); ctx.arc(bx + 4, by - 23, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f472b6";
    ctx.beginPath(); ctx.arc(bx, by - 18, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}


function drawWashingMachine(cx, baseY, washerFoaming) {
  const W = canvas.width;
  const kitW = Math.min(175, Math.max(120, W * 0.30));
  const kitX = W - kitW - 12;
  const wx = Math.max(cx + 115, kitX - 34);
  const wy = baseY - 56;

  ctx.save();
  const shakeW = washerFoaming ? Math.sin(Date.now() * 0.06) * 2.5 : 0;
  // White washing machine body
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath(); ctx.roundRect(wx - 24 + shakeW, wy, 48, 56, 5); ctx.fill();
  ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2; ctx.strokeRect(wx - 24 + shakeW, wy, 48, 56);
  // Top detergent drawer & dial
  ctx.fillStyle = "#cbd5e1"; ctx.fillRect(wx - 20 + shakeW, wy + 5, 18, 7);
  ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(wx + 12 + shakeW, wy + 8, 3.5, 0, Math.PI * 2); ctx.fill();
  // Round glass drum door
  ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(wx + shakeW, wy + 33, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3; ctx.stroke();

  // Soapy suds overflowing out of the drawer & door!
  if (washerFoaming) {
    const t = Date.now() * 0.009;
    ctx.fillStyle = "#ffffff";
    [
      { sx: wx - 16, sy: wy + 8 + Math.sin(t) * 2, r: 7 },
      { sx: wx - 24, sy: wy + 18 + Math.cos(t) * 2, r: 8 },
      { sx: wx - 10, sy: wy + 22 + Math.sin(t * 1.2) * 2, r: 6.5 },
      { sx: wx - 22, sy: wy + 34 + Math.cos(t * 1.1) * 2, r: 7.5 },
      { sx: wx - 14, sy: wy + 48, r: 9 },
      { sx: wx + 4,  sy: wy + 50, r: 8 }
    ].forEach(b => { ctx.beginPath(); ctx.arc(b.sx, b.sy, b.r, 0, Math.PI * 2); ctx.fill(); });
  }
  ctx.restore();
}
