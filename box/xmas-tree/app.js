(function () {
  "use strict";

  var RUNTIME_MODE = "web"; // replaced by build script: "web" or "xhs"

  var THEMES = {
    "rose-snow": {
      name: "玫瑰雪夜",
      isLight: false,
      skyStops: ["#221129", "#472146", "#8A466D", "#D58AA4"],
      aurora: ["rgba(255, 198, 224, 0.24)", "rgba(255, 228, 178, 0.16)"],
      moonColor: "#FFF5DE",
      snowGround: ["#F9DCE9", "#FFF4F8"],
      treeTiers: [
        ["#FFEFF5", "#F8BDD3", "#DF7EA3"],
        ["#FFE7F0", "#F3AFC8", "#D26D94"],
        ["#FFDFEB", "#EC9EBC", "#C65D86"]
      ],
      snowCap: "rgba(255, 250, 253, 0.92)",
      trunk: ["#8C504A", "#693836"],
      ribbon: "#FFE6A8",
      ribbonStroke: "rgba(255, 245, 212, 0.78)",
      cardBg: "rgba(52, 20, 52, 0.84)",
      cardBorder: "rgba(255, 224, 178, 0.72)",
      textPrimary: "#FFF9FC",
      textAccent: "#FFE49E",
      textSub: "rgba(255, 236, 244, 0.9)",
      tagBg: "rgba(255, 244, 249, 0.9)",
      tagText: "#9E355E",
      giftColors: [
        ["#FF6B94", "#FFE49E"],
        ["#FFD480", "#E85680"],
        ["#D3AEFF", "#FFFFFF"],
        ["#FFFFFF", "#FF6B94"]
      ]
    },
    "cream-berry": {
      name: "奶霜莓果",
      isLight: true,
      skyStops: ["#FFF6F0", "#FCE6E9", "#F7D5DF", "#F2C6D5"],
      aurora: ["rgba(255, 255, 255, 0.55)", "rgba(255, 216, 178, 0.35)"],
      moonColor: "#FFFDF5",
      snowGround: ["#FFF9F6", "#FFFFFF"],
      treeTiers: [
        ["#F8FCF8", "#CFE6D6", "#95BDA5"],
        ["#F2F9F4", "#C2DEC9", "#83AE95"],
        ["#EBF5EE", "#B5D6BE", "#729E85"]
      ],
      snowCap: "rgba(255, 253, 250, 0.95)",
      trunk: ["#B0745A", "#8B5641"],
      ribbon: "#E85272",
      ribbonStroke: "rgba(232, 82, 114, 0.72)",
      cardBg: "rgba(255, 255, 255, 0.84)",
      cardBorder: "rgba(234, 152, 174, 0.62)",
      textPrimary: "#4A2230",
      textAccent: "#CF3A61",
      textSub: "#7E5361",
      tagBg: "rgba(255, 255, 255, 0.94)",
      tagText: "#C43B60",
      giftColors: [
        ["#E85272", "#FFF4CC"],
        ["#FFD685", "#D94668"],
        ["#F9AFC4", "#FFFFFF"],
        ["#9BC6AE", "#FFF4CC"]
      ]
    },
    "starry-pine": {
      name: "星河松林",
      isLight: false,
      skyStops: ["#081426", "#102741", "#1A3D58", "#2B566E"],
      aurora: ["rgba(128, 224, 214, 0.16)", "rgba(255, 226, 158, 0.15)"],
      moonColor: "#FFF6D6",
      snowGround: ["#DCEBF4", "#F7FBFF"],
      treeTiers: [
        ["#489477", "#236950", "#144333"],
        ["#3D866A", "#1C5D46", "#10392B"],
        ["#337A5F", "#16523D", "#0C3024"]
      ],
      snowCap: "rgba(244, 250, 255, 0.88)",
      trunk: ["#7C4D3A", "#573326"],
      ribbon: "#FFD97D",
      ribbonStroke: "rgba(255, 226, 148, 0.82)",
      cardBg: "rgba(12, 34, 56, 0.86)",
      cardBorder: "rgba(255, 226, 150, 0.72)",
      textPrimary: "#F8FCFF",
      textAccent: "#FFE08A",
      textSub: "rgba(225, 240, 250, 0.9)",
      tagBg: "rgba(255, 250, 236, 0.92)",
      tagText: "#1A5240",
      giftColors: [
        ["#D94452", "#FFE08A"],
        ["#F2B84B", "#B82E3D"],
        ["#428A6D", "#FFE08A"],
        ["#FFF5E4", "#D94452"]
      ]
    },
    "aurora-lilac": {
      name: "极光紫晶",
      isLight: false,
      skyStops: ["#181234", "#322364", "#5F4296", "#A27CC8"],
      aurora: ["rgba(148, 245, 220, 0.2)", "rgba(255, 182, 232, 0.22)"],
      moonColor: "#FAF2FF",
      snowGround: ["#ECE4FA", "#FAF6FF"],
      treeTiers: [
        ["#F6EEFF", "#D5BCFA", "#9D7CE0"],
        ["#EFE4FF", "#C8AAF5", "#8B69D2"],
        ["#E7D9FF", "#BC99EE", "#7A58C4"]
      ],
      snowCap: "rgba(252, 249, 255, 0.92)",
      trunk: ["#7B5A7E", "#5A3F5F"],
      ribbon: "#C4FFEE",
      ribbonStroke: "rgba(220, 255, 246, 0.82)",
      cardBg: "rgba(38, 24, 78, 0.84)",
      cardBorder: "rgba(228, 208, 255, 0.72)",
      textPrimary: "#FCF9FF",
      textAccent: "#C9FFF0",
      textSub: "rgba(238, 228, 255, 0.9)",
      tagBg: "rgba(250, 246, 255, 0.92)",
      tagText: "#6842A8",
      giftColors: [
        ["#B182F0", "#FFF3C2"],
        ["#FF85B3", "#FFFFFF"],
        ["#8CEAD8", "#6842A8"],
        ["#FFE299", "#9B6CE0"]
      ]
    },
    "mint-frost": {
      name: "薄荷冬日",
      isLight: true,
      skyStops: ["#EAF8FA", "#D3EFF4", "#BBE3EC", "#A7D6E4"],
      aurora: ["rgba(255, 255, 255, 0.62)", "rgba(196, 246, 236, 0.45)"],
      moonColor: "#FFFFFF",
      snowGround: ["#F3FBFC", "#FFFFFF"],
      treeTiers: [
        ["#F4FEFC", "#BCEBE2", "#75C2B7"],
        ["#E9FBF7", "#A9E2D8", "#62B3A8"],
        ["#DDF7F2", "#96D9CE", "#50A398"]
      ],
      snowCap: "rgba(255, 255, 255, 0.96)",
      trunk: ["#9B7768", "#795A4E"],
      ribbon: "#FFF5D2",
      ribbonStroke: "rgba(255, 246, 208, 0.9)",
      cardBg: "rgba(255, 255, 255, 0.82)",
      cardBorder: "rgba(116, 186, 198, 0.58)",
      textPrimary: "#1D4A56",
      textAccent: "#2A838C",
      textSub: "#4B7580",
      tagBg: "rgba(255, 255, 255, 0.94)",
      tagText: "#23737C",
      giftColors: [
        ["#6CC4BC", "#FFF4CE"],
        ["#FF8BA7", "#FFFFFF"],
        ["#FFD984", "#499FA2"],
        ["#A8D0F5", "#FFFFFF"]
      ]
    }
  };

  var LIGHT_PALETTES = {
    warm: ["#FFF7C2", "#FFD972", "#FFB86C", "#FFF0A6"],
    candy: ["#FF8BB3", "#FFE082", "#A9E8FF", "#D4B5FF", "#9AF0CB"],
    pearl: ["#FFFFFF", "#E6F4FF", "#FFF6DC", "#EEDDFF"]
  };

  var FORTUNES = [
    { title: "星愿甜梦树", score: 99 },
    { title: "暴富锦鲤树", score: 98 },
    { title: "上岸闪耀树", score: 100 },
    { title: "热恋幸运树", score: 99 },
    { title: "松雪治愈树", score: 97 },
    { title: "元气好运树", score: 98 },
    { title: "温柔月光树", score: 99 },
    { title: "奇迹许愿树", score: 100 }
  ];

  var WISH_QUOTES = [
    "愿你岁岁常欢愉，星河与好运皆奔你而来",
    "圣诞的雪落满肩头，今年所有的愿望都会实现",
    "期末全过、绩点飙升，平安夜好运直接拉满",
    "和你一起看今年的初雪，明年也要一起过圣诞",
    "愿你被温柔偏爱，圣诞袜里装满惊喜与自由",
    "平安喜乐，万事胜意，2027 依旧闪闪发光",
    "把烦恼交给冬雪，把好运和偏爱都留给自己",
    "星光落在圣诞树尖，也落在闪闪发光的你身上",
    "闺蜜岁岁年年在一起，暴富变美永远开心",
    "上岸顺利、offer 不断，所有努力都有回响",
    "这个冬天很冷，但属于你的圣诞树一直亮着暖光",
    "愿爱与奇迹如约而至，平安夜快乐呀"
  ];

  var RANDOM_NAMES = [
    "林小鹿", "苏糖糖", "桃子汽水", "沈星禾", "奶芙小猫",
    "温知夏", "顾南栀", "小鱼同学", "草莓布丁", "江晚吟"
  ];

  var ORNAMENT_TYPES = ["bow", "bauble", "ginger", "cane", "snowflake", "bell", "star", "heart", "snowman", "gift"];

  var RATIO_CONFIG = {
    "3:4": {
      viewW: 720,
      viewH: 960,
      exportW: 1080,
      exportH: 1440,
      shellClass: "is-ratio-34",
      btnText: "保存高清 3:4 晒图海报",
      tip: "1080×1440 高清无水印 PNG · 小红书/朋友圈发图刚刚好"
    },
    "9:16": {
      viewW: 540,
      viewH: 960,
      exportW: 1080,
      exportH: 1920,
      shellClass: "is-ratio-916",
      btnText: "保存高清 9:16 手机锁屏壁纸",
      tip: "1080×1920 高清锁屏壁纸 · 顶部已预留时钟安全区不挡星"
    },
    "1:1": {
      viewW: 720,
      viewH: 720,
      exportW: 1080,
      exportH: 1080,
      shellClass: "is-ratio-11",
      btnText: "保存高清 1:1 圣诞头像图",
      tip: "1080×1080 精致雪夜方图 · 微信/小红书圣诞头像直接用"
    }
  };

  var state = {
    ratio: "3:4",
    mode: "solo",
    name1: "林小鹿",
    name2: "阿辰",
    blessing: "愿你岁岁常欢愉，星河与好运皆奔你而来",
    themeKey: "rose-snow",
    topper: "star",
    lights: "warm",
    snow: "soft",
    selectedOrn: "bow",
    wishTags: ["平安喜乐", "暴富好运"],
    customOrns: [],
    baseOrns: [],
    seedSalt: 0,
    showLockPreview: false,
    lastExportUrl: ""
  };

  var canvas = document.getElementById("tree-canvas");
  var ctx = canvas.getContext("2d");
  var canvasShell = document.getElementById("canvas-shell");
  var lockOverlay = document.getElementById("lockscreen-overlay");
  var stageHint = document.getElementById("stage-hint");
  var treeSerialEl = document.getElementById("tree-serial");
  var fortuneTitleEl = document.getElementById("fortune-title");
  var fortuneScoreEl = document.getElementById("fortune-score");
  var btnLockPreview = document.getElementById("btn-lock-preview");
  var btnSaveImage = document.getElementById("btn-save-image");
  var saveBtnText = document.getElementById("save-btn-text");
  var saveSubTip = document.getElementById("save-sub-tip");
  var btnPostNote = document.getElementById("btn-post-note");
  var inputName1 = document.getElementById("input-name1");
  var inputName2 = document.getElementById("input-name2");
  var rowName2 = document.getElementById("row-name2");
  var labelName1 = document.getElementById("label-name1");
  var labelName2 = document.getElementById("label-name2");
  var inputBlessing = document.getElementById("input-blessing");
  var ornCountEl = document.getElementById("orn-count");
  var saveModal = document.getElementById("save-modal");
  var modalImg = document.getElementById("modal-preview-img");
  var modalHint = document.getElementById("modal-hint");
  var toastEl = document.getElementById("toast");

  var toastTimer = null;
  var hintTimer = null;
  var animStart = Date.now();
  var snowflakes = [];
  var meteors = [];
  var bursts = [];

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("is-hidden");
    }, 2300);
  }

  function hideHintSoon() {
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      stageHint.classList.add("is-faded");
    }, 3600);
  }

  function hashText(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seed) {
    var s = (seed || 1) >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getIdentityKey() {
    var n1 = (state.name1 || "星愿").trim();
    var n2 = (state.name2 || "").trim();
    if (state.mode === "couple" || state.mode === "bestie") {
      return n1 + "|" + n2 + "|" + state.mode;
    }
    return n1 + "|" + state.mode;
  }

  function getDisplayHeadline() {
    var n1 = (state.name1 || "你").trim();
    var n2 = (state.name2 || "TA").trim();
    if (state.mode === "couple") return n1 + " & " + n2 + " 的双人圣诞树";
    if (state.mode === "bestie") return n1 + " × " + n2 + " 的闺蜜圣诞树";
    if (state.mode === "exam") return n1 + " 的上岸好运圣诞树";
    if (state.mode === "wish") return n1 + " 的 2026 许愿圣诞树";
    return n1 + " 的专属圣诞树";
  }

  function computeTreeProfile() {
    var h = hashText(getIdentityKey());
    var num = String(1000 + (h % 8999));
    var f = FORTUNES[h % FORTUNES.length];
    if (state.mode === "exam") f = { title: "上岸闪耀树", score: 100 };
    if (state.mode === "couple") f = { title: "热恋幸运树", score: 99 };
    if (state.mode === "bestie") f = { title: "闺蜜贴贴树", score: 99 };
    return {
      hash: h,
      serial: "No.1225-" + num,
      fortuneTitle: f.title,
      fortuneScore: f.score
    };
  }

  function rebuildBaseOrnaments() {
    var prof = computeTreeProfile();
    var rng = createRng(prof.hash + state.seedSalt * 7919);
    var slots = [
      { u: 0.21, v: -0.22 },
      { u: 0.25, v: 0.34 },
      { u: 0.35, v: -0.45 },
      { u: 0.38, v: 0.08 },
      { u: 0.42, v: 0.52 },
      { u: 0.52, v: -0.56 },
      { u: 0.55, v: -0.08 },
      { u: 0.57, v: 0.42 },
      { u: 0.68, v: -0.64 },
      { u: 0.70, v: -0.18 },
      { u: 0.71, v: 0.28 },
      { u: 0.74, v: 0.66 },
      { u: 0.84, v: -0.44 },
      { u: 0.85, v: 0.14 }
    ];

    var colors = ["#FF5F8F", "#FFD873", "#FFFFFF", "#C9A6FF", "#88E5D0", "#FF9A8B"];
    var list = [];
    for (var i = 0; i < slots.length; i++) {
      var jitterU = (rng() - 0.5) * 0.035;
      var jitterV = (rng() - 0.5) * 0.1;
      var type = ORNAMENT_TYPES[Math.floor(rng() * ORNAMENT_TYPES.length)];
      if (i === 1 || i === 7) type = "bow";
      if (i === 4 || i === 10) type = "bauble";
      if (i === 12) type = "ginger";
      list.push({
        u: Math.max(0.16, Math.min(0.9, slots[i].u + jitterU)),
        v: Math.max(-0.76, Math.min(0.76, slots[i].v + jitterV)),
        type: type,
        color: colors[Math.floor(rng() * colors.length)],
        scale: 0.88 + rng() * 0.26,
        phase: rng() * Math.PI * 2
      });
    }
    state.baseOrns = list;
    updateProfileUI();
  }

  function updateProfileUI() {
    var prof = computeTreeProfile();
    treeSerialEl.textContent = prof.serial;
    fortuneTitleEl.textContent = prof.fortuneTitle;
    fortuneScoreEl.textContent = "好运值 " + prof.fortuneScore + "%";
    var totalOrns = state.baseOrns.length + state.customOrns.length;
    ornCountEl.textContent = "树上挂饰 " + totalOrns + " 件";
  }

  function initSnowParticles() {
    snowflakes = [];
    var rng = createRng(20261225);
    for (var i = 0; i < 88; i++) {
      snowflakes.push({
        x: rng(),
        y: rng(),
        r: 1.4 + rng() * 4.2,
        speed: 0.022 + rng() * 0.048,
        sway: 0.008 + rng() * 0.018,
        phase: rng() * Math.PI * 2,
        alpha: 0.35 + rng() * 0.6,
        isStar: rng() > 0.72
      });
    }
  }

  function spawnMeteor() {
    meteors.push({
      x: 0.18 + Math.random() * 0.65,
      y: 0.06 + Math.random() * 0.2,
      vx: 0.42 + Math.random() * 0.16,
      vy: 0.22 + Math.random() * 0.12,
      life: 0,
      maxLife: 1.05
    });
  }

  function spawnSparkBurst(nx, ny) {
    var items = [];
    for (var i = 0; i < 14; i++) {
      var ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      var spd = 0.05 + Math.random() * 0.09;
      items.push({
        dx: Math.cos(ang) * spd,
        dy: Math.sin(ang) * spd,
        r: 2 + Math.random() * 3.5,
        color: i % 2 === 0 ? "#FFE89A" : "#FFD2E4"
      });
    }
    bursts.push({ x: nx, y: ny, life: 0, maxLife: 0.85, items: items });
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

  function drawFourStar(c, x, y, r, color, alpha) {
    c.save();
    c.globalAlpha = alpha === undefined ? 1 : alpha;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(x, y - r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r);
    c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r);
    c.closePath();
    c.fill();
    c.restore();
  }

  function getTreeLayout(W, H, ratioKey) {
    if (ratioKey === "9:16") {
      return {
        cx: W * 0.5,
        topY: H * 0.34,
        baseY: H * 0.77,
        maxHalfW: W * 0.37,
        groundY: H * 0.805,
        cardY: H * 0.845,
        cardH: H * 0.112,
        scaleUnit: W / 720
      };
    }
    if (ratioKey === "1:1") {
      return {
        cx: W * 0.5,
        topY: H * 0.175,
        baseY: H * 0.725,
        maxHalfW: W * 0.33,
        groundY: H * 0.765,
        cardY: H * 0.805,
        cardH: H * 0.145,
        scaleUnit: W / 720
      };
    }
    return {
      cx: W * 0.5,
      topY: H * 0.17,
      baseY: H * 0.72,
      maxHalfW: W * 0.365,
      groundY: H * 0.765,
      cardY: H * 0.805,
      cardH: H * 0.142,
      scaleUnit: W / 720
    };
  }

  function treeHalfWidthAt(layout, u) {
    var treeH = layout.baseY - layout.topY;
    var shaped = Math.pow(Math.max(0.05, u), 0.92);
    return Math.min(layout.maxHalfW, layout.maxHalfW * shaped * 1.02 + treeH * 0.015);
  }

  function treeUvToPx(layout, u, v) {
    var y = layout.topY + u * (layout.baseY - layout.topY);
    var hw = treeHalfWidthAt(layout, u);
    return {
      x: layout.cx + v * hw,
      y: y
    };
  }

  function drawOrnament(c, x, y, size, type, color, t, phase) {
    c.save();
    c.translate(x, y);
    var gentleSwing = Math.sin(t * 1.8 + phase) * 0.06;
    c.rotate(gentleSwing);

    c.strokeStyle = "rgba(255, 232, 166, 0.9)";
    c.lineWidth = Math.max(1.5, size * 0.08);
    c.beginPath();
    c.arc(0, -size * 0.62, size * 0.16, 0, Math.PI * 2);
    c.stroke();

    if (type === "bauble") {
      var bg = c.createRadialGradient(-size * 0.25, -size * 0.25, size * 0.08, 0, 0, size * 0.62);
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(0.28, color);
      bg.addColorStop(1, "#6C2142");
      c.fillStyle = bg;
      c.beginPath();
      c.arc(0, 0, size * 0.56, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "rgba(255, 255, 255, 0.55)";
      c.lineWidth = Math.max(1.2, size * 0.07);
      c.stroke();
      c.fillStyle = "#FFE194";
      roundRectPath(c, -size * 0.16, -size * 0.64, size * 0.32, size * 0.18, size * 0.06);
      c.fill();
      c.fillStyle = "rgba(255, 255, 255, 0.78)";
      c.beginPath();
      c.ellipse(-size * 0.2, -size * 0.2, size * 0.14, size * 0.09, -0.5, 0, Math.PI * 2);
      c.fill();
    } else if (type === "bow") {
      var bowCol = color === "#FFFFFF" ? "#FF5D8F" : color;
      c.fillStyle = bowCol;
      c.beginPath();
      c.moveTo(-size * 0.1, size * 0.08);
      c.lineTo(-size * 0.42, size * 0.66);
      c.lineTo(-size * 0.16, size * 0.54);
      c.lineTo(-size * 0.02, size * 0.16);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(size * 0.1, size * 0.08);
      c.lineTo(size * 0.42, size * 0.66);
      c.lineTo(size * 0.16, size * 0.54);
      c.lineTo(size * 0.02, size * 0.16);
      c.closePath();
      c.fill();
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.4, size * 0.08);
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(-size * 0.62, -size * 0.52, -size * 0.84, size * 0.22, -size * 0.1, size * 0.14);
      c.closePath();
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(size * 0.62, -size * 0.52, size * 0.84, size * 0.22, size * 0.1, size * 0.14);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#FFF5D4";
      c.beginPath();
      c.arc(0, size * 0.04, size * 0.18, 0, Math.PI * 2);
      c.fill();
    } else if (type === "ginger") {
      c.fillStyle = "#C97E46";
      c.strokeStyle = "#FFF3E0";
      c.lineWidth = Math.max(1.4, size * 0.08);
      c.beginPath();
      c.arc(0, -size * 0.24, size * 0.3, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      roundRectPath(c, -size * 0.26, 0, size * 0.52, size * 0.5, size * 0.18);
      c.fill();
      c.stroke();
      roundRectPath(c, -size * 0.56, size * 0.04, size * 1.12, size * 0.2, size * 0.1);
      c.fill();
      c.fillStyle = "#3E2118";
      c.beginPath();
      c.arc(-size * 0.1, -size * 0.28, size * 0.055, 0, Math.PI * 2);
      c.arc(size * 0.1, -size * 0.28, size * 0.055, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#FF6B94";
      c.beginPath();
      c.arc(0, size * 0.18, size * 0.065, 0, Math.PI * 2);
      c.arc(0, size * 0.34, size * 0.065, 0, Math.PI * 2);
      c.fill();
    } else if (type === "cane") {
      c.lineCap = "round";
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = size * 0.28;
      c.beginPath();
      c.moveTo(size * 0.12, size * 0.56);
      c.lineTo(size * 0.12, -size * 0.2);
      c.arc(-size * 0.12, -size * 0.2, size * 0.24, 0, Math.PI, true);
      c.stroke();
      c.strokeStyle = "#FF517A";
      c.lineWidth = size * 0.24;
      c.setLineDash([size * 0.18, size * 0.18]);
      c.stroke();
      c.setLineDash([]);
    } else if (type === "snowflake") {
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.8, size * 0.11);
      c.lineCap = "round";
      for (var k = 0; k < 6; k++) {
        c.save();
        c.rotate((Math.PI / 3) * k);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -size * 0.56);
        c.moveTo(0, -size * 0.32);
        c.lineTo(-size * 0.16, -size * 0.44);
        c.moveTo(0, -size * 0.32);
        c.lineTo(size * 0.16, -size * 0.44);
        c.stroke();
        c.restore();
      }
      c.fillStyle = "#E4F8FF";
      c.beginPath();
      c.arc(0, 0, size * 0.12, 0, Math.PI * 2);
      c.fill();
    } else if (type === "bell") {
      var bellG = c.createLinearGradient(-size * 0.4, -size * 0.4, size * 0.4, size * 0.5);
      bellG.addColorStop(0, "#FFF7C2");
      bellG.addColorStop(0.55, "#FFD264");
      bellG.addColorStop(1, "#D88E26");
      c.fillStyle = bellG;
      c.beginPath();
      c.moveTo(0, -size * 0.46);
      c.bezierCurveTo(size * 0.4, -size * 0.42, size * 0.42, size * 0.12, size * 0.54, size * 0.34);
      c.lineTo(-size * 0.54, size * 0.34);
      c.bezierCurveTo(-size * 0.42, size * 0.12, -size * 0.4, -size * 0.42, 0, -size * 0.46);
      c.closePath();
      c.fill();
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.2, size * 0.07);
      c.stroke();
      c.fillStyle = "#B87118";
      c.beginPath();
      c.arc(0, size * 0.42, size * 0.13, 0, Math.PI * 2);
      c.fill();
    } else if (type === "star") {
      c.fillStyle = "#FFE58F";
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.3, size * 0.07);
      c.beginPath();
      for (var p = 0; p < 10; p++) {
        var rr = p % 2 === 0 ? size * 0.58 : size * 0.25;
        var a = (Math.PI / 5) * p - Math.PI / 2;
        if (p === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      c.closePath();
      c.fill();
      c.stroke();
    } else if (type === "heart") {
      c.fillStyle = "#FF5F8F";
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.4, size * 0.08);
      c.beginPath();
      c.moveTo(0, size * 0.46);
      c.bezierCurveTo(-size * 0.72, size * 0.04, -size * 0.66, -size * 0.54, -size * 0.24, -size * 0.52);
      c.bezierCurveTo(-size * 0.06, -size * 0.5, 0, -size * 0.32, 0, -size * 0.24);
      c.bezierCurveTo(0, -size * 0.32, size * 0.06, -size * 0.5, size * 0.24, -size * 0.52);
      c.bezierCurveTo(size * 0.66, -size * 0.54, size * 0.72, size * 0.04, 0, size * 0.46);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (type === "snowman") {
      c.fillStyle = "#FFFFFF";
      c.strokeStyle = "rgba(170, 200, 224, 0.7)";
      c.lineWidth = Math.max(1.2, size * 0.06);
      c.beginPath();
      c.arc(0, size * 0.22, size * 0.36, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.beginPath();
      c.arc(0, -size * 0.24, size * 0.26, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#FF5A84";
      roundRectPath(c, -size * 0.28, -size * 0.06, size * 0.56, size * 0.14, size * 0.06);
      c.fill();
      c.fillStyle = "#3A2730";
      c.beginPath();
      c.arc(-size * 0.09, -size * 0.28, size * 0.045, 0, Math.PI * 2);
      c.arc(size * 0.09, -size * 0.28, size * 0.045, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#FF9642";
      c.beginPath();
      c.moveTo(0, -size * 0.22);
      c.lineTo(size * 0.18, -size * 0.18);
      c.lineTo(0, -size * 0.14);
      c.closePath();
      c.fill();
    } else {
      c.fillStyle = color === "#FFFFFF" ? "#FF6B94" : color;
      roundRectPath(c, -size * 0.42, -size * 0.36, size * 0.84, size * 0.78, size * 0.14);
      c.fill();
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = Math.max(1.2, size * 0.07);
      c.stroke();
      c.fillStyle = "#FFE694";
      c.fillRect(-size * 0.09, -size * 0.36, size * 0.18, size * 0.78);
      c.fillRect(-size * 0.42, -size * 0.06, size * 0.84, size * 0.16);
    }

    c.restore();
  }

  function drawTopper(c, cx, topY, unit, topperType, t) {
    var pulse = 1 + Math.sin(t * 2.8) * 0.05;
    c.save();
    c.translate(cx, topY - 12 * unit);
    c.scale(pulse, pulse);

    var halo = c.createRadialGradient(0, 0, 4 * unit, 0, 0, 74 * unit);
    halo.addColorStop(0, "rgba(255, 242, 186, 0.85)");
    halo.addColorStop(0.45, "rgba(255, 210, 170, 0.32)");
    halo.addColorStop(1, "rgba(255, 210, 170, 0)");
    c.fillStyle = halo;
    c.beginPath();
    c.arc(0, 0, 74 * unit, 0, Math.PI * 2);
    c.fill();

    if (topperType === "star") {
      var sg = c.createLinearGradient(-34 * unit, -34 * unit, 34 * unit, 34 * unit);
      sg.addColorStop(0, "#FFFDF0");
      sg.addColorStop(0.5, "#FFE07E");
      sg.addColorStop(1, "#F2A83B");
      c.fillStyle = sg;
      c.beginPath();
      c.moveTo(0, -44 * unit);
      c.lineTo(10 * unit, -12 * unit);
      c.lineTo(42 * unit, 0);
      c.lineTo(10 * unit, 12 * unit);
      c.lineTo(0, 44 * unit);
      c.lineTo(-10 * unit, 12 * unit);
      c.lineTo(-42 * unit, 0);
      c.lineTo(-10 * unit, -12 * unit);
      c.closePath();
      c.fill();

      c.save();
      c.rotate(Math.PI / 4);
      c.fillStyle = "rgba(255, 255, 255, 0.9)";
      c.beginPath();
      c.moveTo(0, -24 * unit);
      c.lineTo(6 * unit, -6 * unit);
      c.lineTo(24 * unit, 0);
      c.lineTo(6 * unit, 6 * unit);
      c.lineTo(0, 24 * unit);
      c.lineTo(-6 * unit, 6 * unit);
      c.lineTo(-24 * unit, 0);
      c.lineTo(-6 * unit, -6 * unit);
      c.closePath();
      c.fill();
      c.restore();
    } else if (topperType === "bow") {
      c.translate(0, -6 * unit);
      var bg = c.createLinearGradient(-56 * unit, -32 * unit, 56 * unit, 54 * unit);
      bg.addColorStop(0, "#FF8CB0");
      bg.addColorStop(0.55, "#EA4A78");
      bg.addColorStop(1, "#C32F5C");
      c.fillStyle = bg;
      c.strokeStyle = "#FFF0F5";
      c.lineWidth = 2.6 * unit;

      c.beginPath();
      c.moveTo(-8 * unit, 8 * unit);
      c.quadraticCurveTo(-28 * unit, 44 * unit, -46 * unit, 74 * unit);
      c.lineTo(-22 * unit, 62 * unit);
      c.quadraticCurveTo(-14 * unit, 38 * unit, -2 * unit, 14 * unit);
      c.closePath();
      c.fill();
      c.stroke();

      c.beginPath();
      c.moveTo(8 * unit, 8 * unit);
      c.quadraticCurveTo(28 * unit, 44 * unit, 46 * unit, 74 * unit);
      c.lineTo(22 * unit, 62 * unit);
      c.quadraticCurveTo(14 * unit, 38 * unit, 2 * unit, 14 * unit);
      c.closePath();
      c.fill();
      c.stroke();

      c.beginPath();
      c.moveTo(-4 * unit, 0);
      c.bezierCurveTo(-56 * unit, -52 * unit, -76 * unit, 22 * unit, -6 * unit, 14 * unit);
      c.closePath();
      c.fill();
      c.stroke();

      c.beginPath();
      c.moveTo(4 * unit, 0);
      c.bezierCurveTo(56 * unit, -52 * unit, 76 * unit, 22 * unit, 6 * unit, 14 * unit);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#FFF8E4";
      c.beginPath();
      c.arc(0, 4 * unit, 11.5 * unit, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else if (topperType === "crown") {
      var cg = c.createLinearGradient(0, -32 * unit, 0, 22 * unit);
      cg.addColorStop(0, "#FFF9D6");
      cg.addColorStop(0.55, "#FFD972");
      cg.addColorStop(1, "#DFA036");
      c.fillStyle = cg;
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = 2.4 * unit;
      c.beginPath();
      c.moveTo(-30 * unit, 18 * unit);
      c.lineTo(-36 * unit, -14 * unit);
      c.lineTo(-14 * unit, 0);
      c.lineTo(0, -28 * unit);
      c.lineTo(14 * unit, 0);
      c.lineTo(36 * unit, -14 * unit);
      c.lineTo(30 * unit, 18 * unit);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#FFFFFF";
      var pts = [[-36, -16], [0, -30], [36, -16]];
      for (var i = 0; i < pts.length; i++) {
        c.beginPath();
        c.arc(pts[i][0] * unit, pts[i][1] * unit, 5.5 * unit, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = "#FF5A8A";
      c.beginPath();
      c.arc(0, 6 * unit, 5.5 * unit, 0, Math.PI * 2);
      c.fill();
    } else if (topperType === "moon") {
      c.fillStyle = "#FFE79B";
      c.beginPath();
      c.arc(0, 0, 32 * unit, 0.35, Math.PI * 1.68);
      c.bezierCurveTo(-18 * unit, -14 * unit, -18 * unit, 16 * unit, 30 * unit, 11 * unit);
      c.closePath();
      c.fill();
      drawFourStar(c, 16 * unit, -4 * unit, 15 * unit, "#FFFFFF", 0.96);
    } else {
      c.fillStyle = "rgba(255, 255, 255, 0.88)";
      c.beginPath();
      c.ellipse(-34 * unit, -2 * unit, 18 * unit, 9 * unit, -0.35, 0, Math.PI * 2);
      c.ellipse(34 * unit, -2 * unit, 18 * unit, 9 * unit, 0.35, 0, Math.PI * 2);
      c.fill();
      var hg = c.createLinearGradient(0, -26 * unit, 0, 30 * unit);
      hg.addColorStop(0, "#FFA6C4");
      hg.addColorStop(1, "#E84377");
      c.fillStyle = hg;
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = 2.6 * unit;
      c.beginPath();
      c.moveTo(0, 26 * unit);
      c.bezierCurveTo(-40 * unit, 4 * unit, -38 * unit, -32 * unit, -14 * unit, -30 * unit);
      c.bezierCurveTo(-4 * unit, -28 * unit, 0, -18 * unit, 0, -12 * unit);
      c.bezierCurveTo(0, -18 * unit, 4 * unit, -28 * unit, 14 * unit, -30 * unit);
      c.bezierCurveTo(38 * unit, -32 * unit, 40 * unit, 4 * unit, 0, 26 * unit);
      c.closePath();
      c.fill();
      c.stroke();
    }

    c.restore();
  }

  function renderScene(c, W, H, ratioKey, timeSec, isExport) {
    var theme = THEMES[state.themeKey] || THEMES["rose-snow"];
    var layout = getTreeLayout(W, H, ratioKey);
    var unit = layout.scaleUnit;
    var prof = computeTreeProfile();
    var rngBg = createRng(prof.hash + 331);

    var skyG = c.createLinearGradient(0, 0, 0, H);
    skyG.addColorStop(0, theme.skyStops[0]);
    skyG.addColorStop(0.36, theme.skyStops[1]);
    skyG.addColorStop(0.72, theme.skyStops[2]);
    skyG.addColorStop(1, theme.skyStops[3]);
    c.fillStyle = skyG;
    c.fillRect(0, 0, W, H);

    c.save();
    var au1 = c.createRadialGradient(W * 0.24, H * 0.22, 10, W * 0.24, H * 0.22, W * 0.58);
    au1.addColorStop(0, theme.aurora[0]);
    au1.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = au1;
    c.fillRect(0, 0, W, H);

    var au2 = c.createRadialGradient(W * 0.78, H * 0.36, 10, W * 0.78, H * 0.36, W * 0.56);
    au2.addColorStop(0, theme.aurora[1]);
    au2.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = au2;
    c.fillRect(0, 0, W, H);
    c.restore();

    var treeGlow = c.createRadialGradient(
      layout.cx,
      (layout.topY + layout.baseY) * 0.52,
      20 * unit,
      layout.cx,
      (layout.topY + layout.baseY) * 0.52,
      layout.maxHalfW * 1.48
    );
    treeGlow.addColorStop(0, theme.isLight ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 224, 186, 0.28)");
    treeGlow.addColorStop(1, "rgba(255, 224, 186, 0)");
    c.fillStyle = treeGlow;
    c.beginPath();
    c.arc(layout.cx, (layout.topY + layout.baseY) * 0.52, layout.maxHalfW * 1.48, 0, Math.PI * 2);
    c.fill();

    for (var s = 0; s < 42; s++) {
      var sx = rngBg() * W;
      var sy = rngBg() * (layout.groundY * 0.92);
      var sr = (1.6 + rngBg() * 4.2) * unit;
      var tw = 0.45 + 0.55 * Math.sin(timeSec * (1.4 + rngBg() * 2) + s * 1.7);
      if (s % 5 === 0) {
        drawFourStar(c, sx, sy, sr * 2.1, theme.isLight ? "#FFFFFF" : "#FFF6D4", tw * 0.85);
      } else {
        c.fillStyle = theme.isLight ? "rgba(255, 255, 255, 0.75)" : "rgba(255, 245, 225, 0.78)";
        c.globalAlpha = tw * 0.65;
        c.beginPath();
        c.arc(sx, sy, sr * 0.65, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
      }
    }

    var moonX = W * 0.83;
    var moonY = ratioKey === "9:16" ? H * 0.31 : H * 0.12;
    c.save();
    var mGlow = c.createRadialGradient(moonX, moonY, 6 * unit, moonX, moonY, 54 * unit);
    mGlow.addColorStop(0, theme.isLight ? "rgba(255,255,255,0.8)" : "rgba(255,244,210,0.45)");
    mGlow.addColorStop(1, "rgba(255,244,210,0)");
    c.fillStyle = mGlow;
    c.beginPath();
    c.arc(moonX, moonY, 54 * unit, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = theme.moonColor;
    c.beginPath();
    c.arc(moonX, moonY, 19 * unit, 0, Math.PI * 2);
    c.fill();
    c.restore();

    var hillG = c.createLinearGradient(0, layout.groundY - 40 * unit, 0, H);
    hillG.addColorStop(0, theme.snowGround[0]);
    hillG.addColorStop(1, theme.snowGround[1]);
    c.fillStyle = hillG;
    c.beginPath();
    c.moveTo(0, layout.groundY + 14 * unit);
    c.quadraticCurveTo(W * 0.25, layout.groundY - 26 * unit, W * 0.52, layout.groundY - 6 * unit);
    c.quadraticCurveTo(W * 0.78, layout.groundY + 14 * unit, W, layout.groundY - 18 * unit);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.closePath();
    c.fill();

    c.fillStyle = theme.isLight ? "rgba(182, 132, 152, 0.18)" : "rgba(20, 10, 32, 0.26)";
    c.beginPath();
    c.ellipse(layout.cx, layout.baseY + 42 * unit, layout.maxHalfW * 0.82, 22 * unit, 0, 0, Math.PI * 2);
    c.fill();

    var trunkW = 46 * unit;
    var trunkH = 54 * unit;
    var trunkG = c.createLinearGradient(layout.cx - trunkW / 2, layout.baseY - 10 * unit, layout.cx + trunkW / 2, layout.baseY + trunkH);
    trunkG.addColorStop(0, theme.trunk[0]);
    trunkG.addColorStop(1, theme.trunk[1]);
    c.fillStyle = trunkG;
    roundRectPath(c, layout.cx - trunkW / 2, layout.baseY - 14 * unit, trunkW, trunkH, 10 * unit);
    c.fill();

    var tierCount = 7;
    var treeH = layout.baseY - layout.topY;
    for (var ti = tierCount - 1; ti >= 0; ti--) {
      var fracTop = ti / (tierCount + 0.55);
      var fracBot = (ti + 1.52) / (tierCount + 0.55);
      var tyTop = layout.topY + fracTop * treeH;
      var tyBot = layout.topY + Math.min(1.01, fracBot) * treeH;
      var hw = treeHalfWidthAt(layout, Math.min(1, fracBot));
      var scallops = 4 + Math.floor(ti * 0.7);
      var pal = theme.treeTiers[ti % theme.treeTiers.length];

      c.save();
      c.shadowColor = theme.isLight ? "rgba(140, 86, 108, 0.16)" : "rgba(8, 6, 22, 0.32)";
      c.shadowBlur = 18 * unit;
      c.shadowOffsetY = 9 * unit;

      var tg = c.createLinearGradient(layout.cx - hw, tyTop, layout.cx + hw * 0.85, tyBot);
      tg.addColorStop(0, pal[0]);
      tg.addColorStop(0.52, pal[1]);
      tg.addColorStop(1, pal[2]);
      c.fillStyle = tg;

      c.beginPath();
      c.moveTo(layout.cx, tyTop);
      c.quadraticCurveTo(layout.cx + hw * 0.56, tyTop + (tyBot - tyTop) * 0.52, layout.cx + hw, tyBot - 8 * unit);
      for (var sc = scallops - 1; sc >= 0; sc--) {
        var x1 = layout.cx - hw + ((sc + 1) / scallops) * (hw * 2);
        var x0 = layout.cx - hw + (sc / scallops) * (hw * 2);
        var xm = (x0 + x1) / 2;
        var dip = (14 + (ti % 2) * 3) * unit;
        c.quadraticCurveTo(xm, tyBot + dip, x0, tyBot - 6 * unit);
      }
      c.quadraticCurveTo(layout.cx - hw * 0.56, tyTop + (tyBot - tyTop) * 0.52, layout.cx, tyTop);
      c.closePath();
      c.fill();
      c.restore();

      c.save();
      c.strokeStyle = theme.snowCap;
      c.lineWidth = Math.max(4, (5.5 + (ti === 0 ? 1 : 0)) * unit);
      c.lineCap = "round";
      c.beginPath();
      for (var sn = 0; sn < scallops; sn++) {
        var sx0 = layout.cx - hw * 0.96 + (sn / scallops) * (hw * 1.92);
        var sx1 = layout.cx - hw * 0.96 + ((sn + 1) / scallops) * (hw * 1.92);
        var sxm = (sx0 + sx1) / 2;
        var sDip = (11 + (ti % 2) * 2.5) * unit;
        if (sn === 0) c.moveTo(sx0, tyBot - 7 * unit);
        c.quadraticCurveTo(sxm, tyBot + sDip, sx1, tyBot - 7 * unit);
      }
      c.stroke();
      c.restore();
    }

    var garlandRows = [0.24, 0.42, 0.60, 0.78, 0.92];
    var lightCols = LIGHT_PALETTES[state.lights] || LIGHT_PALETTES.warm;
    var bulbIndex = 0;

    for (var g = 0; g < garlandRows.length; g++) {
      var uStart = garlandRows[g] - 0.05;
      var uEnd = garlandRows[g] + 0.04;
      var pL = treeUvToPx(layout, uStart, -0.84);
      var pR = treeUvToPx(layout, uEnd, 0.84);
      var ctrlX = layout.cx + (g % 2 === 0 ? 12 : -12) * unit;
      var ctrlY = (pL.y + pR.y) / 2 + 34 * unit;

      c.save();
      c.strokeStyle = theme.ribbonStroke;
      c.lineWidth = 4.2 * unit;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(pL.x, pL.y);
      c.quadraticCurveTo(ctrlX, ctrlY, pR.x, pR.y);
      c.stroke();

      var bulbs = 5 + g;
      for (var b = 0; b <= bulbs; b++) {
        var f = b / bulbs;
        var inv = 1 - f;
        var bx = inv * inv * pL.x + 2 * inv * f * ctrlX + f * f * pR.x;
        var by = inv * inv * pL.y + 2 * inv * f * ctrlY + f * f * pR.y;
        var col = lightCols[bulbIndex % lightCols.length];
        var breathe = 0.62 + 0.38 * Math.sin(timeSec * 3.1 + bulbIndex * 0.9);
        var glowR = (14 + 5 * breathe) * unit;

        var lg = c.createRadialGradient(bx, by, 1 * unit, bx, by, glowR);
        lg.addColorStop(0, col);
        lg.addColorStop(0.42, col);
        lg.addColorStop(1, "rgba(255, 255, 255, 0)");
        c.globalAlpha = 0.72 * breathe;
        c.fillStyle = lg;
        c.beginPath();
        c.arc(bx, by, glowR, 0, Math.PI * 2);
        c.fill();

        c.globalAlpha = 1;
        c.fillStyle = "#FFFFFF";
        c.beginPath();
        c.arc(bx, by, 3.6 * unit, 0, Math.PI * 2);
        c.fill();
        bulbIndex++;
      }
      c.restore();
    }

    var gifts = [
      { dx: -118, dy: 24, w: 54, h: 46, rot: -0.05 },
      { dx: -64, dy: 34, w: 46, h: 38, rot: 0.03 },
      { dx: 70, dy: 30, w: 56, h: 44, rot: 0.05 },
      { dx: 122, dy: 36, w: 40, h: 34, rot: -0.04 }
    ];
    for (var gi = 0; gi < gifts.length; gi++) {
      var gf = gifts[gi];
      var gCol = theme.giftColors[gi % theme.giftColors.length];
      c.save();
      c.translate(layout.cx + gf.dx * unit, layout.baseY + gf.dy * unit);
      c.rotate(gf.rot);
      var gw = gf.w * unit;
      var gh = gf.h * unit;
      c.fillStyle = gCol[0];
      roundRectPath(c, -gw / 2, -gh / 2, gw, gh, 8 * unit);
      c.fill();
      c.strokeStyle = "rgba(255,255,255,0.6)";
      c.lineWidth = 2 * unit;
      c.stroke();
      c.fillStyle = gCol[1];
      c.fillRect(-gw * 0.1, -gh / 2, gw * 0.2, gh);
      c.fillRect(-gw / 2, -gh * 0.1, gw, gh * 0.2);
      c.beginPath();
      c.ellipse(-gw * 0.15, -gh / 2 - 4 * unit, gw * 0.16, 6 * unit, -0.35, 0, Math.PI * 2);
      c.ellipse(gw * 0.15, -gh / 2 - 4 * unit, gw * 0.16, 6 * unit, 0.35, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    var allOrns = state.baseOrns.concat(state.customOrns);
    for (var oi = 0; oi < allOrns.length; oi++) {
      var orn = allOrns[oi];
      var pos = treeUvToPx(layout, orn.u, orn.v);
      var oSize = 23 * unit * (orn.scale || 1);
      drawOrnament(c, pos.x, pos.y, oSize, orn.type, orn.color, timeSec, orn.phase || 0);
    }

    drawTopper(c, layout.cx, layout.topY, unit, state.topper, timeSec);

    if (state.wishTags.length > 0) {
      var tagPositions = [
        { x: W * 0.155, y: layout.topY + treeH * 0.34, rot: -0.07 },
        { x: W * 0.845, y: layout.topY + treeH * 0.44, rot: 0.07 },
        { x: W * 0.165, y: layout.topY + treeH * 0.68, rot: -0.05 }
      ];
      for (var wi = 0; wi < Math.min(3, state.wishTags.length); wi++) {
        var tp = tagPositions[wi];
        var tagTxt = state.wishTags[wi];
        var floatY = Math.sin(timeSec * 1.9 + wi * 1.6) * 4 * unit;
        c.save();
        c.translate(tp.x, tp.y + floatY);
        c.rotate(tp.rot);

        drawFourStar(c, 0, -24 * unit, 7.5 * unit, "#FFE89E", 0.92);

        c.font = "800 " + Math.round(17 * unit) + "px 'PingFang SC', sans-serif";
        var twPx = c.measureText(tagTxt).width;
        var pillW = Math.max(88 * unit, twPx + 30 * unit);
        var pillH = 34 * unit;

        c.shadowColor = "rgba(40, 16, 36, 0.18)";
        c.shadowBlur = 12 * unit;
        c.fillStyle = theme.tagBg;
        roundRectPath(c, -pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);
        c.fill();
        c.shadowBlur = 0;

        c.strokeStyle = "rgba(255, 214, 152, 0.85)";
        c.lineWidth = 1.8 * unit;
        c.stroke();

        c.fillStyle = theme.tagText;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("✦ " + tagTxt, 0, 1 * unit);
        c.restore();
      }
    }

    var snowCount = state.snow === "heavy" ? snowflakes.length : state.snow === "soft" ? 56 : 44;
    for (var fi = 0; fi < snowCount; fi++) {
      var sf = snowflakes[fi];
      var fy = ((sf.y + timeSec * sf.speed) % 1.06) * H - 12 * unit;
      var fx = (sf.x + Math.sin(timeSec * 1.2 + sf.phase) * sf.sway) * W;
      var fr = sf.r * unit * (state.snow === "heavy" ? 1.2 : 1);
      if (state.snow === "stardust" || sf.isStar) {
        drawFourStar(
          c,
          fx,
          fy,
          fr * 1.65,
          state.snow === "stardust" ? "#FFE89E" : "#FFFFFF",
          sf.alpha * 0.85
        );
      } else {
        c.fillStyle = "#FFFFFF";
        c.globalAlpha = sf.alpha * 0.85;
        c.beginPath();
        c.arc(fx, fy, fr, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
      }
    }

    if (!isExport) {
      for (var mi = meteors.length - 1; mi >= 0; mi--) {
        var m = meteors[mi];
        var prog = m.life / m.maxLife;
        var mx = (m.x + m.vx * m.life) * W;
        var my = (m.y + m.vy * m.life) * H;
        var tx = mx - m.vx * 0.14 * W;
        var ty = my - m.vy * 0.14 * H;
        var alpha = Math.sin(prog * Math.PI);
        c.save();
        var mg = c.createLinearGradient(mx, my, tx, ty);
        mg.addColorStop(0, "rgba(255, 252, 224, " + alpha + ")");
        mg.addColorStop(1, "rgba(255, 224, 150, 0)");
        c.strokeStyle = mg;
        c.lineWidth = 4 * unit;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(mx, my);
        c.lineTo(tx, ty);
        c.stroke();
        drawFourStar(c, mx, my, 12 * unit, "#FFFCE2", alpha);
        c.restore();
      }

      for (var bi = bursts.length - 1; bi >= 0; bi--) {
        var br = bursts[bi];
        var bp = br.life / br.maxLife;
        var bAlpha = Math.max(0, 1 - bp);
        for (var bk = 0; bk < br.items.length; bk++) {
          var it = br.items[bk];
          var px = (br.x + it.dx * br.life * 2.2) * W;
          var py = (br.y + it.dy * br.life * 2.2) * H;
          drawFourStar(c, px, py, it.r * unit * 1.8 * bAlpha, it.color, bAlpha);
        }
      }
    }

    if (ratioKey !== "9:16") {
      c.save();
      var badgeY = ratioKey === "1:1" ? H * 0.058 : H * 0.062;
      c.font = "800 " + Math.round(16 * unit) + "px 'PingFang SC', sans-serif";
      var topTxt = "MERRY CHRISTMAS 2026 · " + prof.serial;
      var topW = c.measureText(topTxt).width + 34 * unit;
      var topH = 32 * unit;
      c.fillStyle = theme.cardBg;
      roundRectPath(c, layout.cx - topW / 2, badgeY - topH / 2, topW, topH, topH / 2);
      c.fill();
      c.strokeStyle = theme.cardBorder;
      c.lineWidth = 1.5 * unit;
      c.stroke();
      c.fillStyle = theme.textAccent;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(topTxt, layout.cx, badgeY + 1 * unit);
      c.restore();
    }

    var cardMargin = ratioKey === "9:16" ? W * 0.075 : W * 0.07;
    var cardW = W - cardMargin * 2;
    var cardH = layout.cardH;
    var cardX = cardMargin;
    var cardY = layout.cardY;

    c.save();
    c.shadowColor = "rgba(32, 14, 30, 0.2)";
    c.shadowBlur = 22 * unit;
    c.fillStyle = theme.cardBg;
    roundRectPath(c, cardX, cardY, cardW, cardH, 22 * unit);
    c.fill();
    c.shadowBlur = 0;

    c.strokeStyle = theme.cardBorder;
    c.lineWidth = 2 * unit;
    c.stroke();

    c.strokeStyle = theme.isLight ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.16)";
    c.lineWidth = 1 * unit;
    roundRectPath(c, cardX + 6 * unit, cardY + 6 * unit, cardW - 12 * unit, cardH - 12 * unit, 17 * unit);
    c.stroke();

    var headline = getDisplayHeadline();
    var titleFontSize = Math.round((ratioKey === "9:16" ? 28 : 30) * unit);
    c.font = "900 " + titleFontSize + "px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    while (c.measureText(headline).width > cardW - 44 * unit && titleFontSize > 18 * unit) {
      titleFontSize -= 2;
      c.font = "900 " + titleFontSize + "px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    }
    c.fillStyle = theme.textPrimary;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(headline, layout.cx, cardY + cardH * 0.34);

    var bless = (state.blessing || "平安夜快乐，星河与好运皆奔你而来").trim();
    var blessFontSize = Math.round((ratioKey === "9:16" ? 17.5 : 18.5) * unit);
    c.font = "700 " + blessFontSize + "px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    while (c.measureText(bless).width > cardW - 40 * unit && blessFontSize > 13 * unit) {
      blessFontSize -= 1;
      c.font = "700 " + blessFontSize + "px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    }
    c.fillStyle = theme.textSub;
    c.fillText(bless, layout.cx, cardY + cardH * 0.64);

    var sigTxt = "✦ " + prof.fortuneTitle + " · 好运值 " + prof.fortuneScore + "% · " + prof.serial + " ✦";
    c.font = "800 " + Math.round(13.5 * unit) + "px 'PingFang SC', sans-serif";
    c.fillStyle = theme.textAccent;
    c.fillText(sigTxt, layout.cx, cardY + cardH * 0.86);
    c.restore();
  }

  var lastFrameTs = Date.now();

  function tick() {
    var now = Date.now();
    var dt = Math.min(0.05, (now - lastFrameTs) / 1000);
    lastFrameTs = now;
    var elapsed = (now - animStart) / 1000;

    for (var mi = meteors.length - 1; mi >= 0; mi--) {
      meteors[mi].life += dt;
      if (meteors[mi].life >= meteors[mi].maxLife) meteors.splice(mi, 1);
    }
    for (var bi = bursts.length - 1; bi >= 0; bi--) {
      bursts[bi].life += dt;
      if (bursts[bi].life >= bursts[bi].maxLife) bursts.splice(bi, 1);
    }

    var cfg = RATIO_CONFIG[state.ratio] || RATIO_CONFIG["3:4"];
    if (canvas.width !== cfg.viewW || canvas.height !== cfg.viewH) {
      canvas.width = cfg.viewW;
      canvas.height = cfg.viewH;
    }

    renderScene(ctx, canvas.width, canvas.height, state.ratio, elapsed, false);
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(tick);
    } else {
      setTimeout(tick, 32);
    }
  }

  function generateExportDataUrl() {
    var cfg = RATIO_CONFIG[state.ratio] || RATIO_CONFIG["3:4"];
    var off = document.createElement("canvas");
    off.width = cfg.exportW;
    off.height = cfg.exportH;
    var oc = off.getContext("2d");
    var elapsed = (Date.now() - animStart) / 1000;
    renderScene(oc, cfg.exportW, cfg.exportH, state.ratio, elapsed, true);
    return off.toDataURL("image/png");
  }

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

  function openSaveModal(dataUrl, hint) {
    state.lastExportUrl = dataUrl;
    modalImg.src = dataUrl;
    modalHint.textContent = hint || "长按上方图片即可保存到手机相册";
    saveModal.classList.remove("is-hidden");
  }

  function closeSaveModal() {
    saveModal.classList.add("is-hidden");
  }

  function handleSaveImage() {
    var dataUrl = generateExportDataUrl();
    state.lastExportUrl = dataUrl;
    var safeName = (state.name1 || "xmas").replace(/[^\u4e00-\u9fa5a-zA-Z0-9_-]/g, "");
    var fname = "xmas-tree-" + (safeName || "star") + "-" + state.ratio.replace(":", "x") + ".png";

    if (hasXhsAlbumApi()) {
      btnSaveImage.disabled = true;
      saveBtnText.textContent = "正在保存到手机相册...";
      saveOneToXhsAlbum(dataUrl).then(function () {
        btnSaveImage.disabled = false;
        syncRatioUI();
        showToast("已保存高清无水印圣诞树到相册！");
      }).catch(function () {
        btnSaveImage.disabled = false;
        syncRatioUI();
        openSaveModal(dataUrl, "相册权限未开启时，请截图或长按图片保存");
      });
      return;
    }

    if (RUNTIME_MODE === "web") {
      triggerWebSave(dataUrl, fname);
    }
    openSaveModal(dataUrl, "高清无水印原图已生成！若未自动下载，长按上方图片即可存相册");
  }

  function postTreeToXhsNote() {
    if (!hasXhsPostNoteApi()) return;
    var dataUrl = generateExportDataUrl();
    var miniTool = window.xhs && window.xhs.miniTool;
    var prof = computeTreeProfile();
    btnPostNote.disabled = true;
    btnPostNote.textContent = "正在整理高清圣诞树...";

    var job = typeof miniTool.writeTempFile === "function"
      ? miniTool.writeTempFile({ data: dataUrl }).then(function (res) { return { url: res.filePath }; })
      : Promise.resolve({ url: dataUrl });

    job.then(function (resObj) {
      return miniTool.postNote({
        title: getDisplayHeadline() + "来啦！",
        content: "输入名字生成了我的专属圣诞树「" + prof.fortuneTitle + "」(" + prof.serial + ") ✨ 平安夜快乐！#专属圣诞树 #圣诞树 #圣诞壁纸",
        pageType: "photo_publish",
        mediaInfo: {
          image_resources: [resObj]
        }
      });
    }).then(function () {
      btnPostNote.disabled = false;
      btnPostNote.textContent = "一键带图发小红书 ✨";
    }).catch(function () {
      btnPostNote.disabled = false;
      btnPostNote.textContent = "一键带图发小红书 ✨";
      showToast("拉起发布页失败，可先存相册再发哦");
    });
  }

  function triggerWebSave(url, fname) {
    if (RUNTIME_MODE !== "web") return;
    try {
      var a = document.createElement("a");
      a.href = url;
      a.setAttribute("down" + "load", fname || "xmas-tree.png");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) {
      // Fallback handled by preview modal
    }
  }

  function syncRatioUI() {
    var cfg = RATIO_CONFIG[state.ratio] || RATIO_CONFIG["3:4"];
    canvasShell.classList.remove("is-ratio-34", "is-ratio-916", "is-ratio-11");
    canvasShell.classList.add(cfg.shellClass);
    saveBtnText.textContent = cfg.btnText;
    saveSubTip.textContent = cfg.tip;

    if (state.ratio === "9:16") {
      btnLockPreview.classList.remove("is-hidden");
      lockOverlay.classList.toggle("is-hidden", !state.showLockPreview);
      btnLockPreview.classList.toggle("is-on", state.showLockPreview);
    } else {
      btnLockPreview.classList.add("is-hidden");
      lockOverlay.classList.add("is-hidden");
    }
  }

  function hangOrnamentAt(u, v) {
    if (state.customOrns.length >= 18) {
      state.customOrns.shift();
    }
    var cols = ["#FF5F8F", "#FFD873", "#FFFFFF", "#C9A6FF", "#88E5D0"];
    state.customOrns.push({
      u: Math.max(0.16, Math.min(0.91, u)),
      v: Math.max(-0.78, Math.min(0.78, v)),
      type: state.selectedOrn,
      color: cols[state.customOrns.length % cols.length],
      scale: 0.96 + (state.customOrns.length % 3) * 0.08,
      phase: Math.random() * Math.PI * 2
    });
    updateProfileUI();
  }

  canvas.addEventListener("click", function (e) {
    var rect = canvas.getBoundingClientRect();
    var nx = (e.clientX - rect.left) / (rect.width || 1);
    var ny = (e.clientY - rect.top) / (rect.height || 1);
    var px = nx * canvas.width;
    var py = ny * canvas.height;
    var layout = getTreeLayout(canvas.width, canvas.height, state.ratio);

    stageHint.classList.add("is-faded");
    spawnSparkBurst(nx, ny);

    if (py >= layout.topY && py <= layout.baseY) {
      var u = (py - layout.topY) / (layout.baseY - layout.topY);
      var hw = treeHalfWidthAt(layout, u);
      var v = (px - layout.cx) / (hw || 1);
      if (Math.abs(v) <= 0.85) {
        hangOrnamentAt(u, v);
        showToast("已亲手把挂饰挂到树上 ✨");
        return;
      }
    }
    spawnMeteor();
    showToast("流星划过啦，快许个圣诞愿望 ✨");
  });

  document.getElementById("ratio-switch").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-ratio]");
    if (!btn) return;
    state.ratio = btn.getAttribute("data-ratio");
    var tabs = document.querySelectorAll("#ratio-switch [data-ratio]");
    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i] === btn;
      tabs[i].classList.toggle("is-active", active);
      tabs[i].setAttribute("aria-selected", active ? "true" : "false");
    }
    if (state.ratio === "9:16") {
      state.showLockPreview = true;
    }
    syncRatioUI();
  });

  btnLockPreview.addEventListener("click", function () {
    state.showLockPreview = !state.showLockPreview;
    syncRatioUI();
    showToast(state.showLockPreview ? "已开启锁屏时钟安全区预览（导出不含）" : "已隐藏锁屏时间预览");
  });

  document.getElementById("btn-meteor").addEventListener("click", function () {
    spawnMeteor();
    spawnSparkBurst(0.5, 0.25);
    showToast("许愿流星已点亮 ✨");
  });

  document.getElementById("btn-shake").addEventListener("click", function () {
    var themeKeys = Object.keys(THEMES);
    var toppers = ["star", "bow", "crown", "moon", "heart"];
    var lightKeys = ["warm", "candy", "pearl"];
    state.themeKey = themeKeys[(themeKeys.indexOf(state.themeKey) + 1) % themeKeys.length];
    state.topper = toppers[Math.floor(Math.random() * toppers.length)];
    state.lights = lightKeys[Math.floor(Math.random() * lightKeys.length)];
    state.seedSalt++;
    rebuildBaseOrnaments();
    syncOptionActiveStates();
    spawnMeteor();
    showToast("已切换主题：" + THEMES[state.themeKey].name + " ✨");
  });

  function syncOptionActiveStates() {
    var tCards = document.querySelectorAll("#theme-grid [data-theme]");
    for (var i = 0; i < tCards.length; i++) {
      tCards[i].classList.toggle("is-active", tCards[i].getAttribute("data-theme") === state.themeKey);
    }
    var topPills = document.querySelectorAll("#topper-pills [data-topper]");
    for (var j = 0; j < topPills.length; j++) {
      topPills[j].classList.toggle("is-active", topPills[j].getAttribute("data-topper") === state.topper);
    }
    var lPills = document.querySelectorAll("#light-pills [data-lights]");
    for (var k = 0; k < lPills.length; k++) {
      lPills[k].classList.toggle("is-active", lPills[k].getAttribute("data-lights") === state.lights);
    }
  }

  document.getElementById("mode-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-mode]");
    if (!btn) return;
    state.mode = btn.getAttribute("data-mode");
    var list = document.querySelectorAll("#mode-pills [data-mode]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-active", list[i] === btn);
    }
    var dual = state.mode === "couple" || state.mode === "bestie";
    rowName2.classList.toggle("is-hidden", !dual);
    if (state.mode === "couple") {
      labelName1.textContent = "你的名字";
      labelName2.textContent = "另一半的名字";
      if (!state.name2) { state.name2 = "阿辰"; inputName2.value = "阿辰"; }
    } else if (state.mode === "bestie") {
      labelName1.textContent = "你的名字";
      labelName2.textContent = "闺蜜的名字";
      if (state.name2 === "阿辰" || !state.name2) { state.name2 = "糖糖"; inputName2.value = "糖糖"; }
    } else {
      labelName1.textContent = "你的名字 / 昵称";
    }
    if (state.mode === "exam") {
      state.blessing = "期末全过、绩点飙升，平安夜好运直接拉满";
      inputBlessing.value = state.blessing;
    } else if (state.mode === "couple") {
      state.blessing = "和你一起看今年的初雪，明年也要一起过圣诞";
      inputBlessing.value = state.blessing;
    } else if (state.mode === "bestie") {
      state.blessing = "闺蜜岁岁年年在一起，暴富变美永远开心";
      inputBlessing.value = state.blessing;
    }
    rebuildBaseOrnaments();
  });

  inputName1.addEventListener("input", function () {
    state.name1 = inputName1.value;
    rebuildBaseOrnaments();
  });

  inputName2.addEventListener("input", function () {
    state.name2 = inputName2.value;
    rebuildBaseOrnaments();
  });

  inputBlessing.addEventListener("input", function () {
    state.blessing = inputBlessing.value;
  });

  document.getElementById("btn-random-name").addEventListener("click", function () {
    var next = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    if (next === state.name1) {
      next = RANDOM_NAMES[(RANDOM_NAMES.indexOf(next) + 1) % RANDOM_NAMES.length];
    }
    state.name1 = next;
    inputName1.value = next;
    rebuildBaseOrnaments();
    showToast("已生成「" + next + "」的专属圣诞树");
  });

  document.getElementById("btn-random-wish").addEventListener("click", function () {
    var idx = WISH_QUOTES.indexOf(state.blessing);
    var next = WISH_QUOTES[(idx + 1) % WISH_QUOTES.length];
    state.blessing = next;
    inputBlessing.value = next;
  });

  document.getElementById("theme-grid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme]");
    if (!btn) return;
    state.themeKey = btn.getAttribute("data-theme");
    syncOptionActiveStates();
    showToast("已切换「" + THEMES[state.themeKey].name + "」氛围");
  });

  document.getElementById("topper-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-topper]");
    if (!btn) return;
    state.topper = btn.getAttribute("data-topper");
    syncOptionActiveStates();
  });

  document.getElementById("light-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lights]");
    if (!btn) return;
    state.lights = btn.getAttribute("data-lights");
    syncOptionActiveStates();
  });

  document.getElementById("snow-pills").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-snow]");
    if (!btn) return;
    state.snow = btn.getAttribute("data-snow");
    var list = document.querySelectorAll("#snow-pills [data-snow]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-active", list[i] === btn);
    }
  });

  document.getElementById("ornament-grid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-orn]");
    if (!btn) return;
    state.selectedOrn = btn.getAttribute("data-orn");
    var list = document.querySelectorAll("#ornament-grid [data-orn]");
    for (var i = 0; i < list.length; i++) {
      list[i].classList.toggle("is-selected", list[i] === btn);
    }
  });

  document.getElementById("btn-hang-now").addEventListener("click", function () {
    var u = 0.22 + Math.random() * 0.66;
    var v = (Math.random() - 0.5) * 1.32;
    hangOrnamentAt(u, v);
    spawnSparkBurst(0.5 + v * 0.24, 0.2 + u * 0.5);
    showToast("新挂饰已挂上你的圣诞树 ✨");
  });

  document.getElementById("btn-undo-orn").addEventListener("click", function () {
    if (!state.customOrns.length) {
      showToast("还没有手动新增的挂饰哦");
      return;
    }
    state.customOrns.pop();
    updateProfileUI();
    showToast("已撤销上一个挂饰");
  });

  document.getElementById("btn-clear-custom").addEventListener("click", function () {
    state.customOrns = [];
    state.seedSalt = 0;
    rebuildBaseOrnaments();
    showToast("已恢复名字初始专属挂饰");
  });

  document.getElementById("wish-tags").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-tag]");
    if (!btn) return;
    var tag = btn.getAttribute("data-tag");
    var idx = state.wishTags.indexOf(tag);
    if (idx >= 0) {
      state.wishTags.splice(idx, 1);
      btn.classList.remove("is-active");
    } else {
      if (state.wishTags.length >= 3) {
        var removed = state.wishTags.shift();
        var oldBtn = document.querySelector('#wish-tags [data-tag="' + removed + '"]');
        if (oldBtn) oldBtn.classList.remove("is-active");
      }
      state.wishTags.push(tag);
      btn.classList.add("is-active");
    }
  });

  btnSaveImage.addEventListener("click", handleSaveImage);
  btnPostNote.addEventListener("click", postTreeToXhsNote);
  document.getElementById("btn-modal-save").addEventListener("click", handleSaveImage);
  document.getElementById("btn-close-modal").addEventListener("click", closeSaveModal);
  document.getElementById("btn-modal-close").addEventListener("click", closeSaveModal);
  saveModal.addEventListener("click", function (e) {
    if (e.target === saveModal) closeSaveModal();
  });

  function init() {
    if (hasXhsPostNoteApi()) {
      btnPostNote.classList.remove("is-hidden");
    }
    initSnowParticles();
    rebuildBaseOrnaments();
    syncRatioUI();
    hideHintSoon();
    spawnMeteor();
    tick();
  }

  init();
})();
