// Enquiry and catalogue forms. They post to /api/submit (functions/api/submit.js on Cloudflare
// Pages), which checks them and forwards them to the Google Apps Script in apps-script/Code.gs.
import { t, esc } from "./html.mjs";

const field = (label, name, { type = "text", req = false, full = false, ph = "", auto = "" } = {}) =>
  `<div${full ? ' class="full"' : ""}><label for="f-${name}">${label}${req ? "" : " <small>(optional)</small>"}</label><input id="f-${name}" name="${name}" type="${type}"${req ? " required" : ""}${ph ? ` placeholder="${esc(ph)}"` : ""}${auto ? ` autocomplete="${auto}"` : ""}></div>`;
const select = (label, name, opts, { req = true, full = false, optional = false } = {}) =>
  `<div${full ? ' class="full"' : ""}><label for="f-${name}">${label}${optional ? " <small>(optional)</small>" : ""}</label><select id="f-${name}" name="${name}"${req ? " required" : ""}><option value="">Choose one</option>${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select></div>`;
const hidden = (m, form) => `<input type="hidden" name="form" value="${form}"><input type="hidden" name="site" value="${m.key}"><input type="hidden" name="page" value=""><input type="hidden" name="_t" value=""><div class="hp" aria-hidden="true"><label for="f-website-${form}">Leave this empty</label><input id="f-website-${form}" name="website" tabindex="-1" autocomplete="off"></div>`;

// Cloudflare Turnstile (a privacy-friendly "I am human" check). Shown only when the build has
// TURNSTILE_SITE_KEY; the matching TURNSTILE_SECRET goes on the Pages Function (see functions/api/submit.js).
const TURNSTILE_SITE_KEY = (process.env.TURNSTILE_SITE_KEY || "").trim();
const human = () => TURNSTILE_SITE_KEY ? `<div class="full"><div class="cf-turnstile" data-sitekey="${esc(TURNSTILE_SITE_KEY)}" data-size="flexible" data-theme="light"></div></div>\n` : "";

const buyerTypes = m => t(m, {
  uk: ["Housebuilder or developer", "Build-to-rent or student operator", "Housing association or registered provider", "Main contractor or fit-out", "Kitchen retailer or studio", "Distributor or merchant", "Architect or designer", "Other"],
  ae: ["Property developer", "Fit-out or joinery contractor", "Main contractor", "Interior designer or architect", "Villa or residence owner", "Building-material merchant or showroom", "Hospitality or serviced apartments", "Other"],
});

// Kept short on purpose: name, email and one line about the project are enough to start. Everything
// else (house types, timing, drawings) comes in the reply, so nobody is put off by a long form.
export function enquiryForm(m) {
  const next = t(m, {
    uk: [["A reply within one working day", "From our sales team, by email. We won't call unless you ask us to."], ["Send drawings when you are ready", "Reply to our email or WhatsApp us. House types or a unit schedule is enough to start."], ["An itemised quotation", "Priced by order code, with sample doors for you and your client to sign off before anything is made."]],
    ae: [["A reply within one working day", "By email or WhatsApp, whichever you prefer. We won't call unless you ask us to."], ["A short chat or a site visit", "If it helps, our designers visit the site, measure and talk through the style you have in mind."], ["A proposal with drawings and samples", "Layouts, an itemised proposal and sample doors to approve before anything is made."]],
  });
  return `<form class="form" method="post" action="/api/submit" data-ajax data-ok="Thank you, we have your enquiry. You will get a confirmation email now and a reply from our team within one working day. To send drawings, reply to that email or WhatsApp them to ${m.whatsappDisplay}.">
${hidden(m, "enquiry")}
${field("Your name", "name", { req: true, auto: "name" })}
${field("Email", "email", { type: "email", req: true, auto: "email" })}
${field("Company", "company", { auto: "organization" })}
${field(t(m, { uk: "Phone", ae: "Phone or WhatsApp" }), "phone", { type: "tel", auto: "tel", ph: t(m, { uk: "+44", ae: "+971" }) })}
<div class="full"><label for="f-message">What do you need?</label><textarea id="f-message" name="message" required rows="3" placeholder="${t(m, { uk: "One line is fine, e.g. 40 kitchens for a build-to-rent block in Leeds, delivery next spring", ae: "One line is fine, e.g. kitchens and wardrobes for 60 apartments in JVC, handover next year" })}"></textarea></div>
${select(t(m, { uk: "Project size", ae: "Project size" }), "quantity", t(m, { uk: ["Under 20 kitchens", "20 to 50 kitchens", "50 to 200 kitchens", "200+ kitchens", "Ongoing supply (retail or distribution)", "Not sure yet"], ae: ["A single villa or residence", "Under 20 units", "20 to 100 units", "100 to 500 units", "500+ units", "Ongoing supply (showroom or merchant)", "Not sure yet"] }), { req: false, full: true, optional: true })}
${human()}<div class="full"><button class="btn primary" type="submit">${t(m, { uk: "Start my quotation", ae: "Start my proposal" })}</button> <p class="form-note mt1">Takes under a minute. We use your details only to reply. See our <a href="/privacy/">privacy notice</a>.</p></div>
</form><div class="form-status" role="status" aria-live="polite"></div>
<div class="next-steps"><p class="kicker">What happens next</p><ol>${next.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join("")}</ol></div>`;
}

