(function () {
  "use strict";

  var RUNTIME_MODE = "web";

  var MONTHS_EN = ["01 JAN", "02 FEB", "03 MAR", "04 APR", "05 MAY", "06 JUN", "07 JUL", "08 AUG", "09 SEP", "10 OCT", "11 NOV", "12 DEC"];
  var MONTHS_ZH = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
  var SEASONS_EN = ["SPRING", "SUMMER", "AUTUMN", "WINTER"];
  var SEASONS_ZH = ["春 · 启程", "夏 · 热烈", "秋 · 收获", "冬 · 治愈"];

  var GRID_THEMES = {
    warm: { bg: "#F8F2E7", cardBg: "#FFFDF9", ink: "#231E1A", sub: "#7A6D60", accent: "#C84B31", cellBg: "#EAE0D0", cellBorder: "#DDD0BD", stampBg: "rgba(35, 30, 26, 0.72)", stampInk: "#FFFDF9", frameLine: "rgba(200, 75, 49, 0.25)" },
    cinema: { bg: "#16161A", cardBg: "#1E1F26", ink: "#F6F3EC", sub: "#9E9B95", accent: "#E3A857", cellBg: "#2A2B34", cellBorder: "#3A3C47", stampBg: "rgba(227, 168, 87, 0.88)", stampInk: "#16161A", frameLine: "rgba(227, 168, 87, 0.3)" },
    journal: { bg: "#F3EFE6", cardBg: "#FCF9F2", ink: "#2E3A32", sub: "#6E7B70", accent: "#4B7F5B", cellBg: "#E3E7DF", cellBorder: "#CDD5C8", stampBg: "rgba(75, 127, 91, 0.84)", stampInk: "#FFFFFF", frameLine: "rgba(75, 127, 91, 0.26)" },
    minimal: { bg: "#FFFFFF", cardBg: "#FFFFFF", ink: "#18181B", sub: "#71717A", accent: "#18181B", cellBg: "#F4F4F5", cellBorder: "#E4E4E7", stampBg: "rgba(24, 24, 27, 0.74)", stampInk: "#FFFFFF", frameLine: "rgba(24, 24, 27, 0.14)" }
  };

  var RECEIPT_THEMES = {
    thermal: { outer: "#E9E3D8", paper: "#FFFEFA", ink: "#1F1D1B", muted: "#6F6962", accent: "#C84B31", dash: "#C7BFB4" },
    kraft: { outer: "#DDD0BD", paper: "#F3E5CE", ink: "#2C2118", muted: "#75604C", accent: "#A33E24", dash: "#BFA98C" },
    blush: { outer: "#EFE0E2", paper: "#FFF7F8", ink: "#352126", muted: "#88666E", accent: "#C94C68", dash: "#DFC0C7" },
    mint: { outer: "#DCE6E0", paper: "#F4FBF7", ink: "#1D3229", muted: "#5B786B", accent: "#2B7A58", dash: "#B8D0C3" }
  };

  var RECEIPT_PRESETS = {
    worker: {
      shop: "2026 年度打工人便利店",
      user: "认真上班的我",
      tags: "按时下班 攒钱 看海",
      wish: "2027 愿望：身体健康 · 准点下班 · 钱包鼓囊",
      items: [
        { name: "续命冰美式 / 奶茶", val: "148 杯" },
        { name: "准时下班的傍晚", val: "86 次" },
        { name: "周末短途出逃", val: "6 趟" },
        { name: "默默扛住的小崩溃", val: "11 回" },
        { name: "被热饭治愈的深夜", val: "54 顿" },
        { name: "今年存下的底气", val: "达标 ✓" }
      ]
    },
    student: {
      shop: "2026 校园时光杂货铺",
      user: "冲刺期末的我",
      tags: "高分过关 图书馆 自由",
      wish: "2027 愿望：逢考必过 · 绩点飙升 · 奔赴热爱",
      items: [
        { name: "图书馆打卡天数", val: "132 天" },
        { name: "期末通宵划重点", val: "9 晚" },
        { name: "写空的中性笔芯", val: "27 支" },
        { name: "操场晚风散步", val: "43 次" },
        { name: "和室友干饭大笑", val: "99+ 顿" },
        { name: "本学期目标绩点", val: "稳住 ✓" }
      ]
    },
    life: {
      shop: "2026 生活收藏家账单",
      user: "热爱日常的我",
      tags: "松弛 拍照 好好吃饭",
      wish: "2027 愿望：多看世界 · 少点内耗 · 平安喜乐",
      items: [
        { name: "亲手做的好吃晚饭", val: "116 顿" },
        { name: "手机里舍不得删的照片", val: "428 张" },
        { name: "完整读完的好书", val: "14 本" },
        { name: "见到的心动日落", val: "22 场" },
        { name: "坚持运动流汗", val: "64 天" },
        { name: "认真爱自己的程度", val: "100%" }
      ]
    }
  };

  var DEMO_SCENES = [
    { top: "#F5D0C5", bot: "#D97E6A", label: "新年烟火", icon: "✦" },
    { top: "#CFE3D5", bot: "#6EA282", label: "初春散步", icon: "❀" },
    { top: "#FBE5B6", bot: "#E4A44A", label: "午后咖啡", icon: "☀" },
    { top: "#C7DDF2", bot: "#618EC4", label: "晴空看海", icon: "〰" },
    { top: "#E9D3EC", bot: "#9A6BA3", label: "晚霞微风", icon: "☾" },
    { top: "#D2ECEA", bot: "#579D98", label: "夏日冰饮", icon: "❖" },
    { top: "#FAD9B4", bot: "#D97642", label: "热烈盛夏", icon: "★" },
    { top: "#D8E5C3", bot: "#7A9C54", label: "山野露营", icon: "▲" },
    { top: "#F2CFAF", bot: "#C26D43", label: "秋日银杏", icon: "🍂" },
    { top: "#D0D7E8", bot: "#5B6E9B", label: "城市夜景", icon: "◆" },
    { top: "#EBD5CA", bot: "#A86D58", label: "热茶烤栗", icon: "●" },
    { top: "#CEDCE8", bot: "#526E8A", label: "冬日初雪", icon: "❄" }
  ];

  var state = {
    mode: "grid",
    layout: 12,
    theme: "warm",
    stamp: "en",
    gridTitle: "2026 · 我的年度十二月",
    gridSub: "把散落的日常，装进这一整年",
    photos: new Array(12).fill(null),
    demoActive: false,
    pickingSlot: 0,
    receiptTheme: "thermal",
    receiptShop: RECEIPT_PRESETS.worker.shop,
    receiptUser: RECEIPT_PRESETS.worker.user,
    receiptTags: RECEIPT_PRESETS.worker.tags,
    receiptWish: RECEIPT_PRESETS.worker.wish,
    receiptItems: RECEIPT_PRESETS.worker.items.map(function (it) { return { name: it.name, val: it.val }; })
  };

  var canvas = document.getElementById("preview-canvas");
  var ctx = canvas.getContext("2d");
  var slotGrid = document.getElementById("slot-grid");
  var photoCountEl = document.getElementById("photo-count");
  var batchInput = document.getElementById("batch-file-input");
  var singleInput = document.getElementById("single-file-input");
  var panelGrid = document.getElementById("panel-grid");
  var panelReceipt = document.getElementById("panel-receipt");
  var tabGrid = document.getElementById("tab-grid");
  var tabReceipt = document.getElementById("tab-receipt");
  var exportTip = document.getElementById("export-tip");
  var receiptEditor = document.getElementById("receipt-items-editor");
  var saveModal = document.getElementById("save-modal");
  var modalImg = document.getElementById("modal-preview-img");
  var modalHint = document.getElementById("modal-hint");
  var toastEl = document.getElementById("toast");

  var toastTimer = null;
  var lastDataUrl = "";

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.add("is-hidden"); }, 2400);
  }

  function roundRectPath(c, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function drawImageCover(c, img, x, y, w, h) {
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.max(w / iw, h / ih);
    var sw = w / scale;
    var sh = h / scale;
    var sx = (iw - sw) / 2;
    var sy = (ih - sh) / 2;
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawDemoArtwork(c, scene, x, y, w, h) {
    var grad = c.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, scene.top);
    grad.addColorStop(1, scene.bot);
    c.fillStyle = grad;
    c.fillRect(x, y, w, h);
    c.save();
    c.fillStyle = "rgba(255,255,255,0.28)";
    c.beginPath();
    c.arc(x + w * 0.72, y + h * 0.28, Math.min(w, h) * 0.16, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.18)";
    c.beginPath();
    c.moveTo(x, y + h);
    c.quadraticCurveTo(x + w * 0.35, y + h * 0.56, x + w * 0.75, y + h * 0.8);
    c.lineTo(x + w, y + h * 0.66);
    c.lineTo(x + w, y + h);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.92)";
    c.font = "700 32px 'PingFang SC', sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(scene.icon, x + w / 2, y + h * 0.44);
    c.font = "700 22px 'PingFang SC', sans-serif";
    c.fillText(scene.label, x + w / 2, y + h * 0.64);
    c.restore();
  }

  function getSlotLabels() {
    if (state.layout === 4) return state.stamp === "zh" ? SEASONS_ZH : SEASONS_EN;
    return state.stamp === "zh" ? MONTHS_ZH : MONTHS_EN;
  }

  function renderGridCanvas() {
    var W = 1080, H = 1440;
    canvas.width = W; canvas.height = H;
    var t = GRID_THEMES[state.theme] || GRID_THEMES.warm;
    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = t.frameLine;
    ctx.lineWidth = 3;
    roundRectPath(ctx, 30, 30, W - 60, H - 60, 28);
    ctx.stroke();

    ctx.save();
    ctx.fillStyle = t.accent;
    roundRectPath(ctx, 68, 66, 178, 42, 21);
    ctx.fill();
    ctx.fillStyle = state.theme === "cinema" ? "#16161A" : "#FFFDF9";
    ctx.font = "700 21px 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("2026 ARCHIVE", 157, 87);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = t.sub;
    ctx.font = "600 21px 'PingFang SC', sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("VOL.2026 / " + state.layout + " FRAMES", W - 68, 87);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = t.ink;
    ctx.font = "800 50px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(state.gridTitle || "2026 · 我的年度十二月", 68, 174);
    ctx.fillStyle = t.sub;
    ctx.font = "500 26px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    ctx.fillText(state.gridSub || "把散落的日常，装进这一整年", 68, 218);
    ctx.restore();

    var cols = state.layout === 4 ? 2 : 3;
    var rows = state.layout === 12 ? 4 : (state.layout === 9 ? 3 : 2);
    var gridX = 68, gridY = 252, gridW = W - 136, gridH = 1054;
    var gap = state.layout === 4 ? 24 : 18;
    var cellW = (gridW - gap * (cols - 1)) / cols;
    var cellH = (gridH - gap * (rows - 1)) / rows;
    var labels = getSlotLabels();

    for (var i = 0; i < state.layout; i++) {
      var col = i % cols;
      var row = Math.floor(i / cols);
      var cx = gridX + col * (cellW + gap);
      var cy = gridY + row * (cellH + gap);

      ctx.save();
      roundRectPath(ctx, cx, cy, cellW, cellH, 16);
      ctx.clip();

      var photo = state.photos[i];
      if (photo) {
        drawImageCover(ctx, photo.img, cx, cy, cellW, cellH);
      } else if (state.demoActive) {
        drawDemoArtwork(ctx, DEMO_SCENES[i % DEMO_SCENES.length], cx, cy, cellW, cellH);
      } else {
        ctx.fillStyle = t.cellBg;
        ctx.fillRect(cx, cy, cellW, cellH);
        ctx.fillStyle = t.sub;
        ctx.font = "700 30px 'PingFang SC', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("+", cx + cellW / 2, cy + cellH / 2 - 14);
        ctx.font = "600 21px 'PingFang SC', sans-serif";
        ctx.fillText(MONTHS_ZH[i] || ("图 " + (i + 1)), cx + cellW / 2, cy + cellH / 2 + 24);
      }

      if (state.stamp !== "none") {
        var tagText = labels[i] || ("0" + (i + 1));
        ctx.font = "700 18px 'PingFang SC', sans-serif";
        var tw = ctx.measureText(tagText).width + 22;
        ctx.fillStyle = t.stampBg;
        roundRectPath(ctx, cx + 12, cy + 12, tw, 32, 16);
        ctx.fill();
        ctx.fillStyle = t.stampInk;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tagText, cx + 12 + tw / 2, cy + 28);
      }
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = t.cellBorder;
      ctx.lineWidth = 2;
      roundRectPath(ctx, cx, cy, cellW, cellH, 16);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = t.frameLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(68, 1344);
    ctx.lineTo(W - 68, 1344);
    ctx.stroke();
    ctx.fillStyle = t.sub;
    ctx.font = "600 22px 'PingFang SC', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("YEAR IN REVIEW · 2026", 68, 1378);
    ctx.textAlign = "right";
    ctx.fillText("KEEP LIVING · KEEP SHINING", W - 68, 1378);
    ctx.restore();
  }

  function wrapLines(c, text, maxW) {
    var chars = String(text || "").split("");
    var lines = [], cur = "";
    for (var i = 0; i < chars.length; i++) {
      var next = cur + chars[i];
      if (c.measureText(next).width > maxW && cur) { lines.push(cur); cur = chars[i]; }
      else { cur = next; }
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [""];
  }

  function drawZigzagEdge(c, x, y, width, teeth, height, isTop) {
    var step = width / teeth;
    c.beginPath();
    if (isTop) {
      c.moveTo(x, y + height);
      for (var i = 0; i < teeth; i++) {
        c.lineTo(x + step * (i + 0.5), y);
        c.lineTo(x + step * (i + 1), y + height);
      }
      c.lineTo(x + width, y + height + 2);
      c.lineTo(x, y + height + 2);
    } else {
      c.moveTo(x, y);
      for (var j = 0; j < teeth; j++) {
        c.lineTo(x + step * (j + 0.5), y + height);
        c.lineTo(x + step * (j + 1), y);
      }
      c.lineTo(x + width, y - 2);
      c.lineTo(x, y - 2);
    }
    c.closePath();
    c.fill();
  }

  function renderReceiptCanvas() {
    var W = 1080, H = 1440;
    canvas.width = W; canvas.height = H;
    var rt = RECEIPT_THEMES[state.receiptTheme] || RECEIPT_THEMES.thermal;
    ctx.fillStyle = rt.outer;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.035)";
    for (var gx = 36; gx < W; gx += 48) {
      for (var gy = 36; gy < H; gy += 48) {
        ctx.beginPath(); ctx.arc(gx, gy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    var px = 110, py = 86, pw = W - 220, ph = H - 172, toothH = 18;
    ctx.save();
    ctx.shadowColor = "rgba(35, 24, 15, 0.16)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = rt.paper;
    ctx.fillRect(px, py + toothH, pw, ph - toothH * 2);
    ctx.restore();

    ctx.fillStyle = rt.paper;
    drawZigzagEdge(ctx, px, py, pw, 28, toothH, true);
    drawZigzagEdge(ctx, px, py + ph - toothH, pw, 28, toothH, false);
    ctx.fillRect(px, py + toothH - 1, pw, ph - toothH * 2 + 2);

    var innerX = px + 60, innerR = px + pw - 60, centerX = W / 2;
    ctx.save();
    ctx.fillStyle = rt.accent;
    ctx.font = "800 22px 'Courier New', monospace";
    ctx.textAlign = "center";
    ctx.fillText("★  NO.2026-1231-001  ★", centerX, py + 76);
    ctx.fillStyle = rt.ink;
    ctx.font = "900 44px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    ctx.fillText(state.receiptShop || "2026 年度生活便利店", centerX, py + 144);
    ctx.fillStyle = rt.muted;
    ctx.font = "600 22px 'Courier New', 'PingFang SC', monospace";
    ctx.fillText("CUSTOMER: " + (state.receiptUser || "努力生活的我") + "   |   DATE: 2026.12.31", centerX, py + 190);

    ctx.strokeStyle = rt.dash; ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(innerX, py + 224); ctx.lineTo(innerR, py + 224); ctx.stroke();
    ctx.setLineDash([]);

    var rawTags = (state.receiptTags || "").trim().split(/\s+/).filter(Boolean).slice(0, 4);
    if (rawTags.length) {
      ctx.font = "700 24px 'PingFang SC', sans-serif";
      var widths = rawTags.map(function (tg) { return ctx.measureText("# " + tg).width + 36; });
      var totalW = widths.reduce(function (a, b) { return a + b; }, 0) + (rawTags.length - 1) * 14;
      var curX = centerX - totalW / 2;
      for (var ti = 0; ti < rawTags.length; ti++) {
        ctx.fillStyle = rt.accent;
        roundRectPath(ctx, curX, py + 248, widths[ti], 46, 23);
        ctx.fill();
        ctx.fillStyle = "#FFFDF9";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("# " + rawTags[ti], curX + widths[ti] / 2, py + 271);
        curX += widths[ti] + 14;
      }
    }

    var tableY = py + 344;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = rt.muted;
    ctx.font = "700 22px 'PingFang SC', monospace";
    ctx.textAlign = "left";
    ctx.fillText("ITEM / 年度事项", innerX, tableY);
    ctx.textAlign = "right";
    ctx.fillText("QTY / 记录", innerR, tableY);

    ctx.strokeStyle = rt.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(innerX, tableY + 16); ctx.lineTo(innerR, tableY + 16); ctx.stroke();

    var items = state.receiptItems.slice(0, 8);
    var rowStep = items.length > 6 ? 68 : 78;
    var rowY = tableY + 72;
    for (var idx = 0; idx < items.length; idx++) {
      var item = items[idx];
      ctx.fillStyle = rt.ink;
      ctx.font = "700 28px 'PingFang SC', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(((idx < 9 ? "0" : "") + (idx + 1) + ". ") + (item.name || "未命名事项"), innerX, rowY);
      ctx.fillStyle = rt.accent;
      ctx.font = "800 28px 'PingFang SC', monospace";
      ctx.textAlign = "right";
      ctx.fillText(item.val || "1 次", innerR, rowY);
      ctx.strokeStyle = rt.dash; ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(innerX, rowY + 20); ctx.lineTo(innerR, rowY + 20); ctx.stroke();
      ctx.setLineDash([]);
      rowY += rowStep;
    }

    var sumY = Math.max(rowY + 22, py + 870);
    ctx.strokeStyle = rt.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(innerX, sumY - 26); ctx.lineTo(innerR, sumY - 26); ctx.stroke();
    ctx.fillStyle = rt.ink; ctx.font = "900 32px 'PingFang SC', sans-serif"; ctx.textAlign = "left";
    ctx.fillText("TOTAL · 2026 结算", innerX, sumY + 20);
    ctx.fillStyle = rt.accent; ctx.textAlign = "right";
    ctx.fillText("满分辛苦费 ✓", innerR, sumY + 20);

    var wishBoxY = sumY + 56;
    ctx.fillStyle = "rgba(0,0,0,0.035)";
    roundRectPath(ctx, innerX, wishBoxY, innerR - innerX, 114, 14);
    ctx.fill();
    ctx.fillStyle = rt.ink; ctx.font = "700 25px 'PingFang SC', sans-serif"; ctx.textAlign = "center";
    var wLines = wrapLines(ctx, state.receiptWish || "2027 愿望：平安顺遂，按时下班", innerR - innerX - 44);
    for (var wl = 0; wl < Math.min(2, wLines.length); wl++) {
      ctx.fillText(wLines[wl], centerX, wishBoxY + 46 + wl * 38);
    }

    var barY = wishBoxY + 144;
    var barPattern = [3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 1, 4, 2, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3, 1, 2, 2, 4, 1, 2, 1, 3];
    var barTotalW = 0;
    for (var b = 0; b < barPattern.length; b++) barTotalW += barPattern[b] * 5 + 4;
    var bx = centerX - barTotalW / 2;
    ctx.fillStyle = rt.ink;
    for (var bp = 0; bp < barPattern.length; bp++) {
      var bw = barPattern[bp] * 5;
      if (bp % 2 === 0) ctx.fillRect(bx, barY, bw, 56);
      bx += bw + 4;
    }
    ctx.fillStyle = rt.muted; ctx.font = "600 19px 'Courier New', monospace"; ctx.textAlign = "center";
    ctx.fillText("THANK YOU FOR LIVING WELL IN 2026 · SEE YOU IN 2027", centerX, barY + 86);
    ctx.restore();
  }

  function render() { if (state.mode === "grid") renderGridCanvas(); else renderReceiptCanvas(); }

  function renderSlotButtons() {
    slotGrid.innerHTML = "";
    var filled = 0;
    for (var i = 0; i < state.layout; i++) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "slot-btn"; btn.setAttribute("data-slot", String(i));
      var p = state.photos[i];
      if (p) {
        filled++; btn.classList.add("has-img");
        var im = document.createElement("img"); im.src = p.url; im.alt = MONTHS_ZH[i] || ("第" + (i + 1) + "张");
        btn.appendChild(im);
      }
      var tag = document.createElement("span"); tag.className = "slot-tag";
      tag.textContent = state.layout === 4 ? SEASONS_ZH[i].slice(0, 1) + "季" : ((i + 1) + "月");
      btn.appendChild(tag); slotGrid.appendChild(btn);
    }
    photoCountEl.textContent = "已选 " + filled + " / " + state.layout + " 张";
  }

  function renderReceiptEditor() {
    receiptEditor.innerHTML = "";
    state.receiptItems.forEach(function (item, idx) {
      var row = document.createElement("div"); row.className = "receipt-item-row";
      var nameInput = document.createElement("input");
      nameInput.type = "text"; nameInput.className = "text-input item-name"; nameInput.maxLength = 18;
      nameInput.value = item.name; nameInput.placeholder = "事项名称";
      nameInput.setAttribute("data-idx", String(idx)); nameInput.setAttribute("data-field", "name");
      var valInput = document.createElement("input");
      valInput.type = "text"; valInput.className = "text-input item-val"; valInput.maxLength = 10;
      valInput.value = item.val; valInput.placeholder = "数量/标签";
      valInput.setAttribute("data-idx", String(idx)); valInput.setAttribute("data-field", "val");
      var delBtn = document.createElement("button");
      delBtn.type = "button"; delBtn.className = "item-del-btn"; delBtn.textContent = "×";
      delBtn.setAttribute("data-del", String(idx));
      row.appendChild(nameInput); row.appendChild(valInput); row.appendChild(delBtn);
      receiptEditor.appendChild(row);
    });
  }

  function loadPhotoFile(file, slotIndex) {
    return new Promise(function (resolve) {
      if (!file || !file.type || file.type.indexOf("image/") !== 0) { resolve(false); return; }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () { state.photos[slotIndex] = { url: ev.target.result, img: img }; resolve(true); };
        img.onerror = function () { resolve(false); };
        img.src = ev.target.result;
      };
      reader.onerror = function () { resolve(false); };
      reader.readAsDataURL(file);
    });
  }

  function setMode(mode) {
    state.mode = mode;
    if (mode === "grid") {
      tabGrid.classList.add("is-active"); tabGrid.setAttribute("aria-selected", "true");
      tabReceipt.classList.remove("is-active"); tabReceipt.setAttribute("aria-selected", "false");
      panelGrid.classList.remove("is-hidden"); panelReceipt.classList.add("is-hidden");
      exportTip.textContent = "导出尺寸 1080×1440（3:4 竖版），发笔记与朋友圈无需裁剪";
    } else {
      tabReceipt.classList.add("is-active"); tabReceipt.setAttribute("aria-selected", "true");
      tabGrid.classList.remove("is-active"); tabGrid.setAttribute("aria-selected", "false");
      panelReceipt.classList.remove("is-hidden"); panelGrid.classList.add("is-hidden");
      exportTip.textContent = "导出高清复古小票长图 1080×1440，支持自定义每条年度记录";
    }
    render();
  }

  function triggerWebSave(dataUrl) {
    try {
      var a = document.createElement("a");
      a.href = dataUrl;
      a.setAttribute("download", state.mode === "grid" ? "2026-annual-grid.png" : "2026-life-receipt.png");
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }

  function saveImageNow() {
    render();
    try { lastDataUrl = canvas.toDataURL("image/png"); } catch (e) { showToast("图片导出失败，请重试"); return; }
    var miniTool = window.xhs && window.xhs.miniTool;
    if (miniTool && typeof miniTool.saveImageToPhotosAlbum === "function") {
      var p = typeof miniTool.writeTempFile === "function"
        ? miniTool.writeTempFile({ data: lastDataUrl }).then(function (r) { return miniTool.saveImageToPhotosAlbum({ filePath: r.filePath }); })
        : miniTool.saveImageToPhotosAlbum({ filePath: lastDataUrl });
      p.then(function () { showToast("已保存到手机相册"); }).catch(function () { openPreviewModal("相册权限未开启时，请截图或重试保存"); });
      return;
    }
    if (RUNTIME_MODE === "web") triggerWebSave(lastDataUrl);
    openPreviewModal("已尝试保存高清图；若手机内置浏览器未自动下载，请长按上方图片保存");
  }

  function openPreviewModal(hintText) { modalImg.src = lastDataUrl; modalHint.textContent = hintText; saveModal.classList.remove("is-hidden"); }
  function closePreviewModal() { saveModal.classList.add("is-hidden"); }

  tabGrid.addEventListener("click", function () { setMode("grid"); });
  tabReceipt.addEventListener("click", function () { setMode("receipt"); });
  document.getElementById("btn-export").addEventListener("click", saveImageNow);
  document.getElementById("btn-modal-action").addEventListener("click", saveImageNow);
  document.getElementById("btn-close-modal").addEventListener("click", closePreviewModal);
  document.getElementById("btn-modal-close-2").addEventListener("click", closePreviewModal);
  saveModal.addEventListener("click", function (e) { if (e.target === saveModal) closePreviewModal(); });

  document.getElementById("btn-demo").addEventListener("click", function () {
    if (state.mode === "grid") {
      state.demoActive = !state.demoActive;
      showToast(state.demoActive ? "已填入示例风景，上传你的照片会自动替换" : "已关闭示例预览");
      render();
    } else {
      var keys = ["worker", "student", "life"];
      applyReceiptPreset(keys[Math.floor(Math.random() * keys.length)]);
      showToast("已切换一组示例小票");
    }
  });

  batchInput.addEventListener("change", function (e) {
    var files = Array.prototype.slice.call(e.target.files || []);
    if (!files.length) return;
    state.demoActive = false;
    var tasks = [], slot = 0;
    for (var i = 0; i < files.length && slot < state.layout; i++) {
      while (slot < state.layout && state.photos[slot]) slot++;
      if (slot >= state.layout) break;
      tasks.push(loadPhotoFile(files[i], slot));
      slot++;
    }
    if (!tasks.length) {
      for (var j = 0; j < Math.min(files.length, state.layout); j++) tasks.push(loadPhotoFile(files[j], j));
    }
    Promise.all(tasks).then(function (results) {
      renderSlotButtons(); render();
      showToast("成功导入 " + results.filter(Boolean).length + " 张照片");
      batchInput.value = "";
    });
  });

  slotGrid.addEventListener("click", function (e) {
    var btn = e.target.closest(".slot-btn");
    if (!btn) return;
    state.pickingSlot = Number(btn.getAttribute("data-slot")) || 0;
    singleInput.click();
  });

  singleInput.addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    loadPhotoFile(file, state.pickingSlot).then(function (ok) {
      if (ok) { renderSlotButtons(); render(); showToast("已更新第 " + (state.pickingSlot + 1) + " 格照片"); }
      singleInput.value = "";
    });
  });

  document.getElementById("btn-clear-photos").addEventListener("click", function () {
    state.photos = new Array(12).fill(null); state.demoActive = false;
    renderSlotButtons(); render(); showToast("已清空全部照片");
  });

  document.getElementById("grid-layout-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill"); if (!pill) return;
    state.layout = Number(pill.getAttribute("data-layout")) || 12;
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (p) { p.classList.remove("is-active"); });
    pill.classList.add("is-active"); renderSlotButtons(); render();
  });

  document.getElementById("grid-theme-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill"); if (!pill) return;
    state.theme = pill.getAttribute("data-theme") || "warm";
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (p) { p.classList.remove("is-active"); });
    pill.classList.add("is-active"); render();
  });

  document.getElementById("stamp-style-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill"); if (!pill) return;
    state.stamp = pill.getAttribute("data-stamp") || "en";
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (p) { p.classList.remove("is-active"); });
    pill.classList.add("is-active"); render();
  });

  document.getElementById("grid-title-input").addEventListener("input", function (e) { state.gridTitle = e.target.value; render(); });
  document.getElementById("grid-sub-input").addEventListener("input", function (e) { state.gridSub = e.target.value; render(); });

  function applyReceiptPreset(key) {
    var p = RECEIPT_PRESETS[key] || RECEIPT_PRESETS.worker;
    state.receiptShop = p.shop; state.receiptUser = p.user; state.receiptTags = p.tags; state.receiptWish = p.wish;
    state.receiptItems = p.items.map(function (it) { return { name: it.name, val: it.val }; });
    document.getElementById("receipt-shop-input").value = p.shop;
    document.getElementById("receipt-user-input").value = p.user;
    document.getElementById("receipt-tags-input").value = p.tags;
    document.getElementById("receipt-wish-input").value = p.wish;
    Array.prototype.forEach.call(document.querySelectorAll("#receipt-preset-pills .pill"), function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-preset") === key);
    });
    renderReceiptEditor(); render();
  }

  document.getElementById("receipt-preset-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill"); if (!pill) return;
    applyReceiptPreset(pill.getAttribute("data-preset"));
  });

  document.getElementById("receipt-theme-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill"); if (!pill) return;
    state.receiptTheme = pill.getAttribute("data-rtheme") || "thermal";
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (p) { p.classList.remove("is-active"); });
    pill.classList.add("is-active"); render();
  });

  document.getElementById("receipt-shop-input").addEventListener("input", function (e) { state.receiptShop = e.target.value; render(); });
  document.getElementById("receipt-user-input").addEventListener("input", function (e) { state.receiptUser = e.target.value; render(); });
  document.getElementById("receipt-tags-input").addEventListener("input", function (e) { state.receiptTags = e.target.value; render(); });
  document.getElementById("receipt-wish-input").addEventListener("input", function (e) { state.receiptWish = e.target.value; render(); });

  receiptEditor.addEventListener("input", function (e) {
    var idx = Number(e.target.getAttribute("data-idx"));
    var field = e.target.getAttribute("data-field");
    if (isNaN(idx) || !field || !state.receiptItems[idx]) return;
    state.receiptItems[idx][field] = e.target.value; render();
  });

  receiptEditor.addEventListener("click", function (e) {
    var del = e.target.getAttribute("data-del"); if (del === null) return;
    if (state.receiptItems.length <= 2) { showToast("至少保留 2 条年度记录"); return; }
    state.receiptItems.splice(Number(del), 1); renderReceiptEditor(); render();
  });

  document.getElementById("btn-add-item").addEventListener("click", function () {
    if (state.receiptItems.length >= 8) { showToast("小票最多展示 8 条记录，排版更清晰"); return; }
    state.receiptItems.push({ name: "新的一年小成就", val: "1 次" }); renderReceiptEditor(); render();
  });

  state.demoActive = true;
  renderSlotButtons();
  renderReceiptEditor();
  render();
})();
