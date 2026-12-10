// Everything the homepage says lives in this file.
// Edit the words here, then run:  node source/build.mjs
// Small bits of HTML are allowed inside strings (<b>, <mark>, links).

export const site = {
  name: "Tejas Garg",
  // The address this site lives at: its own GitHub project, separate from the
  // original portfolio. Used for canonical links, the share image, the sitemap
  // and the 404 page. Keep the trailing slash.
  url: "https://ausluxx.github.io/tejas-garg/",
  // true = tells search engines not to index this copy, so it does not compete
  // with the original site in search results. Set to false when this becomes
  // the one you want people to find.
  preview: true,
  email: "tejasgarg1702@gmail.com",
  linkedin: "https://www.linkedin.com/in/tejas-garg-806b4a22b",
  github: "https://github.com/Ausluxx",
  resume: "assets/resume/Tejas-Garg-Resume.pdf",
  role: "Economics & Finance, Shiv Nadar University ’27, New Delhi",
  title: "Tejas Garg · Economics & Finance, Shiv Nadar University",
  description:
    "Tejas Garg studies Economics & Finance at Shiv Nadar University (2027). Investment banking intern at Resurgent India, Student Council Vice President, Student of the Year 2026, and the builder of nine finance projects.",
  footnote: "Every figure on this site traces back to my project outputs or the documents behind them.",
};

export const hero = {
  thesis: "I like figuring out <mark>why</mark> a number is what it is.",
  sub: "An investment banking internship, two years on the Student Council, and a lot of finance projects I’ve built along the way.",
  photoAlt: "Tejas Garg smiling, in round glasses and a grey-blue sweater",
};

export const about = {
  heading: "There’s a person behind the spreadsheets.",
  paragraphs: [
    "I study Economics & Finance, but most of my interest in it came from hands-on work: an investment banking internship, the Student Council, and the projects I build outside class.",
    "The classroom gave me the foundations. The rest came from doing: a summer with an investment banking team in Gurugram, managing finances for 58 clubs and societies, and far too many evenings rebuilding models until I understood where the numbers came from.",
  ],
  photoAlt: "Tejas Garg laughing, in a dark zip-neck sweater",
};

export const numbers = {
  heading: "A few numbers.",
  lead: "Each one is backed by a source.",
  items: [
    { fig: "8.83", unit: "/10", what: "Cumulative GPA, B.Sc. (Research) in Economics & Finance, and named to the Dean’s List twice", source: "Shiv Nadar University, through semester 6", href: "assets/resume/Tejas-Garg-Resume.pdf", when: "2023–26" },
    { fig: "200+", what: "Indian funding rounds tracked in a live Deal Tracker, alongside 150+ funds", source: "Resurgent India internship", href: "#experience", when: "2025" },
    { fig: "₹20L+", what: "Club and society funds handled, from a ₹20–25L total allocation", source: "Secretary of Treasury, Student Council", href: "#leadership", when: "2025–26" },
    { fig: "58", what: "Clubs and societies whose budget approvals and reimbursements I managed", source: "Secretary of Treasury, Student Council", href: "#leadership", when: "2025–26" },
    { fig: "Top 3.3%", what: "Of 9,172 registrants in the Matiks product case competition (case round)", source: "Matiks retention case", href: "work/matiks.html", when: "2026" },
    { fig: "+81.3%", what: "Backtested total return of my NSE momentum + quality strategy, net of costs, against +37.6% for the Nifty 50", source: "Project dashboard", href: "work/nse-momentum-quality.html", when: "Feb 2022–Jun 2026" },
  ],
};

