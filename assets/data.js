/* VoltEdge AI: site content.
   Edit SITE for contact details. Add a case study by copying one object in CASES.
   Client names are anonymised on purpose; results are qualitative. */

window.SITE = {
  name: "VoltEdge AI",
  domain: "voltedege.ai",
  email: "hello@voltedege.ai",
  whatsapp: "",      // e.g. "919800000000" (country code, no +). Empty hides the WhatsApp button.
  booking: "",       // e.g. a Calendly link. Empty makes "Book a free audit" open an email.
  city: "Maharashtra, India"
};

window.INDUSTRIES = [
  { id: "healthcare",     label: "Healthcare",                    blurb: "Hospitals, clinics and pharma distribution" },
  { id: "infrastructure", label: "Architecture & infrastructure", blurb: "Architects, hospital planners, data centres, highways" },
  { id: "power",          label: "Electrical & power",            blurb: "Switchgear, transformers, solar EPC and contractors" },
  { id: "manufacturing",  label: "Manufacturing & quality",       blurb: "Vision inspection, plant intelligence, order desks" },
  { id: "trade",          label: "Trade & compliance",            blurb: "Imports, customs law and regulated documents" },
  { id: "retail",         label: "Retail & D2C",                  blurb: "Apparel stores and online brands" },
  { id: "marketing",      label: "Sales & marketing",             blurb: "Lead generation and WhatsApp campaigns" }
];

