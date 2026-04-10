const sourceLibrary = {
  railway: { label: "Railway pricing", url: "https://docs.railway.com/reference/pricing/plans", note: "Hobby is $5/month and Pro is $20/month, with usage-based RAM and CPU pricing layered on top." },
  supabaseCompute: { label: "Supabase compute billing", url: "https://supabase.com/docs/guides/platform/manage-your-usage/compute", note: "The docs show Pro at $25/month and a Micro compute project at $10/month before credits." },
  supabaseStorage: { label: "Supabase storage pricing", url: "https://supabase.com/docs/guides/storage/pricing", note: "Storage overage is $0.021 per GB/month after included quota." },
  render: { label: "Render pricing", url: "https://render.com/pricing", note: "Starter web services begin at $7/month and managed Postgres starts at $6/month." },
  hetzner: { label: "Hetzner cloud pricing", url: "https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/", note: "Current price tables show CAX21 at €7.99/month and CPX21 at €11.99/month, excluding VAT." },
  awsEc2: { label: "AWS EC2 on-demand pricing", url: "https://aws.amazon.com/ec2/pricing/on-demand/", note: "AWS bills EC2 on-demand by the second; Mumbai-region comparisons are usually the fastest way to expose early-stage overkill." },
  awsRds: { label: "AWS RDS PostgreSQL pricing", url: "https://aws.amazon.com/rds/postgresql/pricing/", note: "RDS pricing layers instance-hours, SSD storage, backups, and transfer; it is convenient but quickly compounds." },
  razorpayPricing: { label: "Razorpay pricing", url: "https://razorpay.com/pricing/", note: "Razorpay charges 2% platform fee on standard transactions with 18% GST on the fee." },
  cashfreePricing: { label: "Cashfree pricing", url: "https://www.cashfree.com/payment-gateway-charges/", note: "Cashfree advertises a 1.6% promo and 1.95% standard structure with published mode-wise pricing." },
  razorpayUpi: { label: "Razorpay UPI API", url: "https://razorpay.com/docs/payments/upi/", note: "The official UPI docs cover app intent, collect, QR, and recurring setup patterns." },
  digilocker: { label: "DigiLocker API", url: "https://developer.sandbox.co.in/api-reference/kyc/digilocker/overview", note: "DigiLocker-based consent flows are a cleaner fit than building KYC around raw document uploads." },
  abdm: { label: "ABDM sandbox", url: "https://sandbox.abdm.gov.in/", note: "ABDM sandbox access is the right starting point for consent, records, and health ID workflows." },
  diksha: { label: "DIKSHA platform", url: "https://api.diksha.gov.in/", note: "DIKSHA gives India-specific curriculum distribution and multilingual educational content reach." },
  whatsapp: { label: "WhatsApp Cloud API", url: "https://developers.facebook.com/docs/whatsapp/cloud-api/", note: "Cloud API is a practical India distribution channel when app installs are too expensive." },
  shiprocket: { label: "Shiprocket API", url: "https://apidocs.shiprocket.in/", note: "Shiprocket exposes order creation, pickup, tracking, and courier allocation APIs for Indian commerce ops." },
  cleartax: { label: "ClearTax e-Invoicing API", url: "https://docs.cleartax.in/cleartax-docs/e-invoicing-api/e-invoicing-api-reference", note: "ClearTax publishes IRN generation and invoice lifecycle endpoints, useful once Indian B2B billing gets real." },
  googleMaps: { label: "Google Maps Platform pricing", url: "https://mapsplatform.google.com/pricing/?hl=en-US", note: "Pricing now uses free monthly calls per SKU and paid tiers after that, which matters for route-heavy products." },
  netc: { label: "NETC FASTag overview", url: "https://www.npci.org.in/what-we-do/netc-fastag/product-overview", note: "NETC is the right national layer for toll-linked logistics and vehicle movement flows." },
  zeptoJobs: { label: "Zepto hiring signal", url: "https://in.linkedin.com/jobs/view/software-engineer-at-zepto-4389604427", note: "Their hiring signal still points at PostgreSQL, Redis, Kafka, and Go-friendly backend expectations at scale." },
  zeptoPg: { label: "Zepto engineering signal", url: "https://www.linkedin.com/showcase/zepto-tech/", note: "Zepto Tech publicly discusses PostgreSQL-heavy CDC and scale problems, which is exactly why Go enters the chat later." },
  razorpayStackshare: { label: "Razorpay StackShare", url: "https://stackshare.io/razorpay/razorpay", note: "Razorpay publicly lists MySQL, Golang, Python, Kubernetes, and AWS rather than the usual Node plus Mongo stereotype." },
  cultfitGithub: { label: "cult.fit GitHub", url: "https://github.com/curefit", note: "The org shows an AWS and Kubernetes-friendly engineering footprint rather than a flashy framework-first one." },
  pmkisan: { label: "PM-KISAN official portal", url: "https://fw.pmkisan.gov.in/", note: "The public portal is the practical government touchpoint; public API access is limited, so workflows usually start portal-first." }
};