export const experience = {
  heading: "Investment Banking Internship",
  lead: "My work at Resurgent India covered fundraising research, investor mapping and valuation benchmarking.",
  meta: [
    ["Role", "Investment Banking Intern"],
    ["Firm", "Resurgent India, a SEBI-registered Category I Merchant Banker"],
    ["Where", "Gurugram"],
    ["When", "June–August 2025"],
  ],
  streams: [
    { name: "Deal Tracker", fig: "200+ rounds, 150+ funds", text: "Built and maintained a live tracker of Indian funding rounds and funds on Tracxn, mapping sector focus, investment stage and portfolio fit, so each mandate could be matched to the investors most likely to invest." },
    { name: "Valuation benchmarking", fig: "15+ companies", text: "Ran structured peer comparisons of valuation multiples and competitive positioning. The output fed straight into Resurgent’s deal-pipeline research." },
    { name: "Investment profiles", fig: "15+ firms", text: "Researched and wrote profiles of each company’s business model, sector dynamics and financial position, in the standard format the deal team used to screen opportunities." },
    { name: "Investor mapping & outreach", fig: "10+ mandates, 100+ new investors", text: "Built investor databases for 10+ fundraising mandates, mapping 50+ active investors by stage, sector and portfolio fit. Identified and profiled 100+ new investors, reached out through cold emails and calls, and escalated the responsive ones to senior bankers." },
  ],
  sectors: ["Fintech", "Renewable energy", "B2B marketplaces", "Healthcare", "Education finance", "Consumer goods"],
  photoAlt: "Tejas Garg in a grey-blue suit with a lanyard, hands in his pockets",
};

export const leadership = {
  heading: "Two years on the Student Council, from Secretary of Treasury to Vice President.",
  lead: "I started with the Council’s finances, moved into the Senate, and now serve as Vice President. Along the way, I’ve worked on budgets, governance, student issues and the systems that keep the Council running.",
  roles: [
    {
      title: "Secretary of Treasury",
      when: "March 2025 – March 2026",
      figs: [["58", "clubs and societies"], ["₹20–25L", "total allocation"], ["200+", "budget approvals and reimbursements"], ["220+", "event-related issues resolved"], ["100+", "fee issues resolved with the administration"]],
      text: [
        "I left behind a centralised treasury database and financial ledger covering the University’s clubs and societies, along with standardised MoU templates, audit procedures, procurement SOPs and the Treasury Policy Compendium I co-authored. I also worked with the administration on fee and reimbursement issues, including a fee analysis that was taken to the Vice-Chancellor.",
        "The aim was simple. Make the University’s financial processes easier to understand, track and hand over to the next team.",
      ],
      print: { img: "sot-cert", sizes: [700, 1200], alt: "Tejas Garg on stage collecting his Secretary of Treasury certificate", cap: "2025–26 council, completed" },
    },
    {
      title: "Secretary of Senate",
      when: "March – September 2026",
      figs: [["6+", "committees co-ordinated"], ["10+", "Senate and Executive Cabinet meetings on the record"]],
      text: ["<b>Left behind:</b> an Executive Cabinet Work Log and a recurring manifesto review, so delivery against promises became auditable rather than self-reported."],
    },
    {
      title: "Vice President",
      when: "September 2026 – present",
      now: true,
      figs: [["9+", "committees I co-ordinate, working with university leadership"]],
      text: ["<b>Now</b> presiding over the Senate and leading the reconstitution of the Student Council Constitution, covering governance, roles, committees, elections and accountability, along with the policy frameworks that formalise how the Council runs."],
    },
  ],
  councilPrint: { img: "council", sizes: [700, 1200], alt: "The Shiv Nadar University Student Council, 2025–26, posed together and laughing, a few of them flexing", cap: "the 2025–26 council" },
  campusHeading: "Also on campus",
  campus: [
    ["The Economics Society", "Communications & Production Director for its conference on “The Cost of Conflict”", "Jan–Feb 2026"],
    ["The Economics Society", "Production Director for IQTISADIYYAT, its flagship event: stage, sound and lighting, and the point of contact for artists and speakers", "Mar–Apr 2025"],
    ["The Economics Society", "Design Lead, and a member since December 2023", "2024–25"],
    ["MUN Society", "Design Lead", "2024–25"],
    ["Finvest, SNU’s finance club", "Videography & Design Lead", "2024–25"],
  ],
  stagePrint: { img: "stage", sizes: [700, 1200], alt: "Tejas Garg sitting on the edge of the IQTISADIYYAT stage in front of the event’s large letters", cap: "IQTISADIYYAT, 2025" },
};

