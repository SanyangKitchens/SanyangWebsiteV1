/**
 * Sanyang website forms (sanyang.co.uk and sanyang.ae): saves each form to a tab of this Google Sheet
 * ("Enquiries", "Catalogue requests", "Credit applications"),
 * emails the sales inbox for that site and sends the enquirer a confirmation.
 *
 * Set up (about 5 minutes), signed in as sales@sanyang.co.uk:
 * 1. Open the Google Sheet "Sanyang Website Enquiries". Extensions > Apps Script. Replace the code with this file. Save.
 * 2. Choose the function "setup" in the toolbar and press Run. Allow the permissions it asks for.
 *    It saves the settings below and shows FORM_SECRET in the execution log. Copy it for Cloudflare.
 *      FORM_SECRET   a long random string (the same one you give Cloudflare)
 *      NOTIFY_UK     sales@sanyang.co.uk
 *      NOTIFY_AE     sales@sanyang.ae
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the /exec URL.
 * After editing this file: Deploy > Manage deployments > Edit > Version: New version > Deploy.
 * UAE confirmations are sent from sales@sanyang.ae when it is a "Send mail as" alias of this account.
 */
const TABS = {
  enquiry: { name: "Enquiries", columns: ["submitted_at", "site", "name", "company", "email", "phone", "buyer_type", "quantity", "location", "timing", "products", "message", "marketing", "page"] },
  catalogue: { name: "Catalogue requests", columns: ["submitted_at", "site", "name", "company", "email", "buyer_type", "marketing", "page"] },
  credit: { name: "Credit applications", columns: ["submitted_at", ...["company_name", "company_type", "company_number", "vat_number", "years_trading", "registered_address", "trading_address", "company_website", "nature_of_business", "directors", "parent_company", "turnover", "employees", "name", "position", "email", "phone", "accounts_email", "monthly_spend", "credit_limit", "payment_terms", "po_required", "bank_name", "bank_since", "ref1_company", "ref1_contact", "ref1_details", "ref2_company", "ref2_contact", "ref2_details", "adverse_history", "notes", "consent_credit_check", "declaration"], "page"] },
};
const SITE = { uk: { name: "Sanyang Cabinetry", url: "sanyang.co.uk", phone: "+44 7955 170009" }, ae: { name: "Sanyang Cabinetry UAE", url: "sanyang.ae", phone: "+971 50 473 7446", from: "sales@sanyang.ae" } };

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let payload;
  try { payload = JSON.parse(e.postData.contents); } catch (err) { return reply({ ok: false, error: "Bad request" }); }
  if (!payload.secret || payload.secret !== props.getProperty("FORM_SECRET")) return reply({ ok: false, error: "Not allowed" });
  const r = payload.record || {};
  const tab = TABS[r.form];
  if (!tab) return reply({ ok: false, error: "Unknown form" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { getTab(tab).appendRow(tab.columns.map(c => clean(r[c]))); } finally { lock.releaseLock(); }

  const site = SITE[r.site] || SITE.uk;
  const notify = props.getProperty(r.site === "ae" ? "NOTIFY_AE" : "NOTIFY_UK");
  const subject = r.form === "catalogue" ? `Catalogue request: ${r.name}, ${r.company} (${site.url})`
    : r.form === "credit" ? `Trade credit application: ${r.company_name} (limit asked: ${r.credit_limit}, ${r.payment_terms})`
    : `New enquiry: ${r.company || r.name} (${r.quantity || "size not given"}) via ${site.url}`;
  const lines = Object.keys(r).filter(k => r[k] && k !== "form").map(k => `${k.replace(/_/g, " ")}: ${r[k]}`);
  if (notify) MailApp.sendEmail({ to: notify, replyTo: r.email, subject, body: lines.join("\n") + `\n\nSheet: ${SpreadsheetApp.getActive().getUrl()}` });
  const confirm = r.form === "credit"
    ? `Dear ${r.name},\n\nThank you for your trade credit account application for ${r.company_name}. We have everything we need to start.\n\nWe will run a standard business credit check, contact your references and confirm your credit limit and terms in writing, usually within five working days. If we need anything else, we will email you.\n\nSanyang Sales Team\n${site.url}\nCall: ${site.phone}`
    : r.form === "catalogue"
    ? `Dear ${r.name},\n\nThank you for requesting our trade catalogue. A member of the team will email it to you shortly.\n\nSanyang Sales Team\n${site.url}\nWhatsApp / call: ${site.phone}`
    : `Dear ${r.name},\n\nThank you for your enquiry. Here is what happens next:\n\n1. A member of our sales team will reply within one working day. We won't call unless you ask us to.\n2. When you are ready, reply to this email with any drawings, ${r.site === "ae" ? "floor plans or a BOQ" : "house types or a unit schedule"}. Rough is fine.\n3. We send you an itemised ${r.site === "ae" ? "proposal" : "quotation"}, with sample doors to approve before anything is made.\n\nSanyang Sales Team\n${site.url}\nWhatsApp / call: ${site.phone}`;
  const opts = { name: "Sanyang Sales Team" };
  if (site.from && GmailApp.getAliases().indexOf(site.from) !== -1) opts.from = site.from;
  else if (notify) opts.replyTo = notify;
  const confirmSubject = { catalogue: "Your Sanyang catalogue request", credit: "We have your trade credit application" }[r.form] || "We have your enquiry";
  GmailApp.sendEmail(r.email, confirmSubject, confirm, opts);
  return reply({ ok: true });
}
// Run once from the Apps Script editor: saves the settings and prints FORM_SECRET for Cloudflare.
function setup() {
  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty("FORM_SECRET");
  if (!secret) { secret = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, ""); props.setProperty("FORM_SECRET", secret); }
  if (!props.getProperty("NOTIFY_UK")) props.setProperty("NOTIFY_UK", "sales@sanyang.co.uk");
  if (!props.getProperty("NOTIFY_AE")) props.setProperty("NOTIFY_AE", "sales@sanyang.ae");
  getTab(TABS.enquiry); getTab(TABS.catalogue); getTab(TABS.credit);
  Logger.log("FORM_SECRET (copy this into Cloudflare): " + secret);
  Logger.log("UAE confirmations from sales@sanyang.ae: " + (GmailApp.getAliases().indexOf("sales@sanyang.ae") !== -1 ? "yes" : "no, alias not found, they will come from this account"));
}
function getTab(tab) {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(tab.name);
  if (!sheet) { sheet = ss.insertSheet(tab.name); sheet.appendRow(tab.columns.map(c => c.replace(/_/g, " "))); sheet.setFrozenRows(1); sheet.getRange(1, 1, 1, tab.columns.length).setFontWeight("bold"); }
  return sheet;
}
// Stops a cell from being read as a formula if someone types "=" at the start of a field.
function clean(v) { const s = v == null ? "" : String(v); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function reply(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