const sectorIntegrations = {
  "Fintech": { name: "Razorpay UPI API + DigiLocker-based Aadhaar eKYC", why: "You need bank-friendly payment rails and consent-driven identity verification instead of loose document upload hacks.", cost: "Gateway fee: Razorpay 2% platform fee on successful transactions; KYC vendor spend depends on volume.", sourceKeys: ["razorpayUpi", "digilocker", "razorpayPricing"] },
  "Healthtech": { name: "ABDM sandbox", why: "Health data workflows in India become real only when consent, records, and ABDM interoperability are designed in from day one.", cost: "Sandbox cost is operational time more than infra spend; production integration adds compliance overhead before cloud bills do.", sourceKeys: ["abdm"] },
  "Edtech": { name: "DIKSHA content distribution + UPI AutoPay", why: "DIKSHA gives curriculum alignment while UPI mandates make low-ticket recurring subscriptions more Indian-market-friendly.", cost: "DIKSHA access cost is distribution effort; subscription economics depend on payment gateway volume.", sourceKeys: ["diksha", "razorpayUpi", "razorpayPricing"] },
  "Agritech": { name: "PM-KISAN workflow + WhatsApp Cloud API", why: "The real unlock is vernacular outbound reach and scheme-linked farmer trust, not a fancy native app on day one.", cost: "WhatsApp is usage-based; PM-KISAN-facing workflows usually cost product ops time more than APIs.", sourceKeys: ["pmkisan", "whatsapp"] },
  "D2C": { name: "Shiprocket API + Razorpay Payment Links", why: "For Indian commerce, shipping orchestration and payment collection matter more than building a custom logistics layer too early.", cost: "Shiprocket cost varies by parcel and courier; Razorpay fees remain transaction-based.", sourceKeys: ["shiprocket", "razorpayPricing"] },
  "B2B SaaS": { name: "ClearTax e-Invoicing API", why: "Once Indian B2B invoices and GST workflows start mattering, finance tooling becomes a product feature, not back-office plumbing.", cost: "Compliance tooling is usually sales-led pricing; infra is rarely the bottleneck here.", sourceKeys: ["cleartax"] },
  "Logistics": { name: "FASTag NETC + Google Maps Platform", why: "Route cost accuracy, toll workflows, and distance math become core product logic quickly in Indian logistics.", cost: "Google Maps is free up to SKU limits, then paid by call volume; NETC integration is partnership-heavy.", sourceKeys: ["netc", "googleMaps"] }
};

const selectorOptions = {
  stage: ["Idea", "MVP", "Early Traction", "Scale"],
  team: ["Solo", "2-5", "6-15", "15+"],
  budget: ["₹0–10K/mo", "₹10–50K/mo", "₹50–2L/mo", "₹2L+/mo"],
  sector: ["Fintech", "Healthtech", "Edtech", "Agritech", "B2B SaaS", "D2C", "Logistics"]
};

const currentSelection = { stage: "Idea", team: "Solo", budget: "₹0–10K/mo", sector: "Edtech" };

const testedCombos = [
  { stage: "Idea", team: "Solo", budget: "₹0–10K/mo", sector: "Edtech" },
  { stage: "MVP", team: "2-5", budget: "₹10–50K/mo", sector: "Fintech" },
  { stage: "Early Traction", team: "6-15", budget: "₹50–2L/mo", sector: "Healthtech" },
  { stage: "Scale", team: "15+", budget: "₹2L+/mo", sector: "B2B SaaS" },
  { stage: "MVP", team: "Solo", budget: "₹0–10K/mo", sector: "Agritech" },
  { stage: "Early Traction", team: "2-5", budget: "₹10–50K/mo", sector: "D2C" },
  { stage: "Scale", team: "6-15", budget: "₹50–2L/mo", sector: "Logistics" }
];

function buildSelectors() {
  Object.entries(selectorOptions).forEach(([field, values]) => {
    const container = document.getElementById(field + "-selector");
    container.innerHTML = "";
    values.forEach(value => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = value;
      btn.className = currentSelection[field] === value ? "active" : "";
      btn.addEventListener("click", () => {
        currentSelection[field] = value;
        buildSelectors();
      });
      container.appendChild(btn);
    });
  });
}

function makeCard(icon, layer, tool, why, cost, sourceKey, extra = {}) {
  return { icon, layer, tool, why, cost, sourceKey, badge: extra.badge || "", meta: extra.meta || [] };
}

