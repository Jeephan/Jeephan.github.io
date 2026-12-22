(function () {
  "use strict";

  var RUNTIME_MODE = "web";

  var ANNUAL_BRACKETS = [
    { max: 36000, rate: 0.03, quick: 0 },
    { max: 144000, rate: 0.10, quick: 2520 },
    { max: 300000, rate: 0.20, quick: 16920 },
    { max: 420000, rate: 0.25, quick: 31920 },
    { max: 660000, rate: 0.30, quick: 52920 },
    { max: 960000, rate: 0.35, quick: 85920 },
    { max: Infinity, rate: 0.45, quick: 181920 }
  ];

  var BONUS_BRACKETS = [
    { max: 36000, rate: 0.03, quick: 0 },
    { max: 144000, rate: 0.10, quick: 210 },
    { max: 300000, rate: 0.20, quick: 1410 },
    { max: 420000, rate: 0.25, quick: 2660 },
    { max: 660000, rate: 0.30, quick: 4410 },
    { max: 960000, rate: 0.35, quick: 7160 },
    { max: Infinity, rate: 0.45, quick: 15160 }
  ];

  var BLIND_ZONES = [
    { safeCap: 36000, min: 36000.01, max: 38566.67, jump: "3%→10%", maxDrop: 2309.10 },
    { safeCap: 144000, min: 144000.01, max: 160500.00, jump: "10%→20%", maxDrop: 13199.20 },
    { safeCap: 300000, min: 300000.01, max: 318333.33, jump: "20%→25%", maxDrop: 13749.25 },
    { safeCap: 420000, min: 420000.01, max: 447500.00, jump: "25%→30%", maxDrop: 19249.30 },
    { safeCap: 660000, min: 660000.01, max: 706538.46, jump: "30%→35%", maxDrop: 30249.35 },
    { safeCap: 960000, min: 960000.01, max: 1120000.00, jump: "35%→45%", maxDrop: 87999.45 }
  ];

  function round2(n) { return Math.round((Number(n) || 0) * 100) / 100; }

  function fmtMoney(n) {
    var v = round2(n), sign = v < 0 ? "-" : "", abs = Math.abs(v).toFixed(2), parts = abs.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return sign + "¥" + parts[0] + (parts[1] === "00" ? "" : "." + parts[1]);
  }

  function calcAnnualTax(taxable) {
    if (taxable <= 0) return { tax: 0, rate: 0 };
    for (var i = 0; i < ANNUAL_BRACKETS.length; i++) {
      var b = ANNUAL_BRACKETS[i];
      if (taxable <= b.max) return { tax: round2(Math.max(0, taxable * b.rate - b.quick)), rate: b.rate };
    }
    return { tax: 0, rate: 0 };
  }

  function calcBonusSeparate(bonus) {
    if (bonus <= 0) return { tax: 0, rate: 0, quick: 0 };
    for (var i = 0; i < BONUS_BRACKETS.length; i++) {
      var b = BONUS_BRACKETS[i];
      if (bonus <= b.max) return { tax: round2(Math.max(0, bonus * b.rate - b.quick)), rate: b.rate, quick: b.quick };
    }
    return { tax: 0, rate: 0, quick: 0 };
  }

  function findBlindZone(bonus) {
    for (var i = 0; i < BLIND_ZONES.length; i++) {
      if (bonus >= BLIND_ZONES[i].min && bonus <= BLIND_ZONES[i].max) return BLIND_ZONES[i];
    }
    return null;
  }

  function findOptimalSplit(bonus, baseTaxableRaw) {
    if (bonus <= 0) return { sepAmount: 0, mergeAmount: 0, totalTax: calcAnnualTax(Math.max(0, baseTaxableRaw)).tax };
    var candidates = [0, bonus];
    var sepCaps = [36000, 144000, 300000, 420000, 660000, 960000];
    var annCaps = [0, 36000, 144000, 300000, 420000, 660000, 960000];
    for (var i = 0; i < sepCaps.length; i++) if (sepCaps[i] > 0 && sepCaps[i] < bonus) candidates.push(sepCaps[i]);
    for (var j = 0; j < annCaps.length; j++) {
      var x = round2(baseTaxableRaw + bonus - annCaps[j]);
      if (x > 0 && x < bonus) candidates.push(x);
    }
    var best = null;
    for (var k = 0; k < candidates.length; k++) {
      var sepAmt = round2(candidates[k]), mergeAmt = round2(bonus - sepAmt);
      var total = round2(calcBonusSeparate(sepAmt).tax + calcAnnualTax(Math.max(0, baseTaxableRaw + mergeAmt)).tax);
      if (!best || total < best.totalTax - 0.005) best = { sepAmount: sepAmt, mergeAmount: mergeAmt, totalTax: total };
    }
    return best;
  }

  var inputBonus = document.getElementById("input-bonus");
  var inputSalary = document.getElementById("input-salary");
  var inputMonths = document.getElementById("input-months");
  var inputSocial = document.getElementById("input-social");
  var inputSpecial = document.getElementById("input-special");
  var verdictPill = document.getElementById("verdict-pill");
  var verdictSave = document.getElementById("verdict-save");
  var verdictTitle = document.getElementById("verdict-title");
  var verdictDesc = document.getElementById("verdict-desc");
  var boxSep = document.getElementById("box-sep");
  var boxMer = document.getElementById("box-mer");
  var sepNetEl = document.getElementById("sep-net");
  var sepTaxEl = document.getElementById("sep-tax");
  var merNetEl = document.getElementById("mer-net");
  var merTaxEl = document.getElementById("mer-tax");
  var trapCard = document.getElementById("trap-card");
  var trapLoss = document.getElementById("trap-loss");
  var trapText = document.getElementById("trap-text");
  var splitCard = document.getElementById("split-card");
  var splitGain = document.getElementById("split-gain");
  var splitText = document.getElementById("split-text");
  var ledgerTable = document.getElementById("ledger-table");
  var zonesList = document.getElementById("zones-list");
  var saveModal = document.getElementById("save-modal");
  var exportCanvas = document.getElementById("export-canvas");
  var modalImg = document.getElementById("modal-img");
  var modalHint = document.getElementById("modal-hint");
  var toastEl = document.getElementById("toast");

  var lastSummary = null, lastDataUrl = "", toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg; toastEl.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.add("is-hidden"); }, 2400);
  }

  function readNum(el, minV, maxV) {
    var v = parseFloat(el.value);
    if (isNaN(v) || v < minV) return minV;
    return v > maxV ? maxV : v;
  }

  function computeAndRender() {
    var bonus = readNum(inputBonus, 0, 5000000);
    var salary = readNum(inputSalary, 0, 500000);
    var months = readNum(inputMonths, 1, 24);
    var social = readNum(inputSocial, 0, 100000);
    var special = readNum(inputSpecial, 0, 30000);

    var annualSalary = round2(salary * months);
    var annualDeductions = round2(60000 + (social + special) * 12);
    var baseTaxableRaw = round2(annualSalary - annualDeductions);
    var baseSalaryTaxObj = calcAnnualTax(Math.max(0, baseTaxableRaw));
    var sepObj = calcBonusSeparate(bonus);
    var totalTaxSeparate = round2(baseSalaryTaxObj.tax + sepObj.tax);
    var bonusNetSeparate = round2(bonus - sepObj.tax);

    var totalTaxMerged = calcAnnualTax(Math.max(0, baseTaxableRaw + bonus)).tax;
    var bonusTaxMerged = round2(totalTaxMerged - baseSalaryTaxObj.tax);
    var bonusNetMerged = round2(bonus - bonusTaxMerged);

    var diff = round2(totalTaxMerged - totalTaxSeparate);
    var bestSimple = diff >= 0 ? "separate" : "merged";
    var simpleBestTax = Math.min(totalTaxSeparate, totalTaxMerged);
    var simpleDiff = Math.abs(diff);

    if (bonus === 0) {
      verdictPill.textContent = "等待输入"; verdictSave.textContent = "输入年终奖立即测算";
      verdictTitle.textContent = "请先填入税前年终奖金额";
      verdictDesc.textContent = "也可以点击下方快捷金额按钮，一键体验 3.8 万或 15 万踩坑测算";
      boxSep.classList.remove("is-winner"); boxMer.classList.remove("is-winner");
    } else if (simpleDiff < 0.01) {
      verdictPill.textContent = "两种方式税额相同"; verdictSave.textContent = "无差额";
      verdictTitle.textContent = "单独计税与合并计税到手一致";
      verdictDesc.textContent = "按当前参数，两种方式年终奖均实得 " + fmtMoney(bonusNetSeparate) + "，任选其一即可。";
      boxSep.classList.add("is-winner"); boxMer.classList.add("is-winner");
    } else if (bestSimple === "separate") {
      verdictPill.textContent = "推荐：单独计税"; verdictSave.textContent = "比合并少交 " + fmtMoney(simpleDiff);
      verdictTitle.textContent = "选「单独计税」，多到手 " + fmtMoney(simpleDiff);
      verdictDesc.textContent = "年终奖单独适用 " + Math.round(sepObj.rate * 100) + "% 税率档，不拉高平时工资的综合税率。";
      boxSep.classList.add("is-winner"); boxMer.classList.remove("is-winner");
    } else {
      verdictPill.textContent = "推荐：合并计税"; verdictSave.textContent = "比单独少交 " + fmtMoney(simpleDiff);
      verdictTitle.textContent = "选「并入综合所得」，多到手 " + fmtMoney(simpleDiff);
      verdictDesc.textContent = "全年免税额度或低税率空间还未用完，把年终奖合并进综合所得更省税。";
      boxMer.classList.add("is-winner"); boxSep.classList.remove("is-winner");
    }

    sepNetEl.textContent = fmtMoney(bonusNetSeparate);
    sepTaxEl.textContent = "个税 " + fmtMoney(sepObj.tax) + "（" + Math.round(sepObj.rate * 100) + "%档）";
    merNetEl.textContent = fmtMoney(bonusNetMerged);
    merTaxEl.textContent = "新增个税 " + fmtMoney(bonusTaxMerged);

    var hitZone = findBlindZone(bonus);
    if (hitZone) {
      var safeCapNet = round2(hitZone.safeCap - calcBonusSeparate(hitZone.safeCap).tax);
      var actualDrop = round2(safeCapNet - bonusNetSeparate);
      trapCard.classList.remove("is-hidden");
      trapLoss.textContent = "比发 " + fmtMoney(hitZone.safeCap) + " 少拿 " + fmtMoney(actualDrop);
      trapText.textContent =
        "你的年终奖 " + fmtMoney(bonus) + " 刚好落在 " + fmtMoney(hitZone.min) + "–" + fmtMoney(hitZone.max) +
        " 盲区（税率由 " + hitZone.jump + " 跳档）。若走单独计税，仅到手 " + fmtMoney(bonusNetSeparate) +
        "，反而不如只发 " + fmtMoney(hitZone.safeCap) + "（到手 " + fmtMoney(safeCapNet) + "）！";
    } else {
      trapCard.classList.add("is-hidden");
    }

    var opt = findOptimalSplit(bonus, baseTaxableRaw);
    var extraSaved = round2(simpleBestTax - opt.totalTax);
    if (bonus > 0 && opt.sepAmount > 0 && opt.mergeAmount > 0 && extraSaved >= 10) {
      var optBonusNet = round2(bonus - (opt.totalTax - baseSalaryTaxObj.tax));
      splitCard.classList.remove("is-hidden");
      splitGain.textContent = "再多到手 " + fmtMoney(extraSaved);
      splitText.textContent =
        "若公司支持把奖金拆分发放：将 " + fmtMoney(opt.sepAmount) + " 作为年终奖单独计税，剩余 " +
        fmtMoney(opt.mergeAmount) + " 并入当月工资发放，年终奖实际到手可达 " + fmtMoney(optBonusNet) +
        "，比不拆分的最优方案还能再省 " + fmtMoney(extraSaved) + "！";
    } else {
      splitCard.classList.add("is-hidden");
    }

    var rows = [
      { k: "全年税前工资（" + months + "个月）", v: fmtMoney(annualSalary), cls: "" },
      { k: "全年扣除合计（6万+五险一金+专项）", v: fmtMoney(annualDeductions), cls: "" },
      { k: "不含年终奖的工资应纳税所得额", v: fmtMoney(Math.max(0, baseTaxableRaw)), cls: "" },
      { k: "单独计税 · 全年总个税", v: fmtMoney(totalTaxSeparate), cls: bestSimple === "separate" ? "is-good" : "" },
      { k: "合并计税 · 全年总个税", v: fmtMoney(totalTaxMerged), cls: bestSimple === "merged" ? "is-good" : "" },
      { k: "单独计税 · 年终奖税后到手", v: fmtMoney(bonusNetSeparate), cls: bestSimple === "separate" ? "is-good" : (hitZone ? "is-bad" : "") },
      { k: "合并计税 · 年终奖税后到手", v: fmtMoney(bonusNetMerged), cls: bestSimple === "merged" ? "is-good" : "" }
    ];
    ledgerTable.innerHTML = rows.map(function (r) {
      return '<div class="ledger-row"><span class="ledger-k">' + r.k + '</span><span class="ledger-v ' + r.cls + '">' + r.v + '</span></div>';
    }).join("");

    zonesList.innerHTML = BLIND_ZONES.map(function (z, idx) {
      var isHit = hitZone && hitZone.safeCap === z.safeCap;
      return '<div class="zone-item' + (isHit ? ' is-hit' : '') + '"><div><div class="zone-range">' + (isHit ? "⚠️ " : "") + "盲区 " + (idx + 1) + "：" + fmtMoney(z.safeCap) + " ~ " + fmtMoney(z.max) + '</div><div style="color:#64748B;margin-top:2px;">跳档 ' + z.jump + ' · 临界点 ' + fmtMoney(z.safeCap) + '</div></div><div class="zone-meta">多发1元<br/><strong>少拿 ' + fmtMoney(z.maxDrop) + '</strong></div></div>';
    }).join("");

    lastSummary = { bonus: bonus, annualSalary: annualSalary, annualDeductions: annualDeductions, sepTax: sepObj.tax, sepRate: Math.round(sepObj.rate * 100), sepNet: bonusNetSeparate, merTax: bonusTaxMerged, merNet: bonusNetMerged, bestSimple: bestSimple, simpleDiff: simpleDiff, hitZone: hitZone, opt: opt, extraSaved: extraSaved, baseSalaryTax: baseSalaryTaxObj.tax };
  }

  function roundRect(c, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + rad, y); c.lineTo(x + w - rad, y); c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad); c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h); c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad); c.quadraticCurveTo(x, y, x + rad, y); c.closePath();
  }

  function renderExportCard() {
    if (!lastSummary) computeAndRender();
    var s = lastSummary, W = 1080, H = 1440;
    exportCanvas.width = W; exportCanvas.height = H;
    var c = exportCanvas.getContext("2d");
    c.fillStyle = "#F2F5FA"; c.fillRect(0, 0, W, H);
    var grad = c.createLinearGradient(0, 0, W, 520);
    grad.addColorStop(0, "#131B2E"); grad.addColorStop(1, "#1F3052");
    c.fillStyle = grad; roundRect(c, 54, 54, W - 108, 436, 34); c.fill();

    c.fillStyle = "#5EEAD4"; c.font = "700 24px 'PingFang SC', sans-serif"; c.textAlign = "left";
    c.fillText("2026–2027 年终奖计税测算卡片", 104, 126);
    c.fillStyle = "#FFFFFF"; c.font = "900 54px 'PingFang SC', sans-serif";
    c.fillText("税前年终奖 " + fmtMoney(s.bonus), 104, 206);
    var headline = s.simpleDiff < 0.01 ? "单独计税与合并计税到手相同" : (s.bestSimple === "separate" ? "推荐「单独计税」· 省 " + fmtMoney(s.simpleDiff) : "推荐「并入综合所得」· 省 " + fmtMoney(s.simpleDiff));
    c.fillStyle = "#FCD34D"; c.font = "800 36px 'PingFang SC', sans-serif";
    c.fillText(headline, 104, 272);

    var bx1 = 104, bx2 = 556, by = 312, bw = 420, bh = 142;
    c.fillStyle = s.bestSimple === "separate" ? "rgba(13,148,136,0.34)" : "rgba(255,255,255,0.1)";
    roundRect(c, bx1, by, bw, bh, 20); c.fill();
    c.fillStyle = "#CBD5E1"; c.font = "600 22px 'PingFang SC', sans-serif"; c.fillText("方案一：年终奖单独计税", bx1 + 26, by + 42);
    c.fillStyle = "#FFFFFF"; c.font = "900 40px 'PingFang SC', sans-serif"; c.fillText("到手 " + fmtMoney(s.sepNet), bx1 + 26, by + 94);
    c.fillStyle = "#94A3B8"; c.font = "600 20px 'PingFang SC', sans-serif"; c.fillText("个税 " + fmtMoney(s.sepTax) + "（" + s.sepRate + "%档）", bx1 + 26, by + 126);

    c.fillStyle = s.bestSimple === "merged" ? "rgba(13,148,136,0.34)" : "rgba(255,255,255,0.1)";
    roundRect(c, bx2, by, bw, bh, 20); c.fill();
    c.fillStyle = "#CBD5E1"; c.font = "600 22px 'PingFang SC', sans-serif"; c.fillText("方案二：并入年度综合所得", bx2 + 26, by + 42);
    c.fillStyle = "#FFFFFF"; c.font = "900 40px 'PingFang SC', sans-serif"; c.fillText("到手 " + fmtMoney(s.merNet), bx2 + 26, by + 94);
    c.fillStyle = "#94A3B8"; c.font = "600 20px 'PingFang SC', sans-serif"; c.fillText("新增个税 " + fmtMoney(s.merTax), bx2 + 26, by + 126);

    var curY = 524;
    if (s.hitZone) {
      c.fillStyle = "#FEF2F2"; roundRect(c, 54, curY, W - 108, 166, 26); c.fill();
      c.strokeStyle = "#FCA5A5"; c.lineWidth = 3; c.stroke();
      c.fillStyle = "#DC2626"; c.font = "900 30px 'PingFang SC', sans-serif"; c.fillText("⚠️ 盲区预警：触发 " + s.hitZone.jump + " 跳档陷阱", 94, curY + 58);
      c.fillStyle = "#7F1D1D"; c.font = "600 24px 'PingFang SC', sans-serif";
      c.fillText("临界点为 " + fmtMoney(s.hitZone.safeCap) + "，落在 " + fmtMoney(s.hitZone.min) + "–" + fmtMoney(s.hitZone.max) + " 盲区内", 94, curY + 106);
      c.fillText("建议提前核对汇算方式，或参考下方最优拆分筹划方案", 94, curY + 142);
      curY += 196;
    }

    if (s.extraSaved >= 10 && s.opt.sepAmount > 0 && s.opt.mergeAmount > 0) {
      var optBonusNet = round2(s.bonus - (s.opt.totalTax - s.baseSalaryTax));
      c.fillStyle = "#FFFBEB"; roundRect(c, 54, curY, W - 108, 166, 26); c.fill();
      c.strokeStyle = "#FCD34D"; c.lineWidth = 3; c.stroke();
      c.fillStyle = "#B45309"; c.font = "900 30px 'PingFang SC', sans-serif"; c.fillText("💡 最优拆分参考：再多到手 " + fmtMoney(s.extraSaved), 94, curY + 58);
      c.fillStyle = "#78350F"; c.font = "700 25px 'PingFang SC', sans-serif"; c.fillText("单独计税 " + fmtMoney(s.opt.sepAmount) + "  +  并入工资 " + fmtMoney(s.opt.mergeAmount), 94, curY + 106);
      c.fillStyle = "#0D9488"; c.font = "800 24px 'PingFang SC', sans-serif"; c.fillText("拆分后年终奖实际到手：" + fmtMoney(optBonusNet), 94, curY + 142);
      curY += 196;
    }

    c.fillStyle = "#FFFFFF"; roundRect(c, 54, curY, W - 108, H - curY - 110, 28); c.fill();
    c.strokeStyle = "#DCE3EE"; c.lineWidth = 2; c.stroke();
    c.fillStyle = "#131B2E"; c.font = "900 30px 'PingFang SC', sans-serif"; c.fillText("年终奖六大「多发少得」盲区备忘表", 94, curY + 56);

    var rowStart = curY + 104, rowStep = Math.min(72, Math.floor((H - rowStart - 130) / 6));
    for (var i = 0; i < BLIND_ZONES.length; i++) {
      var z = BLIND_ZONES[i], ry = rowStart + i * rowStep, isHit = s.hitZone && s.hitZone.safeCap === z.safeCap;
      if (isHit) { c.fillStyle = "#FEE2E2"; roundRect(c, 84, ry - 30, W - 168, rowStep - 10, 12); c.fill(); }
      c.fillStyle = isHit ? "#DC2626" : "#1E293B"; c.font = "700 23px 'PingFang SC', sans-serif"; c.textAlign = "left";
      c.fillText((i + 1) + ". " + fmtMoney(z.safeCap) + " ~ " + fmtMoney(z.max) + "（" + z.jump + "）", 104, ry + 8);
      c.textAlign = "right"; c.fillStyle = "#DC2626"; c.fillText("多发1元少拿 " + fmtMoney(z.maxDrop), W - 104, ry + 8);
    }
    c.textAlign = "center"; c.fillStyle = "#64748B"; c.font = "600 21px 'PingFang SC', sans-serif";
    c.fillText("纯本地运算结果 · 实际纳税以个人所得税 App 年度汇算为准", W / 2, H - 50);
  }

  function triggerWebSave(url) {
    try {
      var a = document.createElement("a"); a.href = url; a.setAttribute("download", "bonus-tax-plan.png");
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }

  function exportCardNow() {
    renderExportCard();
    try { lastDataUrl = exportCanvas.toDataURL("image/png"); } catch (e) { showToast("生成失败，请重试"); return; }
    var miniTool = window.xhs && window.xhs.miniTool;
    if (miniTool && typeof miniTool.saveImageToPhotosAlbum === "function") {
      var p = typeof miniTool.writeTempFile === "function"
        ? miniTool.writeTempFile({ data: lastDataUrl }).then(function (r) { return miniTool.saveImageToPhotosAlbum({ filePath: r.filePath }); })
        : miniTool.saveImageToPhotosAlbum({ filePath: lastDataUrl });
      p.then(function () { showToast("测算卡片已保存到相册"); }).catch(function () { openModal("相册权限未开启时，请截图或重试保存"); });
      return;
    }
    if (RUNTIME_MODE === "web") triggerWebSave(lastDataUrl);
    openModal("已导出高清测算长图；若手机内置浏览器未自动下载，长按上方图片即可保存");
  }

  function openModal(msg) { modalImg.src = lastDataUrl; modalHint.textContent = msg; saveModal.classList.remove("is-hidden"); }
  function closeModal() { saveModal.classList.add("is-hidden"); }

  [inputBonus, inputSalary, inputMonths, inputSocial, inputSpecial].forEach(function (el) {
    el.addEventListener("input", function () {
      if (el === inputBonus) {
        Array.prototype.forEach.call(document.querySelectorAll("#bonus-pills .q-pill"), function (p) {
          p.classList.toggle("is-active", Number(p.getAttribute("data-val")) === Number(el.value));
        });
      }
      computeAndRender();
    });
  });

  document.getElementById("bonus-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".q-pill"); if (!pill) return;
    inputBonus.value = pill.getAttribute("data-val");
    Array.prototype.forEach.call(this.querySelectorAll(".q-pill"), function (p) { p.classList.remove("is-active"); });
    pill.classList.add("is-active"); computeAndRender();
  });

  document.getElementById("social-rate-pills").addEventListener("click", function (e) {
    var pill = e.target.closest(".mini-pill"); if (!pill) return;
    var rate = parseFloat(pill.getAttribute("data-rate")) || 0.175;
    inputSocial.value = String(Math.round(readNum(inputSalary, 0, 500000) * rate));
    computeAndRender(); showToast("已按月薪 " + (rate * 100).toFixed(1) + "% 估算五险一金");
  });

  document.getElementById("deduct-chips").addEventListener("click", function (e) {
    var chip = e.target.closest(".d-chip"); if (!chip) return;
    chip.classList.toggle("is-active");
    var sum = 0;
    Array.prototype.forEach.call(this.querySelectorAll(".d-chip.is-active"), function (c) { sum += Number(c.getAttribute("data-amt")) || 0; });
    inputSpecial.value = String(sum); computeAndRender();
  });

  document.getElementById("btn-reset").addEventListener("click", function () {
    inputBonus.value = "38000"; inputSalary.value = "12000"; inputMonths.value = "12"; inputSocial.value = "2000"; inputSpecial.value = "1500";
    Array.prototype.forEach.call(document.querySelectorAll("#bonus-pills .q-pill"), function (p) { p.classList.toggle("is-active", p.getAttribute("data-val") === "38000"); });
    Array.prototype.forEach.call(document.querySelectorAll("#deduct-chips .d-chip"), function (c, idx) { c.classList.toggle("is-active", idx === 0); });
    computeAndRender(); showToast("已恢复默认演示参数");
  });

  document.getElementById("btn-export-card").addEventListener("click", exportCardNow);
  document.getElementById("btn-modal-save").addEventListener("click", exportCardNow);
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  document.getElementById("btn-modal-close-2").addEventListener("click", closeModal);
  saveModal.addEventListener("click", function (e) { if (e.target === saveModal) closeModal(); });

  computeAndRender();
})();
