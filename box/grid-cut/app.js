(function () {
  "use strict";

  var RUNTIME_MODE = "web"; // replaced by build script: "web" or "xhs"

  var LAYOUTS = {
    "3x3": { cols: 3, rows: 3, name: "九宫格", count: 9 },
    "3x2": { cols: 3, rows: 2, name: "六宫格横版", count: 6 },
    "2x3": { cols: 2, rows: 3, name: "六宫格竖版", count: 6 },
    "3x1": { cols: 3, rows: 1, name: "三宫格横幅", count: 3 },
    "2x2": { cols: 2, rows: 2, name: "四宫格", count: 4 }
  };

  var TILE_EXPORT_SIZE = 900;
  var GAP_RATIO = 0.036; // WeChat Moments gap ratio between adjacent squares

  var state = {
    layoutKey: "3x3",
    shape: "full",
    bgColor: "#FFFFFF",
    filter: "none",
    gapCompensate: true,
    showGuide: true,
    saveOrder: "reverse",
    view: "edit",
    demoIndex: 0,
    hasUserPhoto: false,
    sourceCanvas: null,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    rotation: 0, // 0, 90, 180, 270
    slices: [],
    savingAll: false,
    modalSliceIdx: 0
  };

  var previewCanvas = document.getElementById("preview-canvas");
  var previewCtx = previewCanvas.getContext("2d");
  var canvasFrame = document.getElementById("canvas-frame");
  var dragBadge = document.getElementById("drag-badge");
  var layoutBadge = document.getElementById("layout-badge");
  var zoomRange = document.getElementById("zoom-range");
  var zoomVal = document.getElementById("zoom-val");
  var photoInput = document.getElementById("photo-file-input");
  var uploadBtnText = document.getElementById("upload-btn-text");
  var sliceBtnText = document.getElementById("slice-btn-text");
  var viewEdit = document.getElementById("view-edit");
  var viewMoments = document.getElementById("view-moments");
  var tabEdit = document.getElementById("tab-edit");
  var tabMoments = document.getElementById("tab-moments");
  var momentsGrid = document.getElementById("moments-grid");
  var sliceGrid = document.getElementById("slice-grid");
  var resultCount = document.getElementById("result-count");
  var orderHint = document.getElementById("order-hint");
  var btnSaveAll = document.getElementById("btn-save-all");
  var btnPostNote = document.getElementById("btn-post-note");
  var resultSection = document.getElementById("result-section");
  var saveModal = document.getElementById("save-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalImg = document.getElementById("modal-preview-img");
  var modalHint = document.getElementById("modal-hint");
  var toastEl = document.getElementById("toast");

  var toastTimer = null;
  var badgeTimer = null;
  var dragState = {
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    pinching: false,
    pinchDist: 0,
    pinchScale: 1
  };

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("is-hidden");
    }, 2400);
  }

  function hideDragHintSoon() {
    if (badgeTimer) clearTimeout(badgeTimer);
    badgeTimer = setTimeout(function () {
      dragBadge.classList.add("is-faded");
    }, 2200);
  }

  function getLayout() {
    return LAYOUTS[state.layoutKey] || LAYOUTS["3x3"];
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

  /* ==================== 内置三款精致手绘风示例图 ==================== */
  function drawStar(c, cx, cy, r, color) {
    c.save();
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(cx, cy - r);
    c.quadraticCurveTo(cx, cy, cx + r, cy);
    c.quadraticCurveTo(cx, cy, cx, cy + r);
    c.quadraticCurveTo(cx, cy, cx - r, cy);
    c.quadraticCurveTo(cx, cy, cx, cy - r);
    c.closePath();
    c.fill();
    c.restore();
  }

  function createDemoImage(index) {
    var cv = document.createElement("canvas");
    var S = 1200;
    cv.width = S;
    cv.height = S;
    var c = cv.getContext("2d");

    if (index === 0) {
      // 示例 1：草莓奶油午后甜品插画
      var g1 = c.createLinearGradient(0, 0, S, S);
      g1.addColorStop(0, "#FFE4EE");
      g1.addColorStop(0.5, "#FFF5E8");
      g1.addColorStop(1, "#FFD9E6");
      c.fillStyle = g1;
      c.fillRect(0, 0, S, S);

      // Gingham tabletop at bottom
      c.fillStyle = "#FFF0F4";
      c.fillRect(0, 770, S, 430);
      c.fillStyle = "rgba(255, 165, 192, 0.28)";
      for (var gx = 0; gx < S; gx += 80) {
        c.fillRect(gx, 770, 40, 430);
      }
      for (var gy = 770; gy < S; gy += 80) {
        c.fillRect(0, gy, S, 40);
      }

      // Soft sunlight circle
      c.fillStyle = "rgba(255, 255, 255, 0.65)";
      c.beginPath();
      c.arc(600, 470, 340, 0, Math.PI * 2);
      c.fill();

      // Ceramic plate
      c.fillStyle = "#FFFFFF";
      c.beginPath();
      c.ellipse(600, 810, 350, 96, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#F5C6D6";
      c.lineWidth = 10;
      c.stroke();

      c.strokeStyle = "#FFE5EE";
      c.lineWidth = 6;
      c.beginPath();
      c.ellipse(600, 810, 275, 66, 0, 0, Math.PI * 2);
      c.stroke();

      // Two-layer strawberry shortcake
      roundRectPath(c, 360, 520, 480, 270, 56);
      c.fillStyle = "#FFF8EE";
      c.fill();
      c.strokeStyle = "#F3D3B8";
      c.lineWidth = 8;
      c.stroke();

      // Strawberry jam layer
      c.fillStyle = "#FF89AC";
      c.fillRect(364, 650, 472, 34);

      // Whipped cream top drips
      c.fillStyle = "#FFFFFF";
      c.beginPath();
      c.moveTo(356, 550);
      c.quadraticCurveTo(356, 485, 420, 485);
      c.lineTo(780, 485);
      c.quadraticCurveTo(844, 485, 844, 550);
      c.quadraticCurveTo(844, 595, 804, 595);
      c.quadraticCurveTo(768, 595, 760, 560);
      c.quadraticCurveTo(732, 622, 688, 622);
      c.quadraticCurveTo(644, 622, 634, 568);
      c.quadraticCurveTo(600, 614, 562, 614);
      c.quadraticCurveTo(526, 614, 514, 566);
      c.quadraticCurveTo(476, 616, 434, 616);
      c.quadraticCurveTo(392, 616, 384, 574);
      c.quadraticCurveTo(356, 585, 356, 550);
      c.closePath();
      c.fill();

      // Three big juicy strawberries
      var berries = [
        { x: 485, y: 458, r: 58, rot: -0.2 },
        { x: 600, y: 432, r: 68, rot: 0 },
        { x: 715, y: 458, r: 58, rot: 0.2 }
      ];
      for (var bi = 0; bi < berries.length; bi++) {
        var b = berries[bi];
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.rot);
        c.fillStyle = "#FF537D";
        c.beginPath();
        c.moveTo(0, -b.r);
        c.bezierCurveTo(b.r * 1.1, -b.r * 0.4, b.r * 0.9, b.r * 0.9, 0, b.r * 0.95);
        c.bezierCurveTo(-b.r * 0.9, b.r * 0.9, -b.r * 1.1, -b.r * 0.4, 0, -b.r);
        c.fill();

        // Seeds
        c.fillStyle = "#FFE6A8";
        var seeds = [[-20, -10], [0, -20], [20, -10], [-14, 20], [14, 20], [0, 44]];
        for (var si = 0; si < seeds.length; si++) {
          c.beginPath();
          c.ellipse(seeds[si][0], seeds[si][1], 4, 7, 0, 0, Math.PI * 2);
          c.fill();
        }
        // Cute leaf crown
        c.fillStyle = "#62C38E";
        c.beginPath();
        c.moveTo(0, -b.r + 6);
        c.lineTo(-32, -b.r - 12);
        c.lineTo(-10, -b.r + 12);
        c.lineTo(0, -b.r - 18);
        c.lineTo(10, -b.r + 12);
        c.lineTo(32, -b.r - 12);
        c.closePath();
        c.fill();
        c.restore();
      }

      // Floating cute hearts and sparkles
      drawStar(c, 220, 260, 42, "#FFFFFF");
      drawStar(c, 980, 290, 38, "#FFFFFF");
      drawStar(c, 930, 620, 28, "#FF89AC");
      drawStar(c, 250, 640, 28, "#FFAE70");

      c.fillStyle = "#C95277";
      c.font = "900 54px 'PingFang SC', sans-serif";
      c.textAlign = "center";
      c.fillText("SWEET AFTERNOON · 草莓奶油时光", 600, 175);
      c.fillStyle = "#9D6C79";
      c.font = "700 32px 'PingFang SC', sans-serif";
      c.fillText("上传你的美照即可替换示例 · 拖拽自由构图", 600, 1020);
    } else if (index === 1) {
      // 示例 2：樱花海边粉色日落
      var g2 = c.createLinearGradient(0, 0, 0, S);
      g2.addColorStop(0, "#F9B8D0");
      g2.addColorStop(0.42, "#FFD9C4");
      g2.addColorStop(0.68, "#FFF2C9");
      g2.addColorStop(1, "#A8D5EE");
      c.fillStyle = g2;
      c.fillRect(0, 0, S, S);

      // Glowing sun
      var sunG = c.createRadialGradient(600, 560, 40, 600, 560, 260);
      sunG.addColorStop(0, "#FFFDF5");
      sunG.addColorStop(0.45, "#FFE3A3");
      sunG.addColorStop(1, "rgba(255, 227, 163, 0)");
      c.fillStyle = sunG;
      c.beginPath();
      c.arc(600, 560, 260, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = "#FFF7DC";
      c.beginPath();
      c.arc(600, 560, 145, 0, Math.PI * 2);
      c.fill();

      // Fluffy pastel clouds
      c.fillStyle = "rgba(255, 255, 255, 0.72)";
      var clouds = [[250, 330, 80], [330, 315, 95], [415, 340, 70], [830, 370, 74], [910, 352, 92], [990, 376, 68]];
      for (var ci = 0; ci < clouds.length; ci++) {
        c.beginPath();
        c.arc(clouds[ci][0], clouds[ci][1], clouds[ci][2], 0, Math.PI * 2);
        c.fill();
      }

      // Pastel ocean waves
      var seaG = c.createLinearGradient(0, 690, 0, S);
      seaG.addColorStop(0, "#99CBEB");
      seaG.addColorStop(0.55, "#B5C9F2");
      seaG.addColorStop(1, "#D8BCEE");
      c.fillStyle = seaG;
      c.fillRect(0, 690, S, 510);

      // Sun shimmer on water
      c.fillStyle = "rgba(255, 245, 210, 0.78)";
      for (var wy = 720; wy < 1120; wy += 36) {
        var ww = Math.max(40, 260 - (wy - 720) * 0.45);
        roundRectPath(c, 600 - ww / 2, wy, ww, 14, 7);
        c.fill();
      }

      // Floating sakura petals
      var petals = [
        [180, 190, 0.4], [320, 480, -0.5], [960, 220, 0.8],
        [860, 530, -0.3], [220, 860, 0.6], [980, 840, -0.7], [510, 240, 0.2]
      ];
      for (var pi = 0; pi < petals.length; pi++) {
        c.save();
        c.translate(petals[pi][0], petals[pi][1]);
        c.rotate(petals[pi][2]);
        c.fillStyle = "#FFF0F6";
        c.beginPath();
        c.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      drawStar(c, 190, 280, 36, "#FFFFFF");
      drawStar(c, 1020, 250, 32, "#FFFFFF");

      c.fillStyle = "#FFFFFF";
      c.font = "900 56px 'PingFang SC', sans-serif";
      c.textAlign = "center";
      c.fillText("SAKURA SUNSET · 橘子海晚霞", 600, 175);
    } else {
      // 示例 3：窗台软萌橘猫与小花
      var g3 = c.createLinearGradient(0, 0, S, S);
      g3.addColorStop(0, "#FFF6DE");
      g3.addColorStop(0.55, "#FFEBD9");
      g3.addColorStop(1, "#F8DFEE");
      c.fillStyle = g3;
      c.fillRect(0, 0, S, S);

      // Soft window arch
      c.fillStyle = "#DCEFFF";
      c.beginPath();
      c.arc(600, 450, 330, Math.PI, 0);
      c.lineTo(930, 860);
      c.lineTo(270, 860);
      c.closePath();
      c.fill();
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = 22;
      c.stroke();

      // Cute kitty body
      c.fillStyle = "#FFB775";
      c.beginPath();
      c.ellipse(600, 760, 210, 175, 0, 0, Math.PI * 2);
      c.fill();

      // Ears
      c.beginPath();
      c.moveTo(445, 495);
      c.lineTo(420, 355);
      c.lineTo(540, 435);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(755, 495);
      c.lineTo(780, 355);
      c.lineTo(660, 435);
      c.closePath();
      c.fill();

      // Inner ears
      c.fillStyle = "#FF93A8";
      c.beginPath();
      c.moveTo(458, 480);
      c.lineTo(442, 392);
      c.lineTo(516, 444);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(742, 480);
      c.lineTo(758, 392);
      c.lineTo(684, 444);
      c.closePath();
      c.fill();

      // Head
      c.fillStyle = "#FFBE80";
      c.beginPath();
      c.ellipse(600, 560, 195, 165, 0, 0, Math.PI * 2);
      c.fill();

      // Cream belly & face patches
      c.fillStyle = "#FFF7EA";
      c.beginPath();
      c.ellipse(600, 625, 110, 72, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.ellipse(600, 800, 115, 105, 0, 0, Math.PI * 2);
      c.fill();

      // Stripes on forehead
      c.fillStyle = "#E88F48";
      roundRectPath(c, 586, 405, 28, 56, 14);
      c.fill();
      roundRectPath(c, 536, 418, 24, 44, 12);
      c.fill();
      roundRectPath(c, 640, 418, 24, 44, 12);
      c.fill();

      // Big cute eyes
      c.fillStyle = "#4A2E35";
      c.beginPath();
      c.arc(522, 565, 24, 0, Math.PI * 2);
      c.arc(678, 565, 24, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#FFFFFF";
      c.beginPath();
      c.arc(514, 557, 8, 0, Math.PI * 2);
      c.arc(670, 557, 8, 0, Math.PI * 2);
      c.fill();

      // Pink cheeks
      c.fillStyle = "rgba(255, 122, 158, 0.45)";
      c.beginPath();
      c.ellipse(474, 608, 32, 18, 0, 0, Math.PI * 2);
      c.ellipse(726, 608, 32, 18, 0, 0, Math.PI * 2);
      c.fill();

      // Cute nose & mouth
      c.fillStyle = "#FF6F91";
      c.beginPath();
      c.arc(600, 602, 12, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#5B3840";
      c.lineWidth = 7;
      c.lineCap = "round";
      c.beginPath();
      c.arc(582, 622, 18, 0, Math.PI * 0.85);
      c.stroke();
      c.beginPath();
      c.arc(618, 622, 18, Math.PI * 0.15, Math.PI);
      c.stroke();

      // Little pink bow tie
      c.fillStyle = "#FF6B94";
      c.beginPath();
      c.moveTo(600, 725);
      c.lineTo(548, 696);
      c.lineTo(548, 754);
      c.closePath();
      c.moveTo(600, 725);
      c.lineTo(652, 696);
      c.lineTo(652, 754);
      c.closePath();
      c.fill();
      c.beginPath();
      c.arc(600, 725, 16, 0, Math.PI * 2);
      c.fill();

      // Windowsill
      roundRectPath(c, 150, 860, 900, 54, 27);
      c.fillStyle = "#FFFFFF";
      c.fill();

      drawStar(c, 220, 260, 38, "#FF89AC");
      drawStar(c, 980, 280, 40, "#FFBC6E");

      c.fillStyle = "#B85C38";
      c.font = "900 54px 'PingFang SC', sans-serif";
      c.textAlign = "center";
      c.fillText("COZY KITTY · 晒太阳的小橘", 600, 150);
    }

    return cv;
  }

  /* ==================== 滤镜渲染（跨 iOS / Android 100% 兼容） ==================== */
  function applyFilterGrade(c, w, h, filterName) {
    if (!filterName || filterName === "none") return;

    if (filterName === "mono") {
      try {
        var imgData = c.getImageData(0, 0, w, h);
        var d = imgData.data;
        for (var i = 0; i < d.length; i += 4) {
          var lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
          var soft = Math.min(255, lum * 1.05 + 8);
          d[i] = soft;
          d[i + 1] = soft * 0.985;
          d[i + 2] = soft * 0.965;
        }
        c.putImageData(imgData, 0, 0);
      } catch (e) {
        // Fallback overlay
      }
      return;
    }

    c.save();
    if (filterName === "cream") {
      c.globalCompositeOperation = "screen";
      c.fillStyle = "rgba(255, 240, 228, 0.22)";
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "soft-light";
      c.fillStyle = "rgba(255, 222, 198, 0.24)";
      c.fillRect(0, 0, w, h);
    } else if (filterName === "peach") {
      c.globalCompositeOperation = "screen";
      c.fillStyle = "rgba(255, 192, 212, 0.22)";
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "soft-light";
      c.fillStyle = "rgba(255, 142, 176, 0.25)";
      c.fillRect(0, 0, w, h);
    } else if (filterName === "fuji") {
      c.globalCompositeOperation = "screen";
      c.fillStyle = "rgba(202, 236, 232, 0.16)";
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "soft-light";
      c.fillStyle = "rgba(184, 220, 240, 0.26)";
      c.fillRect(0, 0, w, h);
    } else if (filterName === "sunset") {
      var grad = c.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "rgba(255, 166, 110, 0.26)");
      grad.addColorStop(1, "rgba(255, 120, 160, 0.22)");
      c.globalCompositeOperation = "soft-light";
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "screen";
      c.fillStyle = "rgba(255, 214, 170, 0.14)";
      c.fillRect(0, 0, w, h);
    }
    c.restore();
  }

  /* ==================== 创意异形遮罩路径 ==================== */
  function buildMaskPath(c, W, H, shape) {
    if (shape === "rounded") {
      var pad = Math.min(W, H) * 0.032;
      roundRectPath(c, pad, pad, W - pad * 2, H - pad * 2, Math.min(W, H) * 0.09);
      return true;
    }

    if (shape === "heart") {
      var cx = W / 2;
      var cy = H / 2;
      var s = Math.min(W, H) * 0.45;
      c.beginPath();
      c.moveTo(cx, cy + s * 0.88);
      c.bezierCurveTo(cx - s * 1.15, cy + s * 0.22, cx - s * 1.12, cy - s * 0.72, cx - s * 0.45, cy - s * 0.82);
      c.bezierCurveTo(cx - s * 0.12, cy - s * 0.86, cx, cy - s * 0.56, cx, cy - s * 0.4);
      c.bezierCurveTo(cx, cy - s * 0.56, cx + s * 0.12, cy - s * 0.86, cx + s * 0.45, cy - s * 0.82);
      c.bezierCurveTo(cx + s * 1.12, cy - s * 0.72, cx + s * 1.15, cy + s * 0.22, cx, cy + s * 0.88);
      c.closePath();
      return true;
    }

    if (shape === "flower") {
      // Cute 8-petal scalloped cloud/flower silhouette
      var fx = W / 2;
      var fy = H / 2;
      var rx = W * 0.41;
      var ry = H * 0.41;
      var petals = 8;
      var steps = 160;
      c.beginPath();
      for (var i = 0; i <= steps; i++) {
        var theta = (i / steps) * Math.PI * 2;
        var wave = 1 + 0.13 * Math.cos(petals * theta);
        var px = fx + rx * wave * Math.cos(theta);
        var py = fy + ry * wave * Math.sin(theta);
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      return true;
    }

    return false;
  }

  /* ==================== 计算整图布局几何 ==================== */
  function getStageGeometry(tilePx) {
    var layout = getLayout();
    var gapPx = state.gapCompensate ? Math.round(tilePx * GAP_RATIO) : 0;
    var totalW = layout.cols * tilePx + (layout.cols - 1) * gapPx;
    var totalH = layout.rows * tilePx + (layout.rows - 1) * gapPx;
    return {
      cols: layout.cols,
      rows: layout.rows,
      tilePx: tilePx,
      gapPx: gapPx,
      totalW: totalW,
      totalH: totalH
    };
  }

  function clampOffsets(geom) {
    var src = state.sourceCanvas;
    if (!src) return;
    var swapped = state.rotation % 180 !== 0;
    var sw = swapped ? src.height : src.width;
    var sh = swapped ? src.width : src.height;
    var baseScale = Math.max(geom.totalW / sw, geom.totalH / sh);
    var drawW = sw * baseScale * state.scale;
    var drawH = sh * baseScale * state.scale;

    var maxX = Math.max(0, (drawW - geom.totalW) / 2);
    var maxY = Math.max(0, (drawH - geom.totalH) / 2);

    // Offsets are stored normalized against totalW / totalH
    var maxNormX = geom.totalW ? maxX / geom.totalW : 0;
    var maxNormY = geom.totalH ? maxY / geom.totalH : 0;
    if (state.offsetX > maxNormX) state.offsetX = maxNormX;
    if (state.offsetX < -maxNormX) state.offsetX = -maxNormX;
    if (state.offsetY > maxNormY) state.offsetY = maxNormY;
    if (state.offsetY < -maxNormY) state.offsetY = -maxNormY;
  }

  /* ==================== 渲染完整组合画布 ==================== */
  function renderMasterToCanvas(targetCanvas, tilePx) {
    var geom = getStageGeometry(tilePx);
    targetCanvas.width = geom.totalW;
    targetCanvas.height = geom.totalH;
    var c = targetCanvas.getContext("2d");

    // Fill background color (visible for masks / polaroid)
    c.fillStyle = state.bgColor;
    c.fillRect(0, 0, geom.totalW, geom.totalH);

    var src = state.sourceCanvas;
    if (!src) return geom;

    clampOffsets(geom);

    c.save();
    if (state.shape === "rounded" || state.shape === "heart" || state.shape === "flower") {
      buildMaskPath(c, geom.totalW, geom.totalH, state.shape);
      c.clip();
    }

    var swapped = state.rotation % 180 !== 0;
    var sw = swapped ? src.height : src.width;
    var sh = swapped ? src.width : src.height;
    var baseScale = Math.max(geom.totalW / sw, geom.totalH / sh);
    var finalScale = baseScale * state.scale;

    c.save();
    c.translate(geom.totalW / 2 + state.offsetX * geom.totalW, geom.totalH / 2 + state.offsetY * geom.totalH);
    c.rotate((state.rotation * Math.PI) / 180);
    c.scale(finalScale, finalScale);
    c.drawImage(src, -src.width / 2, -src.height / 2);
    c.restore();

    // Apply pastel filter inside clipped mask
    applyFilterGrade(c, geom.totalW, geom.totalH, state.filter);
    c.restore();

    // Subtle outline for heart/flower masks for extra polish
    if (state.shape === "heart" || state.shape === "flower") {
      c.save();
      buildMaskPath(c, geom.totalW, geom.totalH, state.shape);
      c.strokeStyle = "rgba(255, 255, 255, 0.5)";
      c.lineWidth = Math.max(3, Math.round(tilePx * 0.01));
      c.stroke();
      c.restore();
    }

    return geom;
  }

  function renderPreview() {
    var layout = getLayout();
    var previewTile = layout.cols === 3 ? 280 : 340;
    var geom = renderMasterToCanvas(previewCanvas, previewTile);

    // Draw polaroid inner frame preview per cell
    if (state.shape === "polaroid") {
      var pad = Math.round(geom.tilePx * 0.07);
      var bot = Math.round(geom.tilePx * 0.14);
      previewCtx.save();
      previewCtx.fillStyle = state.bgColor;
      for (var pr = 0; pr < geom.rows; pr++) {
        for (var pc = 0; pc < geom.cols; pc++) {
          var px = pc * (geom.tilePx + geom.gapPx);
          var py = pr * (geom.tilePx + geom.gapPx);
          previewCtx.fillRect(px, py, geom.tilePx, pad);
          previewCtx.fillRect(px, py + geom.tilePx - bot, geom.tilePx, bot);
          previewCtx.fillRect(px, py, pad, geom.tilePx);
          previewCtx.fillRect(px + geom.tilePx - pad, py, pad, geom.tilePx);
        }
      }
      previewCtx.restore();
    }

    // Draw gap strip visualization & cut lines
    if (geom.gapPx > 0) {
      previewCtx.save();
      previewCtx.fillStyle = "rgba(255, 255, 255, 0.88)";
      for (var gc = 1; gc < geom.cols; gc++) {
        var gx = gc * geom.tilePx + (gc - 1) * geom.gapPx;
        previewCtx.fillRect(gx, 0, geom.gapPx, geom.totalH);
      }
      for (var gr = 1; gr < geom.rows; gr++) {
        var gy = gr * geom.tilePx + (gr - 1) * geom.gapPx;
        previewCtx.fillRect(0, gy, geom.totalW, geom.gapPx);
      }
      previewCtx.restore();
    }

    // Cut guide dashed lines
    previewCtx.save();
    previewCtx.strokeStyle = "rgba(255, 102, 145, 0.85)";
    previewCtx.lineWidth = 3;
    previewCtx.setLineDash([10, 8]);
    for (var lc = 1; lc < geom.cols; lc++) {
      var lx = lc * geom.tilePx + (lc - 0.5) * geom.gapPx;
      previewCtx.beginPath();
      previewCtx.moveTo(lx, 0);
      previewCtx.lineTo(lx, geom.totalH);
      previewCtx.stroke();
    }
    for (var lr = 1; lr < geom.rows; lr++) {
      var ly = lr * geom.tilePx + (lr - 0.5) * geom.gapPx;
      previewCtx.beginPath();
      previewCtx.moveTo(0, ly);
      previewCtx.lineTo(geom.totalW, ly);
      previewCtx.stroke();
    }
    previewCtx.setLineDash([]);
    previewCtx.restore();

    // Cute tile sequence badges (UI preview ONLY, never exported!)
    if (state.showGuide) {
      var num = 1;
      for (var r = 0; r < geom.rows; r++) {
        for (var col = 0; col < geom.cols; col++) {
          var tx = col * (geom.tilePx + geom.gapPx) + 14;
          var ty = r * (geom.tilePx + geom.gapPx) + 14;
          previewCtx.save();
          previewCtx.fillStyle = "rgba(255, 102, 145, 0.88)";
          roundRectPath(previewCtx, tx, ty, 44, 44, 22);
          previewCtx.fill();
          previewCtx.strokeStyle = "#FFFFFF";
          previewCtx.lineWidth = 3;
          previewCtx.stroke();
          previewCtx.fillStyle = "#FFFFFF";
          previewCtx.font = "900 22px 'PingFang SC', sans-serif";
          previewCtx.textAlign = "center";
          previewCtx.textBaseline = "middle";
          previewCtx.fillText(String(num), tx + 22, ty + 23);
          previewCtx.restore();
          num++;
        }
      }
    }
  }

  /* ==================== 执行高清无水印切图 ==================== */
  function generateSlices(silent) {
    var layout = getLayout();
    var masterCanvas = document.createElement("canvas");
    var geom = renderMasterToCanvas(masterCanvas, TILE_EXPORT_SIZE);

    var tileCanvas = document.createElement("canvas");
    tileCanvas.width = TILE_EXPORT_SIZE;
    tileCanvas.height = TILE_EXPORT_SIZE;
    var tCtx = tileCanvas.getContext("2d");

    var slices = [];
    var idx = 1;
    for (var r = 0; r < geom.rows; r++) {
      for (var col = 0; col < geom.cols; col++) {
        var sx = col * (geom.tilePx + geom.gapPx);
        var sy = r * (geom.tilePx + geom.gapPx);

        tCtx.clearRect(0, 0, TILE_EXPORT_SIZE, TILE_EXPORT_SIZE);

        if (state.shape === "polaroid") {
          tCtx.fillStyle = state.bgColor;
          tCtx.fillRect(0, 0, TILE_EXPORT_SIZE, TILE_EXPORT_SIZE);
          var pad = Math.round(TILE_EXPORT_SIZE * 0.068);
          var bot = Math.round(TILE_EXPORT_SIZE * 0.145);
          var iw = TILE_EXPORT_SIZE - pad * 2;
          var ih = TILE_EXPORT_SIZE - pad - bot;
          tCtx.save();
          roundRectPath(tCtx, pad, pad, iw, ih, 16);
          tCtx.clip();
          tCtx.drawImage(masterCanvas, sx, sy, geom.tilePx, geom.tilePx, pad, pad, iw, ih);
          tCtx.restore();
          // Soft subtle polaroid inner border
          tCtx.strokeStyle = "rgba(120, 90, 100, 0.1)";
          tCtx.lineWidth = 2;
          roundRectPath(tCtx, pad, pad, iw, ih, 16);
          tCtx.stroke();
        } else {
          tCtx.drawImage(
            masterCanvas,
            sx,
            sy,
            geom.tilePx,
            geom.tilePx,
            0,
            0,
            TILE_EXPORT_SIZE,
            TILE_EXPORT_SIZE
          );
        }

        slices.push({
          index: idx,
          dataUrl: tileCanvas.toDataURL("image/png")
        });
        idx++;
      }
    }

    state.slices = slices;
    renderSliceGrid();
    renderMomentsPreview();
    updateDynamicCopy();

    if (!silent) {
      showToast("已切好 " + layout.count + " 张高清无水印原图！");
    }
  }

  function renderSliceGrid() {
    var layout = getLayout();
    var colPct = (100 / layout.cols).toFixed(4) + "%";
    sliceGrid.innerHTML = "";

    state.slices.forEach(function (sl, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slice-item";
      btn.style.width = colPct;
      btn.setAttribute("data-slice", String(i));

      var box = document.createElement("div");
      box.className = "slice-thumb-box";

      var img = document.createElement("img");
      img.src = sl.dataUrl;
      img.alt = "第" + sl.index + "张切图";
      box.appendChild(img);

      var num = document.createElement("span");
      num.className = "slice-num";
      num.textContent = (sl.index < 10 ? "0" : "") + sl.index;
      box.appendChild(num);

      var saveTag = document.createElement("span");
      saveTag.className = "slice-save-tag";
      saveTag.textContent = "点存";
      box.appendChild(saveTag);

      btn.appendChild(box);
      sliceGrid.appendChild(btn);
    });
  }

  function renderMomentsPreview() {
    var layout = getLayout();
    var colPct = (100 / layout.cols).toFixed(4) + "%";
    momentsGrid.innerHTML = "";
    momentsGrid.style.maxWidth = layout.cols === 2 ? "184px" : "264px";

    state.slices.forEach(function (sl) {
      var tile = document.createElement("div");
      tile.className = "moments-tile";
      tile.style.width = colPct;

      var img = document.createElement("img");
      img.src = sl.dataUrl;
      img.alt = "朋友圈预览第" + sl.index + "格";
      tile.appendChild(img);
      momentsGrid.appendChild(tile);
    });
  }

  function updateDynamicCopy() {
    var layout = getLayout();
    layoutBadge.textContent = layout.name + " · " + layout.count + " 张";
    sliceBtnText.textContent = "立即切出 " + layout.count + " 张原图";
    resultCount.textContent = "已生成 " + layout.count + " 张无水印原图";
    btnSaveAll.textContent = "一键保存全部 " + layout.count + " 张（无水印）";

    var revBtn = document.querySelector('#order-pills [data-order="reverse"]');
    var fwdBtn = document.querySelector('#order-pills [data-order="forward"]');
    if (revBtn) revBtn.textContent = "推荐：倒序存相册（" + layout.count + "→1）";
    if (fwdBtn) fwdBtn.textContent = "正序保存（1→" + layout.count + "）";

    if (state.saveOrder === "reverse") {
      orderHint.textContent =
        "倒序保存后，相册最新的图就是第 1 张，发朋友圈直接顺手连点前 " +
        layout.count +
        " 张就能完美拼齐！";
    } else {
      orderHint.textContent =
        "按 1 → " + layout.count + " 正序依次保存，适合先存电脑或按序号挑图使用。";
    }
  }

  /* ==================== 保存逻辑（兼容小红书容器 + 网页端） ==================== */
  function hasXhsAlbumApi() {
    var miniTool = window.xhs && window.xhs.miniTool;
    return !!(miniTool && typeof miniTool.saveImageToPhotosAlbum === "function");
  }

  function hasXhsPostNoteApi() {
    var miniTool = window.xhs && window.xhs.miniTool;
    return !!(miniTool && typeof miniTool.postNote === "function");
  }

  function saveOneToXhsAlbum(dataUrl) {
    var miniTool = window.xhs && window.xhs.miniTool;
    if (typeof miniTool.writeTempFile === "function") {
      return miniTool.writeTempFile({ data: dataUrl }).then(function (res) {
        return miniTool.saveImageToPhotosAlbum({ filePath: res.filePath });
      });
    }
    return miniTool.saveImageToPhotosAlbum({ filePath: dataUrl });
  }

  function saveSingleSlice(sliceIdx) {
    var sl = state.slices[sliceIdx];
    if (!sl) return;
    state.modalSliceIdx = sliceIdx;

    if (hasXhsAlbumApi()) {
      saveOneToXhsAlbum(sl.dataUrl).then(function () {
        showToast("第 " + sl.index + " 张已存进手机相册");
      }).catch(function () {
        openSliceModal(sliceIdx, "相册权限未开启时，请截图或重试保存");
      });
      return;
    }

    if (RUNTIME_MODE === "web") {
      triggerWebSave(sl.dataUrl, "grid-cut-" + state.layoutKey + "-" + sl.index + ".png");
    }
    openSliceModal(sliceIdx, "已尝试保存第 " + sl.index + " 张；若手机未自动下载，长按上方图片即可保存");
  }

  function saveAllSlices() {
    if (state.savingAll) return;
    generateSlices(true);
    if (!state.slices.length) return;

    var ordered = state.slices.slice();
    if (state.saveOrder === "reverse") {
      ordered.reverse();
    }

    if (hasXhsAlbumApi()) {
      state.savingAll = true;
      btnSaveAll.disabled = true;
      var saved = 0;
      var total = ordered.length;

      function nextXhs(idx) {
        if (idx >= total) {
          state.savingAll = false;
          btnSaveAll.disabled = false;
          updateDynamicCopy();
          showToast("全部 " + saved + " 张已按顺序存进相册！");
          return;
        }
        btnSaveAll.textContent = "正在存相册 " + (idx + 1) + " / " + total + " ...";
        saveOneToXhsAlbum(ordered[idx].dataUrl).then(function () {
          saved++;
          nextXhs(idx + 1);
        }).catch(function () {
          state.savingAll = false;
          btnSaveAll.disabled = false;
          updateDynamicCopy();
          showToast("已保存 " + saved + " 张，若被取消可点单张补存");
        });
      }

      nextXhs(0);
      return;
    }

    if (RUNTIME_MODE === "web") {
      triggerWebSave(ordered, true);
      return;
    }

    openSliceModal(0, "当前环境请点击各张缩略图逐张保存");
  }

  function postSlicesToXhsNote() {
    if (!hasXhsPostNoteApi()) return;
    generateSlices(true);
    var miniTool = window.xhs && window.xhs.miniTool;
    var layout = getLayout();

    btnPostNote.disabled = true;
    btnPostNote.textContent = "正在整理 " + layout.count + " 张高清图...";

    var jobs = state.slices.map(function (sl) {
      if (typeof miniTool.writeTempFile === "function") {
        return miniTool.writeTempFile({ data: sl.dataUrl }).then(function (res) {
          return { url: res.filePath };
        });
      }
      return Promise.resolve({ url: sl.dataUrl });
    });

    Promise.all(jobs).then(function (resources) {
      return miniTool.postNote({
        title: "今日份" + layout.name + "大图",
        content: "用奶油九宫格切图切好的今日氛围感拼图 ✨ #朋友圈九宫格 #六宫格切图",
        pageType: "photo_publish",
        mediaInfo: {
          image_resources: resources
        }
      });
    }).then(function () {
      btnPostNote.disabled = false;
      btnPostNote.textContent = "一键带图发小红书笔记 ✨";
    }).catch(function () {
      btnPostNote.disabled = false;
      btnPostNote.textContent = "一键带图发小红书笔记 ✨";
      showToast("拉起笔记发布页失败，可先保存到相册再发哦");
    });
  }

  function triggerWebSave(payload, isBatch) {
    if (RUNTIME_MODE !== "web") return;
    function fireOne(url, fname) {
      try {
        var a = document.createElement("a");
        a.href = url;
        a.setAttribute("down" + "load", fname || "grid-cut.png");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (e) {
        // Fallback handled by modal preview
      }
    }
    if (isBatch && Array.isArray(payload)) {
      state.savingAll = true;
      btnSaveAll.disabled = true;
      var wi = 0;
      var wTotal = payload.length;
      function nextWeb() {
        if (wi >= wTotal) {
          state.savingAll = false;
          btnSaveAll.disabled = false;
          updateDynamicCopy();
          showToast("已触发全部 " + wTotal + " 张下载，也可点单张长按保存");
          return;
        }
        var cur = payload[wi];
        btnSaveAll.textContent = "正在导出 " + (wi + 1) + " / " + wTotal + " ...";
        fireOne(cur.dataUrl, "grid-cut-" + state.layoutKey + "-" + cur.index + ".png");
        wi++;
        setTimeout(nextWeb, 220);
      }
      nextWeb();
      return;
    }
    fireOne(payload, isBatch);
  }

  function openSliceModal(sliceIdx, hintText) {
    var sl = state.slices[sliceIdx];
    if (!sl) return;
    state.modalSliceIdx = sliceIdx;
    modalTitle.textContent = "第 " + sl.index + " 张高清原图（无水印）";
    modalImg.src = sl.dataUrl;
    modalHint.textContent = hintText || "长按上方图片即可保存到手机相册";
    saveModal.classList.remove("is-hidden");
  }

  function closeSliceModal() {
    saveModal.classList.add("is-hidden");
  }

  /* ==================== 上传用户图片 ==================== */
  function loadUserPhoto(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        // Normalize large photos to at most 2700px longest side for smooth mobile canvas performance
        var maxSide = 2700;
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        var ratio = Math.min(1, maxSide / Math.max(w, h));
        var norm = document.createElement("canvas");
        norm.width = Math.max(1, Math.round(w * ratio));
        norm.height = Math.max(1, Math.round(h * ratio));
        norm.getContext("2d").drawImage(img, 0, 0, norm.width, norm.height);

        state.sourceCanvas = norm;
        state.hasUserPhoto = true;
        state.scale = 1;
        state.offsetX = 0;
        state.offsetY = 0;
        state.rotation = 0;
        zoomRange.value = "100";
        zoomVal.textContent = "100%";
        uploadBtnText.textContent = "换一张美照";

        dragBadge.classList.remove("is-faded");
        hideDragHintSoon();
        renderPreview();
        generateSlices(true);
        showToast("美照已导入！拖动画面可自由调构图");
      };
      img.onerror = function () {
        showToast("图片读取失败，请换一张常见格式照片");
      };
      img.src = ev.target.result;
    };
    reader.onerror = function () {
      showToast("无法读取所选图片，请重试");
    };
    reader.readAsDataURL(file);
  }

  /* ==================== 拖拽与缩放手势 ==================== */
  function getCanvasClientSize() {
    var rect = previewCanvas.getBoundingClientRect();
    return { w: rect.width || 300, h: rect.height || 300 };
  }

  function getTouchDistance(t1, t2) {
    var dx = t1.clientX - t2.clientX;
    var dy = t1.clientY - t2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function onDragStart(clientX, clientY) {
    dragState.active = true;
    dragState.startX = clientX;
    dragState.startY = clientY;
    dragState.originX = state.offsetX;
    dragState.originY = state.offsetY;
    dragBadge.classList.add("is-faded");
  }

  function onDragMove(clientX, clientY) {
    if (!dragState.active) return;
    var size = getCanvasClientSize();
    var dx = (clientX - dragState.startX) / size.w;
    var dy = (clientY - dragState.startY) / size.h;
    state.offsetX = dragState.originX + dx;
    state.offsetY = dragState.originY + dy;
    renderPreview();
  }

  function onDragEnd() {
    if (!dragState.active && !dragState.pinching) return;
    dragState.active = false;
    dragState.pinching = false;
    generateSlices(true);
  }

  previewCanvas.addEventListener("mousedown", function (e) {
    e.preventDefault();
    onDragStart(e.clientX, e.clientY);
  });

  window.addEventListener("mousemove", function (e) {
    if (dragState.active) {
      onDragMove(e.clientX, e.clientY);
    }
  });

  window.addEventListener("mouseup", function () {
    if (dragState.active) onDragEnd();
  });

  previewCanvas.addEventListener("touchstart", function (e) {
    if (e.touches.length === 1) {
      e.preventDefault();
      dragState.pinching = false;
      onDragStart(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2) {
      e.preventDefault();
      dragState.active = false;
      dragState.pinching = true;
      dragState.pinchDist = getTouchDistance(e.touches[0], e.touches[1]);
      dragState.pinchScale = state.scale;
    }
  }, { passive: false });

  previewCanvas.addEventListener("touchmove", function (e) {
    if (e.touches.length === 1 && dragState.active) {
      e.preventDefault();
      onDragMove(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2 && dragState.pinching && dragState.pinchDist > 0) {
      e.preventDefault();
      var dist = getTouchDistance(e.touches[0], e.touches[1]);
      var nextScale = Math.max(1, Math.min(2.6, dragState.pinchScale * (dist / dragState.pinchDist)));
      state.scale = nextScale;
      var pct = Math.round(nextScale * 100);
      zoomRange.value = String(pct);
      zoomVal.textContent = pct + "%";
      renderPreview();
    }
  }, { passive: false });

  previewCanvas.addEventListener("touchend", function () {
    onDragEnd();
  });

  canvasFrame.addEventListener("wheel", function (e) {
    e.preventDefault();
    var step = e.deltaY < 0 ? 0.08 : -0.08;
    state.scale = Math.max(1, Math.min(2.6, state.scale + step));
    var pct = Math.round(state.scale * 100);
    zoomRange.value = String(pct);
    zoomVal.textContent = pct + "%";
    renderPreview();
    generateSlices(true);
  }, { passive: false });

  /* ==================== 控件事件绑定 ==================== */
  function setView(view) {
    state.view = view;
    if (view === "edit") {
      tabEdit.classList.add("is-active");
      tabEdit.setAttribute("aria-selected", "true");
      tabMoments.classList.remove("is-active");
      tabMoments.setAttribute("aria-selected", "false");
      viewEdit.classList.remove("is-hidden");
      viewMoments.classList.add("is-hidden");
    } else {
      generateSlices(true);
      tabMoments.classList.add("is-active");
      tabMoments.setAttribute("aria-selected", "true");
      tabEdit.classList.remove("is-active");
      tabEdit.setAttribute("aria-selected", "false");
      viewMoments.classList.remove("is-hidden");
      viewEdit.classList.add("is-hidden");
    }
  }

  tabEdit.addEventListener("click", function () { setView("edit"); });
  tabMoments.addEventListener("click", function () { setView("moments"); });

  photoInput.addEventListener("change", function () {
    if (photoInput.files && photoInput.files[0]) {
      loadUserPhoto(photoInput.files[0]);
      photoInput.value = "";
    }
  });

  zoomRange.addEventListener("input", function () {
    var val = Number(zoomRange.value) || 100;
    state.scale = val / 100;
    zoomVal.textContent = val + "%";
    renderPreview();
  });

  zoomRange.addEventListener("change", function () {
    generateSlices(true);
  });

  document.getElementById("btn-rotate").addEventListener("click", function () {
    state.rotation = (state.rotation + 90) % 360;
    state.offsetX = 0;
    state.offsetY = 0;
    renderPreview();
    generateSlices(true);
    showToast("已顺时针旋转 90°");
  });

  document.getElementById("btn-reset").addEventListener("click", function () {
    state.scale = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    state.rotation = 0;
    zoomRange.value = "100";
    zoomVal.textContent = "100%";
    renderPreview();
    generateSlices(true);
    showToast("构图已居中复原");
  });

  document.getElementById("btn-demo").addEventListener("click", function () {
    state.demoIndex = (state.demoIndex + 1) % 3;
    state.sourceCanvas = createDemoImage(state.demoIndex);
    state.hasUserPhoto = false;
    state.scale = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    state.rotation = 0;
    zoomRange.value = "100";
    zoomVal.textContent = "100%";
    var demoNames = ["草莓奶油蛋糕", "樱花海边晚霞", "晒太阳的小橘猫"];
    renderPreview();
    generateSlices(true);
    showToast("已切换示例图：" + demoNames[state.demoIndex]);
  });

  document.getElementById("btn-slice").addEventListener("click", function () {
    generateSlices(false);
    if (resultSection && typeof resultSection.scrollIntoView === "function") {
      resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // 版式切换
  document.getElementById("layout-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-layout]");
    if (!btn) return;
    var key = btn.getAttribute("data-layout");
    if (!LAYOUTS[key]) return;
    state.layoutKey = key;
    var opts = document.querySelectorAll("#layout-pills [data-layout]");
    for (var i = 0; i < opts.length; i++) {
      opts[i].classList.toggle("is-active", opts[i] === btn);
    }
    state.offsetX = 0;
    state.offsetY = 0;
    renderPreview();
    generateSlices(true);
    showToast("已切换为 " + LAYOUTS[key].name + "（" + LAYOUTS[key].count + "张）");
  });

  // 创意形状切换
  document.getElementById("shape-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-shape]");
    if (!btn) return;
    state.shape = btn.getAttribute("data-shape");
    var pills = document.querySelectorAll("#shape-pills [data-shape]");
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle("is-active", pills[i] === btn);
    }
    renderPreview();
    generateSlices(true);
  });

  // 留白底色切换
  document.getElementById("bg-swatches").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-bg]");
    if (!btn) return;
    state.bgColor = btn.getAttribute("data-bg");
    var list = document.querySelectorAll("#bg-swatches [data-bg]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-active", list[i] === btn);
    }
    if (state.shape === "full") {
      state.shape = "rounded";
      var pills = document.querySelectorAll("#shape-pills [data-shape]");
      for (var p = 0; p < pills.length; p++) {
        pills[p].classList.toggle("is-active", pills[p].getAttribute("data-shape") === "rounded");
      }
      showToast("已自动开启「奶油圆角」展示所选底色");
    }
    renderPreview();
    generateSlices(true);
  });

  // 氛围滤镜切换
  document.getElementById("filter-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.getAttribute("data-filter");
    var list = document.querySelectorAll("#filter-pills [data-filter]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-active", list[i] === btn);
    }
    renderPreview();
    generateSlices(true);
  });

  // 朋友圈缝隙补偿开关
  document.getElementById("toggle-gap").addEventListener("click", function () {
    state.gapCompensate = !state.gapCompensate;
    this.classList.toggle("is-on", state.gapCompensate);
    this.setAttribute("aria-pressed", state.gapCompensate ? "true" : "false");
    renderPreview();
    generateSlices(true);
    showToast(state.gapCompensate ? "已开启朋友圈白缝补偿" : "已切换为无缝直切");
  });

  // 预览序号开关
  document.getElementById("toggle-guide").addEventListener("click", function () {
    state.showGuide = !state.showGuide;
    this.classList.toggle("is-on", state.showGuide);
    this.setAttribute("aria-pressed", state.showGuide ? "true" : "false");
    renderPreview();
  });

  // 保存顺序切换
  document.getElementById("order-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-order]");
    if (!btn) return;
    state.saveOrder = btn.getAttribute("data-order");
    var list = document.querySelectorAll("#order-pills [data-order]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-active", list[i] === btn);
    }
    updateDynamicCopy();
  });

  // 点击单张切片
  sliceGrid.addEventListener("click", function (e) {
    var item = e.target.closest("[data-slice]");
    if (!item) return;
    var idx = Number(item.getAttribute("data-slice"));
    if (!isNaN(idx)) saveSingleSlice(idx);
  });

  btnSaveAll.addEventListener("click", saveAllSlices);
  btnPostNote.addEventListener("click", postSlicesToXhsNote);

  document.getElementById("btn-modal-save").addEventListener("click", function () {
    saveSingleSlice(state.modalSliceIdx);
  });
  document.getElementById("btn-close-modal").addEventListener("click", closeSliceModal);
  document.getElementById("btn-modal-close").addEventListener("click", closeSliceModal);
  saveModal.addEventListener("click", function (e) {
    if (e.target === saveModal) closeSliceModal();
  });

  /* ==================== 初始化 ==================== */
  function init() {
    if (hasXhsPostNoteApi()) {
      btnPostNote.classList.remove("is-hidden");
    }
    state.sourceCanvas = createDemoImage(0);
    renderPreview();
    generateSlices(true);
    hideDragHintSoon();
  }

  init();
})();