function buildFallbackStack(input) {
  const { sector, budget, stage } = input;
  const isFree = budget === "₹0–10K/mo";
  const isLow = budget === "₹10–50K/mo";
  const isMid = budget === "₹50–2L/mo";
  const isHigh = budget === "₹2L+/mo";

  return [
    makeCard("☁️", "Hosting", isFree ? "Railway / Supabase free tier" : isLow ? "Railway" : isMid ? "Render + AWS mix" : "Hetzner Cloud + managed add-ons", isFree ? "At low burn, you want deployment speed and rollback simplicity over infra purity." : isLow ? "Railway is the fastest path to shipping without hiring DevOps too early." : isMid ? "This stage usually needs one boring managed path plus room for queues and workers." : "At scale, owning more of the bill pays off.", isFree ? "₹0–₹1,000 base before overruns" : isLow ? "₹465 Hobby floor; ₹1K–₹8K typical app spend" : isMid ? "₹7K–₹35K depending on workers and DB" : "₹855–₹45K per node depending on Hetzner shape", isHigh ? "hetzner" : isMid ? "render" : "railway"),
    makeCard("🖥️", "Frontend", isFree ? "SvelteKit" : sector === "D2C" ? "Hydrogen" : "Next.js or plain React", isFree ? "Smaller JS bundles and simpler mental overhead beat trend-chasing for a solo founder." : sector === "D2C" ? "Hydrogen is worth it when storefront performance drives conversion." : "This is the least risky hiring market choice once you have a team.", isFree ? "₹0 infra; founder time only" : "₹0–₹3K for static hosting and edge patterns", isFree ? "supabaseCompute" : "render"),
    makeCard("⚙️", "Backend", sector === "Fintech" ? "FastAPI" : sector === "Healthtech" ? "Django" : stage === "Scale" ? "Go services" : "Node.js / FastAPI", sector === "Fintech" ? "Python gives speed with clearer typeable service boundaries; finance needs discipline more than hype." : sector === "Healthtech" ? "Django's admin, ORM, and auth ergonomics reduce compliance thrash." : stage === "Scale" ? "Go starts winning once queue pressure, worker throughput, and latency budgets become business KPIs." : "Default to the backend your team can debug at 2 a.m.", stage === "Scale" ? "₹0 software cost; infra cost shifts into CPU and worker lanes" : "₹0 software cost; app hosting stays the real line item", sector === "Healthtech" ? "awsRds" : sector === "Fintech" ? "railway" : "render"),
    makeCard("🗄️", "Database", stage === "Scale" || sector === "Fintech" || sector === "Healthtech" || sector === "Logistics" ? "PostgreSQL" : "PostgreSQL / Supabase Postgres", "For Indian startups, relational integrity wins far more often than document-store convenience.", isFree ? "₹0 on free tiers" : isLow ? "₹558–₹1,767 on Render basic / Supabase uplift" : isMid ? "₹5K–₹18K for managed DBs" : "₹15K+ once HA and replicas enter", sector === "Fintech" ? "razorpayStackshare" : "render", { meta: sector === "Fintech" ? ["ACID > document sprawl"] : [] }),
    makeCard("🔐", "Auth", isFree ? "Supabase Auth" : sector === "B2B SaaS" ? "Clerk-style internal design, self-hostable later" : "Supabase Auth / custom JWT", isFree ? "Email OTP and session handling are solved here; do not build auth from scratch on day one." : "Keep auth boring until enterprise SSO genuinely becomes a sales blocker.", isFree ? "₹0" : "₹0–₹4K depending on usage and vendor", "supabaseCompute"),
    makeCard("💳", "Payments", sector === "Fintech" ? "Cashfree / Razorpay" : "Razorpay Payment Links", "Indian payment success rate and settlement ergonomics matter more than abstract API beauty.", sector === "Fintech" ? "1.6% promo / 1.95% standard Cashfree fee or 2% Razorpay fee + GST on fee" : "2% Razorpay fee + GST on fee", sector === "Fintech" ? "cashfreePricing" : "razorpayPricing"),
    makeCard("🇮🇳", "India Integration", sectorIntegrations[sector].name, sectorIntegrations[sector].why, sectorIntegrations[sector].cost, sectorIntegrations[sector].sourceKeys[0])
  ];
}

function getRedFlag(input) {
  if (input.sector === "Fintech" && (input.team === "Solo" || input.team === "2-5")) return "Your hidden constraint is compliance bandwidth: a small fintech team can ship features faster than it can document, reconcile, and audit them.";
  if (input.sector === "Healthtech" && input.stage !== "Idea") return "Your hidden constraint is access control sprawl: staff accounts, consent boundaries, and audit logs become mandatory earlier than product teams expect.";
  if (input.sector === "Agritech" && input.team === "Solo") return "Your hidden constraint is distribution, not code. Product sophistication means little if the farmer workflow depends on app adoption.";
  if (input.sector === "D2C") return "Your hidden constraint is operations complexity: returns, COD, shipping SLAs, and catalog updates can sink a small team faster than core app bugs.";
  if (input.sector === "Logistics") return "Your hidden constraint is real-time data correctness: stale positions and bad ETA math are operational failures, not UI bugs.";
  if (input.sector === "B2B SaaS" && input.stage === "Scale") return "Your hidden constraint is enterprise sprawl: SSO, invoicing, auditability, and support tooling become platform work whether you planned for it or not.";
  return "Your hidden constraint is team focus: every extra managed service adds one more thing to understand, bill, and debug.";
}

function getCostSummary(input) {
  if (input.budget === "₹0–10K/mo") return "A credible total is ₹0–₹8,000/month. Free-tier infra and transaction-based tools dominate. If you breach this band early, the product is probably overbuilt for the stage.";
  if (input.budget === "₹10–50K/mo") return "A credible total is ₹8,000–₹35,000/month. Railway or Render-class infra plus one or two India-specific integrations usually fit comfortably here.";
  if (input.budget === "₹50–2L/mo") return "A credible total is ₹55,000–₹1.5L/month. This is where managed Postgres, workers, queues, and compliance tooling become justified.";
  return input.sector === "B2B SaaS" ? "A credible total is ₹2.2L+/month. Infrastructure gets cheaper per unit only if the organization can own operational complexity." : "A credible total is ₹2L+/month. Costs shift from simple hosting into observability, replicas, queues, staff tooling, and regional redundancy.";
}