export function catalogueForm(m) {
  return `<form class="form" method="post" action="/api/submit" data-ajax data-ok="Thank you. We will email the catalogue to you shortly.">
${hidden(m, "catalogue")}
${field("Your name", "name", { req: true, auto: "name", full: true })}
${field("Company", "company", { req: true, auto: "organization", full: true })}
${field("Work email", "email", { type: "email", req: true, auto: "email", full: true })}
${select("You are a", "buyer_type", buyerTypes(m), { full: true })}
<div class="full checks"><label><input type="checkbox" name="marketing" value="yes"> Send me occasional product and project news.</label></div>
${human()}<div class="full"><button class="btn primary" type="submit">Send me the catalogue</button></div>
</form><div class="form-status" role="status" aria-live="polite"></div>`;
}

// Trade credit account application (UK only, unlisted). Asks what a trade credit insurer needs to set a
// limit, and no more: no bank account numbers, no personal finances, no file uploads.
const area = (label, name, { req = false, rows = 2, ph = "", auto = "" } = {}) =>
  `<div class="full"><label for="f-${name}">${label}${req ? "" : " <small>(optional)</small>"}</label><textarea id="f-${name}" name="${name}" rows="${rows}"${req ? " required" : ""}${ph ? ` placeholder="${esc(ph)}"` : ""}${auto ? ` autocomplete="${auto}"` : ""}></textarea></div>`;
const part = (n, title, note = "") => `<div class="full form-part${n === 1 ? " first" : ""}"><p class="kicker">Part ${n}</p><h2>${title}</h2>${note ? `<p class="form-note">${note}</p>` : ""}</div>`;

export function creditForm(m) {
  return `<form class="form" method="post" action="/api/submit" data-ajax data-ok="Thank you, we have your application. You will get a confirmation email now. We will be in touch once it has been reviewed, usually within five working days. Questions in the meantime: ${m.email}.">
${hidden(m, "credit")}
${part(1, "Your business")}
${field("Registered company name", "company_name", { req: true, auto: "organization", full: true })}
${select("Type of business", "company_type", ["Limited company", "Limited liability partnership (LLP)", "Partnership", "Sole trader", "Other"])}
${field("Companies House number", "company_number", { ph: "If a limited company or LLP" })}
${field("VAT number", "vat_number", { ph: "GB" })}
${select("How long have you been trading?", "years_trading", ["Under 1 year", "1 to 2 years", "2 to 5 years", "5 to 10 years", "Over 10 years"])}
${area("Registered address", "registered_address", { req: true, auto: "street-address" })}
${area("Trading or delivery address, if different", "trading_address")}
${field("Website", "company_website", { ph: "e.g. yourcompany.co.uk", full: true })}
${area("What does your business do?", "nature_of_business", { req: true, ph: "One line is fine, e.g. design and fit-out of kitchens for HMO and student developments" })}
${area("Directors, partners or owner (full names)", "directors", { req: true })}
${field("Parent or group company", "parent_company", { full: true, ph: "Only if you are part of a group" })}
${select("Annual turnover", "turnover", ["Under £250,000", "£250,000 to £1 million", "£1 million to £5 million", "£5 million to £10 million", "Over £10 million"])}
${select("Number of employees", "employees", ["1 to 5", "6 to 25", "26 to 100", "Over 100"], { req: false, optional: true })}
${part(2, "Contacts")}
${field("Your name", "name", { req: true, auto: "name" })}
${field("Your position", "position", { req: true, auto: "organization-title", ph: "e.g. Director" })}
${field("Email", "email", { type: "email", req: true, auto: "email" })}
${field("Phone", "phone", { type: "tel", req: true, auto: "tel", ph: "+44" })}
${field("Email for invoices and statements", "accounts_email", { type: "email", full: true, ph: "If different, e.g. accounts@" })}
${part(3, "The account you are asking for")}
${select("Expected monthly spend with us", "monthly_spend", ["Under £10,000", "£10,000 to £25,000", "£25,000 to £50,000", "£50,000 to £100,000", "Over £100,000"])}
${field("Credit limit requested (£)", "credit_limit", { req: true, ph: "e.g. 25,000" })}
${select("Payment terms requested", "payment_terms", ["30 days from invoice", "30 days end of month", "60 days end of month", "Other (say in the notes below)"])}
${select("Do you need a purchase order number on invoices?", "po_required", ["Yes", "No"], { req: false, optional: true })}
${part(4, "References", "We contact references only after you apply, and only to confirm how you pay.")}
${field("Your bank", "bank_name", { req: true, ph: "Bank and branch, e.g. Barclays, Sheffield" })}
${field("Account held since", "bank_since", { ph: "Year, e.g. 2019" })}
${field("Trade reference 1: company", "ref1_company", { req: true })}
${field("Contact name", "ref1_contact", { req: true })}
${field("Contact email or phone", "ref1_details", { req: true, full: true })}
${field("Trade reference 2: company", "ref2_company")}
${field("Contact name", "ref2_contact")}
${field("Contact email or phone", "ref2_details", { full: true })}
${part(5, "Declaration")}
${select("In the last six years, has the business or any director had a County Court Judgment, insolvency or a business failure?", "adverse_history", ["No", "Yes (please give brief details below)"], { full: true })}
${area("Anything else we should know?", "notes", { rows: 3, ph: "e.g. details of the above, terms you need, or how you would like the account set up" })}
<div class="full checks stack"><label><input type="checkbox" name="consent_credit_check" value="yes" required> I agree that ${m.company.legalName} may search credit reference agencies, contact the references above, and share this application with its trade credit insurer to assess it.</label>
<label><input type="checkbox" name="declaration" value="yes" required> I am authorised to apply on behalf of this business, and the information given is correct.</label></div>
${human()}<div class="full"><button class="btn primary" type="submit">Send my application</button> <p class="form-note mt1">Takes about five minutes. Credit accounts are subject to approval. We use these details only to assess and run your account. See our <a href="/privacy/">privacy notice</a>.</p></div>
</form><div class="form-status" role="status" aria-live="polite"></div>`;
}
