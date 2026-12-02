/**
 * Levi's website tracking. Paste this into Google Apps Script (Extensions > Apps Script) inside a Google Sheet.
 * 1. Change SECRET_KEY below to your own password (letters and numbers, at least 12 characters).
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the web app URL into config.js on your website.
 */
const SECRET_KEY = "CHANGE-ME-to-a-long-password";
const TZ = "Asia/Kuala_Lumpur";
const SHEET = "events";

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(["time", "type", "label", "page", "source", "visitor", "device"]);
    sh.setFrozenRows(1);
  }
  return sh;
}

/* Receives events from the website */
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    const ok = ["view", "wa", "check_start", "check_done"];
    if (ok.indexOf(d.type) < 0) return out_({ ok: false });
    const clean = v => String(v || "").replace(/^[=+\-@]/, "'").slice(0, 80);
    sheet_().appendRow([new Date(), d.type, clean(d.label), clean(d.page), clean(d.src), clean(d.vid), clean(d.device)]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false });
  }
}

/* Sends summarised numbers to your dashboard, only with the right key */
function doGet(e) {
  if (!e.parameter.key || e.parameter.key !== SECRET_KEY) return out_({ error: "wrong key" });
  const days = Math.min(365, Math.max(1, parseInt(e.parameter.days || "30", 10)));
  const since = new Date(Date.now() - days * 864e5);
  const rows = sheet_().getDataRange().getValues().slice(1).filter(r => r[0] instanceof Date && r[0] >= since);
  const day = {}, src = {}, lbl = {}, chk = {}, dev = {}, recent = [];
  for (let i = 0; i < days; i++) {
    const k = Utilities.formatDate(new Date(Date.now() - i * 864e5), TZ, "yyyy-MM-dd");
    day[k] = { date: k, views: 0, visitors: {}, wa: 0, starts: 0, done: 0 };
  }
  rows.forEach(r => {
    const k = Utilities.formatDate(r[0], TZ, "yyyy-MM-dd"), t = r[1], d = day[k];
    if (!d) return;
    if (t === "view") { d.views++; d.visitors[r[5]] = 1; src[r[4]] = src[r[4]] || { v: 0, wa: 0 }; src[r[4]].v++; dev[r[6]] = (dev[r[6]] || 0) + 1; }
    if (t === "wa") { d.wa++; lbl[r[2]] = (lbl[r[2]] || 0) + 1; src[r[4]] = src[r[4]] || { v: 0, wa: 0 }; src[r[4]].wa++; recent.push([Utilities.formatDate(r[0], TZ, "yyyy-MM-dd HH:mm"), r[2], r[4], r[6]]); }
    if (t === "check_start") { d.starts++; chk[r[2]] = chk[r[2]] || { s: 0, d: 0 }; chk[r[2]].s++; }
    if (t === "check_done") { d.done++; chk[r[2]] = chk[r[2]] || { s: 0, d: 0 }; chk[r[2]].d++; }
  });
  const list = Object.keys(day).sort().map(k => { const d = day[k]; return { date: k, views: d.views, visitors: Object.keys(d.visitors).length, wa: d.wa, starts: d.starts, done: d.done }; });
  return out_({ days: list, sources: src, buttons: lbl, checks: chk, devices: dev, recent: recent.slice(-50).reverse(), updated: Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm") });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
