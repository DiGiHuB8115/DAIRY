(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
  const STORAGE_KEY = "diary_2027_pages_v17";
  const REM_KEY = "diary_2027_reminders_v17";
  const TAGS_KEY = "diary_2027_tags_v17";
  const THEME_KEY = "diary_2027_theme_v17";
  const BACKUP_META_KEY = "diary_2027_backup_meta_v17";
  const THEME_CFG_KEY = "diary_2027_theme_cfg_v17";
  const DRIVE_CFG_KEY = "diary_2027_drive_cfg_v17";
  const DEFAULT_TAGS = ["Birthday", "Wedding", "Anniversary", "Meeting"];

  const diarySheet = document.getElementById("diarySheet");
  const dateBadgeBtn = document.getElementById("dateBadgeBtn");
  const yearBtn = document.getElementById("yearBtn");
  const yearText = document.getElementById("yearText");
  const toolsDrawer = document.getElementById("toolsDrawer");
  const pageDateInput = document.getElementById("pageDate");
  const displayDay = document.getElementById("displayDay");
  const displayMonthShort = document.getElementById("displayMonthShort");
  const displayWeekday = document.getElementById("displayWeekday");
  const displayFullDate = document.getElementById("displayFullDate");
  const pageBody = document.getElementById("pageBody");
  const imageLayer = document.getElementById("imageLayer");
  const diaryEditor = document.getElementById("diaryEditor");
  const pageVoicesEl = document.getElementById("pageVoices");
  const saveState = document.getElementById("saveState");
  const backupInfo = document.getElementById("backupInfo");
  const statusText = document.getElementById("statusText");
  const wordCount = document.getElementById("wordCount");
  const addImageBtn = document.getElementById("addImageBtn");
  const imageFileInput = document.getElementById("imageFileInput");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportPdfBtn = document.getElementById("exportPdfBtn");
  const printBtn = document.getElementById("printBtn");
  const btnAllEntries = document.getElementById("btnAllEntries");
  const btnReminders = document.getElementById("btnReminders");
  const btnCalendar = document.getElementById("btnCalendar");
  const voiceTypeBtn = document.getElementById("voiceTypeBtn");
  const recordAudioBtn = document.getElementById("recordAudioBtn");
  const themeBtn = document.getElementById("themeBtn");
  const manualBackupBtn = document.getElementById("manualBackupBtn");
  const restoreBtn = document.getElementById("restoreBtn");
  const restoreFileInput = document.getElementById("restoreFileInput");
  const driveSyncBtn = document.getElementById("driveSyncBtn");
  const autoBackupCheck = document.getElementById("autoBackupCheck");
  const panelEntries = document.getElementById("panelEntries");
  const panelReminders = document.getElementById("panelReminders");
  const panelCalendar = document.getElementById("panelCalendar");
  const panelTheme = document.getElementById("panelTheme");
  const panelDrive = document.getElementById("panelDrive");
  const entriesContainer = document.getElementById("entriesContainer");
  const tagPillsEl = document.getElementById("tagPills");
  const newTagInput = document.getElementById("newTagInput");
  const addTagBtn = document.getElementById("addTagBtn");
  const remTagSelect = document.getElementById("remTagSelect");
  const remDateInput = document.getElementById("remDateInput");
  const remTimeInput = document.getElementById("remTimeInput");
  const remDaysBefore = document.getElementById("remDaysBefore");
  const remDisplayMode = document.getElementById("remDisplayMode");
  const remRepeatYearly = document.getElementById("remRepeatYearly");
  const remNotifyBar = document.getElementById("remNotifyBar");
  const remTitleInput = document.getElementById("remTitleInput");
  const remPhoneInput = document.getElementById("remPhoneInput");
  const remWaBtn = document.getElementById("remWaBtn");
  const addRemBtn = document.getElementById("addRemBtn");
  const toggleRemAddBtn = document.getElementById("toggleRemAddBtn");
  const remAddBox = document.getElementById("remAddBox");
  const remindersContainer = document.getElementById("remindersContainer");
  const calMonthTitle = document.getElementById("calMonthTitle");
  const calGrid = document.getElementById("calGrid");
  const calPhotoCard = document.getElementById("calPhotoCard");
  const calExportPngBtn = document.getElementById("calExportPngBtn");
  const calOkBtn = document.getElementById("calOkBtn");
  const calExportPdfBtn = document.getElementById("calExportPdfBtn");
  const confirmModal = document.getElementById("confirmModal");
  const confirmTitle = document.getElementById("confirmTitle");
  const confirmMsg = document.getElementById("confirmMsg");
  const confirmYesBtn = document.getElementById("confirmYesBtn");
  const confirmNoBtn = document.getElementById("confirmNoBtn");
  const remBellBtn = document.getElementById("remBellBtn");
  const remCountdownPill = document.getElementById("remCountdownPill");
  const pngPreviewModal = document.getElementById("pngPreviewModal");
  const pngPreviewImg = document.getElementById("pngPreviewImg");
  const pngShareBtn = document.getElementById("pngShareBtn");
  const pngCloseBtn = document.getElementById("pngCloseBtn");

  const remDetailPopup = document.getElementById("remDetailPopup");
  const remDetailTitle = document.getElementById("remDetailTitle");
  const remDetailBody = document.getElementById("remDetailBody");
  const remDetailEditBtn = document.getElementById("remDetailEditBtn");
  const remDetailCloseBtn = document.getElementById("remDetailCloseBtn");

  const remActionModal = document.getElementById("remActionModal");
  const remActionTitle = document.getElementById("remActionTitle");
  const remActionMsg = document.getElementById("remActionMsg");
  const remEditForm = document.getElementById("remEditForm");
  const remEditTitle = document.getElementById("remEditTitle");
  const remEditPhone = document.getElementById("remEditPhone");
  const wishModal = document.getElementById("wishModal");
  const wishModalTitle = document.getElementById("wishModalTitle");
  const wishPreviewImg = document.getElementById("wishPreviewImg");
  const wishMsgText = document.getElementById("wishMsgText");
  const wishSendWaBtn = document.getElementById("wishSendWaBtn");
  const wishDownloadBtn = document.getElementById("wishDownloadBtn");
  const wishCloseBtn = document.getElementById("wishCloseBtn");
  const remEditTag = document.getElementById("remEditTag");
  const remEditDate = document.getElementById("remEditDate");
  const remEditDaysBefore = document.getElementById("remEditDaysBefore");
  const remEditMode = document.getElementById("remEditMode");
  const remEditYearly = document.getElementById("remEditYearly");
  const remEditNotifyBar = document.getElementById("remEditNotifyBar");
  const remActionButtons = document.getElementById("remActionButtons");
  const remEditSaveRow = document.getElementById("remEditSaveRow");
  const remEditOpenBtn = document.getElementById("remEditOpenBtn");
  const remDeleteConfirmBtn = document.getElementById("remDeleteConfirmBtn");
  const remActionCancelBtn = document.getElementById("remActionCancelBtn");
  const remEditSaveBtn = document.getElementById("remEditSaveBtn");
  const remEditCancelBtn = document.getElementById("remEditCancelBtn");

  let pendingConfirmCallback = null;
  let pages = loadJSON(STORAGE_KEY, {});
  let reminders = loadJSON(REM_KEY, []);
  let tags = loadJSON(TAGS_KEY, DEFAULT_TAGS);
  let backupMeta = loadJSON(BACKUP_META_KEY, { autoDaily: true, lastBackupDate: null });
  let currentDate = getTodayStr();
  let activeTagFilter = "ALL";
  let calCursor = new Date();
  let saveTimer = null;
  let audioCtx = null;
  let lastExportedDataUrl = "";
  let lastExportedFilename = "diary.png";
  let isFlipping = false;
  let activeReminderItem = null;
  let activeReminderDiff = 0;
  let activeReminderOccDt = null;
  let remActionTargetId = null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, isListening = false, mediaRecorder = null, audioChunks = [], recordStart = 0;

  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
  autoBackupCheck.checked = backupMeta.autoDaily !== false;
  remDateInput.value = currentDate;

  function getTodayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function loadJSON(key, fallback) {
    try { const val = JSON.parse(localStorage.getItem(key)); return val !== null && val !== undefined ? val : fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { statusText.textContent = "Storage full"; return false; }
  }
  function parseDateLocal(ds) {
    const p = ds.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function formatShortDate(dt) {
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  function isYearlyReminder(r) {
    return r && (r.repeatYearly === true || r.tag === "Birthday" || r.tag === "Anniversary");
  }
  function getOccurrenceForYear(remDateStr, baseDt, repeatYearly, daysBefore) {
    const rDt = parseDateLocal(remDateStr);
    if (!repeatYearly) return rDt;
    let occ = new Date(baseDt.getFullYear(), rDt.getMonth(), rDt.getDate());
    const diff = Math.round((occ - baseDt) / 86400000);
    if (diff < -daysBefore) {
      occ = new Date(baseDt.getFullYear() + 1, rDt.getMonth(), rDt.getDate());
    }
    return occ;
  }

  let lastWishDataUrl = "";
  let lastWishFilename = "wish-card.png";
  let lastWishPhone = "";
  let lastWishMessage = "";

  function formatWaPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.length === 10) return "91" + digits;
    if (digits.length === 11 && digits.startsWith("0")) return "91" + digits.slice(1);
    return digits;
  }

  function generateWishCardDataUrl(rem, occDt) {
    const W = 900, H = 1080;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0f2922");
    bg.addColorStop(0.5, "#194a3b");
    bg.addColorStop(1, "#0b1e18");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W/2, 540, 30, W/2, 540, 380);
    glow.addColorStop(0, "rgba(253, 224, 71, 0.30)");
    glow.addColorStop(0.5, "rgba(212, 171, 99, 0.12)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(212, 171, 99, 0.85)";
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = "rgba(255, 244, 214, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, W - 100, H - 100);

    const colors = ["#fde047", "#f59e0b", "#ec4899", "#34d399", "#60a5fa", "#ffffff"];
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.72;
      const cx = 75 + ((i * 137) % (W - 150));
      const cy = 75 + ((i * 89) % 340);
      ctx.beginPath();
      ctx.arc(cx, cy, (i % 3 === 0 ? 7 : 4.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    function drawBalloon(bx, by, br, col1, col2) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bx, by + br + 8);
      ctx.quadraticCurveTo(bx - 12, by + br + 55, bx + 6, by + br + 110);
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const bgB = ctx.createRadialGradient(bx - br*0.3, by - br*0.3, 6, bx, by, br);
      bgB.addColorStop(0, col1);
      bgB.addColorStop(1, col2);
      ctx.fillStyle = bgB;
      ctx.beginPath();
      ctx.ellipse(bx, by, br * 0.88, br, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawBalloon(150, 210, 52, "#fde68a", "#d97706");
    drawBalloon(750, 200, 52, "#fbcfe8", "#db2777");
    drawBalloon(210, 290, 38, "#6ee7b7", "#059669");
    drawBalloon(690, 285, 38, "#93c5fd", "#2563eb");

    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath(); ctx.ellipse(W/2, 668, 225, 34, 0, 0, Math.PI*2); ctx.fill();
    const plateGrad = ctx.createLinearGradient(W/2 - 210, 640, W/2 + 210, 670);
    plateGrad.addColorStop(0, "#e5e7eb"); plateGrad.addColorStop(0.5, "#ffffff"); plateGrad.addColorStop(1, "#9ca3af");
    ctx.fillStyle = plateGrad;
    ctx.beginPath(); ctx.ellipse(W/2, 650, 210, 28, 0, 0, Math.PI*2); ctx.fill();

    const tier1 = ctx.createLinearGradient(W/2 - 150, 530, W/2 + 150, 645);
    tier1.addColorStop(0, "#7c2d12"); tier1.addColorStop(0.45, "#b45309"); tier1.addColorStop(1, "#451a03");
    ctx.fillStyle = tier1;
    ctx.beginPath(); ctx.roundRect(W/2 - 155, 535, 310, 110, 22); ctx.fill();
    ctx.fillStyle = "#fffbeb";
    ctx.beginPath(); ctx.roundRect(W/2 - 158, 525, 316, 36, 18); ctx.fill();
    for (let dx = -125; dx <= 125; dx += 50) {
      ctx.beginPath(); ctx.arc(W/2 + dx, 560, 16, 0, Math.PI); ctx.fill();
    }

    const tier2 = ctx.createLinearGradient(W/2 - 105, 430, W/2 + 105, 535);
    tier2.addColorStop(0, "#9d174d"); tier2.addColorStop(0.5, "#ec4899"); tier2.addColorStop(1, "#831843");
    ctx.fillStyle = tier2;
    ctx.beginPath(); ctx.roundRect(W/2 - 105, 438, 210, 92, 18); ctx.fill();
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath(); ctx.roundRect(W/2 - 108, 428, 216, 30, 15); ctx.fill();
    for (let dx = -80; dx <= 80; dx += 40) {
      ctx.beginPath(); ctx.arc(W/2 + dx, 458, 12, 0, Math.PI); ctx.fill();
    }

    [-46, 0, 46].forEach(function (ox) {
      const cx = W/2 + ox;
      ctx.fillStyle = "#fde047";
      ctx.fillRect(cx - 8, 368, 16, 62);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(cx - 2, 368, 4, 62);
      const fGrad = ctx.createRadialGradient(cx, 352, 2, cx, 352, 22);
      fGrad.addColorStop(0, "#ffffff");
      fGrad.addColorStop(0.35, "#fde047");
      fGrad.addColorStop(0.7, "#f97316");
      fGrad.addColorStop(1, "rgba(249,115,22,0)");
      ctx.fillStyle = fGrad;
      ctx.beginPath(); ctx.arc(cx, 352, 22, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.ellipse(cx, 352, 6, 13, 0, 0, Math.PI*2); ctx.fill();
    });

    const isBday = rem.tag === "Birthday";
    const isAnniv = rem.tag === "Anniversary";
    const heading = isBday ? "HAPPY BIRTHDAY" : (isAnniv ? "HAPPY ANNIVERSARY" : rem.tag.toUpperCase());
    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "700 54px Georgia, serif";
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 14;
    ctx.fillText(heading, W/2, 165);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 66px Georgia, serif";
    ctx.fillText(rem.title, W/2, 255);
    ctx.shadowBlur = 0;

    const dateStr = occDt ? formatShortDate(occDt) : rem.date;
    ctx.fillStyle = "rgba(212, 171, 99, 0.28)";
    ctx.beginPath(); ctx.roundRect(W/2 - 140, 282, 280, 44, 22); ctx.fill();
    ctx.strokeStyle = "rgba(253, 224, 71, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#fef3c7";
    ctx.font = "700 22px sans-serif";
    ctx.fillText(dateStr, W/2, 312);

    ctx.fillStyle = "#fef9c3";
    ctx.font = "600 28px sans-serif";
    const line1 = isBday
      ? "Wishing you joy, good health,"
      : (isAnniv ? "Wishing you endless love & happiness" : "Sending you warm wishes");
    const line2 = isBday
      ? "and a wonderful year ahead!"
      : (isAnniv ? "on your special day!" : "for a great day ahead!");
    ctx.fillText(line1, W/2, 775);
    ctx.fillText(line2, W/2, 818);

    ctx.fillStyle = "#a7f3d0";
    ctx.font = "600 28px sans-serif";
    const mlLine = isBday
      ? "സന്തോഷവും ആരോഗ്യവും നിറഞ്ഞ ജന്മദിനാശംസകൾ!"
      : (isAnniv ? "സ്നേഹവും സന്തോഷവും നിറഞ്ഞ വാർഷികാശംസകൾ!" : "എല്ലാവിധ ആശംസകളും!");
    ctx.fillText(mlLine, W/2, 895);

    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("Digital Diary 2027", W/2, 995);

    return c.toDataURL("image/png");
  }

  function openWishCardModal(rem, occDt) {
    if (!rem || !wishModal) return;
    const targetDt = occDt || parseDateLocal(rem.date);
    lastWishDataUrl = generateWishCardDataUrl(rem, targetDt);
    lastWishFilename = "wish-" + (rem.title || "card").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png";
    lastWishPhone = formatWaPhone(rem.phone || "");
    const isBday = rem.tag === "Birthday";
    const isAnniv = rem.tag === "Anniversary";
    const head = isBday ? "Happy Birthday" : (isAnniv ? "Happy Anniversary" : "Warm Wishes");
    lastWishMessage = head + " " + rem.title + "! 🎉🎂\nWishing you joy, good health & happiness ahead!\n" + (isBday ? "സന്തോഷവും ആരോഗ്യവും നിറഞ്ഞ ജന്മദിനാശംസകൾ!" : "എല്ലാവിധ ആശംസകളും!");

    wishModalTitle.textContent = "Wish Card • " + rem.title;
    wishPreviewImg.src = lastWishDataUrl;
    wishMsgText.textContent = rem.phone ? ("WhatsApp: +" + lastWishPhone) : "No mobile number saved — Edit reminder to add phone number.";
    wishModal.classList.add("open");
  }

  if (wishCloseBtn) wishCloseBtn.addEventListener("click", function () { wishModal.classList.remove("open"); });
  if (wishDownloadBtn) wishDownloadBtn.addEventListener("click", function () {
    if (lastWishDataUrl) downloadDataUrl(lastWishDataUrl, lastWishFilename);
  });
  if (wishSendWaBtn) wishSendWaBtn.addEventListener("click", async function () {
    if (!lastWishDataUrl) return;
    try {
      const res = await fetch(lastWishDataUrl);
      const blob = await res.blob();
      const file = new File([blob], lastWishFilename, { type: "image/png" });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: lastWishFilename, text: lastWishMessage });
        return;
      }
    } catch (e) {}
    downloadDataUrl(lastWishDataUrl, lastWishFilename);
    const waUrl = lastWishPhone
      ? ("https://wa.me/" + lastWishPhone + "?text=" + encodeURIComponent(lastWishMessage))
      : ("https://wa.me/?text=" + encodeURIComponent(lastWishMessage));
    window.open(waUrl, "_blank");
    statusText.textContent = "PNG saved — attach in WhatsApp";
  });

  function openReminderDetailPopup(customRem) {
    const item = customRem || activeReminderItem;
    if (!item || !remDetailPopup) return;
    activeReminderItem = item;
    const currDt = parseDateLocal(currentDate);
    const yearly = isYearlyReminder(item);
    const daysBefore = typeof item.daysBefore === "number" ? item.daysBefore : 2;
    const occDt = customRem ? getOccurrenceForYear(item.date, currDt, yearly, daysBefore) : (activeReminderOccDt || parseDateLocal(item.date));
    const diffDays = Math.round((occDt - currDt) / 86400000);
    const origDt = parseDateLocal(item.date);
    const yearsCount = occDt.getFullYear() - origDt.getFullYear();
    let statusLabel = "";
    if (diffDays === 0) statusLabel = "Event day";
    else if (diffDays > 0) statusLabel = diffDays + " days left";
    else statusLabel = "Past date (" + Math.abs(diffDays) + " days ago)";

    remDetailTitle.textContent = item.tag + " • " + item.title;
    remDetailBody.innerHTML =
      "<div><strong>Event Date:</strong> " + formatShortDate(occDt) + "</div>" +
      "<div><strong>Status:</strong> " + statusLabel + "</div>" +
      "<div><strong>Repeat:</strong> " + (yearly ? "Yearly" + (yearsCount > 0 ? " (" + yearsCount + " yr)" : "") : "One-time") + "</div>" +
      "<div><strong>Original Date:</strong> " + item.date + "</div>";
    remDetailPopup.classList.add("open");
  }
  if (remDetailCloseBtn) remDetailCloseBtn.addEventListener("click", function () { remDetailPopup.classList.remove("open"); });
  if (remDetailEditBtn) {
    remDetailEditBtn.addEventListener("click", function () {
      remDetailPopup.classList.remove("open");
      openReminderManageModal(activeReminderItem, true);
    });
  }

  function openReminderManageModal(rem, startInEdit) {
    if (!rem || !remActionModal) return;
    remActionTargetId = rem.id;
    remActionTitle.textContent = rem.tag + " • " + rem.title;
    const yrLabel = isYearlyReminder(rem) ? " (Yearly)" : "";
    remActionMsg.textContent = "Date: " + rem.date + yrLabel + " • Countdown: " + (typeof rem.daysBefore === "number" ? rem.daysBefore : 2) + " days before";
    remActionModal.classList.add("open");
    if (startInEdit) {
      populateEditForm(rem);
    } else {
      remEditForm.style.display = "none";
      remEditSaveRow.style.display = "none";
      remActionButtons.style.display = "flex";
    }
  }
  function populateEditForm(rem) {
    remEditTag.innerHTML = "";
    tags.forEach(function (t) {
      const opt = document.createElement("option");
      opt.value = t; opt.textContent = t;
      if (t === rem.tag) opt.selected = true;
      remEditTag.appendChild(opt);
    });
    remEditTitle.value = rem.title || "";
    if (remEditPhone) remEditPhone.value = rem.phone || "";
    remEditDate.value = rem.date || getTodayStr();
    remEditDaysBefore.value = String(typeof rem.daysBefore === "number" ? rem.daysBefore : 2);
    remEditMode.value = rem.displayMode || "bell";
    remEditYearly.checked = isYearlyReminder(rem);
    if (remEditNotifyBar) remEditNotifyBar.checked = !!rem.notifyBar;
    remActionButtons.style.display = "none";
    remEditSaveRow.style.display = "flex";
    remEditForm.style.display = "flex";
  }
  if (remActionCancelBtn) remActionCancelBtn.addEventListener("click", function () { remActionModal.classList.remove("open"); remActionTargetId = null; });
  if (remEditOpenBtn) remEditOpenBtn.addEventListener("click", function () {
    const rem = reminders.find(function (item) { return item.id === remActionTargetId; });
    if (rem) populateEditForm(rem);
  });
  if (remEditCancelBtn) remEditCancelBtn.addEventListener("click", function () {
    remEditForm.style.display = "none"; remEditSaveRow.style.display = "none"; remActionButtons.style.display = "flex";
  });
  if (remEditSaveBtn) remEditSaveBtn.addEventListener("click", function () {
    const idx = reminders.findIndex(function (item) { return item.id === remActionTargetId; });
    if (idx === -1) return;
    const nextTitle = remEditTitle.value.trim();
    if (!nextTitle) return;
    reminders[idx] = Object.assign({}, reminders[idx], {
      title: nextTitle,
      phone: remEditPhone ? remEditPhone.value.trim() : (reminders[idx].phone || ""),
      tag: remEditTag.value || reminders[idx].tag,
      date: remEditDate.value || reminders[idx].date,
      daysBefore: Math.max(0, Math.min(365, parseInt(remEditDaysBefore.value || "0", 10))),
      displayMode: remEditMode.value || "bell",
      repeatYearly: !!remEditYearly.checked,
      notifyBar: remEditNotifyBar ? !!remEditNotifyBar.checked : !!reminders[idx].notifyBar
    });
    saveJSON(REM_KEY, reminders);
    remActionModal.classList.remove("open"); remActionTargetId = null;
    updateReminderHeaderIndicator(currentDate);
    if (panelReminders && panelReminders.classList.contains("open")) renderTagsAndReminders();
    if (panelCalendar && panelCalendar.classList.contains("open")) renderCalendar();
    if (remEditNotifyBar && remEditNotifyBar.checked) { requestNotificationPermissionIfNeeded(); setTimeout(triggerMobileReminderNotifications, 400); }
    statusText.textContent = "Reminder updated";
  });
  if (remDeleteConfirmBtn) remDeleteConfirmBtn.addEventListener("click", function () {
    const targetId = remActionTargetId;
    remActionModal.classList.remove("open"); remActionTargetId = null;
    reminders = reminders.filter(function (item) { return item.id !== targetId; });
    diaryEditor.querySelectorAll('.inline-rem-bell[data-rem-id="' + String(targetId) + '"]').forEach(function (el) { el.remove(); });
    saveCurrentPage();
    saveJSON(REM_KEY, reminders);
    updateReminderHeaderIndicator(currentDate);
    if (panelReminders && panelReminders.classList.contains("open")) renderTagsAndReminders();
    if (panelCalendar && panelCalendar.classList.contains("open")) renderCalendar();
    statusText.textContent = "Reminder deleted";
  });

  function updateReminderHeaderIndicator(dateStr) {
    const currDt = parseDateLocal(dateStr);
    let activeRem = null, minDiff = Infinity;
    reminders.forEach(function (r) {
      if (!r || !r.date) return;
      const yearly = isYearlyReminder(r);
      const daysBefore = typeof r.daysBefore === "number" ? r.daysBefore : 2;
      const occDt = getOccurrenceForYear(r.date, currDt, yearly, daysBefore);
      const diffDays = Math.round((occDt - currDt) / 86400000);
      if (diffDays === 0 || (diffDays > 0 && diffDays <= daysBefore)) {
        if (diffDays < minDiff) { minDiff = diffDays; activeRem = { rem: r, diff: diffDays, occDt: occDt, yearly: yearly }; }
      }
    });
    activeReminderItem = activeRem ? activeRem.rem : null;
    activeReminderDiff = activeRem ? activeRem.diff : 0;
    activeReminderOccDt = activeRem ? activeRem.occDt : null;

    if (!activeRem) {
      remBellBtn.classList.remove("visible");
      remCountdownPill.classList.remove("visible");
      if (remWaBtn) remWaBtn.classList.remove("visible");
      return;
    }
    if (remWaBtn) {
      const showWa = activeRem.diff === 0;
      remWaBtn.classList.toggle("visible", showWa);
    }
    const dateLabel = formatShortDate(activeRem.occDt);
    const origYear = parseDateLocal(activeRem.rem.date).getFullYear();
    const yearsCount = activeRem.occDt.getFullYear() - origYear;
    const yrSuffix = activeRem.yearly && yearsCount > 0 ? " (" + yearsCount + "yr)" : "";
    const hasCountdownMode = activeRem.rem.displayMode === "countdown";

    remBellBtn.classList.add("visible");
    if (hasCountdownMode) {
      remCountdownPill.textContent = (activeRem.diff === 0 ? "0d left" : activeRem.diff + "d left") + " • " + dateLabel + yrSuffix;
      remCountdownPill.classList.add("visible");
    } else {
      remCountdownPill.textContent = dateLabel + " • " + activeRem.rem.title + yrSuffix;
      remCountdownPill.classList.remove("visible");
    }
  }
  if (remWaBtn) remWaBtn.addEventListener("click", function (e) { e.stopPropagation(); openWishCardModal(activeReminderItem, activeReminderOccDt); });
  remBellBtn.addEventListener("click", function (e) { e.stopPropagation(); openReminderDetailPopup(); });
  remCountdownPill.addEventListener("click", function (e) { e.stopPropagation(); openReminderDetailPopup(); });

  function askYesNo(title, msg, onYes) {
    confirmTitle.textContent = title; confirmMsg.textContent = msg;
    pendingConfirmCallback = onYes; confirmModal.classList.add("open");
  }
  confirmYesBtn.addEventListener("click", function () { const cb = pendingConfirmCallback; confirmModal.classList.remove("open"); pendingConfirmCallback = null; if (cb) cb(); });
  confirmNoBtn.addEventListener("click", function () { confirmModal.classList.remove("open"); pendingConfirmCallback = null; });

  yearBtn.addEventListener("click", function (e) {
    e.preventDefault(); e.stopPropagation();
    toolsDrawer.classList.remove("reminders-focus", "calendar-focus");
    const isOpen = toolsDrawer.classList.toggle("open");
    yearBtn.classList.toggle("active", isOpen);
    yearBtn.setAttribute("aria-expanded", String(isOpen));
  });

  const standaloneCalModal = document.getElementById("standaloneCalModal");
  const scPrevMonth = document.getElementById("scPrevMonth");
  const scNextMonth = document.getElementById("scNextMonth");
  const scMonthSelect = document.getElementById("scMonthSelect");
  const scYearSelect = document.getElementById("scYearSelect");
  const scCloseBtn = document.getElementById("scCloseBtn");
  const scGrid = document.getElementById("scGrid");
  const scJumpDate = document.getElementById("scJumpDate");
  const scGoBtn = document.getElementById("scGoBtn");
  const scTodayBtn = document.getElementById("scTodayBtn");

  function populateScYearSelect() {
    if (!scYearSelect || scYearSelect.options.length > 0) return;
    for (let yr = 1990; yr <= 2050; yr++) {
      const opt = document.createElement("option");
      opt.value = String(yr);
      opt.textContent = String(yr);
      scYearSelect.appendChild(opt);
    }
  }

  function renderStandaloneCalendar() {
    if (!scGrid || !scMonthSelect || !scYearSelect) return;
    pruneEmptyPages();
    populateScYearSelect();
    const y = calCursor.getFullYear();
    const m = calCursor.getMonth();
    const todayStr = getTodayStr();
    scMonthSelect.value = String(m);
    scYearSelect.value = String(y);
    if (scJumpDate) scJumpDate.value = currentDate;

    scGrid.innerHTML = "";
    ["S", "M", "T", "W", "T", "F", "S"].forEach(function (h) {
      const el = document.createElement("div");
      el.className = "cal-3d-head";
      el.textContent = h;
      scGrid.appendChild(el);
    });

    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) {
      scGrid.appendChild(document.createElement("div"));
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const ds = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      const dtObj = parseDateLocal(ds);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-3d-day";

      const p = pages[ds];
      const hasEntry = pageHasRealContent(p);
      const hasRem = reminders.some(function (r) {
        if (!r || !r.date || !String(r.title || "").trim()) return false;
        if (r.date === ds) return true;
        if (isYearlyReminder(r)) {
          const rDt = parseDateLocal(r.date);
          return rDt.getMonth() === dtObj.getMonth() && rDt.getDate() === dtObj.getDate();
        }
        return false;
      });

      if (hasEntry) btn.classList.add("has-entry");
      if (hasRem) btn.classList.add("has-rem");
      if (hasEntry || hasRem) btn.classList.add("has-dot");
      if (ds === todayStr) btn.classList.add("today-ring");
      if (ds === currentDate) btn.classList.add("selected");

      btn.textContent = String(d);
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        loadPageForDate(ds);
        if (standaloneCalModal) standaloneCalModal.classList.remove("open");
        statusText.textContent = "Opened " + ds;
      });
      scGrid.appendChild(btn);
    }
  }

  if (scPrevMonth) scPrevMonth.addEventListener("click", function () {
    calCursor.setMonth(calCursor.getMonth() - 1);
    renderStandaloneCalendar();
  });
  if (scNextMonth) scNextMonth.addEventListener("click", function () {
    calCursor.setMonth(calCursor.getMonth() + 1);
    renderStandaloneCalendar();
  });
  if (scMonthSelect) scMonthSelect.addEventListener("change", function () {
    calCursor.setMonth(parseInt(scMonthSelect.value, 10));
    renderStandaloneCalendar();
  });
  if (scYearSelect) scYearSelect.addEventListener("change", function () {
    calCursor.setFullYear(parseInt(scYearSelect.value, 10));
    renderStandaloneCalendar();
  });
  if (scCloseBtn) scCloseBtn.addEventListener("click", function () {
    if (standaloneCalModal) standaloneCalModal.classList.remove("open");
  });
  if (scGoBtn) scGoBtn.addEventListener("click", function () {
    if (scJumpDate && scJumpDate.value) {
      loadPageForDate(scJumpDate.value);
      calCursor = parseDateLocal(scJumpDate.value);
      if (standaloneCalModal) standaloneCalModal.classList.remove("open");
      statusText.textContent = "Opened " + scJumpDate.value;
    }
  });
  if (scTodayBtn) scTodayBtn.addEventListener("click", function () {
    const t = getTodayStr();
    calCursor = parseDateLocal(t);
    loadPageForDate(t);
    if (standaloneCalModal) standaloneCalModal.classList.remove("open");
    statusText.textContent = "Today: " + t;
  });
  if (standaloneCalModal) standaloneCalModal.addEventListener("click", function (e) {
    if (e.target === standaloneCalModal) standaloneCalModal.classList.remove("open");
  });

  if (dateBadgeBtn) {
    dateBadgeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeAllBackgroundDrawers();
      calCursor = parseDateLocal(currentDate);
      if (standaloneCalModal) {
        standaloneCalModal.classList.add("open");
        renderStandaloneCalendar();
      }
    });
  }

  function openSubPanel(panelEl, remindersOnly) {
    [panelEntries, panelReminders, panelCalendar, panelTheme, panelDrive].forEach(function (p) {
      if (p && p !== panelEl) p.classList.remove("open");
    });
    const willOpen = !panelEl.classList.contains("open");
    panelEl.classList.toggle("open", willOpen);
    if (remindersOnly) {
      toolsDrawer.classList.toggle("reminders-focus", willOpen);
      if (willOpen) toolsDrawer.classList.add("open");
    } else {
      toolsDrawer.classList.remove("reminders-focus", "calendar-focus");
    }
  }
  document.querySelectorAll("[data-close-panel]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const el = document.getElementById(btn.getAttribute("data-close-panel"));
      if (el) el.classList.remove("open");
      toolsDrawer.classList.remove("reminders-focus", "calendar-focus");
    });
  });

  function getDateParts(dateStr) {
    const dt = parseDateLocal(dateStr);
    return {
      day: String(dt.getDate()).padStart(2, "0"),
      monthShort: dt.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
      weekday: dt.toLocaleDateString("en-US", { weekday: "long" }),
      full: dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      year: dt.getFullYear()
    };
  }
  function updateHeaderDate(dateStr) {
    const info = getDateParts(dateStr);
    displayDay.textContent = info.day; displayMonthShort.textContent = info.monthShort;
    displayWeekday.textContent = info.weekday; displayFullDate.textContent = info.full;
    yearText.textContent = String(info.year);
    updateReminderHeaderIndicator(dateStr);
  }
  function autoGrowEditor() { diaryEditor.style.height = "auto"; const minH = Math.max(window.innerHeight * 0.65, 360); diaryEditor.style.height = Math.max(diaryEditor.scrollHeight, minH) + "px"; }
  function getEditorText() { return (diaryEditor.innerText || diaryEditor.textContent || "").replace(/\u00a0/g, " "); }
  function getEditorHtml() { return diaryEditor.innerHTML || ""; }
  function updateWordCount() { const t = getEditorText().trim(); const c = t ? t.split(/\s+/).length : 0; wordCount.textContent = c + (c === 1 ? " word" : " words"); }
  
  function renderFreeTexts(freeTexts) {
    pageBody.querySelectorAll(".free-text-box").forEach(function (el) { el.remove(); });
    (freeTexts || []).forEach(function (ft, idx) {
      const box = document.createElement("div");
      box.className = "free-text-box";
      box.setAttribute("contenteditable", "true");
      box.setAttribute("data-ft-id", String(ft.id));
      box.style.left = (ft.x || 16) + "px";
      box.style.top = (ft.y || 16) + "px";
      if (ft.html) box.innerHTML = ft.html;
      else box.innerText = ft.text || "";
      box.addEventListener("input", function () {
        ft.text = (box.innerText || box.textContent || "").replace(/\u00a0/g, " ");
        ft.html = box.innerHTML || "";
        saveState.textContent = "Saving...";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveCurrentPage, 300);
      });
      box.addEventListener("blur", function () {
        const clean = (box.innerText || box.textContent || "").trim();
        if (!clean) {
          const entry = ensurePageObj(currentDate);
          entry.freeTexts = (entry.freeTexts || []).filter(function (item) { return String(item.id) !== String(ft.id); });
          box.remove();
          saveCurrentPage();
        }
      });
      pageBody.appendChild(box);
    });
  }

  function createFreeTextAt(clientX, clientY) {
    const bodyRect = pageBody.getBoundingClientRect();
    const x = Math.max(8, Math.min(bodyRect.width - 100, Math.round(clientX - bodyRect.left)));
    const y = Math.max(4, Math.round(clientY - bodyRect.top - 12));
    const entry = ensurePageObj(currentDate);
    if (!entry.freeTexts) entry.freeTexts = [];
    const newFt = { id: Date.now() + Math.floor(Math.random() * 1000), x: x, y: y, text: "", html: "" };
    entry.freeTexts.push(newFt);
    renderFreeTexts(entry.freeTexts);
    const created = pageBody.querySelector('.free-text-box[data-ft-id="' + String(newFt.id) + '"]');
    if (created) created.focus();
  }

  function ensurePageObj(dateStr) { if (!pages[dateStr]) pages[dateStr] = { text: "", voices: [], images: [] }; if (!pages[dateStr].images) pages[dateStr].images = []; if (!pages[dateStr].voices) pages[dateStr].voices = []; if (!pages[dateStr].freeTexts) pages[dateStr].freeTexts = []; return pages[dateStr]; }
  function loadPageForDate(dateStr) {
    currentDate = dateStr; pageDateInput.value = dateStr; updateHeaderDate(dateStr);
    const entry = pages[dateStr] || { text: "", voices: [], images: [] };
    if (entry.html) { diaryEditor.innerHTML = entry.html; } else { diaryEditor.innerText = entry.text || ""; } renderVoices(entry.voices || []); renderImages(entry.images || []); renderFreeTexts(entry.freeTexts || []);
    updateWordCount(); autoGrowEditor();
    saveState.textContent = (entry.text || (entry.voices && entry.voices.length) || (entry.images && entry.images.length)) ? "Saved" : "New page";
    applyThemeForCurrentPage();
  }
  function saveCurrentPage() {
    const existing = ensurePageObj(currentDate); existing.text = getEditorText(); existing.html = getEditorHtml(); existing.updatedAt = Date.now();
    if (!pageHasRealContent(existing)) delete pages[currentDate];
    if (saveJSON(STORAGE_KEY, pages)) saveState.textContent = "Saved";
    updateWordCount();
  }
  diaryEditor.addEventListener("input", function () {
    diaryEditor.querySelectorAll("span.diary-styled-span").forEach(function (sp) {
      if (!sp.textContent) sp.remove();
    });
    autoGrowEditor(); updateWordCount(); saveState.textContent = "Saving..."; clearTimeout(saveTimer); saveTimer = setTimeout(saveCurrentPage, 300);
  });
  window.addEventListener("resize", autoGrowEditor);
  pageDateInput.addEventListener("change", function () { if (pageDateInput.value) loadPageForDate(pageDateInput.value); });

  function focusLineAtClientY(clientY) {
    const rect = diaryEditor.getBoundingClientRect();
    const relY = Math.max(0, clientY - rect.top);
    const lineH = parseFloat(getComputedStyle(diaryEditor).lineHeight) || 34;
    const targetLine = Math.floor(relY / lineH);
    const rawText = diaryEditor.innerText || "";
    const lines = rawText.split("\n");
    if (targetLine >= lines.length) {
      const addCount = targetLine - lines.length + 1;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < addCount; i++) {
        frag.appendChild(document.createElement("br"));
      }
      const marker = document.createTextNode("\u200B");
      frag.appendChild(marker);
      diaryEditor.appendChild(frag);
      autoGrowEditor();
      diaryEditor.focus();
      const sel = window.getSelection();
      const range = document.createRange();
      range.setStart(marker, 1);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      saveCurrentPage();
    } else {
      diaryEditor.focus();
    }
  }
  diaryEditor.addEventListener("click", function (e) {
    const bell = e.target.closest(".inline-rem-bell");
    if (bell) {
      e.preventDefault();
      e.stopPropagation();
      const remId = bell.getAttribute("data-rem-id");
      const rem = reminders.find(function (item) { return String(item.id) === String(remId); });
      if (rem) {
        openReminderManageModal(rem, false);
      } else {
        askYesNo("Remove Bell?", "This reminder was deleted. Remove this bell icon?", function () {
          bell.remove();
          saveCurrentPage();
        });
      }
      return;
    }
    const sel = window.getSelection();
    if (sel && sel.toString().trim().length > 0) return;
    if (e.target === diaryEditor) {
      focusLineAtClientY(e.clientY);
    }
  });
  pageBody.addEventListener("click", function (e) {
    if (e.target === pageBody) {
      focusLineAtClientY(e.clientY);
    }
  });

  function goToTodayPage() {
    const today = getTodayStr();
    saveCurrentPage();
    playPageFlipSound();
    isFlipping = false;
    loadPageForDate(today);
    const badgeEl = dateBadgeBtn ? dateBadgeBtn.querySelector(".date-badge") : null;
    if (badgeEl) {
      badgeEl.classList.remove("flash-blink");
      void badgeEl.offsetWidth;
      badgeEl.classList.add("flash-blink");
      setTimeout(function () { badgeEl.classList.remove("flash-blink"); }, 700);
    }
    if (diarySheet) {
      diarySheet.classList.remove("today-flash");
      void diarySheet.offsetWidth;
      diarySheet.classList.add("today-flash");
      setTimeout(function () { diarySheet.classList.remove("today-flash"); }, 760);
    }
    statusText.textContent = "Today: " + today;
  }
  let lastTapTime = 0;
  document.addEventListener("dblclick", function (e) {
    if (e.target.closest("button, input, select, .modal-card, .tools-drawer, .sel-popup, .inline-rem-bell")) return;
    goToTodayPage();
  });
  document.addEventListener("touchend", function (e) {
    if (e.target.closest("button, input, select, .modal-card, .tools-drawer, .sel-popup, .inline-rem-bell")) return;
    const now = Date.now();
    if (now - lastTapTime > 50 && now - lastTapTime < 300) {
      const sel = window.getSelection();
      if (!sel || !sel.toString().trim()) {
        goToTodayPage();
      }
      lastTapTime = 0;
    } else {
      lastTapTime = now;
    }
  }, { passive: true });

  addImageBtn.addEventListener("click", function () { imageFileInput.click(); });
  imageFileInput.addEventListener("change", function () {
    const file = imageFileInput.files && imageFileInput.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      const entry = ensurePageObj(currentDate);
      entry.images.push({ id: Date.now() + Math.random(), src: String(reader.result || ""), x: 28, y: 40, locked: false });
      saveJSON(STORAGE_KEY, pages); renderImages(entry.images); statusText.textContent = "Drag photo & tap Lock";
    };
    reader.readAsDataURL(file); imageFileInput.value = "";
  });
  function renderImages(images) {
    imageLayer.innerHTML = "";
    images.forEach(function (imgObj, idx) {
      const box = document.createElement("div"); box.className = "photo-sticker" + (imgObj.locked ? " locked" : "");
      box.style.left = (imgObj.x || 24) + "px"; box.style.top = (imgObj.y || 32) + "px";
      const img = document.createElement("img"); img.src = imgObj.src; box.appendChild(img);
      const ctrls = document.createElement("div"); ctrls.className = "sticker-controls";
      const lockBtn = document.createElement("button"); lockBtn.type = "button"; lockBtn.className = "sticker-btn" + (imgObj.locked ? " lock-on" : ""); lockBtn.textContent = imgObj.locked ? "Locked" : "Lock";
      lockBtn.addEventListener("click", function (e) { e.stopPropagation(); imgObj.locked = !imgObj.locked; saveJSON(STORAGE_KEY, pages); renderImages(images); });
      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "sticker-btn del"; delBtn.textContent = "✕";
      delBtn.addEventListener("click", function (e) { e.stopPropagation(); askYesNo("Delete Photo?", "Remove this photo from the page?", function () { images.splice(idx, 1); saveJSON(STORAGE_KEY, pages); renderImages(images); }); });
      ctrls.appendChild(lockBtn); ctrls.appendChild(delBtn); box.appendChild(ctrls);
      let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0;
      box.addEventListener("pointerdown", function (e) { if (imgObj.locked || e.target.tagName === "BUTTON") return; dragging = true; box.setPointerCapture(e.pointerId); startX = e.clientX; startY = e.clientY; origX = imgObj.x || 0; origY = imgObj.y || 0; });
      box.addEventListener("pointermove", function (e) { if (!dragging || imgObj.locked) return; const maxX = Math.max(0, pageBody.clientWidth - box.offsetWidth); const maxY = Math.max(0, pageBody.clientHeight - box.offsetHeight); const nx = Math.min(maxX, Math.max(0, origX + (e.clientX - startX))); const ny = Math.min(maxY, Math.max(0, origY + (e.clientY - startY))); imgObj.x = nx; imgObj.y = ny; box.style.left = nx + "px"; box.style.top = ny + "px"; });
      box.addEventListener("pointerup", function () { if (!dragging) return; dragging = false; saveJSON(STORAGE_KEY, pages); });
      imageLayer.appendChild(box);
    });
  }

  function downloadDataUrl(dataUrl, filename) { const a = document.createElement("a"); a.href = dataUrl; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); }

  function wrapTextLines(ctx, text, maxWidth) {
    const out = [];
    const paras = String(text || "").split("\n");
    paras.forEach(function (para) {
      if (!para) { out.push(""); return; }
      const words = para.split(" ");
      let line = "";
      words.forEach(function (word) {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          out.push(line);
          line = word;
        } else {
          line = test;
        }
      });
      if (line) out.push(line);
    });
    return out;
  }

  async function exportPageAsPng() {
    const wasOpen = toolsDrawer.classList.contains("open"); toolsDrawer.classList.remove("open"); document.body.classList.add("exporting");
    try {
      const canvas = await renderPageCanvasForExport();
      const _pngUrl = canvas.toDataURL("image/png");
      openPngPreview(_pngUrl, "diary-" + currentDate + ".png");
      downloadDataUrl(_pngUrl, "diary-" + currentDate + ".png");
      statusText.textContent = "PNG exported";
    } finally {
      document.body.classList.remove("exporting");
      if (wasOpen) toolsDrawer.classList.add("open");
    }
  }
  exportPngBtn.addEventListener("click", exportPageAsPng);
  function triggerPrintFromTop() {
    const wasOpen = toolsDrawer.classList.contains("open");
    toolsDrawer.classList.remove("open");
    window.scrollTo(0, 0);
    setTimeout(function () {
      window.print();
      if (wasOpen) toolsDrawer.classList.add("open");
    }, 60);
  }
  function extractRichLinesFromEditor(rootEl, defaultColor) {
    const lines = [[]];
    function currentLine() { return lines[lines.length - 1]; }
    function pushText(txt, style) {
      const cleaned = String(txt || "").replace(/\u200B/g, "").replace(/\u00a0/g, " ");
      if (!cleaned) return;
      const parts = cleaned.split("\n");
      parts.forEach(function (part, idx) {
        if (idx > 0) lines.push([]);
        if (part) currentLine().push({ text: part, style: style });
      });
    }
    function walk(node, inheritedStyle) {
      if (node.nodeType === 3) {
        pushText(node.nodeValue, inheritedStyle);
      } else if (node.nodeType === 1) {
        if (node.classList && node.classList.contains("inline-rem-bell")) return;
        const tag = node.tagName.toUpperCase();
        if (tag === "BR") {
          lines.push([]);
          return;
        }
        const isBlock = (tag === "DIV" || tag === "P");
        if (isBlock && currentLine().length > 0) {
          lines.push([]);
        }
        const cs = getComputedStyle(node);
        const fw = parseInt(cs.fontWeight, 10) || (cs.fontWeight === "bold" || tag === "B" || tag === "STRONG" ? 700 : inheritedStyle.weight);
        const fsPx = parseFloat(node.style.fontSize) || parseFloat(cs.fontSize) || inheritedStyle.sizePx;
        const col = node.style.color || (tag === "FONT" && node.color) || inheritedStyle.color || defaultColor;
        const fam = node.style.fontFamily || inheritedStyle.family;
        const italic = (cs.fontStyle === "italic" || tag === "I" || tag === "EM") ? "italic " : "";
        const nextStyle = {
          weight: fw >= 600 ? 700 : 400,
          sizePx: fsPx,
          color: col,
          family: fam,
          italic: italic
        };
        node.childNodes.forEach(function (child) { walk(child, nextStyle); });
        if (isBlock) {
          lines.push([]);
        }
      }
    }
    const baseStyle = {
      weight: 400,
      sizePx: 16,
      color: defaultColor,
      family: "'Noto Sans Malayalam', 'Inter', sans-serif",
      italic: ""
    };
    rootEl.childNodes.forEach(function (child) { walk(child, baseStyle); });
    return lines;
  }

  function wrapRichLines(ctx, richLines, maxWidth, scale) {
    const out = [];
    richLines.forEach(function (runs) {
      if (!runs.length) {
        out.push([]);
        return;
      }
      let curLine = [];
      let curWidth = 0;
      runs.forEach(function (run) {
        const st = run.style || { weight: 400, sizePx: 16, color: "#1e1c19", family: "'Noto Sans Malayalam', 'Inter', sans-serif", italic: "" };
        const fontPx = Math.round((st.sizePx || 16) * scale);
        ctx.font = (st.italic || "") + (st.weight || 400) + " " + fontPx + "px " + (st.family || "'Noto Sans Malayalam', 'Inter', sans-serif");
        const tokens = run.text.split(/(\s+)/);
        tokens.forEach(function (tok) {
          if (!tok) return;
          const tw = ctx.measureText(tok).width;
          if (curWidth + tw > maxWidth && curLine.length > 0 && tok.trim().length > 0) {
            out.push(curLine);
            curLine = [];
            curWidth = 0;
          }
          curLine.push({ text: tok, style: st, fontPx: fontPx, width: tw });
          curWidth += tw;
        });
      });
      if (curLine.length > 0) out.push(curLine);
    });
    return out;
  }

  async function renderPageCanvasForExport() {
    const width = 900;
    const scale = 1.48;
    const baseLineH = 44;
    const marginLeft = 56;
    const maxTextW = width - marginLeft - 48;
    const isDark = document.body.classList.contains("dark");
    const defaultTextColor = isDark ? "#eeebe4" : "#1e1c19";
    const entry = pages[currentDate] || { images: [] };

    const tempC = document.createElement("canvas");
    const tempCtx = tempC.getContext("2d");
    const richLines = extractRichLinesFromEditor(diaryEditor, defaultTextColor);
    const wrappedRichLines = wrapRichLines(tempCtx, richLines, maxTextW, scale);

    const textStartY = 165;
    let totalTextHeight = 0;
    const lineHeights = wrappedRichLines.map(function (ln) {
      let maxPx = 24;
      ln.forEach(function (seg) { if (seg.fontPx > maxPx) maxPx = seg.fontPx; });
      const lh = Math.max(baseLineH, Math.round(maxPx * 1.65));
      totalTextHeight += lh;
      return lh;
    });
    const minTotalTextH = Math.max(totalTextHeight, 16 * baseLineH);
    const imgExtra = (entry.images && entry.images.length) ? entry.images.length * 280 : 0;
    const height = Math.max(1150, textStartY + minTotalTextH + imgExtra + 100);

    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = isDark ? "#191c1b" : "#fffdf8";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#1c4b3c";
    ctx.fillRect(0, 0, 12, height);
    ctx.strokeStyle = isDark ? "rgba(214, 122, 112, 0.25)" : "rgba(186, 86, 76, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(42, 120); ctx.lineTo(42, height - 40); ctx.stroke();

    ctx.fillStyle = defaultTextColor;
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText(displayFullDate.textContent, 48, 72);
    ctx.fillStyle = "#a57f3d";
    ctx.textAlign = "right";
    ctx.fillText(yearText.textContent || String(getDateParts(currentDate).year), width - 48, 72);
    ctx.textAlign = "left";

    ctx.strokeStyle = isDark ? "#2a2e2c" : "#e2dacb";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(24, 102); ctx.lineTo(width - 24, 102); ctx.stroke();

    // Draw ruled lines matching actual wrapped line heights
    ctx.strokeStyle = isDark ? "#2a2e2c" : "#e2dacb";
    ctx.lineWidth = 1;
    let drawY = textStartY;
    for (let i = 0; i < wrappedRichLines.length; i++) {
      const lh = lineHeights[i];
      drawY += lh;
      ctx.beginPath(); ctx.moveTo(24, drawY - lh + 10); ctx.lineTo(width - 24, drawY - lh + 10); ctx.stroke();
    }
    for (let y = drawY; y < height - 50; y += baseLineH) {
      ctx.beginPath(); ctx.moveTo(24, y + 10); ctx.lineTo(width - 24, y + 10); ctx.stroke();
    }

    // Draw styled text runs (preserving Bold, Font Size, Color, Italic, Font Family)
    let curY = textStartY;
    wrappedRichLines.forEach(function (ln, idx) {
      let curX = marginLeft;
      ln.forEach(function (seg) {
        const st = seg.style;
        ctx.fillStyle = st.color || defaultTextColor;
        ctx.font = (st.italic || "") + (st.weight || 400) + " " + seg.fontPx + "px " + (st.family || "'Noto Sans Malayalam', 'Inter', sans-serif");
        ctx.fillText(seg.text, curX, curY);
        curX += ctx.measureText(seg.text).width;
      });
      curY += lineHeights[idx];
    });

    let imgY = Math.max(curY, textStartY + baseLineH) + 36;
    if (entry.images && entry.images.length) {
      for (let i = 0; i < entry.images.length; i++) {
        const src = entry.images[i].src;
        if (!src) continue;
        await new Promise(function (resolve) {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = function () {
            const targetW = Math.min(340, width - marginLeft - 48);
            const ratio = img.height / (img.width || 1);
            const targetH = Math.min(260, targetW * ratio);
            ctx.drawImage(img, marginLeft, imgY, targetW, targetH);
            imgY += targetH + 24;
            resolve();
          };
          img.onerror = resolve;
          img.src = src;
        });
      }
    }
    return canvas;
  }

  async function downloadPageAsPdf() {
    const wasOpen = toolsDrawer.classList.contains("open");
    toolsDrawer.classList.remove("open");
    document.body.classList.add("exporting");
    try {
      const canvas = await renderPageCanvasForExport();
      if (window.jspdf && window.jspdf.jsPDF) {
        const pdf = new window.jspdf.jsPDF({ orientation: "p", unit: "mm", format: "a4" });
        const pageW = pdf.internal.pageSize.getWidth();
        const pageH = pdf.internal.pageSize.getHeight();
        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        const imgW = pageW - 10;
        const imgH = (canvas.height * imgW) / canvas.width;
        let heightLeft = imgH;
        let position = 5;
        pdf.addImage(imgData, "JPEG", 5, position, imgW, imgH);
        heightLeft -= (pageH - 10);
        while (heightLeft > 0) {
          pdf.addPage();
          position = heightLeft - imgH + 5;
          pdf.addImage(imgData, "JPEG", 5, position, imgW, imgH);
          heightLeft -= (pageH - 10);
        }
        pdf.save("diary-" + currentDate + ".pdf");
        statusText.textContent = "PDF downloaded";
      } else {
        triggerPrintFromTop();
      }
    } finally {
      document.body.classList.remove("exporting");
      if (wasOpen) toolsDrawer.classList.add("open");
    }
  }
  exportPdfBtn.addEventListener("click", downloadPageAsPdf);
  if (printBtn) printBtn.addEventListener("click", triggerPrintFromTop);

  btnCalendar.addEventListener("click", function () { openSubPanel(panelCalendar, false); renderCalendar(); });
  document.getElementById("calPrevBtn").addEventListener("click", function () { calCursor.setMonth(calCursor.getMonth() - 1); renderCalendar(); });
  document.getElementById("calNextBtn").addEventListener("click", function () { calCursor.setMonth(calCursor.getMonth() + 1); renderCalendar(); });
  
  function pageHasRealContent(p) {
    if (!p || typeof p !== "object") return false;
    const plainText = String(p.text || "").replace(/[\u200B\u00A0\s]+/g, "");
    const htmlStripped = String(p.html || "")
      .replace(/<span[^>]*class=["']?inline-rem-bell[^>]*>[\s\S]*?<\/span>/gi, "")
      .replace(/<br\s*\/?>/gi, "")
      .replace(/<[^>]*>/g, "")
      .replace(/[\u200B\u00A0\s]+/g, "");
    const hasText = plainText.length > 0 || htmlStripped.length > 0;
    const hasImages = Array.isArray(p.images) && p.images.some(function (im) { return im && im.src; });
    const hasVoices = Array.isArray(p.voices) && p.voices.some(function (v) { return v && v.dataUrl; });
    const hasFreeTexts = Array.isArray(p.freeTexts) && p.freeTexts.some(function (ft) {
      return ft && String(ft.text || "").replace(/[\u200B\u00A0\s]+/g, "").length > 0;
    });
    return hasText || hasImages || hasVoices || hasFreeTexts;
  }

  function pruneEmptyPages() {
    let changed = false;
    Object.keys(pages).forEach(function (ds) {
      if (!pageHasRealContent(pages[ds])) {
        delete pages[ds];
        changed = true;
      }
    });
    if (changed) saveJSON(STORAGE_KEY, pages);
  }

  function renderCalendar() {
    pruneEmptyPages();
    const y = calCursor.getFullYear(), m = calCursor.getMonth();
    const todayStr = getTodayStr();
    calMonthTitle.textContent = new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    calGrid.innerHTML = "";
    ["S","M","T","W","T","F","S"].forEach(function (h) { const el = document.createElement("div"); el.className = "cal-head"; el.textContent = h; calGrid.appendChild(el); });
    const firstDay = new Date(y, m, 1).getDay(); const daysInMonth = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) calGrid.appendChild(document.createElement("div"));
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      const dtObj = parseDateLocal(ds);
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "cal-day";
      const p = pages[ds];
      const hasEntry = pageHasRealContent(p);
      const hasRem = reminders.some(function (r) {
        if (!r || !r.date || !String(r.title || "").trim()) return false;
        if (r.date === ds) return true;
        if (isYearlyReminder(r)) { const rDt = parseDateLocal(r.date); return rDt.getMonth() === dtObj.getMonth() && rDt.getDate() === dtObj.getDate(); }
        return false;
      });
      if (hasEntry) btn.classList.add("has-entry");
      if (hasRem) btn.classList.add("has-rem");
      if (hasEntry || hasRem) btn.classList.add("has-dot");
      if (ds === todayStr) btn.classList.add("today-ring");
      if (ds === currentDate) btn.classList.add("selected");
      btn.textContent = String(d);
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        loadPageForDate(ds);
        panelCalendar.classList.remove("open");
        toolsDrawer.classList.remove("open", "calendar-focus", "reminders-focus");
        yearBtn.classList.remove("active");
        yearBtn.setAttribute("aria-expanded", "false");
        statusText.textContent = "Opened " + ds;
      });
      calGrid.appendChild(btn);
    }
    renderCalendarPhotoCard(currentDate);
  }
  function renderCalendarPhotoCard(ds) {
    const entry = pages[ds] || {}; const dtObj = parseDateLocal(ds);
    const dayRems = reminders.filter(function (r) {
      if (!r.date) return false;
      if (r.date === ds) return true;
      if (isYearlyReminder(r)) { const rDt = parseDateLocal(r.date); return rDt.getMonth() === dtObj.getMonth() && rDt.getDate() === dtObj.getDate(); }
      return false;
    });
    const photoSrc = (entry.images && entry.images[0] && entry.images[0].src) || "";
    calPhotoCard.innerHTML = '<div style="font-weight:700;font-size:0.95rem;">' + ds + '</div>' +
      (photoSrc ? '<img src="' + photoSrc + '" alt="Calendar photo" />' : '') +
      '<div style="font-size:0.86rem;white-space:pre-wrap;">' + ((entry.text || "").trim() || "No details") + '</div>' +
      (dayRems.length ? '<div style="font-size:0.78rem;color:var(--gold);font-weight:600;">' + dayRems.map(function (r) { return r.tag + ": " + r.title; }).join(" • ") + '</div>' : '');
  }
  if (calOkBtn) {
    calOkBtn.addEventListener("click", function () {
      panelCalendar.classList.remove("open");
      toolsDrawer.classList.remove("open", "calendar-focus", "reminders-focus");
      yearBtn.classList.remove("active");
      yearBtn.setAttribute("aria-expanded", "false");
      statusText.textContent = "Opened " + currentDate;
    });
  }
  calExportPngBtn.addEventListener("click", exportPageAsPng);
  calExportPdfBtn.addEventListener("click", downloadPageAsPdf);

  const NOTIFIED_KEY = "diary_2027_notified_v18";
  function requestNotificationPermissionIfNeeded() {
    try {
      if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(function () {});
      }
    } catch (e) {}
  }
  function triggerMobileReminderNotifications() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const todayStr = getTodayStr();
    const todayDt = parseDateLocal(todayStr);
    const notifiedMap = loadJSON(NOTIFIED_KEY, {});
    reminders.forEach(function (r) {
      if (!r || !r.date || !r.notifyBar) return;
      const yearly = isYearlyReminder(r);
      const daysBefore = typeof r.daysBefore === "number" ? r.daysBefore : 2;
      const occDt = getOccurrenceForYear(r.date, todayDt, yearly, daysBefore);
      const diffDays = Math.round((occDt - todayDt) / 86400000);
      if (diffDays === 0 || (diffDays > 0 && diffDays <= daysBefore)) {
        const key = String(r.id) + "_" + todayStr;
        if (notifiedMap[key]) return;
        const bodyText = diffDays === 0
          ? ("Today is " + r.tag + ": " + r.title)
          : (r.tag + ": " + r.title + " (" + diffDays + " day" + (diffDays === 1 ? "" : "s") + " left)");
        const opts = {
          body: bodyText,
          icon: "./icon-192.png",
          badge: "./icon-192.png",
          tag: "diary-rem-" + r.id,
          data: { url: "./index.html?date=" + encodeURIComponent(r.date) }
        };
        if (navigator.serviceWorker && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then(function (reg) {
            if (reg.showNotification) reg.showNotification("Digital Diary Reminder", opts);
            else new Notification("Digital Diary Reminder", opts);
          }).catch(function () {
            try { new Notification("Digital Diary Reminder", opts); } catch (e) {}
          });
        } else {
          try { new Notification("Digital Diary Reminder", opts); } catch (e) {}
        }
        notifiedMap[key] = true;
      }
    });
    saveJSON(NOTIFIED_KEY, notifiedMap);
  }

  const selPopup = document.getElementById("selPopup");
  const selFontToggleBtn = document.getElementById("selFontToggleBtn");
  const selFontPanel = document.getElementById("selFontPanel");
  const selRemBtn = document.getElementById("selRemBtn");
  const selCloseBtn = document.getElementById("selCloseBtn");
  const selBoldBtn = document.getElementById("selBoldBtn");
  const selSizeUpBtn = document.getElementById("selSizeUpBtn");
  const selSizeDownBtn = document.getElementById("selSizeDownBtn");
  const selCustomColor = document.getElementById("selCustomColor");

  const quickRemModal = document.getElementById("quickRemModal");
  const qrTitleInput = document.getElementById("qrTitleInput");
  const qrTagSelect = document.getElementById("qrTagSelect");
  const qrDateInput = document.getElementById("qrDateInput");
  const qrTimeInput = document.getElementById("qrTimeInput");
  const qrDaysBefore = document.getElementById("qrDaysBefore");
  const qrDisplayMode = document.getElementById("qrDisplayMode");
  const qrRepeatYearly = document.getElementById("qrRepeatYearly");
  const qrNotifyBar = document.getElementById("qrNotifyBar");
  const qrSaveBtn = document.getElementById("qrSaveBtn");
  const qrCloseBtn = document.getElementById("qrCloseBtn");

  let savedSelectionRange = null;
  let savedSelectedText = "";
  let currentFontSizePx = 16;
  const selLiveState = document.getElementById("selLiveState");
  const selSizeBadge = document.getElementById("selSizeBadge");

  function syncToolbarStatesFromSelection() {
    const sel = window.getSelection();
    let isBold = false;
    let activeColor = "";
    let sizePx = currentFontSizePx;

    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      const container = range.commonAncestorContainer;
      const el = container.nodeType === 1 ? container : container.parentElement;
      const styledSpan = el && el.closest ? el.closest(".diary-styled-span") : null;
      if (styledSpan) {
        const cs = getComputedStyle(styledSpan);
        const fw = parseInt(cs.fontWeight, 10) || (cs.fontWeight === "bold" ? 700 : 400);
        isBold = fw >= 600;
        const parsedSize = parseFloat(cs.fontSize);
        if (!isNaN(parsedSize)) sizePx = Math.round(parsedSize);
        if (styledSpan.style.color) activeColor = styledSpan.style.color.toLowerCase();
      }
    }

    if (selBoldBtn) {
      selBoldBtn.classList.toggle("is-on", isBold);
      selBoldBtn.setAttribute("aria-pressed", String(isBold));
    }
    if (selSizeBadge) selSizeBadge.textContent = sizePx + "px";

    document.querySelectorAll(".sel-color-dot").forEach(function (dot) {
      const c = (dot.getAttribute("data-color") || "").toLowerCase();
      const isMatch = activeColor && (c === activeColor || rgbToHexMatch(activeColor, c));
      dot.classList.toggle("active", !!isMatch);
    });

    if (selLiveState) {
      const parts = [];
      if (isBold) parts.push("Bold ON");
      parts.push(sizePx + "px");
      if (activeColor) parts.push("Color");
      selLiveState.textContent = parts.length ? parts.join(" • ") : "Default";
    }
  }

  function rgbToHexMatch(rgbStr, hexStr) {
    const m = rgbStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return false;
    const hex = "#" + [m[1], m[2], m[3]].map(function (n) { return Number(n).toString(16).padStart(2, "0"); }).join("");
    return hex.toLowerCase() === hexStr.toLowerCase();
  }

  function captureSelection() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (!diaryEditor.contains(range.commonAncestorContainer)) return;
    savedSelectionRange = range.cloneRange();
    savedSelectedText = text;
    if (selPopup) selPopup.classList.add("open");
    syncToolbarStatesFromSelection();
  }
  function restoreSelection() {
    if (!savedSelectionRange) return false;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(savedSelectionRange);
    return true;
  }
  function hideSelPopup() {
    if (selPopup) selPopup.classList.remove("open");
    if (selFontPanel) selFontPanel.classList.remove("open");
  }

  function applyInlineStyleToSelection(styleObj) {
    if (!savedSelectionRange) return;
    diaryEditor.focus();
    restoreSelection();
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    if (!diaryEditor.contains(range.commonAncestorContainer)) return;

    let existingSpan = null;
    const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
    if (startEl && startEl.classList && startEl.classList.contains("diary-styled-span") && startEl === endEl) {
      if (startEl.textContent.trim() === sel.toString().trim()) {
        existingSpan = startEl;
      }
    }

    if (existingSpan) {
      Object.keys(styleObj).forEach(function (k) {
        existingSpan.style[k] = styleObj[k];
      });
      const newRange = document.createRange();
      newRange.selectNodeContents(existingSpan);
      sel.removeAllRanges();
      sel.addRange(newRange);
      savedSelectionRange = newRange.cloneRange();
    } else {
      const span = document.createElement("span");
      span.className = "diary-styled-span";
      Object.keys(styleObj).forEach(function (k) {
        span.style[k] = styleObj[k];
      });
      try {
        const frag = range.extractContents();
        span.appendChild(frag);
        range.insertNode(span);

        const afterNode = document.createTextNode("\u200B");
        span.parentNode.insertBefore(afterNode, span.nextSibling);

        const newRange = document.createRange();
        newRange.selectNodeContents(span);
        sel.removeAllRanges();
        sel.addRange(newRange);
        savedSelectionRange = newRange.cloneRange();
      } catch (e) {}
    }
    saveCurrentPage();
  }

  diaryEditor.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      setTimeout(function () {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return;
        const container = sel.getRangeAt(0).startContainer;
        const parentEl = container.nodeType === 1 ? container : container.parentElement;
        if (parentEl && parentEl.classList && parentEl.classList.contains("diary-styled-span")) {
          const after = document.createTextNode("\u200B");
          parentEl.parentNode.insertBefore(after, parentEl.nextSibling);
          const nr = document.createRange();
          nr.setStart(after, 1);
          nr.collapse(true);
          sel.removeAllRanges();
          sel.addRange(nr);
        }
      }, 0);
    }
  });

  if (selPopup) {
    selPopup.addEventListener("mousedown", function (e) {
      if (e.target.tagName !== "INPUT") e.preventDefault();
    });
    selPopup.addEventListener("touchstart", function (e) {
      if (e.target.tagName !== "INPUT") e.stopPropagation();
    }, { passive: true });
  }

  document.addEventListener("selectionchange", function () {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (diaryEditor.contains(range.commonAncestorContainer)) {
      savedSelectionRange = range.cloneRange();
      savedSelectedText = text;
      if (selPopup) selPopup.classList.add("open");
    }
  });
  diaryEditor.addEventListener("mouseup", function () { captureSelection(); });
  diaryEditor.addEventListener("touchend", function () { setTimeout(captureSelection, 30); });

  if (selCloseBtn) selCloseBtn.addEventListener("click", function () { hideSelPopup(); });
  if (selFontToggleBtn && selFontPanel) {
    selFontToggleBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      selFontPanel.classList.toggle("open");
    });
  }
  if (selBoldBtn) {
    selBoldBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const currentlyOn = selBoldBtn && selBoldBtn.classList.contains("is-on");
      applyInlineStyleToSelection({ fontWeight: currentlyOn ? "400" : "700" });
      syncToolbarStatesFromSelection();
      statusText.textContent = currentlyOn ? "Bold OFF" : "Bold ON";
    });
  }
  if (selSizeUpBtn) {
    selSizeUpBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      currentFontSizePx = Math.min(34, currentFontSizePx + 3);
      applyInlineStyleToSelection({ fontSize: currentFontSizePx + "px" });
      syncToolbarStatesFromSelection();
      statusText.textContent = "Font size: " + currentFontSizePx + "px";
    });
  }
  if (selSizeDownBtn) {
    selSizeDownBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      currentFontSizePx = Math.max(12, currentFontSizePx - 3);
      applyInlineStyleToSelection({ fontSize: currentFontSizePx + "px" });
      syncToolbarStatesFromSelection();
      statusText.textContent = "Font size: " + currentFontSizePx + "px";
    });
  }
  document.querySelectorAll(".sel-color-dot").forEach(function (dot) {
    dot.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const col = dot.getAttribute("data-color");
      applyInlineStyleToSelection({ color: col });
      syncToolbarStatesFromSelection();
      statusText.textContent = "Color applied";
    });
  });
  if (selCustomColor) {
    selCustomColor.addEventListener("input", function () {
      applyInlineStyleToSelection({ color: selCustomColor.value });
    });
  }

  function closeAllBackgroundDrawers() {
    if (toolsDrawer) {
      toolsDrawer.classList.remove("open", "calendar-focus", "reminders-focus");
    }
    [panelEntries, panelReminders, panelCalendar, panelTheme, panelDrive].forEach(function (p) {
      if (p) p.classList.remove("open");
    });
    if (yearBtn) {
      yearBtn.classList.remove("active");
      yearBtn.setAttribute("aria-expanded", "false");
    }
  }

  if (selRemBtn) {
    selRemBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!quickRemModal) return;
      qrTagSelect.innerHTML = "";
      tags.forEach(function (t) {
        const opt = document.createElement("option");
        opt.value = t; opt.textContent = t;
        qrTagSelect.appendChild(opt);
      });
      qrTitleInput.value = savedSelectedText || "";
      qrDateInput.value = currentDate;
      qrTimeInput.value = "09:00";
      qrDaysBefore.value = "2";
      qrDisplayMode.value = "bell";
      qrRepeatYearly.checked = false;
      qrNotifyBar.checked = true;
      hideSelPopup();
      closeAllBackgroundDrawers();
      quickRemModal.classList.add("open");
      setTimeout(function () { if (qrTitleInput) qrTitleInput.focus(); }, 60);
    });
  }
  if (qrCloseBtn) {
    qrCloseBtn.addEventListener("click", function () {
      if (quickRemModal) quickRemModal.classList.remove("open");
      closeAllBackgroundDrawers();
    });
  }

  function insertInlineReminderBell(remId) {
    if (!savedSelectionRange) return;
    const bellSpan = document.createElement("span");
    bellSpan.className = "inline-rem-bell";
    bellSpan.setAttribute("data-rem-id", String(remId));
    bellSpan.setAttribute("contenteditable", "false");
    bellSpan.title = "Reminder — tap to Edit / Delete / Close";
    bellSpan.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 22a2.2 2.2 0 0 0 2.2-2h-4.4a2.2 2.2 0 0 0 2.2 2zm6.5-6v-5c0-3.1-1.6-5.7-4.5-6.3V4a2 2 0 1 0-4 0v.7C7.1 5.3 5.5 7.9 5.5 11v5L3.5 18v1h17v-1l-2-2z"/></svg>';
    try {
      const endRange = savedSelectionRange.cloneRange();
      endRange.collapse(false);
      endRange.insertNode(bellSpan);
    } catch (e) {
      diaryEditor.appendChild(bellSpan);
    }
    saveCurrentPage();
  }

  if (qrSaveBtn) {
    qrSaveBtn.addEventListener("click", function () {
      const title = (qrTitleInput.value || "").trim();
      if (!title) return;
      const newId = Date.now();
      const tag = qrTagSelect.value || "Meeting";
      const date = qrDateInput.value || currentDate;
      const timeVal = qrTimeInput.value || "09:00";
      const daysBeforeVal = Math.max(0, Math.min(365, parseInt(qrDaysBefore.value || "2", 10)));
      const modeVal = qrDisplayMode.value || "bell";
      const repeatYearlyVal = !!qrRepeatYearly.checked;
      const notifyBarVal = !!qrNotifyBar.checked;

      reminders.unshift({
        id: newId,
        tag: tag,
        date: date,
        time: timeVal,
        title: title,
        phone: "",
        daysBefore: daysBeforeVal,
        displayMode: modeVal,
        repeatYearly: repeatYearlyVal,
        notifyBar: notifyBarVal
      });
      saveJSON(REM_KEY, reminders);
      insertInlineReminderBell(newId);
      if (notifyBarVal) {
        requestNotificationPermissionIfNeeded();
        setTimeout(triggerMobileReminderNotifications, 400);
      }
      updateReminderHeaderIndicator(currentDate);
      if (quickRemModal) quickRemModal.classList.remove("open");
      closeAllBackgroundDrawers();
      statusText.textContent = "Reminder saved";
    });
  }

  btnAllEntries.addEventListener("click", function () { openSubPanel(panelEntries, false); renderAllEntries(); });
  function renderAllEntries() {
    entriesContainer.innerHTML = "";
    pruneEmptyPages();
    const dates = Object.keys(pages).filter(function (d) { return pageHasRealContent(pages[d]); }).sort().reverse();
    if (!dates.length) { entriesContainer.innerHTML = '<div style="font-size:0.84rem;color:var(--muted);">No entries yet.</div>'; return; }
    dates.forEach(function (d) {
      const card = document.createElement("div"); card.className = "entry-list-card"; const head = document.createElement("div"); head.className = "entry-list-head";
      const dt = document.createElement("button"); dt.type = "button"; dt.className = "entry-date-tag"; dt.textContent = d;
      dt.addEventListener("click", function () { loadPageForDate(d); toolsDrawer.classList.remove("open"); toolsDrawer.classList.remove("reminders-focus"); yearBtn.classList.remove("active"); });
      const del = document.createElement("button"); del.type = "button"; del.className = "del-btn"; del.textContent = "Delete";
      del.addEventListener("click", function () { askYesNo("Delete Entry?", "Delete entry for " + d + "?", function () { delete pages[d]; saveJSON(STORAGE_KEY, pages); if (currentDate === d) loadPageForDate(d); renderAllEntries(); if (panelCalendar && panelCalendar.classList.contains('open')) renderCalendar(); }); });
      head.appendChild(dt); head.appendChild(del); const body = document.createElement("div"); body.className = "entry-text-preview"; body.textContent = (pages[d].text || "").trim() || "(Media)";
      card.appendChild(head); card.appendChild(body); entriesContainer.appendChild(card);
    });
  }

  btnReminders.addEventListener("click", function () {
    openSubPanel(panelReminders, true);
    remAddBox.classList.remove("open");
    renderTagsAndReminders();
  });
  if (toggleRemAddBtn) {
    toggleRemAddBtn.addEventListener("click", function () {
      remAddBox.classList.toggle("open");
      renderTagsAndReminders();
    });
  }
  remTagSelect.addEventListener("change", function () {
    if (remRepeatYearly && (remTagSelect.value === "Birthday" || remTagSelect.value === "Anniversary")) remRepeatYearly.checked = true;
  });

  function renderTagsAndReminders() {
    tagPillsEl.innerHTML = ""; remTagSelect.innerHTML = "";
    const all = document.createElement("button"); all.type = "button"; all.className = "tag-pill" + (activeTagFilter === "ALL" ? " active" : ""); all.textContent = "All";
    all.addEventListener("click", function () { activeTagFilter = "ALL"; renderTagsAndReminders(); }); tagPillsEl.appendChild(all);
    tags.forEach(function (t) {
      const p = document.createElement("button"); p.type = "button"; p.className = "tag-pill" + (activeTagFilter === t ? " active" : ""); p.textContent = t;
      p.addEventListener("click", function () { activeTagFilter = t; remTagSelect.value = t; renderTagsAndReminders(); }); tagPillsEl.appendChild(p);
      const o = document.createElement("option"); o.value = t; o.textContent = t; remTagSelect.appendChild(o);
    });
    if (tags.includes(activeTagFilter)) remTagSelect.value = activeTagFilter;
    if (remRepeatYearly && (remTagSelect.value === "Birthday" || remTagSelect.value === "Anniversary")) remRepeatYearly.checked = true;

    remindersContainer.innerHTML = "";
    const list = reminders.filter(function (r) { return activeTagFilter === "ALL" || r.tag === activeTagFilter; });
    if (!list.length) { remindersContainer.innerHTML = '<div style="font-size:0.84rem;color:var(--muted);">No reminders. Tap + to add.</div>'; return; }
    list.forEach(function (r) {
      const card = document.createElement("div"); card.className = "entry-list-card";
      const head = document.createElement("div"); head.className = "entry-list-head";
      const sp = document.createElement("span"); sp.className = "entry-date-tag";
      const yrText = isYearlyReminder(r) ? " • Yearly" : "";
      sp.textContent = r.tag + " • " + r.date + yrText;

      const actions = document.createElement("div"); actions.className = "rem-card-actions";
      const editBtn = document.createElement("button"); editBtn.type = "button"; editBtn.className = "icon-3d-mini edit"; editBtn.title = "Edit";
      editBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
      editBtn.style.width = "auto"; editBtn.style.padding = "0 8px"; editBtn.style.gap = "4px"; editBtn.insertAdjacentHTML("beforeend", "<span style=\"font-size:0.7rem;font-weight:700;color:#fff;\">Edit</span>");
      editBtn.addEventListener("click", function () { openReminderManageModal(r, true); });

      const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.className = "icon-3d-mini del"; delBtn.title = "Delete";
      delBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
      delBtn.addEventListener("click", function () { openReminderManageModal(r, false); });

      const waMiniBtn = document.createElement("button"); waMiniBtn.type = "button"; waMiniBtn.className = "icon-3d-mini wa"; waMiniBtn.title = "Send Wish Card on WhatsApp";
      waMiniBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2z"/></svg>';
      waMiniBtn.addEventListener("click", function () { openWishCardModal(r, getOccurrenceForYear(r.date, parseDateLocal(currentDate), isYearlyReminder(r), typeof r.daysBefore === "number" ? r.daysBefore : 2)); });
      actions.appendChild(waMiniBtn); actions.appendChild(editBtn); actions.appendChild(delBtn);
      head.appendChild(sp); head.appendChild(actions);

      const title = document.createElement("div"); title.className = "entry-text-preview"; title.textContent = r.title;
      title.style.cursor = "pointer";
      title.addEventListener("click", function () { openReminderDetailPopup(r); });
      card.appendChild(head); card.appendChild(title); remindersContainer.appendChild(card);
    });
  }
  addTagBtn.addEventListener("click", function () { const name = newTagInput.value.trim(); if (!name) return; if (!tags.includes(name)) { tags.push(name); saveJSON(TAGS_KEY, tags); } activeTagFilter = name; newTagInput.value = ""; renderTagsAndReminders(); });
  addRemBtn.addEventListener("click", function () {
    const title = remTitleInput.value.trim();
    const date = remDateInput.value || getTodayStr();
    const timeVal = (remTimeInput && remTimeInput.value) ? remTimeInput.value : "09:00";
    const tag = remTagSelect.value || "Birthday";
    const daysBeforeVal = Math.max(0, Math.min(365, parseInt(remDaysBefore.value || "2", 10)));
    const modeVal = remDisplayMode.value || "bell";
    const repeatYearlyVal = remRepeatYearly ? remRepeatYearly.checked : (tag === "Birthday" || tag === "Anniversary");
    const notifyBarVal = remNotifyBar ? !!remNotifyBar.checked : false;
    if (!title) return;
    const phoneVal = remPhoneInput ? remPhoneInput.value.trim() : "";
    reminders.unshift({ id: Date.now(), tag: tag, date: date, time: timeVal, title: title, phone: phoneVal, daysBefore: daysBeforeVal, displayMode: modeVal, repeatYearly: repeatYearlyVal, notifyBar: notifyBarVal });
    if (notifyBarVal) { requestNotificationPermissionIfNeeded(); setTimeout(triggerMobileReminderNotifications, 400); }
    saveJSON(REM_KEY, reminders);
    remTitleInput.value = "";
    if (remPhoneInput) remPhoneInput.value = "";
    remAddBox.classList.remove("open");
    updateReminderHeaderIndicator(currentDate);
    renderTagsAndReminders();
  });

  const themeSwatchesEl = document.getElementById("themeSwatches");
  const pageColorPicker = document.getElementById("pageColorPicker");
  const accentColorPicker = document.getElementById("accentColorPicker");
  const applyPageColorBtn = document.getElementById("applyPageColorBtn");
  const SOFT_THEMES = [
    { id: "glass", label: "Glass", dot: "linear-gradient(135deg,#ffd6e7,#b8ddff,#c7f2e4)", cls: "theme-glass" },
    { id: "classic", label: "Paper", dot: "#fffdf8", cls: "" },
    { id: "rose", label: "Rose", dot: "#f7d6e0", cls: "theme-rose" },
    { id: "sky", label: "Sky", dot: "#cfe4f7", cls: "theme-sky" },
    { id: "mint", label: "Mint", dot: "#cdebe0", cls: "theme-mint" },
    { id: "lavender", label: "Lavender", dot: "#e0d6f7", cls: "theme-lavender" },
    { id: "peach", label: "Peach", dot: "#f8dac5", cls: "theme-peach" },
    { id: "sand", label: "Sand", dot: "#e8e1cf", cls: "theme-sand" }
  ];
  let themeCfg = loadJSON(THEME_CFG_KEY, { preset: "glass", customPaper: "", customAccent: "" });
  function applyThemeForCurrentPage() {
    const entry = pages[currentDate]; const pageTheme = (entry && entry.theme) || themeCfg;
    document.body.classList.remove("theme-glass", "theme-rose", "theme-sky", "theme-mint", "theme-lavender", "theme-peach", "theme-sand");
    document.body.style.removeProperty("--paper"); document.body.style.removeProperty("--desk"); document.body.style.removeProperty("--accent");
    const found = SOFT_THEMES.find(function (t) { return t.id === (pageTheme.preset || "classic"); });
    if (found && found.cls) document.body.classList.add(found.cls);
    if (pageTheme.customPaper) { document.body.style.setProperty("--paper", pageTheme.customPaper); document.body.style.setProperty("--desk", pageTheme.customPaper); }
    if (pageTheme.customAccent) { document.body.style.setProperty("--accent", pageTheme.customAccent); }
    renderThemeSwatches(pageTheme);
  }
  function renderThemeSwatches(activeCfg) {
    if (!themeSwatchesEl) return; themeSwatchesEl.innerHTML = "";
    SOFT_THEMES.forEach(function (t) {
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "swatch-btn" + (activeCfg.preset === t.id && !activeCfg.customPaper ? " active" : "");
      const dot = document.createElement("span"); dot.className = "swatch-dot"; dot.style.background = t.dot; btn.appendChild(dot); btn.appendChild(document.createTextNode(t.label));
      btn.addEventListener("click", function () { const nextCfg = { preset: t.id, customPaper: "", customAccent: "" }; themeCfg = nextCfg; saveJSON(THEME_CFG_KEY, themeCfg); const entry = ensurePageObj(currentDate); entry.theme = nextCfg; saveJSON(STORAGE_KEY, pages); applyThemeForCurrentPage(); statusText.textContent = t.label + " applied"; });
      themeSwatchesEl.appendChild(btn);
    });
  }
  if (applyPageColorBtn) applyPageColorBtn.addEventListener("click", function () { const nextCfg = { preset: "custom", customPaper: pageColorPicker.value, customAccent: accentColorPicker.value }; themeCfg = nextCfg; saveJSON(THEME_CFG_KEY, themeCfg); const entry = ensurePageObj(currentDate); entry.theme = nextCfg; saveJSON(STORAGE_KEY, pages); applyThemeForCurrentPage(); statusText.textContent = "Custom page color applied"; });
  themeBtn.addEventListener("click", function (e) { e.stopImmediatePropagation(); openSubPanel(panelTheme, false); renderThemeSwatches((pages[currentDate] && pages[currentDate].theme) || themeCfg); }, true);

  function updateBackupFooter() { backupInfo.textContent = "Backup: " + (backupMeta.lastBackupDate || "—"); }
  autoBackupCheck.addEventListener("change", function () { backupMeta.autoDaily = autoBackupCheck.checked; saveJSON(BACKUP_META_KEY, backupMeta); });
  manualBackupBtn.addEventListener("click", function () { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), pages: pages, reminders: reminders, tags: tags }, null, 2)], { type: "application/json" }); downloadDataUrl(URL.createObjectURL(blob), "diary-2027-" + getTodayStr() + ".json"); backupMeta.lastBackupDate = getTodayStr(); saveJSON(BACKUP_META_KEY, backupMeta); updateBackupFooter(); statusText.textContent = "Backup saved"; });
  restoreBtn.addEventListener("click", function () { restoreFileInput.click(); });
  restoreFileInput.addEventListener("change", function () { const file = restoreFileInput.files && restoreFileInput.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = function () { try { const data = JSON.parse(String(reader.result || "{}")); askYesNo("Restore Backup?", "Replace current data?", function () { if (data.pages) { pages = data.pages; saveJSON(STORAGE_KEY, pages); } if (data.reminders) { reminders = data.reminders; saveJSON(REM_KEY, reminders); } if (data.tags) { tags = data.tags; saveJSON(TAGS_KEY, tags); } loadPageForDate(currentDate); statusText.textContent = "Restored"; }); } catch (e) { statusText.textContent = "Invalid JSON"; } }; reader.readAsText(file); restoreFileInput.value = ""; });

  const driveConfigBtn = document.getElementById("driveConfigBtn");
  const driveFolderIdInput = document.getElementById("driveFolderIdInput");
  const driveWebhookInput = document.getElementById("driveWebhookInput");
  const saveDriveConfigBtn = document.getElementById("saveDriveConfigBtn");
  let driveCfg = loadJSON(DRIVE_CFG_KEY, { folderId: "", webhookUrl: "" });
  if (driveFolderIdInput) driveFolderIdInput.value = driveCfg.folderId || "";
  if (driveWebhookInput) driveWebhookInput.value = driveCfg.webhookUrl || "";
  if (driveConfigBtn && panelDrive) driveConfigBtn.addEventListener("click", function () { openSubPanel(panelDrive, false); });
  if (saveDriveConfigBtn) saveDriveConfigBtn.addEventListener("click", function () { driveCfg = { folderId: driveFolderIdInput.value.trim(), webhookUrl: driveWebhookInput.value.trim() }; saveJSON(DRIVE_CFG_KEY, driveCfg); statusText.textContent = "Drive settings saved"; });
  driveSyncBtn.addEventListener("click", async function () { if (!driveCfg.webhookUrl) { manualBackupBtn.click(); statusText.textContent = "Set Drive URL in Setup"; return; } try { statusText.textContent = "Uploading to Drive..."; const res = await fetch(driveCfg.webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ exportedAt: new Date().toISOString(), driveFolderId: driveCfg.folderId || "", pages: pages, reminders: reminders, tags: tags }) }); statusText.textContent = res.ok ? "Uploaded to Drive" : "Drive upload failed"; } catch (e) { statusText.textContent = "Upload error — JSON saved"; manualBackupBtn.click(); } });

  voiceTypeBtn.addEventListener("click", function () { if (!SpeechRecognition) { diaryEditor.focus(); return; } if (isListening && recognition) { recognition.stop(); return; } try { recognition = new SpeechRecognition(); recognition.lang = "ml-IN"; recognition.continuous = true; recognition.onstart = function () { isListening = true; voiceTypeBtn.classList.add("active-state"); statusText.textContent = "Listening..."; }; recognition.onresult = function (event) { let txt = ""; for (let i = event.resultIndex; i < event.results.length; i++) { if (event.results[i].isFinal) txt += event.results[i][0].transcript + "\n"; } if (txt) { const cur = getEditorText(); diaryEditor.innerText = cur + (cur && !cur.endsWith("\n") ? "\n" : "") + txt; autoGrowEditor(); saveCurrentPage(); } }; recognition.onend = function () { isListening = false; voiceTypeBtn.classList.remove("active-state"); statusText.textContent = "Ready"; }; recognition.start(); } catch (e) { statusText.textContent = "Voice unavailable"; } });
  recordAudioBtn.addEventListener("click", async function () { if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); return; } if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { statusText.textContent = "Needs HTTPS"; return; } try { const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); audioChunks = []; mediaRecorder = new MediaRecorder(stream); recordStart = Date.now(); mediaRecorder.ondataavailable = function (e) { if (e.data.size > 0) audioChunks.push(e.data); }; mediaRecorder.onstop = function () { const sec = Math.max(1, Math.round((Date.now() - recordStart) / 1000)); const duration = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); const blob = new Blob(audioChunks, { type: "audio/webm" }); const reader = new FileReader(); reader.onloadend = function () { const entry = ensurePageObj(currentDate); entry.voices.push({ dataUrl: reader.result, duration: duration, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }); saveJSON(STORAGE_KEY, pages); renderVoices(entry.voices); }; reader.readAsDataURL(blob); stream.getTracks().forEach(function (t) { t.stop(); }); recordAudioBtn.classList.remove("recording"); statusText.textContent = "Audio saved"; }; mediaRecorder.start(); recordAudioBtn.classList.add("recording"); statusText.textContent = "Recording..."; } catch (e) { statusText.textContent = "Mic denied"; } });
  function renderVoices(voices) { pageVoicesEl.innerHTML = ""; voices.forEach(function (v, idx) { const wrap = document.createElement("div"); wrap.className = "voice-chip"; const head = document.createElement("div"); head.className = "voice-chip-head"; const meta = document.createElement("span"); meta.textContent = "Audio • " + v.duration + " • " + v.time; const rm = document.createElement("button"); rm.type = "button"; rm.className = "del-btn"; rm.textContent = "Remove"; rm.addEventListener("click", function () { askYesNo("Remove Audio?", "Remove this voice note?", function () { voices.splice(idx, 1); saveJSON(STORAGE_KEY, pages); renderVoices(voices); }); }); head.appendChild(meta); head.appendChild(rm); const audio = document.createElement("audio"); audio.controls = true; audio.src = v.dataUrl; wrap.appendChild(head); wrap.appendChild(audio); pageVoicesEl.appendChild(wrap); }); }

  function shiftDate(dateStr, deltaDays) { const dt = parseDateLocal(dateStr); dt.setDate(dt.getDate() + deltaDays); return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  const flipLeftZone = document.getElementById("flipLeftZone"), flipRightZone = document.getElementById("flipRightZone");
  if (flipLeftZone) flipLeftZone.addEventListener("click", function () { flipToDate(-1, false); });
  if (flipRightZone) flipRightZone.addEventListener("click", function () { flipToDate(1, false); });
  const badgeFlipLeaf = document.getElementById("badgeFlipLeaf"), leafDay = document.getElementById("leafDay"), leafMonthShort = document.getElementById("leafMonthShort");
  function playPageFlipSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!audioCtx) audioCtx = new AC(); if (audioCtx.state === "suspended") audioCtx.resume();
      const dur = 0.18, sr = audioCtx.sampleRate, buf = audioCtx.createBuffer(1, Math.floor(sr * dur), sr), ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) { const t = i / ch.length; ch[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * (1 - t * 0.35) * 0.24; }
      const srcNode = audioCtx.createBufferSource(); srcNode.buffer = buf;
      const bp = audioCtx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.setValueAtTime(1350, audioCtx.currentTime); bp.frequency.exponentialRampToValueAtTime(3400, audioCtx.currentTime + dur * 0.78); bp.Q.value = 1.3;
      const g = audioCtx.createGain(); g.gain.setValueAtTime(0.005, audioCtx.currentTime); g.gain.linearRampToValueAtTime(0.22, audioCtx.currentTime + 0.03); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      srcNode.connect(bp); bp.connect(g); g.connect(audioCtx.destination); srcNode.start();
    } catch (e) {}
  }
  function flipToDate(deltaDays, vertical) {
    if (isFlipping) return; isFlipping = true; saveCurrentPage(); playPageFlipSound();
    const isNext = deltaDays > 0, nextDateStr = shiftDate(currentDate, deltaDays);
    const currInfo = getDateParts(currentDate), nextInfo = getDateParts(nextDateStr);
    if (badgeFlipLeaf && leafDay && leafMonthShort) {
      leafDay.textContent = isNext ? currInfo.day : nextInfo.day; leafMonthShort.textContent = isNext ? currInfo.monthShort : nextInfo.monthShort;
      badgeFlipLeaf.classList.remove("active", "peel-up", "drop-down"); void badgeFlipLeaf.offsetWidth;
      badgeFlipLeaf.classList.add("active", isNext ? "peel-up" : "drop-down");
    }
    loadPageForDate(nextDateStr);
    if (vertical) window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(function () { if (badgeFlipLeaf) badgeFlipLeaf.classList.remove("active", "peel-up", "drop-down"); isFlipping = false; }, 440);
  }
  let dragStartX = 0, dragStartY = 0, dragTracking = false;
  function onDragStart(clientX, clientY, target) { if (isFlipping || toolsDrawer.classList.contains("open") || pngPreviewModal.classList.contains("open") || confirmModal.classList.contains("open") || (remDetailPopup && remDetailPopup.classList.contains("open")) || (remActionModal && remActionModal.classList.contains("open"))) return; if (target && target.closest(".photo-sticker, .tools-drawer, .modal-backdrop, button, input, select, .sel-popup")) return; dragStartX = clientX; dragStartY = clientY; dragTracking = true; }
  function onDragEnd(clientX, clientY) { if (!dragTracking) return; dragTracking = false; const dx = clientX - dragStartX, dy = clientY - dragStartY; if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) flipToDate(dx < 0 ? 1 : -1, false); }
  diarySheet.addEventListener("touchstart", function (e) { if (!e.touches || !e.touches.length) return; onDragStart(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
  diarySheet.addEventListener("touchend", function (e) { if (!e.changedTouches || !e.changedTouches.length) return; onDragEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY); }, { passive: true });
  diarySheet.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") return; onDragStart(e.clientX, e.clientY, e.target); });
  diarySheet.addEventListener("pointerup", function (e) { if (e.pointerType === "touch") return; onDragEnd(e.clientX, e.clientY); });
  window.addEventListener("wheel", function (e) { if (toolsDrawer.classList.contains("open") || pngPreviewModal.classList.contains("open") || confirmModal.classList.contains("open")) return; if (Math.abs(e.deltaY) < 40) return; const atTop = window.scrollY <= 2, atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 6; if (e.deltaY > 0 && atBottom) flipToDate(1, true); else if (e.deltaY < 0 && atTop) flipToDate(-1, true); }, { passive: true });

  function openPngPreview(dataUrl, filename) { lastExportedDataUrl = dataUrl; lastExportedFilename = filename; if (pngPreviewImg && pngPreviewModal) { pngPreviewImg.src = dataUrl; pngPreviewModal.classList.add("open"); } }
  if (pngCloseBtn) pngCloseBtn.addEventListener("click", function () { pngPreviewModal.classList.remove("open"); });
  if (pngShareBtn) pngShareBtn.addEventListener("click", async function () { if (!lastExportedDataUrl) return; try { const res = await fetch(lastExportedDataUrl); const blob = await res.blob(); const file = new File([blob], lastExportedFilename, { type: "image/png" }); if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: lastExportedFilename }); return; } } catch (e) {} downloadDataUrl(lastExportedDataUrl, lastExportedFilename); statusText.textContent = "If blocked, long-press image or open in Chrome"; });

  try {
    const params = new URLSearchParams(window.location.search);
    const paramDate = params.get("date");
    if (paramDate && /^\d{4}-\d{2}-\d{2}$/.test(paramDate)) {
      currentDate = paramDate;
    }
  } catch (e) {}

  loadPageForDate(currentDate);
  triggerMobileReminderNotifications();
  updateBackupFooter();
})();
