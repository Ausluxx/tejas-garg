// One entry per project. Each becomes a row on projects.html and its own page
// at work/<slug>.html. To add a project, copy an entry, change the slug and
// words, then run:  node source/build.mjs
//
// group   one of: markets | valuation | product | building  (the filter it sits under)
// status  a short, true description of where the project stands
// results only numbers that come from the project's own output
// images  files in assets/projects/, with honest alt text

const li = (id) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;

export const projects = [
  {
    slug: "nse-momentum-quality",
    name: "NSE Momentum + Quality",
    group: "markets",
    kind: "Factor investing, Python, Streamlit",
    status: "Live dashboard",
    question: "Do momentum and quality still earn their keep on Indian large-caps once you pay real trading costs?",
    sections: [
      ["Approach", "Rank stocks on combined momentum and quality signals, weighting the two by their measured information coefficient (IC²) over a 36-month training window rather than by gut feel."],
      ["What I built", "A long-only strategy with portfolios built by a quadratic-programming optimiser under position limits, tested walk-forward with transaction costs, and an interactive dashboard to compare turnover settings."],
      ["Result", "Out of sample from February 2022 to June 2026, net of costs, the chosen setting (λ = 0.05) compounded to 1.81× against 1.38× for the index. Best year +34.4% (2023), worst year −6.0% (2026)."],
      ["What it taught me", "The most aggressive setting had the highest gross alpha but paid the most in costs; trading less won on a net basis. Momentum’s IC was borderline (−0.0018) against quality’s +0.0064, so the blend leaned 58% quality. Out-of-sample testing and costs are what separate an edge from a curve-fit."],
    ],
    results: [
      ["Total return", "+81.3%", "Nifty 50: +37.6%"],
      ["Annualised", "+14.4%", "Nifty 50: +7.5%"],
      ["Sharpe, net", "0.90", "Sortino 1.45"],
      ["Max drawdown", "−19.8%", ""],
      ["Hit rate", "66.0%", ""],
    ],
    bars: {
      caption: "<b>Total return, Feb 2022–Jun 2026, net of costs.</b> By turnover penalty λ.",
      rows: [["λ = 0.05 (chosen)", 100, "+81.3%", "pick"], ["λ = 0", 99.6, "+81.0%"], ["λ = 0.15", 89.5, "+72.8%"], ["Nifty 50, buy & hold", 46.2, "+37.6%", "base"]],
    },
    concepts: ["Momentum", "Quality", "Information coefficient", "Quadratic-programming optimiser", "Walk-forward testing", "Transaction costs", "Turnover penalty"],
    images: [
      { file: "nse-2.webp", alt: "Cumulative return chart from the NSE dashboard, February 2022 to June 2026: three strategy lines around 1.8 times against the Nifty 50 near 1.4 times", cap: "The live dashboard: cumulative return by turnover setting, against the Nifty 50." },
      { file: "nse-1.webp", alt: "NSE Factor Strategy dashboard summary: total return +81.3 percent, annualised +14.4 percent, Sharpe 0.90, max drawdown minus 19.8 percent", cap: "The dashboard’s summary row." },
    ],
    links: [
      ["Live dashboard", "https://nse-momentum-quality-prj2-nse50.streamlit.app/"],
      ["GitHub", "https://github.com/Ausluxx/nse-momentum-quality"],
    ],
    fine: "Backtest results are hypothetical and net of modelled transaction costs.",
    home: { results: [0, 1, 2, 3] },
  },
  {
    slug: "fama-french",
    name: "Fama-French Factor Engine",
    group: "markets",
    kind: "Quantitative finance, Python, Streamlit",
    status: "Live dashboard",
    question: "What drives Indian equity returns beyond the market, and how do you report it without overstating the case?",
    sections: [
      ["Approach", "Construct the SMB and HML factors from size and value corner portfolios, then regress each stock on market, size and value with Newey-West (HAC) standard errors."],
      ["What I built", "A cached Streamlit dashboard with EWMA volatility, rolling-beta tracking, a factor heatmap and decomposition, and a bias-diagnostics module covering survivorship, look-ahead and sample attrition."],
      ["What it taught me", "Why a single market beta was never enough, and the statistical discipline that keeps a factor result honest instead of merely impressive. The dashboard states its own caveat: it projects today’s Nifty 50 backward, so survivorship bias is present."],
    ],
    results: [
      ["Equities regressed", "All 50", "Nifty 50 stocks"],
      ["Mean cross-sectional R²", "35%", ""],
      ["Window", "2 yrs", "Jul 2024–Jul 2026"],
    ],
    concepts: ["SMB and HML factors", "Newey-West (HAC) standard errors", "EWMA volatility", "Rolling beta", "Survivorship bias", "Look-ahead bias"],
    images: [
      { file: "fama.webp", alt: "Factor analytics dashboard: 50 of 50 equities regressed, 35 percent mean cross-sectional R squared, risk against return scatter", cap: "The live dashboard’s overview." },
    ],
    links: [
      ["Live dashboard", "https://factor-analytics-terminal-nse50.streamlit.app/"],
      ["GitHub", "https://github.com/Ausluxx/factor-analytics-terminal"],
    ],
    home: { results: [0, 1, 2] },
  },
  {
    slug: "spacex-dcf",
    name: "SpaceX DCF",
    group: "valuation",
    kind: "Valuation, Financial modelling, Excel",
    status: "Model on GitHub",
    question: "What is SpaceX actually worth, valued from the ground up using its own S-1/A filing?",
    sections: [
      ["Source", "SEC Form S-1/A, Amendment No. 2 (filed 3 June 2026). Valuation date 19 June 2026; SpaceX listed on Nasdaq on 12 June 2026 at $135 a share. Every hard-coded number is in blue font and traceable to the filing."],
      ["What I built", "A full three-statement model with segment forecasts for Space, Starlink and AI, integrated operating schedules, Bear, Base and Bull scenarios toggled from one assumptions cell, and an interactive dashboard."],
      ["Result", "Every scenario, on both methods, implies substantial downside to the market price. That doesn’t mean the market is wrong; it shows how much of the valuation rests on expectations well beyond a five-year forecast."],
      ["What it taught me", "Years of negative free cash flow from launch infrastructure, satellites and AI compute pushed most of the value into the terminal value. A DCF isn’t a single correct price; it’s a coherent story about growth, margins, capex, working capital, WACC and terminal value."],
    ],
    results: [
      ["Gordon Growth", "$10.77", "Base, Bear $0.68, Bull $32.63"],
      ["Exit multiple", "$30.46", "Base, Bear $9.03, Bull $63.15"],
      ["Market price", "$157.54", "Nasdaq close, 1 July 2026"],
    ],
    bars: {
      caption: "<b>Implied value per share against the market price.</b> Three scenarios, two terminal-value methods.",
      rows: [["Gordon, Bear", 0.43, "$0.68"], ["Gordon, Base", 6.84, "$10.77"], ["Gordon, Bull", 20.71, "$32.63"], ["Exit, Bear", 5.73, "$9.03"], ["Exit, Base", 19.33, "$30.46"], ["Exit, Bull", 40.08, "$63.15", "pick"], ["Market price", 100, "$157.54", "base"]],
    },
    concepts: ["Three-statement model", "Segment forecasts", "Scenario analysis", "Gordon Growth", "Exit multiple", "WACC", "Terminal value"],
    images: [
      { file: "spacex-cover.webp", light: true, alt: "Cover sheet of the SpaceX DCF model: ticker SPCX on Nasdaq, valuation date 19 June 2026, share price $157.54, sourced from S-1/A Amendment No. 2, with a legend where blue font marks numbers taken directly from the filing", cap: "The model’s cover sheet. Blue font marks numbers taken straight from the filing." },
    ],
    links: [
      ["GitHub", "https://github.com/Ausluxx/SpaceX-DCF-Model"],
      ["Write-up on LinkedIn", li("7479768620760256512")],
      ["Model cover, PDF", "assets/projects/SpaceX-DCF-Cover.pdf"],
    ],
    fine: "An educational valuation exercise, not investment advice.",
    home: { results: [0, 1, 2] },
  },
  {
    slug: "research-terminal",
    name: "Morning Dashboard & Research Terminal",
    group: "markets",
    kind: "Equity research, AI-assisted, Python",
    status: "Personal tool",
    question: "What if research followed what had actually happened, instead of what the stock did?",
    sections: [
      ["The morning dashboard", "Refreshes before I wake up: India startup and VC activity, India macro (RBI, SEBI, GST, bonds, the rupee), global macro (Fed, ECB, China, yields, oil), a market snapshot, an IPO tracker and the day’s calendar. Then one concept explained properly, one deep dive, one interview question with the common mistake, and a pattern of the day that forces the stories into a single thesis."],
      ["The research terminal", "Studies two to four companies every few days, each from a different industry and each picked because something happened: earnings, guidance, an acquisition, a regulatory decision. Nine sections per company, built on FMP market data, across semiconductors, medical devices, specialty retail and more."],
      ["The design rule", "No buy or sell calls anywhere; the output is a set of questions I have to answer myself. A source-tier check rejects unverified claims and flags discrepancies, so the system admits what it doesn’t know instead of confidently filling the gap."],
      ["What it taught me", "What makes a company worth researching right now, and how to turn scattered fundamentals into something you can act on."],
    ],
    concepts: ["Event-driven research", "Source-tier checks", "India and global macro", "IPO tracking", "FMP market data"],
    images: [
      { file: "terminal-dashboard.webp", alt: "The weekly finance dashboard for 30 November to 6 December 2026: a summary line on the RBI's 50 basis point hike, then a What Changed This Week list of new stories", cap: "The finance dashboard, edition for the week of 30 November to 6 December 2026." },
      { file: "terminal-wiki.webp", alt: "The finance wiki: a searchable archive of 48 entries, open on a concept entry explaining base effects with a November 2026 GST example", cap: "The finance wiki, where every concept and deep dive from the dashboard is archived and searchable." },
    ],
    links: [["Overview on LinkedIn", "https://lnkd.in/p/geyTbaSv"]],
  },
  {
    slug: "matiks",
    name: "Matiks Retention Case",
    group: "product",
    kind: "Product case competition, 2026",
    status: "Competition entry",
    question: "Which feature next, or is that entirely the wrong question?",
    sections: [
      ["Approach", "A hand-assembled dataset of 947 app-store reviews, 130 community messages and eight search-volume exports, around one question: why doesn’t playing Matiks spread Matiks?"],
      ["The finding", "A 4.6M-view campaign converted 3.16K subscribers, and almost nobody searches for what the product sells. It can’t buy growth and can’t rank for it, so it has to grow itself. The brief moved from “which feature next” to “nothing a match produces compounds.”"],
      ["My answer", "Make every match mint two things: a Challenge Card a friend has to install to answer, and a Cognitive Portfolio that makes leaving expensive. Then a gate: if the card’s k-factor doesn’t move toward 1 in the first quarter, fix the card before spending anything on growth."],
      ["What it taught me", "The sharpest move is usually reframing the question rather than answering the one you were handed. It made the case round; it didn’t make the top 10, and I posted the deck anyway."],
    ],
    results: [
      ["Placement", "Top 3.3%", "of 9,172 registrants"],
      ["Deck", "24", "slides"],
      ["Spend gate", "50", "player k-factor test"],
    ],
    concepts: ["Retention", "k-factor", "Viral loops", "Primary research dataset", "Search demand"],
    images: [
      { file: "matiks-cover.webp", alt: "Cover slide of the Matiks case submission: Make every match grow Matiks, a self-growing competitive-intelligence platform", cap: "The cover of the 24-slide case submission." },
      { file: "matiks-solution.webp", alt: "Solution slide: one match produces two compounding assets, a Challenge Card that grows outward and a Cognitive Portfolio that grows inward", cap: "The solution: one match, two compounding assets." },
    ],
    links: [["Read the case", "https://lnkd.in/p/g7uMvx6B"]],
  },
  {
    slug: "remitright",
    name: "RemitRight",
    group: "product",
    kind: "Fintech, FX (course: FinTech, Shiv Nadar University)",
    status: "Course project",
    question: "Providers quietly take 0.3–0.8% above the mid-market rate on every remittance. Can a spread simply tell people when it’s fair?",
    sections: [
      ["The signal", "Scores today’s USD/INR spread against a 30-day rolling baseline using z-scores on RBI DBIE data, and reports green, amber or red."],
      ["The calendar", "A structural risk calendar flagging the predictable surges: month-end, FOMC and pre-Diwali."],
      ["The true cost", "An all-in channel comparator that includes the correspondent-bank charges most apps leave out, plus alerts the moment the spread hits a target. On a $1,500 transfer the hidden spread is ₹600–1,200, every month."],
      ["What it taught me", "Baselines, mean reversion and how macro events move FX spreads. And one question from our professor that reshaped the business: if remittance companies don’t partner with you, you’re an information portal, so what’s the moat? Built with a team of six."],
    ],
    concepts: ["FX spreads", "z-scores", "Rolling baseline", "Mean reversion", "All-in transfer cost"],
    images: [
      { file: "remitright-spread.webp", alt: "RemitRight prototype: a chart of the USD/INR bid-ask spread in basis points against its 30-day baseline, and the last seven days scored amber or red", cap: "The prototype’s spread view: each day’s USD/INR spread against its 30-day baseline, scored amber or red." },
    ],
    links: [["Write-up on LinkedIn", "https://www.linkedin.com/posts/tejas-garg-806b4a22b_fintech-economics-remittance-ugcPost-7455692689859178496-s90S/"]],
  },
  {
    slug: "nourishrx",
    name: "NourishRx",
    group: "valuation",
    kind: "Startup finance (Capstone, Entrepreneurial Finance)",
    status: "Capstone, live site",
    question: "Can you build a startup end to end, and defend it the way a founder would in front of investors?",
    sections: [
      ["The venture", "A simulated healthtech company for condition-specific meal prep, aimed at India’s 103M+ people with diabetes and 20M+ with PCOD, and at the 78% who drop prescribed diet plans within two weeks."],
      ["The raise", "A ₹16L SAFE note seed round at a ₹1.5 Cr valuation cap, with the valuation justified three different ways and a cap table before and after the round, backed by a three-year model of revenue, burn, runway, CAC and LTV."],
      ["What it taught me", "Unit economics, SAFE-note and valuation-cap mechanics, and building a model that survives someone trying to break it. Pitched to faculty investors with a 12-slide deck, a live 15-minute pitch and a 7-minute VC-style Q&A, as a team of seven."],
    ],
    results: [
      ["LTV / CAC", "11.9×", ""],
      ["Gross margin", "49.8%", ""],
      ["Break-even", "Year 2", ""],
      ["Investor return", "7.4×", "conservative case"],
    ],
    concepts: ["SAFE note", "Valuation cap", "Cap table", "Unit economics", "LTV and CAC", "Burn and runway"],
    images: [
      { file: "nourishrx.webp", alt: "Homepage of the NourishRx site: the headline “Meal prep built around your condition” beside cards for condition-specific meal kits", cap: "The team’s live site for the simulated venture." },
    ],
    links: [
      ["Live site", "https://nizq11.github.io/NourishRx/"],
      ["Write-up on LinkedIn", "https://www.linkedin.com/posts/tejas-garg-806b4a22b_nourishrx-fac311-capstone-ugcPost-7455719959684616192-9Bz0/"],
    ],
    fine: "Projections from the course model, not operating results.",
    home: { results: [0, 1, 2, 3] },
  },
  {
    slug: "ai-research-assistant",
    name: "AI Research Assistant",
    group: "building",
    kind: "Equity research, AI experiment",
    status: "In development",
    building: true,
    question: "How much of the grunt work in equity research can a local model genuinely take off my hands?",
    sections: [
      ["What I’m building", "An experiment in running research workflows against a locally hosted model: surfacing companies tied to real market events and drafting the first pass of a note, with source checks kept deliberately strict."],
      ["The real question", "Which parts of research are mechanical and which need judgement, and where a model should be trusted versus where it absolutely should not."],
    ],
    concepts: ["Locally hosted model", "Research workflow", "Source checks"],
    links: [],
  },
  {
    slug: "ai-expense-tracker",
    name: "AI Expense Tracker",
    group: "building",
    kind: "Personal finance, Installable phone app",
    status: "In development",
    building: true,
    question: "Expense tracking fails because logging is a chore. What if you could just type “180 Uber”?",
    sections: [
      ["What I’m building", "An installable phone app that turns plain-language entries into structured transactions. Local-first, so the data stays mine, and logging takes about two seconds."],
      ["The finance in it", "How personal-finance data should actually be categorised, and why removing friction is the whole game in expense tracking."],
    ],
    concepts: ["Plain-language capture", "Local-first data", "Transaction categorisation"],
    links: [],
  },
];
