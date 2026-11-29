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
