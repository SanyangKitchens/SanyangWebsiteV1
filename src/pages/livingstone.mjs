// Livingstone Baths: the brand page, the bath and basin ranges, and the Jumeirah Marsa Al Arab project.
// Sanyang is the authorised distributor: UK wholesale on sanyang.co.uk, the UAE and the Gulf on sanyang.ae.
// No prices, lead times or warranty terms on these pages.
import { picture, tile, btn, t, esc, breadcrumbSchema, faqSchema, ctaBand, photoUrl, preload, waBtn } from "../lib/html.mjs";
import { ticks, faqList, section, head } from "../lib/parts.mjs";
import { BATHS, BASINS, FINISHES, FEATURES, MARSA, LIV_LINKS } from "../data/livingstone.mjs";

const BASE = "/livingstone-baths/";
const ext = (href, text, cls = "btn") => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text} <svg class="arr" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4"/></svg></a>`;
const extLink = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const LOGO = `<picture class="liv-logo"><source type="image/webp" srcset="/img/logo/livingstone-logo.webp"><img src="/img/logo/livingstone-logo.png" width="640" height="180" alt="Livingstone Baths logo" loading="lazy"></picture>`;
const mm = d => `${d} mm`;

// Who distributes Livingstone, per site.
const dist = m => t(m, {
  uk: { kicker: "Authorised UK wholesale distributor", who: `${m.company.legalName} is the authorised wholesale distributor of Livingstone Baths in the United Kingdom.`, short: "Authorised UK wholesale distributor of Livingstone Baths" },
  ae: { kicker: "Authorised distributor, UAE and the Gulf", who: `${m.company.legalName}, Dubai is the authorised distributor of Livingstone Baths for the United Arab Emirates and the Gulf.`, short: "Authorised distributor of Livingstone Baths in the UAE and the Gulf" },
});
const otherRegion = m => t(m, {
  uk: `In the UAE and the Gulf, Livingstone is distributed through Sanyang Cabinetry, Dubai (${extLink("https://sanyang.ae/livingstone-baths/", "sanyang.ae")}).`,
  ae: `In the United Kingdom, Sanyang Cabinetry Ltd is Livingstone's authorised wholesale distributor (${extLink("https://sanyang.co.uk/livingstone-baths/", "sanyang.co.uk")}).`,
});
const enquire = m => t(m, { uk: "Ask for a Livingstone quotation", ae: "Ask for a Livingstone proposal" });

const swatches = list => `<div class="swatches">${list.map(([n, c]) => `<div class="sw"><i style="background:${c}"></i><b>${n}</b></div>`).join("")}</div>`;
const bathCard = ([n, d, img, pos]) => `<figure class="pcard"><div class="ph">${picture(img, { alt: `Livingstone ${n} freestanding bath`, sizes: "(max-width:620px) 100vw, (max-width:980px) 50vw, 33vw", pos })}</div><figcaption><h3>${n} Bath</h3><span class="dim">${mm(d)}</span></figcaption></figure>`;
const basinCard = ([n, d, src]) => `<figure class="pcard bs"><div class="ph">${tile(src, `Livingstone ${n} in white composite stone`)}</div><figcaption><h3>${n}</h3><span class="dim">${mm(d)}</span></figcaption></figure>`;
const listSchema = (name, items, suffix = "") => ({ "@type": "ItemList", name, itemListElement: items.map(([n, d], i) => ({ "@type": "ListItem", position: i + 1, name: `Livingstone ${n}${suffix}, ${d} mm` })) });
const sizeNote = `<p class="small muted mt1">Sizes are nominal, in millimetres: length × width × height, or D for the diameter of a round piece. Models, colours and quantities are confirmed in writing with each quotation.</p>`;

