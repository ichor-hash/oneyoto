/**
 * One Yoto · Leads & Enquiries webhook (Google Apps Script)
 *
 * Paste this into the sheet: Extensions → Apps Script → replace Code.gs → Save.
 * Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 * Copy the /exec URL into Vercel as LEAD_WEBHOOK_URL and redeploy.
 *
 * POST from the website:
 *   - lead  {name,email,role,interest,source,ref,code,at}  → "Leads" tab
 *   - event {type,topic,source,page,at}                    → "WhatsApp Clicks" tab
 * GET ?code=YXXXXXXX → {count, goal, unlocked}: a count only, no personal data.
 *
 * Each new lead also sends an email alert to the Google account that owns this script.
 * Set EMAIL_ALERTS = false to turn that off.
 */

const LEADS = "Leads";
const CLICKS = "WhatsApp Clicks";
const REFERRAL_GOAL = 3;
const EMAIL_ALERTS = true;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const at = d.at ? new Date(d.at) : new Date();
    const clean = (v) => String(v == null ? "" : v).replace(/^[=+\-@]/, "'$&").slice(0, 200);

    if (d.email) {
      ss.getSheetByName(LEADS).appendRow([
        at, clean(d.name), clean(d.email).toLowerCase(), clean(d.role), clean(d.interest),
        clean(d.source), clean(d.ref), clean(d.code), "New", "",
      ]);
      if (EMAIL_ALERTS) notify(ss, d);
    } else if (d.type) {
      ss.getSheetByName(CLICKS).appendRow([at, clean(d.topic), clean(d.source), clean(d.page)]);
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const code = String((e && e.parameter && e.parameter.code) || "");
  if (!/^Y[0-9A-F]{7}$/.test(code)) return json({ count: 0, goal: REFERRAL_GOAL, unlocked: false });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LEADS);
  const last = sh.getLastRow();
  const emails = new Set();
  if (last > 1) {
    sh.getRange(2, 3, last - 1, 5).getValues() // columns C (email) … G (referred by)
      .forEach((r) => { if (r[4] === code && r[0]) emails.add(r[0]); });
  }
  return json({ count: emails.size, goal: REFERRAL_GOAL, unlocked: emails.size >= REFERRAL_GOAL });
}

function notify(ss, d) {
  try {
    const to = Session.getEffectiveUser().getEmail();
    const body = [
      "New lead from the website:",
      "",
      "Name: " + (d.name || "-"),
      "Email: " + (d.email || "-"),
      "Role: " + (d.role || "-"),
      "Interested in: " + (d.interest || "-"),
      "Came from: " + (d.source || "-") + (d.ref ? " (referred by " + d.ref + ")" : ""),
      "",
      "Leads sheet: " + ss.getUrl(),
    ].join("\n");
    MailApp.sendEmail(to, "New One Yoto lead: " + (d.name || d.email) + " · " + (d.interest || "PDF"), body);
  } catch (err) {
    console.error(err);
  }
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