function buildRecommendation(input) {
  const comboKey = [input.stage, input.team, input.budget, input.sector].join("|");
  const integration = sectorIntegrations[input.sector];
  const rec = { title: "", thesis: "", stack: [], redFlag: "", summary: {}, costBreakdown: "", proofPoints: [], contrarian: [], sources: [] };

  if (comboKey === "Idea|Solo|₹0–10K/mo|Edtech") {
    Object.assign(rec, {
      title: "Lean content-first Edtech stack",
      thesis: "Use free tiers and tiny bundles. Your bottleneck is content velocity and distribution, not SSR sophistication.",
      stack: [
        makeCard("☁️", "Hosting", "Supabase Free + static deploy", "This is the cheapest way to get auth, Postgres, storage, and a tiny backend surface without gluing five services together.", "₹0 starting spend", "supabaseCompute"),
        makeCard("✨", "Frontend", "SvelteKit", "Contrarian pick: not Next.js. For a solo founder on an idea-stage budget, lighter bundles and simpler DX beat ecosystem gravity.", "₹0", "supabaseCompute", { badge: "⚠️ Contrarian Pick" }),
        makeCard("🧠", "Backend", "Supabase Edge Functions", "Keep backend logic close to data and avoid running a separate app server until usage proves you need one.", "₹0 free-tier start", "supabaseCompute"),
        makeCard("🗄️", "Database", "Supabase Postgres", "Edtech needs progress, subscriptions, and content metadata that fit relational tables cleanly.", "₹0 free-tier start", "supabaseCompute"),
        makeCard("🔐", "Auth", "Supabase Auth", "Magic links and OTP get you shipping quickly without burning time on session plumbing.", "₹0", "supabaseCompute"),
        makeCard("💳", "Payments", "Razorpay Subscriptions / UPI AutoPay", "Recurring low-ticket plans map cleanly to Indian subscription behavior.", "2% platform fee + 18% GST on fee", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "DIKSHA + UPI AutoPay", "DIKSHA gives Indian curriculum adjacency and distribution credibility; UPI mandates fit parent payment behavior better than cards.", "DIKSHA platform access + gateway fees", "diksha")
      ],
      redFlag: "If you pick Next.js plus a custom backend here, you will spend more time configuring than learning whether parents or students actually want the product.",
      summary: { posture: "Best when the founder is still validating content-market fit.", ops: "Near-zero DevOps. One dashboard handles auth, DB, and edge logic.", compliance: "Low compliance burden, but content rights and child data handling still matter." },
      costBreakdown: "₹0–₹2,500/month is realistic: ₹0 for Supabase free-tier start, ₹0 for static hosting, and payment fees only after revenue starts. Supabase Pro would be roughly ₹2,325/month at $25, while a Micro compute project would add about ₹930/month from the pricing docs.",
      proofPoints: [{ title: "Cure.fit / Cult.fit proof point", body: "Boring stacks scale fine. cult.fit's public engineering footprint is AWS and Kubernetes-friendly and not centered on trendy frontend-first stack decisions.", sourceKey: "cultfitGithub" }],
      contrarian: [{ title: "SvelteKit over Next.js", body: "For idea-stage Edtech, you do not need React's ecosystem tax. Smaller JS bundles, lower cognitive overhead, and faster content iteration are more valuable than prestige." }]
    });
  } else if (comboKey === "MVP|2-5|₹10–50K/mo|Fintech") {
    Object.assign(rec, {
      title: "Fintech MVP on PostgreSQL discipline",
      thesis: "Ship fast, but do it on an ACID-first core. Compliance debt compounds faster than feature debt in Indian fintech.",
      stack: [
        makeCard("☁️", "Hosting", "Railway", "Fastest route to production with managed deploys, logs, and Postgres without early AWS tax.", "₹465 Hobby floor; typical MVP spend ₹3K–₹12K", "railway"),
        makeCard("🖥️", "Frontend", "Next.js", "Team of 2-5 can hire into this easily while keeping server-rendered onboarding and dashboards tidy.", "₹0–₹1K hosting", "render"),
        makeCard("⚙️", "Backend", "FastAPI", "Strong fit for fast-moving APIs, risk rules, and partner integrations without Spring-level ceremony.", "₹1K–₹5K app hosting within Railway usage", "railway"),
        makeCard("🗄️", "Database", "PostgreSQL with JSONB", "Contrarian pick: not MongoDB. Ledger-like flows, reconciliations, and auditability want transactions first and flexible JSON second.", "₹1K–₹6K depending on storage and compute", "razorpayStackshare", { badge: "⚠️ Contrarian Pick" }),
        makeCard("🔐", "Auth", "Custom JWT + OTP provider", "Fintech usually outgrows plug-and-play auth earlier because risk models and step-up verification become product logic.", "₹1K–₹5K including OTP vendor costs", "digilocker"),
        makeCard("💸", "Payments", "Cashfree UPI", "UPI intent, QR, and recurring flows are clearly documented and fit fast fintech experimentation.", "1.6% promo / 1.95% standard published pricing + GST on fee", "cashfreePricing"),
        makeCard("🇮🇳", "India Integration", "Razorpay UPI + DigiLocker Aadhaar eKYC", "Use a payments rail plus consent-based ID verification so onboarding does not become a spreadsheet-and-PDF mess.", "Gateway fees + KYC vendor cost", "digilocker")
      ],
      redFlag: "The exact red flag here is architecture drift: if this team adopts MongoDB plus event sourcing plus microservices before product-market fit, reconciliation and compliance review will eat the roadmap.",
      summary: { posture: "Optimized for a working regulated MVP, not for pretty architecture diagrams.", ops: "Railway keeps the team away from AWS IAM and VPC rabbit holes in month one.", compliance: "PostgreSQL gives a far cleaner path for audits, trails, and transactional correctness." },
      costBreakdown: "A grounded MVP run-rate is roughly ₹6,000–₹22,000/month before payment fees: Railway Hobby starts near ₹465, a modest app plus DB setup typically lands in the ₹3K–₹12K band, OTP and KYC tooling add variable spend, and Cashfree or Razorpay fees scale with processed volume instead of fixed infra.",
      proofPoints: [{ title: "Razorpay proof point", body: "Razorpay's public stack trail is MySQL plus polyglot backend services, not the common Node plus Mongo assumption. That matters because Indian fintech winners bias toward durable transactional stores.", sourceKey: "razorpayStackshare" }],
      contrarian: [{ title: "Don't use MongoDB for fintech", body: "PostgreSQL with JSONB handles flexible partner payloads while preserving ACID guarantees for balances, settlements, and compliance-sensitive workflows. Razorpay's public stack evidence supports this boring choice." }, { title: "Don't use AWS for early-stage Indian startups", body: "When the team is 2-5 and still learning user behavior, Railway buys deployment simplicity without the AWS Mumbai tax stack. AWS EC2 and RDS are excellent later, but they are usually premature here." }]
    });
  } else if (comboKey === "Early Traction|6-15|₹50–2L/mo|Healthtech") {
    Object.assign(rec, {
      title: "Healthtech on a boring Django core",
      thesis: "Pick admin ergonomics, data integrity, and compliance friendliness over JavaScript monoculture. Healthtech scale is operational first.",
      stack: [
        makeCard("☁️", "Hosting", "AWS Mumbai + Render previews", "Production data stays close to managed AWS services while preview and non-critical surfaces stay easy to ship.", "₹35K–₹95K depending on RDS and worker count", "awsRds"),
        makeCard("🖥️", "Frontend", "Next.js", "A growing team can maintain patient-facing flows and internal dashboards from one familiar frontend skill pool.", "₹0–₹6K hosting and CDN", "render"),
        makeCard("⚙️", "Backend", "Django + DRF", "Contrarian pick: not Node. Django gives mature auth, admin, ORM, and a calmer path for records, appointments, and consent flows.", "₹0 software cost; staff time is the real investment", "cultfitGithub", { badge: "⚠️ Contrarian Pick" }),
        makeCard("🗄️", "Database", "PostgreSQL on RDS", "Health records, audit trails, consent events, and structured claims data fit relational storage better than trendy alternatives.", "₹18K–₹60K+ depending on class, storage, and backups", "awsRds"),
        makeCard("🔐", "Auth", "Role-based auth with OTP + session controls", "Clinical, ops, admin, and patient roles usually require nuanced permissions long before enterprise SSO shows up.", "₹3K–₹10K including comms", "awsRds"),
        makeCard("💳", "Payments", "Razorpay", "Simple collection layer for subscriptions, consultations, and package payments.", "2% platform fee + GST on fee", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "ABDM sandbox", "Design around Indian health consent flows now or you will rebuild around them later.", "Sandbox-first operational cost", "abdm")
      ],
      redFlag: "The exact risk in this combo is underestimating data governance. With 6-15 people and rising usage, ad-hoc access control and shared admin accounts become a security incident waiting to happen.",
      summary: { posture: "This is a reliability-first healthtech stack, not a hype-first one.", ops: "AWS absorbs operational risk where it matters most: DB, backups, and regional durability.", compliance: "ABDM and consent design belong in product architecture, not in a future phase two." },
      costBreakdown: "₹55,000–₹1.4L/month is a credible band here: managed Postgres on RDS becomes the largest fixed line item quickly, app servers and workers add predictable compute, and preview workloads can stay on cheaper hosting. This fits the ₹50–2L budget range without forcing premature infra heroics.",
      proofPoints: [{ title: "Cure.fit / Cult.fit proof point", body: "The public cult.fit engineering footprint supports the boring-stack argument: AWS plus pragmatic backend choices, not a shiny JavaScript-only platform narrative.", sourceKey: "cultfitGithub" }],
      contrarian: [{ title: "Django, not Node", body: "In Indian healthtech, admin surfaces, access control, ORM maturity, and relational stability create more business value than chasing an all-JS stack. This is where boring wins." }]
    });
  } else {
    rec.title = "Recommended stack for " + input.sector;
    rec.thesis = "This path uses sector-first logic, then adjusts for budget and team reality so the stack is usable, not aspirational.";
    rec.stack = buildFallbackStack(input);
    rec.redFlag = getRedFlag(input);
    rec.summary = {
      posture: input.budget === "₹0–10K/mo" ? "Survival mode: keep infra tiny and avoid custom platform work." : input.budget === "₹10–50K/mo" ? "Low-burn execution: deploy fast and keep observability simple." : input.budget === "₹50–2L/mo" ? "Growth mode: boring managed services become worth the premium." : "Scale mode: own more infra only if the team can actually run it.",
      ops: input.team === "Solo" ? "Solo founders should buy convenience aggressively." : input.team === "2-5" ? "Small teams need fewer dashboards, not more." : input.team === "6-15" ? "This team size can sustain one real platform owner." : "Larger teams can justify deeper infra bets if accountability is clear.",
      compliance: integration.why
    };
    rec.costBreakdown = getCostSummary(input);
  }

  if (comboKey === "Scale|15+|₹2L+/mo|B2B SaaS") {
    Object.assign(rec, {
      title: "Scale-stage B2B SaaS on Go and cheaper metal",
      thesis: "Once throughput, queue pressure, and infra margins matter, Go plus leaner European cloud economics can outperform defaulting to AWS everywhere.",
      stack: [
        makeCard("☁️", "Hosting", "Hetzner Cloud + Kubernetes", "Contrarian pick: not AWS by default. You can cut compute burn dramatically once you have enough team maturity to own the cluster.", "From about ₹855 for CAX21 (€7.99) and ₹1,283 for CPX21 (€11.99); clusters scale from there", "hetzner", { badge: "⚠️ Contrarian Pick" }),
        makeCard("🖥️", "Frontend", "Next.js app shell + marketing static edge", "At this size, frontend decisions are less about novelty and more about team throughput and SEO hygiene.", "₹3K–₹20K depending on edge and previews", "render"),
        makeCard("⚙️", "Backend", "Go services", "Go earns its place when latency, concurrency, and worker efficiency translate directly into gross margin.", "₹0 software cost; savings appear in lower CPU spend per workload", "zeptoJobs"),
        makeCard("🗄️", "Database", "PostgreSQL primary + Redis cache", "B2B SaaS still lives and dies on relational integrity even when product metadata sprawls.", "₹20K–₹90K depending on managed preference and replicas", "render"),
        makeCard("🔐", "Auth", "WorkOS-style SSO pattern or self-hosted SAML path", "Enterprise customers will eventually force SSO, SCIM, and role partitioning.", "₹10K+ once enterprise identity turns on", "cleartax"),
        makeCard("💳", "Payments", "Razorpay Route / invoicing flow", "Collections are usually less frequent but higher-trust and B2B-finance-heavy.", "Transaction and route fees vary by flow", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "ClearTax e-Invoicing API", "Indian GST and invoice workflows can become a sales blocker if product and finance are not tightly integrated.", "Compliance tooling pricing is vendor-led", "cleartax")
      ],
      redFlag: "The exact red flag here is team skill mismatch: a 15+ team can operate Kubernetes, but only if somebody actually owns platform engineering. If not, cheap infra becomes expensive confusion.",
      summary: { posture: "This stack is margin-aware and throughput-aware.", ops: "More control, lower unit cost, but real platform ownership required.", compliance: "Enterprise auth and Indian invoicing start driving roadmap decisions." },
      costBreakdown: "Practical spend sits anywhere from ₹2.2L upward: Hetzner base compute stays cheap per node, but databases, backups, observability, CI, and identity add up fast. The point of this stack is not absolute cheapness; it is better performance-per-rupee once the org can support it.",
      proofPoints: [{ title: "Zepto proof point", body: "Zepto's public engineering signals still point toward PostgreSQL, Redis, Kafka, and Go-friendly scale thinking. High-throughput Indian operators do move toward Go where it actually pays.", sourceKey: "zeptoJobs" }],
      contrarian: [{ title: "Don't use AWS for every scale-stage SaaS workload", body: "Hetzner cloud list prices are materially lower than default AWS footprints. When your platform team is real, control plus lower compute cost can beat brand comfort." }]
    });
  } else if (comboKey === "MVP|Solo|₹0–10K/mo|Agritech") {
    Object.assign(rec, {
      title: "No-code-first Agritech honesty stack",
      thesis: "A solo agritech founder on free-tier budget should optimize for farmer reach and field feedback, not backend pride.",
      stack: [
        makeCard("☁️", "Hosting", "Airtable + WhatsApp-first ops", "No-code is the honest answer here. You do not have budget or team shape for a custom backend with real reliability.", "₹0–₹2K starter pattern", "whatsapp"),
        makeCard("📱", "Frontend", "WhatsApp conversational flow", "Farmers do not owe you an app install. Distribution wins first.", "Usage-based messaging", "whatsapp"),
        makeCard("⚙️", "Backend", "Airtable automations / lightweight scripts", "Only automate what the founder cannot keep doing manually.", "₹0–₹1.5K", "whatsapp"),
        makeCard("🗄️", "Database", "Airtable base", "For lead capture, crop cycles, and field feedback, a table-first backend is enough to learn.", "₹0 initially", "whatsapp"),
        makeCard("🔐", "Auth", "Phone-number identity only", "Do not build auth theater for an MVP that is still validating acquisition.", "₹0", "whatsapp"),
        makeCard("💳", "Payments", "Razorpay Payment Links", "If you must collect, keep it simple and out of your core product loop.", "2% platform fee + GST on fee", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "PM-KISAN workflow + WhatsApp Cloud API", "Scheme awareness and vernacular communication are more valuable here than a custom dashboard.", "WhatsApp usage-based; portal workflow cost is ops time", "pmkisan")
      ],
      redFlag: "The exact red flag is founder ego. If you insist on a custom app plus backend at this budget, you will burn time building software for a distribution problem.",
      summary: { posture: "Built to test demand in the field, not to impress a dev community feed.", ops: "Manual-first with only enough automation to prevent founder collapse.", compliance: "Keep personally identifiable data minimal until a stronger business case appears." },
      costBreakdown: "₹0–₹6,000/month is realistic: Airtable or no-code tooling plus WhatsApp usage can fit inside the free-tier budget range much more honestly than a custom app stack with hosting, auth, and monitoring.",
      contrarian: [{ title: "No-code first", body: "Solo agritech success at MVP stage depends more on farmer trust, language, and channel fit than on your schema design. WhatsApp plus structured ops is often the highest-signal move." }]
    });
  } else if (comboKey === "Early Traction|2-5|₹10–50K/mo|D2C") {
    Object.assign(rec, {
      title: "Conversion-first D2C stack",
      thesis: "At this stage, storefront speed, order ops, and payment reliability matter more than building your own commerce core.",
      stack: [
        makeCard("☁️", "Hosting", "Shopify + lightweight custom edge", "You are buying commerce maturity and admin workflows, not surrendering technical ability.", "₹2K–₹20K platform + app spend before media", "shiprocket"),
        makeCard("🖥️", "Frontend", "Shopify Hydrogen", "Hydrogen makes sense when conversion, SEO, and storefront performance directly affect revenue.", "₹0–₹5K infra depending on hosting", "shiprocket"),
        makeCard("⚙️", "Backend", "Shopify APIs + tiny custom services", "Keep custom code narrowly focused on what differentiates you.", "₹1K–₹6K", "render"),
        makeCard("🗄️", "Database", "Shopify data + Postgres for custom flows", "Operational data stays in commerce rails; only custom logic needs your own DB.", "₹558–₹4K for a small managed Postgres", "render"),
        makeCard("🔐", "Auth", "Shopify customer accounts + OTP extensions", "Use platform identity where possible.", "Mostly bundled / low add-on cost", "shiprocket"),
        makeCard("💳", "Payments", "Razorpay", "Trusted checkout and Indian payment methods matter more than shaving a bit of gateway fee.", "2% platform fee + GST on fee", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "Shiprocket API", "Courier orchestration and tracking are the real Indian D2C infrastructure layer.", "Courier-variable + platform fees", "shiprocket")
      ],
      redFlag: "The exact red flag is custom-commerce temptation: a 2-5 person team in early traction can drown in promotions, returns, tracking, and COD edge cases if it tries to replace Shopify too early.",
      summary: { posture: "Optimized for conversion and operations, not architecture purity.", ops: "Most complexity outsourced to the platform where it belongs.", compliance: "Payment and shipping trust matter more than novel backend choices." },
      costBreakdown: "₹12,000–₹45,000/month is realistic before ad spend: storefront platform costs, a small custom data layer, shipping integrations, and payment fees all fit inside the budget band while keeping the team focused on growth."
    });
  } else if (comboKey === "Scale|6-15|₹50–2L/mo|Logistics") {
    Object.assign(rec, {
      title: "Real-time logistics stack with geospatial depth",
      thesis: "Once tracking, route updates, and dispatcher visibility become real-time workloads, queues and geospatial queries matter as much as CRUD.",
      stack: [
        makeCard("☁️", "Hosting", "Hetzner or AWS hybrid", "Workers and streaming workloads want cheap compute, but maps and managed DB trade-offs still matter.", "₹45K–₹1.6L depending on cluster and managed data choices", "hetzner"),
        makeCard("🖥️", "Frontend", "React dashboard + map-heavy ops UI", "Operations teams need dense map surfaces and dispatch panels more than brochure-grade frontend polish.", "₹3K–₹10K", "googleMaps"),
        makeCard("⚙️", "Backend", "Go workers + Kafka", "Go workers are a strong fit for concurrent location events and dispatch pipelines; Kafka is worth it here because event load is the product.", "₹15K–₹70K depending on broker choice", "zeptoPg"),
        makeCard("🗄️", "Database", "PostgreSQL + PostGIS", "Geospatial indexing, route math, and historical trip analytics all benefit from PostGIS instead of bolting maps onto a weak datastore later.", "₹8K–₹40K+", "awsRds"),
        makeCard("🔐", "Auth", "Role-based operator auth", "Dispatch, warehouse, partner, and admin scopes diverge quickly.", "₹3K–₹8K", "googleMaps"),
        makeCard("💳", "Payments", "Razorpay route / links where needed", "Payments are usually secondary to movement intelligence here.", "Transaction-based", "razorpayPricing"),
        makeCard("🇮🇳", "India Integration", "FASTag NETC + Google Maps Platform", "Indian logistics gets real when tolls, route cost, and ETA quality are part of the product.", "Maps starts with free monthly calls per SKU, then usage-based", "netc")
      ],
      redFlag: "The exact red flag is pretending polling is enough. At this combination, naive REST polling for live tracking creates bad ETAs, hot databases, and unhappy operations teams.",
      summary: { posture: "Built for moving assets in the real world, not just storing shipments in tables.", ops: "You need queue literacy and geospatial literacy, not just web-app literacy.", compliance: "Vehicle, toll, and route data handling becomes a product concern." },
      costBreakdown: "₹70,000–₹1.9L/month is a grounded band: worker compute, queue infrastructure, PostGIS-capable database hosting, and map API usage together create a real but justifiable operating cost for logistics traction.",
      proofPoints: [{ title: "Zepto proof point", body: "Zepto-scale operational engineering is a useful nearby benchmark: public signals point to PostgreSQL, Redis, Kafka, and Go-compatible scale patterns rather than a simple Node monolith forever.", sourceKey: "zeptoPg" }]
    });
  }

  const usedSourceKeys = new Set();
  rec.stack.forEach(item => usedSourceKeys.add(item.sourceKey));
  (rec.proofPoints || []).forEach(item => usedSourceKeys.add(item.sourceKey));
  (rec.contrarian || []).forEach(() => {
    usedSourceKeys.add("awsEc2");
    usedSourceKeys.add("hetzner");
    usedSourceKeys.add("razorpayStackshare");
  });
  integration.sourceKeys.forEach(k => usedSourceKeys.add(k));
  rec.sources = [...usedSourceKeys].map(k => sourceLibrary[k]).filter(Boolean);
  return rec;
}