export const work = {
  heading: "Projects I’ve built.",
  lead: "Finance, markets, research and a few things that started as experiments.",
  // slugs from projects.mjs, in the order they appear on the homepage
  featured: ["spacex-dcf", "nse-momentum-quality", "fama-french", "nourishrx"],
  allLabel: "All nine projects in full",
};

export const achievements = {
  heading: "Student of the Year 2026.",
  lead: "For outstanding all-round achievement: academics, university representation and contributions to student life.",
  meta: "Presented by Chancellor Shikhar Malhotra and Vice-Chancellor Dr. Ananya Mukherjee on SNU Day, 9 April 2026.",
  photoAlt: "Tejas Garg holding the Student of the Year 2026 trophy and framed certificate from Shiv Nadar University",
  prints: [
    { img: "soy-stage", sizes: [700, 1200], alt: "Tejas Garg on stage receiving the Student of the Year award, under a projected slide naming him", cap: "9 April 2026" },
    { img: "deans-spring", sizes: [480, 900], alt: "Tejas Garg in a pale blue shirt holding his Dean’s List certificate", cap: "SGPA 9.32" },
    { img: "deans-monsoon", sizes: [700, 1200], alt: "Tejas Garg on stage receiving a Dean’s List certificate, beside a slide listing his SGPA of 8.96", cap: "Dean’s List again, 8.96" },
  ],
  others: [
    { name: "Dean’s List, Spring 2025", note: "Top 10% of the programme, SGPA 9.32" },
    { name: "Dean’s List, Monsoon 2025", note: "Top 10% of the programme, SGPA 8.96" },
    { name: "Top 3.3% of 9,172 registrants", note: "Matiks product case competition (case round), 2026", href: "work/matiks.html" },
  ],
};

export const fineprint = {
  heading: "The fine print.",
  lead: "Education, training and tools, for anyone reading closely.",
  blocks: [
    { title: "Education", items: [
      ["B.Sc. (Research) in Economics & Finance", "Shiv Nadar University, Greater Noida, 2023–2027 (expected)"],
      ["8.83/10 CGPA through semester 6"],
      ["Dean’s List, Spring 2025 and Monsoon 2025", "Top 10% of the programme, SGPA 9.32 and 8.96"],
    ] },
    { title: "Coursework", items: [["Corporate Finance"], ["Strategic Business Finance"], ["Corporate Valuation"], ["Financial Econometrics"], ["Derivatives & Risk Management"], ["Entrepreneurial Finance"], ["FinTech"], ["Business Law"]] },
    { title: "Certifications", items: [
      ["Bloomberg Market Concepts", "Bloomberg"],
      ["Bloomberg Finance Fundamentals", "Bloomberg"],
      ["Financial Markets", "Yale University"],
      ["McKinsey.org Forward Program", "McKinsey.org, June 2026"],
      ["Introduction to Modern AI", "Cisco, June 2026"],
    ] },
    { title: "Toolkit", items: [
      ["Financial modelling"], ["Valuation: DCF and comparable companies"], ["Forecasting: Box-Jenkins / ARIMA"], ["Enterprise risk analysis"],
      ["Advanced Excel and PowerPoint"], ["Bloomberg"], ["Tracxn"], ["STATA and EViews"],
      ["FMP market-data API"], ["Python and Streamlit, AI-assisted"], ["Industry and company research"], ["Structured communication"],
    ] },
    { title: "Languages", items: [["English", "Fluent"], ["Hindi", "Native"], ["French", "DELF A2"]] },
  ],
};

