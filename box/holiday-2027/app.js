(function () {
  "use strict";

  var RUNTIME_MODE = "web";

  var HOLIDAY_DATES = {
    "2027-01-01": "元旦", "2027-01-02": "元旦", "2027-01-03": "元旦",
    "2027-02-05": "除夕", "2027-02-06": "春节", "2027-02-07": "春节",
    "2027-02-08": "春节", "2027-02-09": "春节", "2027-02-10": "春节",
    "2027-02-11": "春节", "2027-02-12": "春节", "2027-02-13": "春节",
    "2027-04-03": "清明", "2027-04-04": "清明", "2027-04-05": "清明",
    "2027-05-01": "五一", "2027-05-02": "五一", "2027-05-03": "五一",
    "2027-05-04": "五一", "2027-05-05": "五一",
    "2027-06-09": "端午",
    "2027-09-15": "中秋",
    "2027-10-01": "国庆", "2027-10-02": "国庆", "2027-10-03": "国庆",
    "2027-10-04": "国庆", "2027-10-05": "国庆", "2027-10-06": "国庆",
    "2027-10-07": "国庆"
  };

  var MAKEUP_WORKDAYS = {
    "2027-01-31": true, "2027-02-14": true, "2027-05-08": true, "2027-09-26": true, "2027-10-09": true
  };

  var COMBOS = [
    { id: "national", name: "国庆黄金周", official: "10月1日–7日（共7天，9/26、10/9补班）", leaveDays: ["2027-10-08", "2027-10-09"], totalStretch: 10, rangeText: "10月1日 – 10月10日", badge: "请2休10 · 性价比王", hot: true, tip: "请10月8日、9日（2天），直接凑出10天黄金长假", priority: 100 },
    { id: "labor", name: "五一劳动节", official: "5月1日–5日（共5天，5/8补班）", leaveDays: ["2027-05-06", "2027-05-07", "2027-05-08"], totalStretch: 9, rangeText: "5月1日 – 5月9日", badge: "请3休9 · 超划算", hot: true, tip: "节后请5月6日–8日（3天），连休9天适合出境/长途", priority: 95 },
    { id: "spring", name: "春节王炸长假", official: "2月5日(除夕)–13日（共9天，1/31、2/14补班）", leaveDays: ["2027-01-31", "2027-02-01", "2027-02-02", "2027-02-03", "2027-02-04"], totalStretch: 15, rangeText: "1月30日 – 2月13日", badge: "请5休15 · 王炸", hot: true, tip: "节前请1月31日+2月1–4日（5天），直接连休15天回家不赶路", priority: 90 },
    { id: "dragon", name: "端午小长假", official: "6月9日（周三，共1天，无调休）", leaveDays: ["2027-06-07", "2027-06-08"], totalStretch: 5, rangeText: "6月5日 – 6月9日", badge: "请2休5", hot: false, tip: "请6月7日、8日（2天），连上周末轻松休5天", priority: 82 },
    { id: "midautumn", name: "中秋小长假", official: "9月15日（周三，共1天，无调休）", leaveDays: ["2027-09-13", "2027-09-14"], totalStretch: 5, rangeText: "9月11日 – 9月15日", badge: "请2休5", hot: false, tip: "请9月13日、14日（2天），初秋错峰短途旅行刚好", priority: 80 },
    { id: "qingming", name: "清明踏青假", official: "4月3日–5日（共3天，无调休）", leaveDays: ["2027-04-06", "2027-04-07", "2027-04-08", "2027-04-09"], totalStretch: 9, rangeText: "4月3日 – 4月11日", badge: "请4休9", hot: false, tip: "节后请4月6日–9日（4天），春日赏花连休9天", priority: 72 },
    { id: "newyear", name: "元旦开门假", official: "1月1日–3日（共3天，无调休）", leaveDays: ["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08"], totalStretch: 10, rangeText: "1月1日 – 1月10日", badge: "请5休10", hot: false, tip: "节后请1月4日–8日（5天）休10天（或2026年底12/28-31请4休9）", priority: 65 }
  ];

  var POSTER_THEMES = {
    pine: { bg: "#EEF3EC", card: "#FFFFFF", ink: "#173729", muted: "#587063", accent: "#1B4332", hol: "#DF5342", holBg: "#FCE9E6", work: "#B45309", workBg: "#FEF3C7", leave: "#3454D1", leaveBg: "#3454D1", gridLine: "#DAE4DA" },
    cream: { bg: "#F8F3EA", card: "#FFFDF9", ink: "#2B241E", muted: "#7B6E62", accent: "#8C4A2F", hol: "#C84B31", holBg: "#FAE7E2", work: "#B45309", workBg: "#FDF1D6", leave: "#2E5EAA", leaveBg: "#2E5EAA", gridLine: "#E6DAC9" },
    sunset: { bg: "#FBF1EB", card: "#FFFFFF", ink: "#3B221E", muted: "#8A655D", accent: "#C95B3C", hol: "#D9483B", holBg: "#FDE7E5", work: "#B45309", workBg: "#FEF0D2", leave: "#4A47A3", leaveBg: "#4A47A3", gridLine: "#EEDAD0" },
    night: { bg: "#131C2B", card: "#1B263B", ink: "#F1F5F9", muted: "#94A3B8", accent: "#E2B15B", hol: "#FB7185", holBg: "rgba(251,113,133,0.22)", work: "#FBBF24", workBg: "rgba(251,191,36,0.20)", leave: "#60A5FA", leaveBg: "#2563EB", gridLine: "#2B3952" }
  };

  var state = { quota: 5, selectedLeaves: {}, activeMonth: 10, format: "lock-year", theme: "pine", motto: "2027 · 把年假都留给好风景" };

  var holidayListEl = document.getElementById("holiday-list");
  var monthScrollerEl = document.getElementById("month-scroller");
  var calGridEl = document.getElementById("cal-grid");
  var canvas = document.getElementById("poster-canvas");
  var ctx = canvas.getContext("2d");
  var quotaSlider = document.getElementById("quota-slider");
  var quotaVal = document.getElementById("quota-val");
  var quotaWarn = document.getElementById("quota-warn");
  var statLeaveUsed = document.getElementById("stat-leave-used");
  var statLeaveCap = document.getElementById("stat-leave-cap");
  var statTotalOff = document.getElementById("stat-total-off");
  var statLongest = document.getElementById("stat-longest");
  var saveModal = document.getElementById("save-modal");
  var modalImg = document.getElementById("modal-img");
  var modalHint = document.getElementById("modal-hint");
  var toastEl = document.getElementById("toast");

  var toastTimer = null, lastDataUrl = "";
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function makeDateKey(m, d) { return "2027-" + pad2(m) + "-" + pad2(d); }
  function daysInMonth2027(m) { return new Date(2027, m, 0).getDate(); }
  function weekdayMon0(m, d) { var w = new Date(2027, m - 1, d).getDay(); return w === 0 ? 6 : w - 1; }

  function getDayType(key, m, d) {
    if (state.selectedLeaves[key]) return "leave";
    if (HOLIDAY_DATES[key]) return "holiday";
    if (MAKEUP_WORKDAYS[key]) return "makeup";
    return weekdayMon0(m, d) >= 5 ? "weekend" : "workday";
  }

  function showToast(msg) {
    toastEl.textContent = msg; toastEl.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.add("is-hidden"); }, 2400);
  }

  function autoPlanForQuota(quota) {
    state.selectedLeaves = {};
    var remaining = quota;
    var sorted = COMBOS.slice().sort(function (a, b) { return (b.totalStretch / b.leaveDays.length) - (a.totalStretch / a.leaveDays.length); });
    for (var i = 0; i < sorted.length; i++) {
      var c = sorted[i];
      if (c.leaveDays.length <= remaining) {
        for (var j = 0; j < c.leaveDays.length; j++) state.selectedLeaves[c.leaveDays[j]] = true;
        remaining -= c.leaveDays.length;
      }
    }
    state.activeMonth = state.selectedLeaves["2027-10-08"] ? 10 : (state.selectedLeaves["2027-02-01"] ? 2 : 5);
  }

  function isComboPicked(combo) {
    for (var i = 0; i < combo.leaveDays.length; i++) if (!state.selectedLeaves[combo.leaveDays[i]]) return false;
    return true;
  }

  function computeStats() {
    var leaveCount = Object.keys(state.selectedLeaves).length;
    var streaks = [], cur = 0, curHasSpecial = false;
    for (var m = 1; m <= 12; m++) {
      var dim = daysInMonth2027(m);
      for (var d = 1; d <= dim; d++) {
        var type = getDayType(makeDateKey(m, d), m, d);
        if (type === "holiday" || type === "weekend" || type === "leave") {
          cur++; if (type === "holiday" || type === "leave") curHasSpecial = true;
        } else {
          if (cur >= 3 && curHasSpecial) streaks.push(cur);
          cur = 0; curHasSpecial = false;
        }
      }
    }
    if (cur >= 3 && curHasSpecial) streaks.push(cur);
    statLeaveUsed.textContent = String(leaveCount);
    statLeaveCap.textContent = "已用年假 / " + state.quota + "天";
    statTotalOff.textContent = String(streaks.reduce(function (a, b) { return a + b; }, 0));
    statLongest.textContent = (streaks.length ? Math.max.apply(null, streaks) : 0) + "天";
    quotaWarn.classList.toggle("is-hidden", leaveCount <= state.quota);
  }

  function renderComboCards() {
    holidayListEl.innerHTML = "";
    COMBOS.forEach(function (c) {
      var picked = isComboPicked(c);
      var el = document.createElement("div");
      el.className = "holiday-card" + (picked ? " is-picked" : "");
      el.innerHTML =
        '<div class="hol-top"><div class="hol-name-wrap"><span class="hol-name">' + c.name + '</span>' +
        '<span class="hol-badge' + (c.hot ? ' is-hot' : '') + '">' + c.badge + '</span></div>' +
        '<button type="button" class="hol-toggle" data-combo="' + c.id + '">' + (picked ? "✓ 已采用" : "+ 采用拼假") + '</button></div>' +
        '<div class="hol-meta">官方放假：' + c.official + '</div>' +
        '<div class="hol-combo">' + c.rangeText + ' · ' + c.tip + '</div>';
      holidayListEl.appendChild(el);
    });
  }

  function renderMonthScroller() {
    monthScrollerEl.innerHTML = "";
    for (var m = 1; m <= 12; m++) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "m-btn";
      if (m === state.activeMonth) btn.classList.add("is-active");
      var prefix = "2027-" + pad2(m) + "-";
      var hasLeave = Object.keys(state.selectedLeaves).some(function (k) { return k.indexOf(prefix) === 0; });
      if (hasLeave) btn.classList.add("has-leave");
      btn.setAttribute("data-month", String(m));
      btn.textContent = m + "月" + (hasLeave ? "·假" : "");
      monthScrollerEl.appendChild(btn);
    }
  }

  function renderMonthCalendar() {
    calGridEl.innerHTML = "";
    var m = state.activeMonth, firstW = weekdayMon0(m, 1), dim = daysInMonth2027(m);
    for (var b = 0; b < firstW; b++) { var empty = document.createElement("div"); empty.className = "cal-cell"; calGridEl.appendChild(empty); }
    for (var d = 1; d <= dim; d++) {
      var key = makeDateKey(m, d), type = getDayType(key, m, d);
      var cell = document.createElement("div"); cell.className = "cal-cell";
      var btn = document.createElement("button"); btn.type = "button"; btn.className = "cal-day-btn"; btn.setAttribute("data-date", key);
      if (type === "holiday") btn.classList.add("is-hol");
      else if (type === "makeup") btn.classList.add("is-work");
      else if (type === "leave") btn.classList.add("is-leave");
      else if (type === "weekend") btn.classList.add("is-wknd");
      var tagText = type === "leave" ? "年假" : (type === "holiday" ? HOLIDAY_DATES[key] : (type === "makeup" ? "班" : (type === "weekend" ? "休" : "")));
      btn.innerHTML = '<span class="cal-num">' + d + '</span><span class="cal-tag">' + (tagText || "&nbsp;") + '</span>';
      cell.appendChild(btn); calGridEl.appendChild(cell);
    }
  }

  function roundRect(c, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + rad, y); c.lineTo(x + w - rad, y); c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad); c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h); c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad); c.quadraticCurveTo(x, y, x + rad, y); c.closePath();
  }

  function drawMiniMonth(c, m, x, y, w, h, th) {
    c.save();
    c.fillStyle = th.card; roundRect(c, x, y, w, h, 16); c.fill();
    c.strokeStyle = th.gridLine; c.lineWidth = 2; c.stroke();
    c.fillStyle = th.accent; c.font = "800 22px 'PingFang SC', sans-serif"; c.textAlign = "left";
    c.fillText(m + "月", x + 16, y + 32);
    var wkNames = ["一", "二", "三", "四", "五", "六", "日"];
    var colW = (w - 24) / 7, startX = x + 12, headerY = y + 58;
    c.font = "600 13px 'PingFang SC', sans-serif"; c.textAlign = "center";
    for (var wi = 0; wi < 7; wi++) { c.fillStyle = wi >= 5 ? th.hol : th.muted; c.fillText(wkNames[wi], startX + colW * wi + colW / 2, headerY); }
    var firstW = weekdayMon0(m, 1), dim = daysInMonth2027(m), rowH = (h - 74) / 6;
    c.textBaseline = "middle";
    for (var d = 1; d <= dim; d++) {
      var idx = firstW + d - 1, col = idx % 7, row = Math.floor(idx / 7);
      var cx = startX + col * colW + colW / 2, cy = headerY + 18 + row * rowH + rowH / 2 - 4;
      var type = getDayType(makeDateKey(m, d), m, d);
      if (type === "leave") { c.fillStyle = th.leaveBg; c.beginPath(); c.arc(cx, cy, Math.min(colW, rowH) * 0.44, 0, Math.PI * 2); c.fill(); c.fillStyle = "#FFFFFF"; }
      else if (type === "holiday") { c.fillStyle = th.holBg; c.beginPath(); c.arc(cx, cy, Math.min(colW, rowH) * 0.44, 0, Math.PI * 2); c.fill(); c.fillStyle = th.hol; }
      else if (type === "makeup") { c.fillStyle = th.workBg; roundRect(c, cx - 14, cy - 12, 28, 24, 6); c.fill(); c.fillStyle = th.work; }
      else if (type === "weekend") { c.fillStyle = th.muted; }
      else { c.fillStyle = th.ink; }
      c.font = (type === "leave" || type === "holiday") ? "800 15px 'PingFang SC', sans-serif" : "600 14px 'PingFang SC', sans-serif";
      c.fillText(String(d), cx, cy);
    }
    c.restore();
  }

  function renderPosterCanvas() {
    var isLock = state.format === "lock-year" || state.format === "lock-month";
    var isYear = state.format === "lock-year" || state.format === "card-year";
    var W = 1080, H = isLock ? 1920 : 1440;
    canvas.width = W; canvas.height = H;
    var th = POSTER_THEMES[state.theme] || POSTER_THEMES.pine;
    ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
    var topPad = isLock ? 390 : 72;

    ctx.save();
    ctx.fillStyle = th.accent;
    ctx.font = "900 " + (isYear ? "56" : "68") + "px 'PingFang SC', 'Hiragino Sans GB', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(isYear ? "2027 放假拼假日历" : ("2027 年 " + state.activeMonth + " 月"), 64, topPad + 54);
    var usedLeaves = Object.keys(state.selectedLeaves).length;
    ctx.fillStyle = th.muted; ctx.font = "600 24px 'PingFang SC', sans-serif";
    ctx.fillText(usedLeaves > 0 ? ("已标记 " + usedLeaves + " 天个人年假 · 含全部法定休与调休补班") : "官方 7 大法定节假日 · 调休补班一目了然", 64, topPad + 100);
    var legY = topPad + 142, lx = 64;
    var legs = [{ label: "法定休", color: th.hol }, { label: "调休班", color: th.work }, { label: "我的年假", color: th.leave }];
    ctx.font = "700 21px 'PingFang SC', sans-serif"; ctx.textBaseline = "middle";
    for (var li = 0; li < legs.length; li++) {
      ctx.fillStyle = legs[li].color; ctx.beginPath(); ctx.arc(lx + 9, legY, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.ink; ctx.fillText(legs[li].label, lx + 26, legY); lx += 148;
    }
    ctx.restore();

    if (isYear) {
      var gx = 56, gy = topPad + 178, gw = W - 112, gh = H - gy - 118;
      var cw = (gw - 36) / 3, ch = (gh - 54) / 4;
      for (var m = 1; m <= 12; m++) {
        drawMiniMonth(ctx, m, gx + ((m - 1) % 3) * (cw + 18), gy + Math.floor((m - 1) / 3) * (ch + 18), cw, ch, th);
      }
    } else {
      var mx = 56, my = topPad + 188, mw = W - 112, mh = isLock ? 1020 : 940;
      ctx.save(); ctx.fillStyle = th.card; roundRect(ctx, mx, my, mw, mh, 28); ctx.fill();
      ctx.strokeStyle = th.gridLine; ctx.lineWidth = 3; ctx.stroke();
      var wk = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"], padX = 36, cellW = (mw - padX * 2) / 7;
      ctx.textAlign = "center"; ctx.font = "700 24px 'PingFang SC', sans-serif";
      for (var wi = 0; wi < 7; wi++) { ctx.fillStyle = wi >= 5 ? th.hol : th.muted; ctx.fillText(wk[wi], mx + padX + wi * cellW + cellW / 2, my + 62); }
      var fm = state.activeMonth, firstW = weekdayMon0(fm, 1), dim = daysInMonth2027(fm), cellH = (mh - 130) / 6;
      for (var d = 1; d <= dim; d++) {
        var idx = firstW + d - 1, col = idx % 7, row = Math.floor(idx / 7);
        var bx = mx + padX + col * cellW + 8, by = my + 96 + row * cellH + 8, bw = cellW - 16, bh = cellH - 16;
        var key = makeDateKey(fm, d), type = getDayType(key, fm, d);
        if (type === "leave") { ctx.fillStyle = th.leaveBg; roundRect(ctx, bx, by, bw, bh, 18); ctx.fill(); }
        else if (type === "holiday") { ctx.fillStyle = th.holBg; roundRect(ctx, bx, by, bw, bh, 18); ctx.fill(); }
        else if (type === "makeup") { ctx.fillStyle = th.workBg; roundRect(ctx, bx, by, bw, bh, 18); ctx.fill(); }
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = type === "leave" ? "#FFFFFF" : (type === "holiday" ? th.hol : (type === "makeup" ? th.work : (type === "weekend" ? th.muted : th.ink)));
        ctx.font = "800 36px 'PingFang SC', sans-serif";
        ctx.fillText(String(d), bx + bw / 2, by + bh * 0.42);
        var subTag = type === "leave" ? "年假" : (type === "holiday" ? HOLIDAY_DATES[key] : (type === "makeup" ? "补班" : (type === "weekend" ? "休" : "")));
        if (subTag) { ctx.font = "700 20px 'PingFang SC', sans-serif"; ctx.fillText(subTag, bx + bw / 2, by + bh * 0.74); }
      }
      ctx.restore();
    }

    ctx.save(); ctx.fillStyle = th.muted; ctx.font = "700 26px 'PingFang SC', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(state.motto || "2027 · 把年假都留给好风景", W / 2, H - 56); ctx.restore();
  }

  function refreshAll() { computeStats(); renderComboCards(); renderMonthScroller(); renderMonthCalendar(); renderPosterCanvas(); }

  function triggerWebSave(url) {
    try {
      var a = document.createElement("a"); a.href = url; a.setAttribute("download", "2027-calendar-" + state.format + ".png");
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }

  function saveWallpaper() {
    renderPosterCanvas();
    try { lastDataUrl = canvas.toDataURL("image/png"); } catch (e) { showToast("生成失败，请重试"); return; }
    var miniTool = window.xhs && window.xhs.miniTool;
    if (miniTool && typeof miniTool.saveImageToPhotosAlbum === "function") {
      var p = typeof miniTool.writeTempFile === "function"
        ? miniTool.writeTempFile({ data: lastDataUrl }).then(function (r) { return miniTool.saveImageToPhotosAlbum({ filePath: r.filePath }); })
        : miniTool.saveImageToPhotosAlbum({ filePath: lastDataUrl });
      p.then(function () { showToast("2027 日历图已保存到相册"); }).catch(function () { openModal("相册权限未开启时，请截图或重试保存"); });
      return;
    }
    if (RUNTIME_MODE === "web") triggerWebSave(lastDataUrl);
    openModal("已导出高清日历图；若手机内置浏览器未自动下载，长按上方图片即可保存到相册");
  }

  function openModal(msg) { modalImg.src = lastDataUrl; modalHint.textContent = msg; saveModal.classList.remove("is-hidden"); }
  function closeModal() { saveModal.classList.add("is-hidden"); }

  function setQuota(days) {
    state.quota = Math.max(0, Math.min(20, Number(days) || 0));
    quotaSlider.value = String(state.quota); quotaVal.textContent = state.quota + " 天";
    Array.prototype.forEach.call(document.querySelectorAll("#quota-pills .pill"), function (el) {
      el.classList.toggle("is-active", Number(el.getAttribute("data-days")) === state.quota);
    });
    autoPlanForQuota(state.quota); refreshAll();
  }

  document.getElementById("quota-pills").addEventListener("click", function (e) {
    var p = e.target.closest(".pill"); if (!p) return;
    setQuota(p.getAttribute("data-days")); showToast("已按 " + state.quota + " 天年假配出高性价比连休");
  });
  quotaSlider.addEventListener("input", function (e) { setQuota(e.target.value); });
  document.getElementById("btn-auto-plan").addEventListener("click", function () { autoPlanForQuota(state.quota); refreshAll(); showToast("已重新推荐 " + state.quota + " 天年假最优拼法"); });
  document.getElementById("btn-clear-leave").addEventListener("click", function () { state.selectedLeaves = {}; refreshAll(); showToast("已清空全部年假标记"); });

  holidayListEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".hol-toggle"); if (!btn) return;
    var id = btn.getAttribute("data-combo");
    var combo = COMBOS.filter(function (c) { return c.id === id; })[0]; if (!combo) return;
    var picked = isComboPicked(combo);
    for (var i = 0; i < combo.leaveDays.length; i++) {
      if (picked) delete state.selectedLeaves[combo.leaveDays[i]];
      else state.selectedLeaves[combo.leaveDays[i]] = true;
    }
    if (!picked) { state.activeMonth = Number(combo.leaveDays[0].slice(5, 7)); showToast("已加入「" + combo.name + "」" + combo.badge); }
    refreshAll();
  });

  monthScrollerEl.addEventListener("click", function (e) { var btn = e.target.closest(".m-btn"); if (!btn) return; state.activeMonth = Number(btn.getAttribute("data-month")) || 1; refreshAll(); });

  calGridEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".cal-day-btn"); if (!btn) return;
    var key = btn.getAttribute("data-date"); if (!key) return;
    if (HOLIDAY_DATES[key]) { showToast("当天已是法定节假日，无需请年假"); return; }
    var m = Number(key.slice(5, 7)), d = Number(key.slice(8, 10));
    if (weekdayMon0(m, d) >= 5 && !MAKEUP_WORKDAYS[key]) { showToast("当天是正常周末，无需请年假"); return; }
    if (state.selectedLeaves[key]) { delete state.selectedLeaves[key]; showToast("已取消 " + key.slice(5) + " 年假"); }
    else { state.selectedLeaves[key] = true; showToast("已标记 " + key.slice(5) + " 请年假"); }
    refreshAll();
  });

  document.getElementById("format-pills").addEventListener("click", function (e) {
    var p = e.target.closest(".pill"); if (!p) return;
    state.format = p.getAttribute("data-fmt") || "lock-year";
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (el) { el.classList.remove("is-active"); });
    p.classList.add("is-active"); renderPosterCanvas();
  });
  document.getElementById("theme-pills").addEventListener("click", function (e) {
    var p = e.target.closest(".pill"); if (!p) return;
    state.theme = p.getAttribute("data-theme") || "pine";
    Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (el) { el.classList.remove("is-active"); });
    p.classList.add("is-active"); renderPosterCanvas();
  });
  document.getElementById("motto-input").addEventListener("input", function (e) { state.motto = e.target.value; renderPosterCanvas(); });
  document.getElementById("btn-export-wallpaper").addEventListener("click", saveWallpaper);
  document.getElementById("btn-modal-save").addEventListener("click", saveWallpaper);
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  document.getElementById("btn-modal-close-2").addEventListener("click", closeModal);
  saveModal.addEventListener("click", function (e) { if (e.target === saveModal) closeModal(); });

  autoPlanForQuota(5);
  refreshAll();
})();