function hub(m) {
  const d = dist(m);
  const faq = [
    ["Who makes Livingstone baths and basins?", "Livingstone Baths, a family-owned manufacturer in Epping, Cape Town, South Africa. It makes every bath and basin itself, by hand, in its own factory, and has traded successfully in South Africa for more than 15 years."],
    [t(m, { uk: "Is Sanyang an authorised Livingstone distributor in the UK?", ae: "Is Sanyang an authorised Livingstone distributor in the UAE?" }), `Yes. ${d.who} ${t(m, { uk: "Trade enquiries for Livingstone baths and basins in the UK come to our sales team.", ae: "Enquiries for Livingstone baths and basins in the UAE and the Gulf come to our team in Dubai." })}`],
    ["What are Livingstone baths made of?", "Livingstone's own composite stone: a blend of resin and natural stone, cast and then hand-polished to a smooth, seamless finish. The material naturally retains heat, so bathwater stays warmer for longer."],
    ["Which colours and finishes are available?", "Four standard stone finishes (White, Light Grey, Midnight Grey and Black), four metallic finishes (Copper, Aluminium, Brass and Bronze), or any of the 213 colours in the RAL Classic chart in matt or gloss. The colour is chemically bonded during manufacture, not painted on afterwards."],
    ["Can we see the material before we specify?", "Yes. For larger projects we are happy to provide samples of the Livingstone stone material and finishes, so your design team and client can see and feel it before they specify."],
    ["Can Livingstone make custom baths for a hotel or development?", "Yes. Sizes, details and colours can be made to order for projects. Livingstone made 120 custom freestanding baths with a full brass handle for Jumeirah Marsa Al Arab in Dubai, completed in March 2025."],
    ["Can we order Sanyang vanities and Livingstone basins together?", "Yes. Sit a Livingstone countertop basin on a Sanyang vanity unit and we quote both on one quotation, for one look across the bathroom."],
  ];
  const ranges = [
    ["Silver bath range", `${BATHS.silver.length} freestanding baths`, `${BASE}baths/#silver`, "liv-monroe"],
    ["Gold bath range", `${BATHS.gold.length} statement baths`, `${BASE}baths/#gold`, "liv-lusso"],
    ["Silver basin range", `${BASINS.silver.length} countertop and underslung basins`, `${BASE}basins/#silver`, "liv-monica"],
    ["Gold basin range", `${BASINS.gold.length} butler, fluted and pillar basins`, `${BASE}basins/#gold`, "liv-isola"],
  ];
  const about = [
    "A family-owned business that began in a garage and now makes every piece in its own factory in Epping, Cape Town.",
    "Led by Gavin Smit, who brings more than 30 years in manufacturing and process engineering, with his son Aaron Smit, who runs exports.",
    "More than 15 years of success in South Africa, trusted by architects, designers, luxury hotels and developers.",
    "Its own composite stone, developed in-house, and an ISO 9001:2015 certified quality management system.",
  ];
  const working = t(m, {
    uk: [["Wholesale supply", "For developers, contractors, hotel groups, retailers and distributors, quoted per project. Trade only."], ["One point of contact", "Sanyang handles your enquiry, specification and quotation for Livingstone in the UK."], ["Cabinets and baths together", "Specify Sanyang vanity units with Livingstone baths and basins on one quotation."]],
    ae: [["Project supply", "For developers, fit-out contractors, hotel groups, designers and villa owners across the UAE and the Gulf, quoted per project."], ["One point of contact", "Our Dubai team handles your enquiry, specification and proposal for Livingstone."], ["Cabinets and baths together", "Specify Sanyang vanities, kitchens and wardrobes with Livingstone baths and basins in one proposal."]],
  });
  const body = `
${section("", `<div class="split"><div>
<p class="kicker">${d.kicker}</p><h2>Freestanding baths, <b>cast in stone</b></h2>
<p class="lede mt1">Livingstone baths and basins are handcrafted in Cape Town, South Africa, from Livingstone's own composite stone and polished by hand. ${d.who}</p>
${ticks([`${BATHS.silver.length + BATHS.gold.length} freestanding baths and ${BASINS.silver.length + BASINS.gold.length} basins`, "Composite stone, hand-polished, with no visible joins", "4 stone and 4 metallic finishes, or any of 213 RAL Classic colours", "Custom sizes and details for hotels and developments", "Material samples for larger projects"])}
<div class="btns">${btn("/contact/", enquire(m))}${ext(LIV_LINKS.home, "Visit livingstonebaths.com")}</div>
<p class="small muted mt2">${otherRegion(m)}</p>
</div><div class="ph">${picture("liv-monroe", { alt: "Livingstone Monroe freestanding bath in a stone bathroom", sizes: "(max-width:860px) 100vw, 50vw" })}</div></div>`)}
${section("cream", `${head("The collection", `Four ranges. <b>${BATHS.silver.length + BATHS.gold.length + BASINS.silver.length + BASINS.gold.length} pieces.</b>`, "The Silver and Gold bath ranges and the Silver and Gold basin ranges, all in the same composite stone, so bath and basin match exactly in colour and finish.", ext(LIV_LINKS.baths, "Full range on livingstonebaths.com"))}
<div class="grid g4">${ranges.map(([h, p, href, img]) => `<a class="icard" href="${href}"><div class="ph">${picture(img, { alt: `Livingstone ${h.toLowerCase()}`, sizes: "(max-width:620px) 100vw, (max-width:980px) 50vw, 25vw" })}</div><div class="tx"><h3>${h}</h3><p>${p}</p><span class="tlink">See sizes →</span></div></a>`).join("")}</div>`)}
${section("", `${head("The material", "Cast in stone, <b>finished by hand</b>", "A Livingstone bath feels solid and warm to the touch, like a single piece of carved stone that has been finished by hand.")}
<div class="grid g3">${FEATURES.map(([h, p], i) => `<div class="card"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`)}
<section class="sec sand" id="finishes"><div class="wrap">${head("Finishes", "Stone, metal <b>or any RAL colour</b>", "Livingstone's standard stone finishes and metallic finishes, or any of the 213 colours in the RAL Classic chart, in matt or gloss, for the outside or the inside of a bath or basin.", ext(LIV_LINKS.finishes, "See the finishes"))}
<div class="grid g2"><div class="card"><h4 class="kicker">Standard stone finishes</h4>${swatches(FINISHES.stone)}</div><div class="card"><h4 class="kicker">Metallic finishes</h4>${swatches(FINISHES.metallic)}</div></div>
<p class="small muted mt2">Colours on screen are a guide only. Approve colour from a material sample before you order.</p></div></section>
${section("", `<div class="split r"><div class="ph">${picture("liv-marsa1", { alt: "Livingstone freestanding bath with brass handle at Jumeirah Marsa Al Arab, Dubai", sizes: "(max-width:860px) 100vw, 50vw" })}</div><div>
<p class="kicker">Project reference</p><h2>Jumeirah Marsa Al Arab, <b>Dubai</b></h2>
<p class="lede mt1">120 custom freestanding baths with a full brass handle, made in Cape Town for one of the world's most luxurious hotel destinations, next to the Burj Al Arab. Completed in March 2025, and the client is delighted.</p>
<div class="btns">${btn(`${BASE}marsa-al-arab/`, "Read the project")}</div></div></div>`)}
${section("cream", `<div class="split" style="align-items:start"><div>
<p class="kicker">About Livingstone</p><h2>Made by a family, <b>in Cape Town</b></h2>
<div class="mt2">${LOGO}</div>
${ticks(about)}
<div class="btns">${ext(LIV_LINKS.about, "About Livingstone")}${ext(LIV_LINKS.gallery, "Livingstone gallery")}</div></div>
<div><p class="kicker">Working with Sanyang</p>
<ol class="steps liv-steps">${working.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>
<div class="card liv-sample mt2"><h3>Material samples</h3><p>For larger projects we are happy to provide samples of the Livingstone stone material and finishes, so your design team and client can see and feel it before they specify.</p><div class="btns">${btn("/contact/", "Request material samples", "btn gold")}</div></div></div></div>`)}
${section("", `<div class="split" style="align-items:start"><div><p class="kicker">FAQ</p><h2>Livingstone <b>questions</b></h2><div class="btns">${btn("/contact/", enquire(m), "btn")}${waBtn(m)}</div></div>${faqList(faq)}</div>`)}
${ctaBand(m, { img: "liv-dakota", title: t(m, { uk: "Baths and basins for <b>your next scheme</b>", ae: "Baths and basins for <b>your next project</b>" }), text: t(m, { uk: "Tell us the project, the models you like and roughly how many. We reply within one working day with a quotation for Livingstone baths and basins, and Sanyang vanities if you need them.", ae: "Tell us the project, the models you like and roughly how many. Our Dubai team replies within one working day with a proposal for Livingstone baths and basins, and Sanyang vanities if you need them." }) })}`;
  return {
    id: "livingstone", path: BASE, nav: "bathrooms",
    title: t(m, { uk: "Livingstone Baths UK: Authorised Wholesale Distributor", ae: "Livingstone Baths UAE: Authorised Distributor, Dubai" }),
    description: t(m, {
      uk: "Livingstone composite stone freestanding baths and basins, handcrafted in South Africa. Sanyang is the authorised UK wholesale distributor. 16 baths, 22 basins.",
      ae: "Livingstone composite stone freestanding baths and basins, handcrafted in South Africa. Sanyang Dubai is the authorised distributor for the UAE and the Gulf.",
    }),
    hero: { kicker: `Livingstone Baths · ${d.kicker}`, h1: "Livingstone <b>baths and basins</b>", lede: "Freestanding baths and basins, handcrafted in Cape Town from Livingstone's own composite stone and finished by hand.", trail: [["Bathrooms", "/bathroom-vanities/"], ["Livingstone baths"]], img: "liv-hero", pos: "center 55%", after: `<div class="btns">${btn("/contact/", enquire(m), "btn gold")}${btn(`${BASE}baths/`, "See the baths", "btn")}</div>` },
    preload: preload("liv-hero"),
    ogImage: photoUrl("liv-hero", 1200, m),
    schema: [breadcrumbSchema(m, [["Bathrooms", "/bathroom-vanities/"], ["Livingstone baths", BASE]]), faqSchema(faq), { "@type": "Brand", name: "Livingstone Baths", url: LIV_LINKS.home, logo: `${m.url}/img/logo/livingstone-logo.png` }],
    body,
  };
}

function baths(m) {
  const body = `
${section("", `<div id="silver">${head("Silver bath range", `${BATHS.silver.length} <b>freestanding shapes</b>`, "From the compact Adele and Monica to the full-length Dakota. Every bath is freestanding, cast in composite stone and hand-polished: white as standard, or any finish or RAL Classic colour.")}</div>
<div class="pgrid">${BATHS.silver.map(bathCard).join("")}</div>${sizeNote}`)}
${section("cream", `<div id="gold">${head("Gold bath range", `${BATHS.gold.length} <b>statement baths</b>`, "Livingstone's largest and most sculptural designs, with deep, generous bathing wells, for hotel suites, show homes and premium apartments. The Fluted Aryna adds a reeded finish to the Aryna shape.")}</div>
<div class="pgrid">${BATHS.gold.map(bathCard).join("")}</div>
<p class="small muted mt1">Custom details, such as the brass handles made for Jumeirah Marsa Al Arab, are made to order for projects.</p>`)}
${section("", `<div class="split"><div><p class="kicker">Finishes</p><h2>Any bath, <b>any colour</b></h2><p class="lede mt1">White, Light Grey, Midnight Grey or Black stone; Copper, Aluminium, Brass or Bronze metallic; or any of the 213 RAL Classic colours, in matt or gloss. Material samples are available for larger projects.</p>
<div class="btns">${btn(`${BASE}#finishes`, "See the finishes", "btn")}${btn(`${BASE}basins/`, "Matching basins", "btn")}${ext(LIV_LINKS.baths, "Baths on livingstonebaths.com")}</div></div>
<div class="ph">${picture("liv-dakota", { alt: "Livingstone Dakota freestanding bath", sizes: "(max-width:860px) 100vw, 50vw" })}</div></div>`)}
${ctaBand(m, { img: "liv-hero", title: t(m, { uk: "Price Livingstone baths <b>for a scheme</b>", ae: "Livingstone baths <b>for your project</b>" }), text: "Send the models and quantities, or the drawings, and we reply within one working day." })}`;
  const all = [...BATHS.silver, ...BATHS.gold];
  return {
    id: "livingstone-baths", path: `${BASE}baths/`, nav: "bathrooms",
    title: t(m, { uk: "Livingstone Freestanding Baths: 16 Models and Sizes, UK", ae: "Livingstone Freestanding Baths UAE: 16 Models, Sizes" }),
    description: t(m, {
      uk: "All 16 Livingstone composite stone freestanding baths with sizes: the Silver range (11 baths) and Gold range (5). Wholesale supply in the UK from Sanyang.",
      ae: "All 16 Livingstone composite stone freestanding baths with sizes: the Silver range (11 baths) and Gold range (5). Supplied in the UAE by Sanyang, Dubai.",
    }),
    hero: { kicker: "Livingstone Baths", h1: "Freestanding <b>baths</b>", lede: `${all.length} freestanding baths in two ranges, handcrafted in composite stone. ${dist(m).short}: Sanyang.`, trail: [["Livingstone baths", BASE], ["Baths"]] },
    schema: [breadcrumbSchema(m, [["Livingstone baths", BASE], ["Baths", `${BASE}baths/`]]), listSchema("Livingstone freestanding baths", all, " Bath")],
    body,
  };
}

function basins(m) {
  const body = `
${section("", `<div id="silver">${head("Silver basin range", `${BASINS.silver.length} <b>countertop and underslung basins</b>`, "In the same composite stone as the baths, so basin and bath match exactly in colour and finish.")}</div>
<div class="pgrid bsg">${BASINS.silver.map(basinCard).join("")}</div>${sizeNote}`)}
${section("cream", `<div id="gold">${head("Gold basin range", `${BASINS.gold.length} <b>butler, fluted and pillar basins</b>`, "Butler sinks, fluted fronts and freestanding pillar basins: the pieces that turn a cloakroom or utility room into a feature.")}</div>
<div class="pgrid bsg">${BASINS.gold.map(basinCard).join("")}</div>`)}
${section("", `<div class="split"><div><p class="kicker">Pair it</p><h2>Livingstone basin, <b>Sanyang vanity</b></h2><p class="lede mt1">Sit any Livingstone countertop basin on a Sanyang vanity unit, in any of our door collections, for one look across the bathroom. We quote both together.</p>
<div class="btns">${btn("/bathroom-vanities/", "Sanyang vanity units", "btn")}${btn(`${BASE}baths/`, "Matching baths", "btn")}${ext(LIV_LINKS.basins, "Basins on livingstonebaths.com")}</div></div>
<div class="ph">${picture("sy-va7", { alt: "White Sanyang bathroom vanity with marble top", sizes: "(max-width:860px) 100vw, 50vw" })}</div></div>`)}
${ctaBand(m, { img: "liv-monica", title: t(m, { uk: "Basins and vanities <b>on one quotation</b>", ae: "Basins and vanities <b>in one proposal</b>" }), text: "Send the models and quantities, or the drawings, and we reply within one working day." })}`;
  const all = [...BASINS.silver, ...BASINS.gold];
  return {
    id: "livingstone-basins", path: `${BASE}basins/`, nav: "bathrooms",
    title: t(m, { uk: "Livingstone Stone Basins: 22 Models and Sizes, UK", ae: "Livingstone Stone Basins in Dubai: 22 Models and Sizes" }),
    description: t(m, {
      uk: "All 22 Livingstone composite stone basins with sizes: countertop, underslung, butler, fluted and pillar basins. Wholesale supply in the UK from Sanyang.",
      ae: "All 22 Livingstone composite stone basins with sizes: countertop, underslung, butler, fluted and pillar basins. Supplied in the UAE by Sanyang, Dubai.",
    }),
    hero: { kicker: "Livingstone Baths", h1: "Stone <b>basins</b>", lede: `${all.length} basins in two ranges, in the same composite stone as the baths. ${dist(m).short}: Sanyang.`, trail: [["Livingstone baths", BASE], ["Basins"]] },
    schema: [breadcrumbSchema(m, [["Livingstone baths", BASE], ["Basins", `${BASE}basins/`]]), listSchema("Livingstone basins", all)],
    body,
  };
}

function marsa(m) {
  const fth = MARSA.facts.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("");
  const body = `
${section("", `<div class="split" style="align-items:start"><div>
<p class="kicker">Luxury hospitality · Dubai</p><h2>120 custom baths for <b>Marsa Al Arab</b></h2>
<p class="lede mt1">Livingstone Baths was chosen to make and supply 120 custom freestanding baths for Jumeirah Marsa Al Arab, one of the world's most luxurious hotel destinations, next to the Burj Al Arab in Dubai.</p>
<p>Each bath was handcrafted in Cape Town in Livingstone's composite stone, with a full brass handle designed for the project, for durability and heat retention as well as looks. The project was completed in March 2025, and the client is delighted with both the product and the service.</p>
<p>${t(m, { uk: "It is the kind of work we bring to the UK: bespoke baths for hotels, serviced apartments and premium developments, made to one specification and delivered as one order.", ae: "It is the kind of work we bring to projects across the UAE and the Gulf: bespoke baths for hotels, serviced apartments, villas and premium developments, made to one specification and delivered as one order." })}</p>
<div class="pills mt2">${MARSA.highlights.map(x => `<span class="pill g">${x}</span>`).join("")}</div></div>
<div><div class="liv-num"><b>120</b><span>custom freestanding baths</span></div>
<table class="spec mt2"><tbody>${fth}</tbody></table></div></div>`)}
${section("cream", `<div class="grid g2">${["liv-marsa1", "liv-marsa2"].map((p, i) => `<figure class="pcard"><div class="ph wide">${picture(p, { alt: i ? "Brass-handled Livingstone bath in a Jumeirah Marsa Al Arab suite" : "Livingstone freestanding bath at Jumeirah Marsa Al Arab, Dubai", sizes: "(max-width:620px) 100vw, 50vw" })}</div></figure>`).join("")}</div>`)}
${section("", `<div class="split"><div><p class="kicker">For your project</p><h2>Custom baths, <b>made to order</b></h2><p class="lede mt1">Sizes, details and colours can be made to order for hotels and developments, and we are happy to provide material samples for larger projects.</p>
<div class="btns">${btn("/contact/", enquire(m))}${btn(BASE, "About Livingstone", "btn")}</div></div>
<div class="ph">${picture("liv-lusso", { alt: "Livingstone Lusso freestanding bath", sizes: "(max-width:860px) 100vw, 50vw" })}</div></div>`)}
${ctaBand(m, { img: "liv-marsa2", title: "Specifying baths for <b>a hotel?</b>", text: "Tell us the project and the number of rooms. We reply within one working day and can arrange material samples." })}`;
  return {
    id: "livingstone-marsa", path: `${BASE}marsa-al-arab/`, nav: "bathrooms",
    title: t(m, { uk: "Jumeirah Marsa Al Arab: 120 Livingstone Baths", ae: "Jumeirah Marsa Al Arab Dubai: 120 Livingstone Baths" }),
    description: t(m, {
      uk: "Project reference: 120 custom Livingstone freestanding baths with full brass handles for Jumeirah Marsa Al Arab, Dubai, completed March 2025.",
      ae: "Dubai project reference: 120 custom Livingstone freestanding baths with full brass handles for Jumeirah Marsa Al Arab, completed in March 2025.",
    }),
    hero: { kicker: "Project reference", h1: "Jumeirah Marsa Al Arab, <b>Dubai</b>", lede: "120 custom freestanding baths with a full brass handle, handcrafted in South Africa by Livingstone Baths.", trail: [["Livingstone baths", BASE], ["Marsa Al Arab"]], img: "liv-marsa1", pos: "center 40%", dark: true },
    preload: preload("liv-marsa1"),
    ogImage: photoUrl("liv-marsa1", 1200, m),
    schema: [breadcrumbSchema(m, [["Livingstone baths", BASE], ["Marsa Al Arab", `${BASE}marsa-al-arab/`]])],
    body,
  };
}

export const pages = m => [hub(m), baths(m), basins(m), marsa(m)];
// Used by the bathroom vanities page and the home page.
export function livingstoneBand(m, cls = "sand") {
  return section(cls, `<div class="split r"><div><p class="kicker">${dist(m).kicker}</p><h2>Livingstone <b>baths and basins</b></h2>
<p class="lede mt1">Freestanding baths and basins handcrafted in Cape Town from composite stone, now supplied by Sanyang. ${dist(m).who}</p>
${ticks([`${BATHS.silver.length + BATHS.gold.length} freestanding baths and ${BASINS.silver.length + BASINS.gold.length} basins`, "Stone, metallic and 213 RAL Classic finishes", "120 custom baths for Jumeirah Marsa Al Arab, Dubai"])}
<div class="btns">${btn(BASE, "Explore Livingstone")}${ext(LIV_LINKS.home, "livingstonebaths.com")}</div></div>
<div class="ph">${picture("liv-hero", { alt: "Livingstone freestanding stone bath", sizes: "(max-width:860px) 100vw, 50vw" })}</div></div>`);
}