export const exploring = {
  heading: "Currently exploring.",
  // slugs of the projects that are still being built
  building: ["ai-research-assistant", "ai-expense-tracker"],
  writingHeading: "How I think, written down.",
  writingLead: "I write up what I’m working through, mostly on LinkedIn. A few recent pieces.",
  writing: [
    { title: "The Structural Transformation of Venture Capital in 2026", text: "In the first half of 2026, 89% of US venture capital raised went to established firms and AI took 86% of deal value. Is venture still funding startups, or financing infrastructure through a few consensus winners?", kind: "18-page deck", href: "https://www.linkedin.com/feed/update/urn:li:activity:7482320432025464832/" },
    { title: "Customer Value Funds", text: "General Catalyst committed up to $1B to IM8 by financing customer acquisition instead of buying equity: growth funding, separated from the cap table.", kind: "Essay", href: "https://www.linkedin.com/feed/update/urn:li:activity:7484959050288259072/" },
    { title: "One8, Second Wave", text: "How a successful product brand could become a connected ecosystem. Desire is abundant; trust is earned.", kind: "24-page strategy deck", href: "https://www.linkedin.com/feed/update/urn:li:activity:7487718486924959744/" },
    { title: "The third layer of governance", text: "Drafting the right policy is the easy half. Making sure it is actually followed is the hard half, whether in a city or a student council.", kind: "Essay", href: "https://www.linkedin.com/feed/update/urn:li:activity:7499073461575794688/" },
  ],
};

export const outside = {
  heading: "Outside finance.",
  text: "Away from work, I’m usually reading manga, watching anime, drawing, playing games, or planning the next trip. Most of the photos on this site are from places I’ve visited along the way.",
  interests: ["Manga & anime", "Drawing & design", "Gaming", "Travel", "Building tools"],
  prints: [
    { img: "holi", sizes: [480, 900], alt: "Tejas Garg covered in colour at Holi", cap: "Holi" },
    { img: "amritsar", sizes: [480, 900], alt: "Tejas Garg at night at the Golden Temple in Amritsar, its gold reflected in the water behind him", cap: "Golden Temple, Amritsar" },
    { img: "bali", sizes: [480, 900], alt: "Tejas Garg on the coast in Bali", cap: "Bali" },
  ],
  art: {
    heading: "Drawing & design",
    text: "Vector art I made in Photoshop in 2022.",
    link: ["More on Instagram", "https://www.instagram.com/tejas_ausluxx/"],
    pieces: [
      { img: "art-samurai", alt: "Illustration by Tejas Garg: a samurai in silhouette under a wind-bent tree, with pagodas, torii gates and a red sun", cap: "Samurai’s Journey" },
      { img: "art-hunter", alt: "Illustration by Tejas Garg: an archer in silhouette drawing a bow towards a deer in a teal forest clearing", cap: "Hunter in the Forest" },
      { img: "art-valley", alt: "Illustration by Tejas Garg: a biplane over a green valley with deer, pine trees and cliffs at sunrise", cap: "Vector landscape" },
      { img: "art-forest", alt: "Illustration by Tejas Garg: deer in front of a huge moon between tall pine trees on a purple night", cap: "Forest Landscape 2" },
    ],
  },
};

export const contact = {
  heading: "Looking for an analyst who asks why?",
  lead: "I’m open to analyst internships now and full-time roles from 2027, across investment banking, global markets and research, private equity, venture capital and fintech. Email reaches me fastest.",
};

export const projectsPage = {
  title: "Projects · Tejas Garg",
  description: "Nine projects by Tejas Garg: an NSE momentum and quality backtest, a Fama-French factor engine, a SpaceX DCF, a cross-sector research terminal, the Matiks case (top 3.3%), RemitRight, NourishRx and two tools in development.",
  heading: "Nine projects, each started by a question.",
  lead: "None of these were assigned for the sake of it. Each began with something a textbook couldn’t settle. I build with modern tools, AI included. The financial reasoning is mine, and every result below comes from the project’s own output.",
  filters: [
    ["all", "All nine"],
    ["markets", "Markets & quant"],
    ["valuation", "Valuation & startup finance"],
    ["product", "Product & fintech"],
    ["building", "In development"],
  ],
  closeHeading: "Want to question any of this?",
  closeLead: "That’s the conversation I’d most like to have. I’m open to analyst internships now and full-time roles from 2027.",
};