window.CASES = [
  /* ───────────── ELECTRICAL & POWER ───────────── */
  {
    slug: "voltedge-power-suite", industry: "power", featured: true,
    product: "VoltEdge Power Suite",
    short: "IEC calculation engines in code, not AI guesses. Tender scans, tender-to-deal-to-quote-to-margin tracking, live copper pricing and PDF quotes.",
    editions: ["Dhara: switchgear and panels, 17 modules","Shakti: transformer manufacturing","Sol: solar EPC, 18 modules","PRAJNA: power equipment, 21 modules"],
    client: "Switchgear, transformer and solar EPC manufacturers in Maharashtra",
    title: "Engineering answers in minutes, and tenders to quotes in one thread",
    summary: "A family of AI platforms for power-equipment makers. Standard-based calculation engines do the maths; AI explains, drafts and searches.",
    challenge: "Sales engineers at mid-size power-equipment makers were running short-circuit and relay calculations in personal spreadsheets, chasing tenders across portals and rebuilding quotes by hand whenever copper prices moved. Knowledge of standards and past bids sat with a few senior people.",
    solution: "We built three editions on one architecture: switchgear and panels, transformers, and solar EPC. Each runs deterministic calculation engines in code, so every figure is traceable, and uses AI only to explain, draft and search. Daily web scans surface tenders and leads, and one click turns a signal into a tracked deal and a priced quote.",
    features: [
      "Calculation engines for IEC 60909 short-circuit, IEC 60255 relay coordination, IEC 61439 busbars, IEC 61869 CT/PT and IS 3043 earthing",
      "17 to 21 modules per edition across engineering, commercial and sales work",
      "Knowledge base of standards, price lists, DISCOM rules and competitor notes",
      "Bill of materials priced at live copper rates",
      "One thread from tender signal to deal, quote, revision and margin dashboard, with PDF quotes",
      "Admin, sales, engineering and viewer roles enforced on the server",
      "Offline demo mode for client meetings"
    ],
    steps: [
      "Load your standards, price lists and past bids into the knowledge base",
      "Engineers run modules: numbers come from code, AI writes the notes",
      "Sales turns tender and lead signals into deals, quotes and margin reports"
    ],
    results: [
      "Routine protection and sizing calculations run in a few clicks, with the working shown",
      "Quotes stay in step with commodity prices instead of going stale",
      "New tenders and export leads arrive daily instead of being found by chance",
      "Senior engineers' know-how is captured in a knowledge base the whole team can use"
    ],
    stack: ["Node.js", "SQLite", "Claude", "Live web search", "PDF export"],
    mock: { title: "Relay coordination · 11 kV feeder", rows: [["Fault level at bus", "Computed", "ok"], ["IDMT grading margin", "Within limit", "ok"], ["CT knee point", "Check burden", "warn"], ["Quote Q-114 rev 2", "Approved", "ok"]] }
  },
  {
    slug: "vidyutsetu", industry: "power", featured: true,
    product: "VidyutSetu",
    short: "Checks tender eligibility, then tracks BOQ, RA bills, DISCOM material, CEIG drawings and the site diary. English, Hindi and Marathi.",
    client: "Electrical contracting firms executing DISCOM works",
    title: "From tender to handover in one app the whole site team uses",
    summary: "A mobile-first operations app for electrical contractors. It checks tender eligibility, tracks every work through its stages and flags where money or approvals are at risk.",
    challenge: "Electrical contractors working for DISCOMs run many works at once. Eligibility checks, BOQs, running bills, DISCOM-supplied material, CEIG drawings and site diaries lived in WhatsApp chats, registers and Excel, so owners learned about stuck payments and missing approvals late.",
    solution: "VidyutSetu gives each role its own view of the same works. The owner pastes or uploads a tender and gets a GO or NO-GO against company credentials, with the failing clause named. Once won, the work moves through clear stages, and the home screen lists what needs action today in red, amber and green.",
    features: [
      "Tender eligibility check, rules-based or AI, with a side-by-side comparison",
      "Stage bar from tender and LOA through execution, CEIG and charging to handover",
      "BOQ, joint measurement and running-account bills with desk tracking",
      "Reconciliation of DISCOM material issued, used and returned",
      "Drawing register, CEIG queries and an auto-drafted single-line diagram",
      "Site diary with photos and location",
      "English, Hindi and Marathi, with PIN login for owner, engineer, draftsman and accounts"
    ],
    steps: [
      "Upload the tender and get GO or NO-GO",
      "Create the work; each person sees only the tabs their role needs",
      "Act on the daily red and amber list until handover"
    ],
    results: [
      "Owners see money due, money locked in EMD and guarantees, and material risk on one screen",
      "Site staff work on their phones in their own language",
      "Bid decisions rest on the actual tender clauses, not a quick read"
    ],
    stack: ["Next.js", "Prisma", "Claude", "Mobile web app"],
    mock: { title: "Today · 4 things need you", rows: [["RA bill 3 at EE desk", "Follow up", "bad"], ["CEIG query on DTC-12", "This week", "warn"], ["Material return", "Pending", "warn"], ["Work W-07 charging", "On track", "ok"]] }
  },
  {
    slug: "connection-subsidy-navigator", industry: "power",
    product: "Connection & Subsidy Navigator",
    short: "Shows Maharashtra businesses their supply voltage, cost, timeline and subsidies, with a Marathi government-order watch.",
    client: "Industrial and commercial power consumers in Maharashtra",
    title: "Plain answers on power connections, costs and subsidies",
    summary: "A public-facing guide that tells a business which supply voltage it qualifies for, what it will cost, how long it should take and which subsidies apply.",
    challenge: "A new connection or load change means decoding tariff orders, supply-voltage rules and subsidy schemes, many of them published only as Marathi government resolutions. Businesses either pay a consultant for a first answer or arrive at the DISCOM office unprepared.",
    solution: "The navigator asks for industry, the change needed, load and location, then returns the supply voltage, an upfront cost estimate, the regulated timeline and applicable subsidies, each with its source. A resolution watch tracks new Marathi government orders.",
    features: [
      "New connection, load enhancement, load reduction and temporary supply",
      "Supply voltage, cost estimate and regulated timeline in one result",
      "Subsidy matching by industry and location",
      "Watch list for new Marathi government resolutions",
      "Sources shown for every answer",
      "Enquiry capture straight into Google Sheets"
    ],
    steps: ["Enter industry, load and location", "Read the voltage, cost, timeline and subsidies", "Send an enquiry for help with the application"],
    results: [
      "Consumers understand cost and timeline before they visit the DISCOM office",
      "Consultants receive enquiries that are already qualified"
    ],
    stack: ["Web app", "Google Apps Script"]
  },
  {
    slug: "power-equipment-command", industry: "power",
    product: "Power Equipment Command Centre",
    short: "For power-equipment and motor makers: dealer channels, quality failures, tenders and a compliance calendar.",
    client: "Power-equipment and motor manufacturers selling through dealers",
    title: "One command centre for dealers, quality, tenders and compliance",
    summary: "A leadership platform that brings dealer health, field failures, government tenders and compliance deadlines into daily AI briefings.",
    challenge: "Manufacturers selling motors, pumps and power equipment through dealer networks had no single view of dealer performance, recurring field failures, institutional tenders and certification deadlines. Each lived in a different team's spreadsheet.",
    solution: "We built a command centre on a knowledge base of standards, dealer norms, failure patterns, competitor notes, GST and PLI schemes, and export compliance. Design figures come from calculation code. AI agents turn daily data into briefings for leadership.",
    features: [
      "Knowledge base of IS/IEC standards, dealer norms and quality failure patterns",
      "Competitor and commodity reference for pricing decisions",
      "Government and institutional tender tracking",
      "BIS and CE export compliance and a renewal calendar",
      "Daily domestic, institutional and export dashboards",
      "Calculation code for motor and equipment design figures"
    ],
    steps: ["Load company data and the knowledge base", "Daily figures feed the dashboards", "Leadership reads AI briefings with suggested actions"],
    results: [
      "Leadership gets one daily picture instead of separate team reports",
      "Recurring quality failures are matched against known patterns",
      "Tender deadlines and compliance renewals sit on one calendar"
    ],
    stack: ["Node.js", "SQLite", "Claude"]
  },

  /* ───────────── HEALTHCARE ───────────── */
  {
    slug: "niramaya-hospital-os", industry: "healthcare", featured: true,
    product: "NIRAMAYA Hospital OS",
    short: "Registration, OPD, billing, AI lab interpretation and clinical decision support. Silver to Diamond tiers, ABDM QR, e-sign and DPDP consent log.",
    client: "A multi-specialty hospital in western Maharashtra",
    title: "A hospital system with AI clinical support, sized to the hospital",
    summary: "Patient management, billing and AI clinical decision support, licensed per hospital and unlocked tier by tier.",
    challenge: "Mid-size Indian hospitals often run on registers and disconnected billing software. Doctors have no quick second look at lab results, management has no reliable view of throughput and revenue, and ABDM and the DPDP Act add new compliance work.",
    solution: "NIRAMAYA runs on the hospital's own machine with its own database. It covers registration, OPD, documents and billing, then adds AI lab interpretation and diagnostic support. Growth reports are computed from real data first and only then explained by AI, so the model never invents numbers.",
    features: [
      "Registration, OPD consultations, scans, documents and billing",
      "AI lab interpretation and clinical decision support, with the AI model chosen per analysis",
      "Silver, Gold, Platinum and Diamond tiers that the admin can edit",
      "Growth snapshot, OPD throughput and doctor productivity advisers",
      "ABDM Scan and Share QR, e-signed prescriptions and medico-legal case flags",
      "TPA reconciliation and a DPDP Act consent log",
      "Encrypted backups and a licence per hospital"
    ],
    steps: [
      "Install on the hospital's machine and set branding and tier",
      "Front desk and doctors work in OPD, billing and documents",
      "Management reads AI growth reports built on computed figures"
    ],
    results: [
      "Doctors get a structured second look at lab results inside the consultation",
      "Management sees revenue and throughput without a separate reporting exercise",
      "Hospitals start small and unlock modules as they grow"
    ],
    stack: ["Node.js", "SQLite", "Claude", "On-premise licence"],
    mock: { title: "OPD · Lab interpretation", rows: [["HbA1c trend", "Rising", "warn"], ["Renal panel", "Within range", "ok"], ["Suggested next test", "Lipid profile", "ok"], ["DPDP consent", "Recorded", "ok"]] }
  },
  {
    slug: "hospital-growth-os", industry: "healthcare",
    product: "Hospital Growth OS",
    short: "Turns front-desk Excel and coordinator WhatsApp updates into bed status, discharge planning, billing checks and an evening report.",
    client: "Multi-specialty hospitals",
    title: "Daily hospital operations from the Excel and WhatsApp updates staff already send",
    summary: "A growth OS that turns front-desk Excel sheets and coordinator WhatsApp updates into bed status, discharge planning, billing checks and an evening report.",
    challenge: "Hospital owners heard about bed occupancy, pending discharges and billing gaps through calls and messages. There was no single daily picture, and revenue slipped through unbilled items and long stays.",
    solution: "Staff keep working the way they do: the front desk uploads an Excel sheet, coordinators send WhatsApp updates. The system reads both, builds the day's picture and runs focused engines for discharge prediction, length-of-stay reduction and billing leakage.",
    features: [
      "Excel and CSV upload with automatic column detection",
      "WhatsApp update intake from front desk and coordinators",
      "Bed status and daily OPD target tracking",
      "Discharge predictor and length-of-stay reduction plan",
      "Billing leakage check before day end",
      "Evening report for the owner"
    ],
    steps: ["Morning upload and WhatsApp updates", "Engines flag what to fix before 5 pm", "The owner receives the evening report"],
    results: [
      "Owners get one daily view without asking staff for updates",
      "Billing gaps are caught the same day",
      "Staff need no new software habits"
    ],
    stack: ["Browser app", "Local database", "Claude"]
  },
  {
    slug: "pharmabot", industry: "healthcare",
    product: "PharmaBot",
    short: "Watches distributors' WhatsApp groups. AI summaries, stock and rate answers, Excel rate-card upload and drafted replies.",
    client: "A pharmaceutical distributor",
    title: "Dozens of retailer WhatsApp groups, one dashboard",
    summary: "An assistant that reads a distributor's WhatsApp groups, summarises them, flags orders and stock queries, and drafts replies from the current rate card.",
    challenge: "Distributors take orders and stock queries across many retailer WhatsApp groups. Staff scroll all day, rates are quoted from memory and off-hours queries wait until morning.",
    solution: "PharmaBot joins the groups as a reader, summarises conversations, flags urgent orders and stock queries, and drafts replies from the current rate card. Teams start in read-only mode and switch on auto-replies only when they are ready.",
    features: [
      "Group summaries, alerts and AI-drafted replies",
      "Rate card upload from any Excel layout, with columns detected automatically",
      "Quick rate updates by WhatsApp command",
      "Optional off-hours auto-reply with safe sending limits",
      "Dashboard of messages, groups and rates"
    ],
    steps: ["Add the bot number to your groups", "Upload the rate card", "Reply from the drafts, or switch on off-hours replies"],
    results: [
      "Staff stop scrolling through every group to find orders",
      "Rates quoted to retailers match the current rate card",
      "Off-hours queries get an answer instead of waiting"
    ],
    stack: ["Node.js", "WhatsApp Web", "Claude"]
  },
  {
    slug: "hospital-website-voice-agent", industry: "healthcare",
    product: "Multilingual hospital website",
    short: "Multilingual hospital website with an AI voice agent for routine patient questions.",
    client: "A multi-specialty hospital",
    title: "A hospital website that speaks the patient's language",
    summary: "A redesigned hospital website in several languages, with an AI voice agent that answers common patient questions.",
    challenge: "Patients from the city and surrounding villages could not easily find departments, doctors or visiting hours, and the phone line was busy with the same questions.",
    solution: "We rebuilt the website around departments and doctors, added regional-language versions and an AI voice agent that answers routine questions and points patients to the right department.",
    features: ["Department and doctor pages", "Regional-language versions", "AI voice agent for common questions", "Mobile-first layout"],
    steps: ["Map departments and patient questions", "Build the site and language versions", "Train the voice agent on the hospital's information"],
    results: ["Patients find the right department faster", "The phone line handles fewer routine questions"],
    stack: ["Static website", "AI voice agent"]
  },

  /* ───────────── ARCHITECTURE & INFRASTRUCTURE ───────────── */
  {
    slug: "architectai", industry: "infrastructure", featured: true,
    product: "ArchitectAI",
    short: "12 AI agents across win, design, execute and value. MahaRERA, UDCPR and Vastu knowledge base, fire and accessibility checks, DXF CAD export.",
    client: "A mid-size architecture practice in Maharashtra",
    title: "Twelve AI agents from the first client meeting to final handover",
    summary: "An AI workspace for architecture firms that checks local bylaws, drafts proposals, plans spaces and exports CAD drawings, all grounded in the firm's own knowledge.",
    challenge: "Small architecture firms spend unbilled hours on bylaw checks, fee proposals, area schedules and variation tracking. Their design know-how and fee history sit in the senior partners' heads.",
    solution: "ArchitectAI organises the work into four phases: win, design, execute and value. Each agent reads the firm's knowledge base of local regulations, contracts, fee schedules and design references, cites live sources, and saves every run to the project.",
    features: [
      "12 agents across win, design, execute and value phases",
      "Knowledge base of MahaRERA, UDCPR, firm contracts, fee schedules and Vastu references",
      "Checks for setbacks, fire egress, accessibility, rainwater harvesting and environmental clearance",
      "Space programme and AI-generated floor layouts exported as multi-layer DXF",
      "Live sources panel that cites the web pages it used",
      "Multi-project dashboard with every output versioned"
    ],
    steps: [
      "Load regulations, contracts and the firm's design references",
      "Create a project with plot size, shape and road width",
      "Run agents phase by phase and export reports and DXF drawings"
    ],
    results: [
      "Bylaw and compliance checks happen at the start, not at approval",
      "Fee proposals follow the firm's own fee history",
      "Junior architects work with the firm's accumulated knowledge"
    ],
    stack: ["Node.js", "PostgreSQL", "Prisma", "Claude", "DXF export"],
    mock: { title: "Project · G+4 residential", rows: [["FSI permitted", "Checked", "ok"], ["Front setback", "Short of minimum", "bad"], ["Fire egress width", "Compliant", "ok"], ["Floor plan DXF", "Ready", "ok"]] }
  },
  {
    slug: "hospital-clinical-design", industry: "infrastructure",
    product: "ArchitectAI for Hospitals",
    short: "Clinical design reports, patient-flow diagrams and room briefs for hospital projects.",
    client: "Healthcare architects and hospital promoters",
    title: "Clinical planning briefs for new hospital projects",
    summary: "A hospital edition of ArchitectAI that produces clinical design reports, patient-flow diagrams and room briefs from a short project brief.",
    challenge: "Hospital projects need clinical planning before architecture: departments, adjacencies, patient and staff flows, room requirements. Promoters and smaller architecture firms rarely have a healthcare planner on hand.",
    solution: "From a brief of beds, specialties and site, the platform runs a pipeline of agents that drafts a clinical design report, draws a patient-flow diagram and writes room-by-room briefs, using a knowledge base of hospital planning references.",
    features: [
      "Clinical design report by department",
      "Patient and staff flow diagram",
      "Room briefs with equipment and services",
      "Knowledge base of hospital planning references",
      "PDF reports and a guide for the promoter"
    ],
    steps: ["Enter beds, specialties and site", "Agents draft the clinical plan", "Download reports for the design team"],
    results: [
      "Promoters start design with a structured clinical brief",
      "Architects spend less time on early-stage hospital planning research"
    ],
    stack: ["Browser app", "Claude", "SVG diagrams", "PDF reports"]
  },
  {
    slug: "datacenter-bim-copilot", industry: "infrastructure",
    product: "Data Centre BIM Copilot",
    short: "Revit IFC upload, clash detection, 4D build sequence, BOQ costing, cooling optimiser, code packs for 7 countries and offline site mode.",
    client: "Data centre design and build teams",
    title: "A BIM copilot from design check to day-two operations",
    summary: "One workspace that checks Revit models for clashes, sizes power and cooling, costs the build and then runs the site.",
    challenge: "Data centre teams move between BIM tools, sizing spreadsheets, cost workbooks and operations logs. Clashes are found late, and design assumptions are lost by the time the site is live.",
    solution: "The copilot keeps one project record with IT load, rack density, tier and cooling, and every tool starts from it. Teams upload a Revit IFC export for clash checks, size electrical and cooling systems, estimate cost and carry the same record into commissioning and operations.",
    features: [
      "Revit IFC upload with clash detection and BCF export",
      "4D build-sequence slider",
      "Concept design from a brief, cost estimate and BOQ",
      "Cooling optimiser, power path and equipment selection",
      "Code packs for India, UAE, Saudi Arabia, Singapore, Malaysia, UK and USA",
      "Live monitoring, capacity forecast, work orders, and energy and carbon reports",
      "Offline site mode for tests, snags and photos"
    ],
    steps: ["Create the project and set the design basis", "Check the model and size the systems", "Carry the record into build, commissioning and operations"],
    results: [
      "Clashes surface during design rather than on site",
      "Design assumptions stay with the project into operations",
      "Branded reports with sign-off are produced from saved results"
    ],
    stack: ["Python", "IFC", "BCF", "PDF and Word reports", "Claude (optional)"]
  },
  {
    slug: "highway-programme-intelligence", industry: "infrastructure",
    product: "Highway Programme Intelligence",
    short: "National highway programme intelligence for decision makers, built as a working proposal.",
    client: "Public highway infrastructure leadership (proposal)",
    title: "A national highway programme seen through AI agents",
    summary: "A proposal-stage platform showing how AI agents could track progress, cost and safety across a national highway programme.",
    challenge: "Large highway programmes generate progress reports, contractor data and safety records faster than leadership can read them.",
    solution: "We designed a set of agents for programme monitoring, cost, safety and public communication, and presented it with an impact and return-on-investment view.",
    features: ["Programme progress agent", "Cost and delay analysis", "Road safety insight", "Leadership briefing report"],
    steps: ["Define programme data sources", "Agents analyse progress and risk", "Leadership receives a briefing"],
    results: ["Built and presented as a working demonstration for decision makers"],
    stack: ["Browser demo", "Claude"]
  },

  /* ───────────── MANUFACTURING & QUALITY ───────────── */
  {
    slug: "xrayai", industry: "manufacturing", featured: true,
    product: "XRayAI",
    short: "Offline food X-ray defect detection with YOLO, plus a local Llama model that explains each rejection. Needs no cloud.",
    client: "A food inspection equipment company",
    title: "Offline X-ray defect detection that explains its decisions",
    summary: "AI inspection for food and packaging X-ray lines that runs fully on a local machine, flags defects in milliseconds and explains each rejection.",
    challenge: "Food and packaging lines using X-ray inspection need fast, consistent defect calls. Cloud AI adds cost and delay, and many plants will not send product images off site.",
    solution: "XRayAI runs on one Windows machine with no internet needed. A YOLO model detects defects in milliseconds and a local Llama model explains why an image was rejected. Operators retrain the model on their own labelled images from a training tab.",
    features: [
      "Defect detection in about 5 to 15 milliseconds per image",
      "Plain-language reason for every rejection, from a local language model",
      "No API cost, and no image leaves the plant",
      "Training tab for the plant's own images",
      "Inspection log and conveyor simulation for demos"
    ],
    steps: ["Install on a plant PC", "Images stream from the X-ray line", "Defects are rejected, explained and logged"],
    results: [
      "Defect calls are consistent across shifts",
      "Plants keep product images on site",
      "Operators can see why each item was rejected"
    ],
    stack: ["Python", "YOLOv8", "Llama 3.2 via Ollama", "Flask"],
    mock: { title: "Line 2 · X-ray inspection", rows: [["Frame 4821", "Clean", "ok"], ["Frame 4822", "Foreign body", "bad"], ["Reason", "Dense fragment, lower left", "warn"], ["Detection time", "11 ms", "ok"]] }
  },
  {
    slug: "edge-vision-plastics", industry: "manufacturing",
    product: "Edge VisionAI",
    short: "Edge AI on Jetson cameras for plastic tube inspection, designed for 5,000 parts per hour with self-tuning reject thresholds.",
    client: "A plastic tube manufacturer",
    title: "Edge AI inspection for every tube on the line",
    summary: "Camera-based inspection on an NVIDIA Jetson that checks each plastic tube from four views and tunes its own reject thresholds over time.",
    challenge: "Manual inspection of plastic dye and mesh tubes could not keep up with line speed, and defects such as torn rims were missed on the sides the inspector could not see.",
    solution: "Two cameras and four mirrors give four views of each part. A custom image classifier runs on a Jetson Orin Nano at the line, and a reinforcement-learning agent adjusts accept and reject thresholds for each defect class.",
    features: [
      "Four-view coverage from two cameras and mirrors",
      "Custom classifier for 12 defect classes, accelerated with TensorRT",
      "Self-tuning reject thresholds per defect class",
      "Designed for 5,000 parts per hour",
      "Laptop test kit to prove the pipeline before buying hardware"
    ],
    steps: ["Photograph and label defects", "Train and test on a laptop", "Deploy to the Jetson at the line"],
    results: [
      "Every side of every part is inspected",
      "The plant validates accuracy on its own parts before investing in hardware"
    ],
    stack: ["PyTorch", "TensorRT", "NVIDIA Jetson", "Reinforcement learning"]
  },
  {
    slug: "process-plant-intelligence", industry: "manufacturing",
    product: "Plant Intelligence",
    short: "Predictive maintenance, safety incident triage and batch quality with phased AI agents.",
    editions: ["Chemicals","Steel wire","Ethanol"],
    client: "Chemical, steel wire and ethanol plants",
    title: "Plant intelligence for maintenance, safety and batch quality",
    summary: "Industry editions of one agent platform for process plants, covering predictive maintenance, safety incident triage and batch quality.",
    challenge: "Process plants collect maintenance logs, safety reports and batch records, but rarely connect them. Problems are spotted after a breakdown or a failed batch.",
    solution: "We built plant-specific editions with agents organised by phase, from monitoring to action. Each edition reads the plant's own records and produces a leadership report.",
    features: [
      "Predictive maintenance from equipment records",
      "Safety and environmental incident triage",
      "Batch quality analysis",
      "Editions for chemicals, steel wire and ethanol",
      "Demo mode with sample plant data and a leadership report"
    ],
    steps: ["Load plant records", "Agents analyse maintenance, safety and quality", "Leadership reviews the plant report"],
    results: ["Maintenance, safety and quality are read together instead of in silos", "Plant heads get one report to act on"],
    stack: ["Browser app", "Claude"]
  },
  {
    slug: "plc-machine-monitoring", industry: "manufacturing",
    product: "Machine Monitor",
    short: "Reads Omron PLC data through Kepware into a live machine dashboard.",
    client: "A manufacturing plant running Omron PLCs (proof of concept)",
    title: "Live machine data from the PLC to the dashboard",
    summary: "A monitoring server that receives PLC tags through Kepware and shows motor current, speed and run state live.",
    challenge: "The plant's machine data stayed inside the PLCs. Supervisors learned about stoppages and abnormal loads by walking the floor.",
    solution: "Kepware's IoT gateway posts PLC tags to our server, which maps them to readable names and shows a live dashboard. A simulator lets us prove the flow before touching the plant.",
    features: ["Kepware IoT gateway ingestion", "Mapping from PLC tag names to readable names", "Live dashboard of current, speed and run state", "Diagnostics for unmapped tags", "Simulator for testing"],
    steps: ["Point the Kepware gateway at the server", "Map the PLC tags", "Watch the machines live"],
    results: ["Machine state is visible without walking the floor"],
    stack: ["Python", "Kepware", "Omron PLC"]
  },
  {
    slug: "order-desk", industry: "manufacturing",
    product: "Order Desk",
    short: "IndiaMART import, quotations, WhatsApp queue and accounts export, on a cloud database with server-enforced roles.",
    client: "An industrial products manufacturer",
    title: "An order desk that keeps sales, staff and accounts in step",
    summary: "A shared order desk that imports IndiaMART enquiries, issues quotations, queues WhatsApp follow-ups and exports to accounts.",
    challenge: "Enquiries came from IndiaMART, calls and WhatsApp. Staff kept separate notes, quotation numbers clashed and orders started production before the advance was received.",
    solution: "One shared order desk with logins for the owner and staff. The server issues quotation numbers, enforces the advance-payment rule and refuses stale edits, so two people never overwrite each other.",
    features: [
      "IndiaMART enquiry import",
      "Quotations with server-issued numbers",
      "Advance-payment gate that only the owner can override",
      "WhatsApp follow-up queue and reminders",
      "Accounts export and product catalogue",
      "Audit log and account lockout"
    ],
    steps: ["Import enquiries", "Quote and track each order", "Export to accounts"],
    results: [
      "No more duplicate quotation numbers",
      "Production starts only after the advance rule is met",
      "The owner sees every order and staff member on one dashboard"
    ],
    stack: ["Serverless Postgres", "Web app"]
  },

  /* ───────────── TRADE & COMPLIANCE ───────────── */
  {
    slug: "importflow", industry: "trade",
    product: "ImportFlow",
    short: "Equipment imports with four role views, purchase-order generation and access from multiple cities.",
    client: "An industrial equipment importer",
    title: "One record for every import, from supplier order to delivery",
    summary: "A multi-role import management system that keeps sales, finance, freight and leadership on the same shipment record.",
    challenge: "Imported equipment passed through sales in one city and finance and freight in another. Purchase orders, payment status and shipping documents lived in emails, so nobody had the full picture.",
    solution: "ImportFlow gives four roles their own interface on one shared record: sales head, finance, freight operator and a read-only leadership view. Purchase orders are generated in the app and documents are attached where they belong.",
    features: [
      "Separate interfaces for sales, finance, freight and leadership",
      "Purchase order generation",
      "Document upload per shipment",
      "Historical order import",
      "Access from multiple cities over the web",
      "Automatic backups"
    ],
    steps: ["Sales raises the order", "Finance and freight update the same record", "Leadership sees every shipment live"],
    results: ["Teams in different cities work from one record", "Leadership no longer asks for status by email"],
    stack: ["Node.js", "SQLite", "Web app"]
  },
  {
    slug: "customs-law-search", industry: "trade",
    product: "Answer-First Customs Search",
    short: "Answer-first legal search with cited answers. Refuses rather than guesses, and runs with no external AI service.",
    client: "A customs and trade-law research service",
    title: "Customs law search that answers first and cites every line",
    summary: "A search engine for customs law that answers plain questions with clickable citations, and refuses rather than guesses when the law does not cover it.",
    challenge: "Trade professionals had to pick a source before they could search, then read long notifications to find one clause. Generic AI tools invent citations, which is unacceptable in compliance work.",
    solution: "One search box covers the Customs Act, SEZ Act, Foreign Trade Policy, notifications and case law. Keyword and meaning-based search are combined and reranked, an answer is written with citations, and a confidence gate refuses when the material cannot support an answer.",
    features: [
      "One search box, with no need to pick a source",
      "Combined keyword and meaning-based search with reranking",
      "Answers with clickable citations that open the exact passage",
      "Refuses instead of guessing when confidence is low",
      "Streaming answers and a document tree by act and court",
      "Runs locally with no external AI service"
    ],
    steps: ["Ask in plain language", "Read the answer as it streams", "Click a citation to see the source passage"],
    results: ["Researchers reach the relevant clause directly", "No fabricated citations in compliance answers"],
    stack: ["Next.js", "Local language model", "Hybrid search", "SQLite"]
  },

  /* ───────────── RETAIL & D2C ───────────── */
  {
    slug: "virtual-tryon-retail", industry: "retail",
    product: "FitAI",
    short: "AI virtual try-on, a staff mobile app, an owner's team tracker and a WhatsApp CRM.",
    client: "A multi-store apparel retailer",
    title: "Virtual try-on and staff tracking for apparel stores",
    summary: "A staff mobile app with AI virtual try-on and WhatsApp follow-up, and an owner dashboard that tracks every store's team.",
    challenge: "Store staff lost customers who wanted to see a garment on themselves, follow-ups depended on memory, and the owner had no view of what each salesperson did each day.",
    solution: "Staff use a mobile app to show customers an AI try-on, save the customer and send follow-ups on WhatsApp. The owner's dashboard assigns customers, tracks daily targets and activity, and produces an evening report.",
    features: [
      "AI virtual try-on from the staff phone",
      "Customer records and WhatsApp campaigns",
      "Daily targets and a personal day view for each salesperson",
      "Owner dashboard with team tracker and evening report",
      "Misuse tracking",
      "Low-cost backend on Google Sheets"
    ],
    steps: ["Staff show the try-on in store", "Customers are saved and followed up on WhatsApp", "The owner reviews the evening report"],
    results: ["Customers see the garment on themselves before buying", "The owner sees each store's activity daily"],
    stack: ["Mobile web app", "Google Apps Script", "Cloudflare Workers", "Try-on AI"]
  },
  {
    slug: "d2c-ethnic-wear-store", industry: "retail",
    product: "D2C Store and WhatsApp Sales Engine",
    short: "E-commerce store with Razorpay payments, an admin panel and a WhatsApp sales engine.",
    client: "A D2C ethnic wear brand for girls",
    title: "A full online store, with WhatsApp selling built in",
    summary: "A complete e-commerce site with UPI and card payments, an admin panel and a WhatsApp sales engine for repeat customers.",
    challenge: "The brand sold through social media and WhatsApp messages. Orders, payments and stock were tracked by hand.",
    solution: "We built a store with a product catalogue, checkout and payment verification on the server, an admin panel for products and orders, and a WhatsApp sales engine for campaigns and repeat buyers.",
    features: [
      "Product catalogue and India-focused checkout",
      "UPI, cards, net banking and wallets",
      "Prices re-checked on the server at payment",
      "Admin panel for products, orders and reviews",
      "WhatsApp campaign and customer engine"
    ],
    steps: ["Load the catalogue", "Customers order and pay online", "The team runs WhatsApp campaigns to past buyers"],
    results: ["Orders and payments are recorded automatically", "Repeat buyers are reached through one engine"],
    stack: ["Next.js", "Supabase", "Razorpay", "Vercel"]
  },

  /* ───────────── SALES & MARKETING ───────────── */
  {
    slug: "campaignhub", industry: "marketing",
    product: "CampaignHub",
    short: "WhatsApp and email campaigns, AI-written content, a lead pipeline, an auto-reply bot and delivery tracking.",
    client: "An inspection equipment company selling to food manufacturers",
    title: "WhatsApp and email campaigns with AI that writes and replies",
    summary: "A campaign platform that writes outreach from a website link, sends on WhatsApp and email, answers replies and moves leads through a pipeline.",
    challenge: "The sales team had thousands of industry contacts but sent messages one by one, could not tell who opened an email, and lost replies in personal phones.",
    solution: "CampaignHub imports contacts, writes campaign messages with AI, sends them through WhatsApp and email at safe rates, tracks delivery, answers common replies with a bot and moves interested leads into a pipeline.",
    features: [
      "Bulk contact import with duplicate removal",
      "AI campaign writing from a website link",
      "WhatsApp queue and email sending with delivery tracking",
      "Keyword and AI auto-reply bot",
      "Lead pipeline board and scheduled follow-ups"
    ],
    steps: ["Import contacts", "Generate and launch the campaign", "Work the leads in the pipeline"],
    results: ["Campaigns reach the full contact list instead of a few names", "Replies land in one place with the lead's history"],
    stack: ["Node.js", "SQLite", "WhatsApp Web", "Brevo", "Claude"]
  },
  {
    slug: "growthengine", industry: "marketing",
    product: "GrowthEngine",
    short: "Finds target companies and public tenders, writes outreach and tracks the B2B pipeline.",
    client: "Small B2B manufacturers and service firms",
    title: "A low-cost growth engine for B2B sales",
    summary: "A guided workflow that finds target companies, hunts contacts and tenders, writes outreach and tracks the pipeline.",
    challenge: "Small B2B firms have no sales operations team. Prospecting happens in bursts and follow-ups are forgotten.",
    solution: "GrowthEngine walks the owner through four steps: describe target companies and let AI find them, hunt contacts and public tenders, parse the leads, and craft introductions, follow-ups and demo invites. A pipeline tracks each lead to a closed deal.",
    features: [
      "AI search for target companies by sector and geography",
      "Lead and public tender hunting",
      "Message templates for introduction, follow-up and demo invite",
      "Email sending and a lead pipeline"
    ],
    steps: ["Describe your ideal customer", "Find and parse leads", "Send messages and track the pipeline"],
    results: ["Prospecting becomes a weekly routine instead of a burst", "Every lead has a next step"],
    stack: ["Browser app", "Claude", "Brevo"]
  }
];