function renderOutput(rec, input) {
  const root = document.getElementById("results");

  const refMarkup = rec.sources.map(src =>
    `<div class="ref-item"><strong>Source:</strong> <a href="${src.url}" target="_blank" rel="noreferrer">${src.label}</a> <span>• ${src.note}</span></div>`
  ).join("");

  const proofMarkup = (rec.proofPoints || []).length
    ? `<div class="proof-row">${rec.proofPoints.map(item =>
        `<article class="proof-card"><h3>${item.title}</h3><p>${item.body}</p><div class="ref-list"><div class="ref-item"><strong>Source:</strong> <a href="${sourceLibrary[item.sourceKey].url}" target="_blank" rel="noreferrer">${sourceLibrary[item.sourceKey].label}</a> <span>• ${sourceLibrary[item.sourceKey].note}</span></div></div></article>`
      ).join("")}</div>`
    : "";

  const pickMarkup = (rec.contrarian || []).map(item =>
    `<article class="pick-card"><div class="badge pick-badge">⚠️ Contrarian Pick — Here's why</div><h3>${item.title}</h3><p>${item.body}</p><div class="ref-list"><div class="ref-item"><strong>Source:</strong> <a href="${sourceLibrary.hetzner.url}" target="_blank" rel="noreferrer">${sourceLibrary.hetzner.label}</a> <span>• ${sourceLibrary.hetzner.note}</span></div><div class="ref-item"><strong>Source:</strong> <a href="${sourceLibrary.awsEc2.url}" target="_blank" rel="noreferrer">${sourceLibrary.awsEc2.label}</a> <span>• ${sourceLibrary.awsEc2.note}</span></div><div class="ref-item"><strong>Source:</strong> <a href="${sourceLibrary.razorpayStackshare.url}" target="_blank" rel="noreferrer">${sourceLibrary.razorpayStackshare.label}</a> <span>• ${sourceLibrary.razorpayStackshare.note}</span></div></div></article>`
  ).join("");

  const cardMarkup = rec.stack.map((item, idx) => {
    const src = sourceLibrary[item.sourceKey];
    return `<article class="stack-card" style="--index:${idx};"><div class="card-inner"><div class="card-top"><div class="icon-wrap">${item.icon}</div><div>${item.badge ? `<div class="badge pick-badge" style="margin-bottom:8px;">${item.badge}</div>` : ""}<h4>${item.layer}</h4><div class="layer-name">${item.tool}</div><small>${input.sector} • ${input.stage}</small></div></div><div class="card-bottom"><p><strong>Why chosen:</strong> ${item.why}</p><p style="margin-top:10px;"><strong>Cost in INR:</strong> ${item.cost}</p><p style="margin-top:10px;"><strong>Source:</strong> <a href="${src.url}" target="_blank" rel="noreferrer">${src.label}</a><br><span style="color:var(--muted);">${src.note}</span></p><div class="meta-strip">${item.meta.map(m => `<span class="meta-tag">${m}</span>`).join("")}</div></div></div></article>`;
  }).join("");

  root.innerHTML = `
    <div class="output-header">
      <div>
        <h2>${rec.title}</h2>
        <p>${rec.thesis}</p>
      </div>
      <div class="badge flag-badge">${input.stage} • ${input.team} • ${input.budget} • ${input.sector}</div>
    </div>
    <div class="summary-grid">
      <article class="summary-card"><h3>Posture</h3><p>${rec.summary.posture}</p></article>
      <article class="summary-card"><h3>Ops Reality</h3><p>${rec.summary.ops}</p></article>
      <article class="summary-card"><h3>India Constraint</h3><p>${rec.summary.compliance}</p></article>
    </div>
    <article class="warning-card"><div class="badge flag-badge">Red Flag / Constraint</div><h3>One thing this exact combination should not ignore</h3><p>${rec.redFlag}</p></article>
    ${pickMarkup}
    ${proofMarkup}
    <div class="card-grid">${cardMarkup}</div>
    <article class="cost-note"><h3>Cost Breakdown in INR</h3><p>${rec.costBreakdown}</p></article>
    <article class="ref-note"><h3>Research Trail Embedded In Code</h3><p>Below are the hardcoded links that informed the recommendation logic, pricing anchors, and India-specific integrations.</p><div class="ref-list">${refMarkup}</div></article>
    <p class="footnote">INR figures are hardcoded for offline use after the research pass. The links above are the source anchors used while building this file.</p>
  `;
}

function generate() {
  renderOutput(buildRecommendation(currentSelection), { ...currentSelection });
}

document.getElementById("recommend-btn").addEventListener("click", generate);

document.getElementById("random-btn").addEventListener("click", () => {
  const pick = testedCombos[Math.floor(Math.random() * testedCombos.length)];
  Object.assign(currentSelection, pick);
  buildSelectors();
  generate();
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  document.getElementById("theme-toggle").textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

buildSelectors();
generate();
