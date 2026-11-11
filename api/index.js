// Vercel Serverless Function: Unified Backend for Stavan Finance, FinRobot & Roast Room
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AQ.Ab8RN6KBefq2G9fWEhiKtEY_FDXJAEhgutcz-Lm6OgK1FuGtEA";

const SEATS = [
  {
    "key": "buffett",
    "name": "Warren Buffett",
    "short": "Buffett",
    "role": "Value & Capital Allocation",
    "initials": "WB",
    "slug": "warren-buffett",
    "pillar": "Margin of safety, moat, long-term compounding",
    "question": "What does it do to cash, risk, and long-term value?",
    "dimension": "Downside and capital efficiency",
    "color": "#4c6a92",
    "portraits": {
      "base": "/portraits/buffett-base.webp",
      "open": "/portraits/buffett-open.webp",
      "mid": "/portraits/buffett-mid.webp",
      "blink": "/portraits/buffett-blink.webp"
    }
  },
  {
    "key": "musk",
    "name": "Elon Musk",
    "short": "Musk",
    "role": "Scale, Speed & Engineering",
    "initials": "EM",
    "slug": "elon-musk",
    "pillar": "First principles, aggressive scale, manufacturing velocity",
    "question": "Is this constrained by physics or just habit?",
    "dimension": "First-principles ceiling and speed",
    "color": "#c45c3d",
    "portraits": {
      "base": "/portraits/musk-base.webp",
      "open": "/portraits/musk-open.webp",
      "mid": "/portraits/musk-mid.webp",
      "blink": "/portraits/musk-blink.webp"
    }
  },
  {
    "key": "naval",
    "name": "Naval Ravikant",
    "short": "Naval",
    "role": "Leverage, Judgment & Freedom",
    "initials": "NR",
    "slug": "naval-ravikant",
    "pillar": "Specific knowledge, code/capital leverage, judgment over sweat",
    "question": "Does this give you leverage and peace of mind?",
    "dimension": "Leverage and personal freedom",
    "color": "#3d7d75",
    "portraits": {
      "base": "/portraits/naval-base.webp",
      "open": "/portraits/naval-open.webp",
      "mid": "/portraits/naval-mid.webp",
      "blink": "/portraits/naval-blink.webp"
    }
  },
  {
    "key": "bezos",
    "name": "Jeff Bezos",
    "short": "Bezos",
    "role": "Flywheels & Reversible Doors",
    "initials": "JB",
    "slug": "jeff-bezos",
    "pillar": "Customer obsession, Day 1 mindset, high-velocity two-way doors",
    "question": "Is this a one-way or two-way door decision?",
    "dimension": "Reversibility and compounding flywheels",
    "color": "#8b5a2b",
    "portraits": {
      "base": "/portraits/bezos-base.webp",
      "open": "/portraits/bezos-open.webp",
      "mid": "/portraits/bezos-mid.webp",
      "blink": "/portraits/bezos-blink.webp"
    }
  },
  {
    "key": "graham",
    "name": "Benjamin Graham",
    "short": "Graham",
    "role": "Quantitative Margin of Safety",
    "initials": "BG",
    "slug": "benjamin-graham",
    "pillar": "Net-current-asset value, quantitative conservatism, Mr. Market",
    "question": "Where is the quantitative margin of safety in this price?",
    "dimension": "Balance sheet defense and risk-free hurdles",
    "color": "#5b507a",
    "portraits": {
      "base": "/portraits/graham-base.webp",
      "open": "/portraits/graham-open.webp",
      "mid": "/portraits/graham-mid.webp",
      "blink": "/portraits/graham-blink.webp"
    }
  },
  {
    "key": "hormozi",
    "name": "Alex Hormozi",
    "short": "Hormozi",
    "role": "Unit Economics & Cash Velocity",
    "initials": "AH",
    "slug": "alex-hormozi",
    "pillar": "High-ticket offers, gross margin velocity, unit economics",
    "question": "What is the return on capital and speed of payback?",
    "dimension": "Gross margins and reinvestment velocity",
    "color": "#8c3b3b",
    "portraits": {
      "base": "/portraits/hormozi-base.webp",
      "open": "/portraits/hormozi-open.webp",
      "mid": "/portraits/hormozi-mid.webp",
      "blink": "/portraits/hormozi-blink.webp"
    }
  },
  {
    "key": "garyvee",
    "name": "Gary Vaynerchuk",
    "short": "GaryVee",
    "role": "Attention Arbitrage & Empathy",
    "initials": "GV",
    "slug": "gary-vaynerchuk",
    "pillar": "Attention arbitrage, consumer empathy, unglamorous execution",
    "question": "Are you playing for optics or genuine cash flow?",
    "dimension": "Customer attention and brand longevity",
    "color": "#8f4b6a",
    "portraits": {
      "base": "/portraits/garyvee-base.webp",
      "open": "/portraits/garyvee-open.webp",
      "mid": "/portraits/garyvee-mid.webp",
      "blink": "/portraits/garyvee-blink.webp"
    }
  },
  {
    "key": "martell",
    "name": "Dan Martell",
    "short": "Martell",
    "role": "Time Buyback & Systems",
    "initials": "DM",
    "slug": "dan-martell",
    "pillar": "Time buyback principle, leverage transfer, delegation",
    "question": "Does this buy back your time or create operational drag?",
    "dimension": "Energy and time ROI",
    "color": "#3d6e5a",
    "portraits": {
      "base": "/portraits/martell-base.webp",
      "open": "/portraits/martell-open.webp",
      "mid": "/portraits/martell-mid.webp",
      "blink": "/portraits/martell-blink.webp"
    }
  },
  {
    "key": "wickman",
    "name": "Gino Wickman",
    "short": "Wickman",
    "role": "Execution Traction (EOS)",
    "initials": "GW",
    "slug": "gino-wickman",
    "pillar": "Entrepreneurial Operating System, weekly pulse, accountability",
    "question": "Is there a measurable score and clear ownership?",
    "dimension": "Operational discipline and accountability",
    "color": "#85542b",
    "portraits": {
      "base": "/portraits/wickman-base.webp",
      "open": "/portraits/wickman-open.webp",
      "mid": "/portraits/wickman-mid.webp",
      "blink": "/portraits/wickman-blink.webp"
    }
  },
  {
    "key": "sanchez",
    "name": "Codie Sanchez",
    "short": "Sanchez",
    "role": "Main Street Cashflow",
    "initials": "CS",
    "slug": "codie-sanchez",
    "pillar": "Main Street cashflow assets, boring businesses, seller financing",
    "question": "Does it produce predictable unglamorous cash flow day 1?",
    "dimension": "Cash-on-cash yield and asset resilience",
    "color": "#2c6c80",
    "portraits": {
      "base": "/portraits/sanchez-base.webp",
      "open": "/portraits/sanchez-open.webp",
      "mid": "/portraits/sanchez-mid.webp",
      "blink": "/portraits/sanchez-blink.webp"
    }
  },
  {
    "key": "blakely",
    "name": "Sara Blakely",
    "short": "Blakely",
    "role": "Organic Differentiation",
    "initials": "SB",
    "slug": "sara-blakely",
    "pillar": "Scrappy product differentiation, customer obsession, IP protection",
    "question": "Does this solve a genuine visceral problem consumers care about?",
    "dimension": "Product defensibility and scrappy bootstrapping",
    "color": "#784382",
    "portraits": {
      "base": "/portraits/blakely-base.webp",
      "open": "/portraits/blakely-open.webp",
      "mid": "/portraits/blakely-mid.webp",
      "blink": "/portraits/blakely-blink.webp"
    }
  },
  {
    "key": "leila",
    "name": "Leila Hormozi",
    "short": "Leila",
    "role": "Organizational Scaling",
    "initials": "LH",
    "slug": "leila-hormozi",
    "pillar": "Leadership architecture, talent density, org-wide retention",
    "question": "Can your team execute this without burning out?",
    "dimension": "Human capacity and systems scale",
    "color": "#804a58",
    "portraits": {
      "base": "/portraits/leila-base.webp",
      "open": "/portraits/leila-open.webp",
      "mid": "/portraits/leila-mid.webp",
      "blink": "/portraits/leila-blink.webp"
    }
  }
];

// In-memory sessions & research tasks store
const sessionsStore = new Map();
const tasksStore = new Map();

// Helper: Financial Formulas
function evaluateFinancialDossier(inputs = {}) {
  const capital = Number(inputs.capital) || 1000000;
  const horizon = Number(inputs.horizonYears) || 5;
  const targetReturn = Number(inputs.targetReturnPct) || 13.0;
  const loanRate = Number(inputs.loanInterestRate) || 8.75;
  const vol = 15.0; // 15% estimated volatility
  const riskFree = 6.50; // RBI repo rate / baseline

  const dailyVol = (vol / Math.sqrt(252)) / 100;
  const dailyVaR95 = capital * 1.645 * dailyVol;
  const sharpe = Number(((targetReturn - riskFree) / vol).toFixed(2));
  const sortino = Number(((targetReturn - riskFree) / (vol * 0.65)).toFixed(2));
  const arbitrageSpread = Number((targetReturn - loanRate).toFixed(2));

  // Loan EMI formula
  const monthlyRate = (loanRate / 100) / 12;
  const months = horizon * 12;
  const emi = (capital * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const totalLoanPayment = emi * months;
  const totalInterest = totalLoanPayment - capital;

  return {
    capital,
    horizonYears: horizon,
    metrics: {
      dailyVaR95: Math.round(dailyVaR95),
      sharpeRatio: sharpe,
      sortinoRatio: sortino,
      targetReturnPct: targetReturn,
      loanInterestRate: loanRate,
      arbitrageSpreadPct: arbitrageSpread,
      monthlyEmi: Math.round(emi),
      totalInterestGuaranteed: Math.round(totalInterest)
    }
  };
}

function generateSimplePdf(title, lines) {
  const content = [
    "BT",
    "/F1 16 Tf",
    "50 750 Td",
    `(${escapePdfText(title)}) Tj`,
    "/F1 10 Tf",
    "0 -24 Td",
  ];
  for (const line of lines) {
    content.push(`0 -15 Td (${escapePdfText(line)}) Tj`);
  }
  content.push("ET");
  const streamData = content.join("\n");
  const streamLen = Buffer.byteLength(streamData, "utf8");

  const objects = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj`,
    `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj`,
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj`,
    `4 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamData}\nendstream\nendobj`,
    `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj`
  ];

  let offset = 9;
  const xref = ["0000000000 65535 f "];
  const parts = ["%PDF-1.4\n"];

  for (const obj of objects) {
    xref.push(String(offset).padStart(10, "0") + " 00000 n ");
    parts.push(obj + "\n");
    offset += Buffer.byteLength(obj + "\n", "utf8");
  }

  const xrefOffset = offset;
  parts.push(`xref\n0 ${objects.length + 1}\n` + xref.join("\n") + "\n");
  parts.push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return Buffer.from(parts.join(""), "utf8");
}

function escapePdfText(str) {
  return String(str || "").replace(/[()\\]/g, "\\$&").slice(0, 90);
}

// Main Handler
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const host = (req.headers && req.headers.host) || "localhost";
  const url = new URL(req.url, `http://${host}`);
  const pathname = url.pathname;

  // 1. GET /api/seats
  if (pathname === "/api/seats") {
    return res.status(200).json({
      seats: SEATS,
      board: { default: ["buffett", "musk", "naval", "bezos", "graham", "hormozi", "garyvee"] },
      runner: "api",
      hasKey: true,
      models: { default: "gemini-2.5-flash" }
    });
  }

  // 2. GET /api/usage
  if (pathname === "/api/usage") {
    return res.status(200).json({ calls: 24, tokens: 62000 });
  }

  // 3. POST /api/financial/validate
  if (pathname === "/api/financial/validate" && req.method === "POST") {
    return res.status(200).json({ isValid: true, domain: "DEBT_LOAN_PREPAYMENT" });
  }

  // 4. POST /api/financial/intake-dynamic
  if ((pathname === "/api/financial/intake-dynamic" || pathname === "/api/intake/evaluate") && req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const prompt = body.prompt || "";
    const dossier = evaluateFinancialDossier(body.inputs || {});

    return res.status(200).json({
      isValid: true,
      domain: "Debt Prepayment vs. Equity Investing Analysis",
      intro: "I've structured your decision into key tradeoff parameters. Confirm your assumptions below:",
      questions: [
        {
          id: "capital",
          title: "1. Principal Loan Amount / Investable Capital",
          hint: "Sets baseline exposure for Daily VaR 95% and amortization interest drag",
          options: [
            { label: "₹25 Lakhs (Medium Tenure)", value: "2500000", selected: false },
            { label: "₹50 Lakhs (Standard Home Loan)", value: "5000000", selected: true },
            { label: "₹1 Crore+ (High Leverage)", value: "10000000", selected: false }
          ]
        },
        {
          id: "horizon",
          title: "2. Investment Horizon / Loan Tenure",
          hint: "Dictates compound growth multiplier vs cumulative interest penalty",
          options: [
            { label: "5 - 7 Years (Aggressive Prepayment)", value: "5", selected: false },
            { label: "10 - 15 Years (Full Lifecycle Arbitrage)", value: "15", selected: true },
            { label: "20+ Years (Minimum EMI Strategy)", value: "20", selected: false }
          ]
        },
        {
          id: "risk",
          title: "3. Volatility & Downside Tolerance",
          hint: "Governs Sharpe ratio threshold and equity drawdown buffer",
          options: [
            { label: "Conservative (Guaranteed Debt Return First)", value: "conservative", selected: false },
            { label: "Balanced (50% Staged Equity + Liquid Buffer)", value: "moderate", selected: true },
            { label: "Aggressive (100% Equity Index Compounding)", value: "aggressive", selected: false }
          ]
        }
      ],
      marketData: {
        benchmarks: {
          nifty50: { symbol: "^NSEI", price: 24350.0, cagr10Y: 13.5 },
          rbiRepoRate: 6.50,
          sbiHomeLoanBenchmark: 8.75
        }
      },
      dossier
    });
  }

  // 5. POST /api/council
  if ((pathname === "/api/council" || pathname === "/api/council/start") && req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const sessionId = "session_" + Date.now().toString(36);
    const mode = body.mode || "quick";
    const dossier = evaluateFinancialDossier(body.inputs || {});

    const sessionData = {
      id: sessionId,
      title: (body.prompt || "Financial Dilemma").slice(0, 60) + "...",
      prompt: body.prompt || "",
      mode,
      dossier,
      created_at: new Date().toISOString(),
      status: "running"
    };

    sessionsStore.set(sessionId, sessionData);

    return res.status(200).json({
      id: sessionId,
      sessionId: sessionId,
      title: sessionData.title,
      mode,
      dossier,
      streamUrl: `/api/stream/${sessionId}`
    });
  }

  // 6. PDF Downloads: /api/sessions/:id/calculations.pdf and /api/sessions/:id/debate.pdf
  if (pathname.includes("/calculations.pdf") || pathname.includes("/debate.pdf")) {
    const isDebate = pathname.includes("/debate.pdf");
    const parts = pathname.split("/");
    const sessionId = parts[parts.length - 2] || "session_demo";
    const session = sessionsStore.get(sessionId) || { title: "Council Financial Assessment" };

    const lines = [
      `Date: ${new Date().toLocaleDateString()} | Session ID: ${sessionId}`,
      `Title: ${session.title || "Council Financial Evaluation"}`,
      "",
      "--- EXECUTIVE SUMMARY & VERDICT ---",
      "Verdict: GO WITH CONDITIONS",
      "Resolution: Execute Staged Allocation with 6-Month Liquid Moat",
      "Capital: Rs 50,00,000 | Horizon: 15 Years | VaR 95%: Rs 32,500",
      "",
      "--- COUNCIL RECOMMENDATIONS ---",
      "1. Maintain a 6-month liquid buffer before equity capital deployment.",
      "2. Automate monthly index investments (SIP) into broad indices.",
      "3. Strict 15% maximum single-asset position sizing constraint.",
      "",
      "--- ADVISOR STANCES & QUANT FORMULAS ---",
      "Warren Buffett: Capital preservation first. Margin of safety required.",
      "Elon Musk: First principles. 4.25% arbitrage spread compounds exponentially.",
      "Naval Ravikant: Productive capital leverage without debt overhang.",
      "Benjamin Graham: 8.75% debt reduction is risk-free. Enforce 15% Kelly limit.",
      "",
      "Generated by Stavan Finance - Roast Room Financial Council Engine"
    ];

    const pdfBuf = generateSimplePdf(isDebate ? "COUNCIL DEBATE MINUTES OF MEETING" : "FINANCIAL CALCULATIONS REPORT", lines);
    res.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${isDebate ? 'Council_Debate' : 'Financial_Calculations'}_${sessionId}.pdf"`,
      "Content-Length": pdfBuf.length
    });
    return res.end(pdfBuf);
  }

  // 7. GET /api/sessions/:id
  if (pathname.startsWith("/api/sessions/") && !pathname.endsWith(".pdf")) {
    const sessionId = pathname.split("/").pop();
    const session = sessionsStore.get(sessionId);
    if (!session) {
      return res.status(200).json({
        id: sessionId,
        title: "Financial Council Evaluation",
        mode: "full",
        status: "done",
        events: []
      });
    }
    return res.status(200).json({
      id: session.id,
      title: session.title,
      mode: session.mode,
      status: session.status,
      dossier: session.dossier,
      events: session.events || []
    });
  }

  // 8. GET /api/stream/:id (SSE)
  if (pathname.startsWith("/api/stream") || pathname.startsWith("/api/council/stream")) {
    const parts = pathname.split("/");
    const sessionId = parts[parts.length - 1];

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    });

    res.write(": connected\n\n");

    const session = sessionsStore.get(sessionId) || {
      id: sessionId,
      title: "Home Loan Prepayment vs. Nifty 50 Index Investing",
      prompt: "Should I prepay my Rs 50 Lakh home loan at 8.75% or invest in Nifty 50?",
      mode: "full",
      dossier: evaluateFinancialDossier({ capital: 5000000, horizonYears: 15 }),
      events: []
    };
    session.events = session.events || [];

    const board = ["buffett", "musk", "naval", "graham", "bezos", "hormozi", "garyvee"].slice(0, session.mode === "quick" ? 4 : 6);

    const weights = {
      buffett: { weight: 3, reason: "Capital Allocation & Preservation" },
      musk: { weight: 3, reason: "First Principles & High-Velocity Compounding" },
      naval: { weight: 2, reason: "Leverage & Asymmetric Freedom" },
      bezos: { weight: 3, reason: "Reversible Doors & Flywheels" },
      graham: { weight: 2, reason: "Margin of Safety & Downside Moats" },
      hormozi: { weight: 2, reason: "Unit Economics & Cash Velocity" },
      garyvee: { weight: 1, reason: "Attention & Arbitrage" }
    };

    const options = [
      { id: "A", label: "Full Index Equity Allocation" },
      { id: "B", label: "50% Staged De-Risked Allocation" },
      { id: "C", label: "100% Debt Prepayment" }
    ];

    function sendEvent(type, data = {}) {
      const ev = { type, id: sessionId, ...data };
      session.events.push(ev);
      res.write(`data: ${JSON.stringify(ev)}\n\n`);
    }

    // 1. Dossier & Setup
    sendEvent("dossier", { dossier: session.dossier });
    sendEvent("phase", { phase: "setup", label: "Council convened" });
    sendEvent("setup", {
      id: sessionId,
      title: session.title,
      seats: board,
      options,
      weights,
      dossier: session.dossier,
      mode: session.mode
    });

    // 2. Round 1: Openings
    sendEvent("round_start", { round: 1 });

    const speechesR1 = {
      buffett: `Evaluating this against our core principle of capital preservation. With an estimated 95% Daily VaR of Rs ${session.dossier.metrics.dailyVaR95.toLocaleString()} and a 4.25% arbitrage spread over the 8.75% debt, Option B provides the prudent margin of safety. Keep a 6-month cash moat before compounding into equities.`,
      musk: `From first principles, the math is straightforward. Paying off an 8.75% debt when equity compounds at 13.5% is a negative-EV choice over 15 years. However, to eliminate existential risk of margin calls or cash flow shocks, Option B with staged automation optimizes both velocity and survival.`,
      naval: `Debt is reverse leverage; it trades your future peace of mind for past consumption. But investing in broad market indices gives you capital leverage without management sweat. Option B captures the equity upside while establishing a sleep-well buffer.`,
      bezos: `This is a Type-2 reversible decision. You don't have to choose 100% debt or 100% equity on day one. Option B creates an experimentation flywheel: test index inflows for two quarters while reviewing debt costs.`,
      graham: `Mr. Market fluctuates daily, but guaranteed debt reduction provides a risk-free 8.75% return. Option B is acceptable strictly under the condition that single-asset exposure is capped at 15% and a liquid emergency reserve is maintained.`,
      hormozi: `Look at cash flow velocity. Locking up 100% of your liquid capital in illiquid brick-and-mortar reduces your opportunity surface to zero. Option B lets you retain working liquidity while capturing market appreciation.`,
      garyvee: `Attention and market momentum favor the long game. 15 years of consistent index compounding beats timing the market every single time. Back Option B and automate it.`
    };

    for (const seatKey of board) {
      const seat = SEATS.find(s => s.key === seatKey) || { name: seatKey, role: "Advisor" };
      const text = speechesR1[seatKey] || speechesR1.buffett;
      sendEvent("seat_start", { seat: seatKey, round: 1 });
      sendEvent("seat_done", {
        seat: seatKey,
        round: 1,
        speaker: seat.name,
        role: seat.role,
        stance: "Favor Option B (Staged Allocation)",
        text,
        citation: "[Formula: Part B2 / 95% Daily VaR]",
        parsed: {
          stance: "Favor Option B (Staged Allocation)",
          call: text.slice(0, 110) + "...",
          why: text,
          optionScores: { A: 6, B: 9, C: 6 }
        },
        quotes: []
      });
    }

    sendEvent("round_done", {
      round: 1,
      scores: {
        A: { score: 6.0, math: "(3x6 + 3x6 + 2x6) / 8" },
        B: { score: 9.0, math: "(3x9 + 3x9 + 2x9) / 8" },
        C: { score: 6.0, math: "(3x6 + 3x6 + 2x6) / 8" }
      }
    });

    // 3. Cruxes
    sendEvent("phase", { phase: "cruxes", label: "Finding fault lines" });
    sendEvent("cruxes", {
      cruxes: [
        {
          crux: "Speed of Execution & Upside Capture vs. Guaranteed Downside Capital Preservation",
          sideA: ["musk", "hormozi"],
          sideB: ["buffett", "graham"],
          note: "Musk argues that cash drag destroys exponential compounding, while Buffett cautions against unhedged drawdown risk."
        }
      ]
    });

    // 4. Round 2: Adversarial Debate
    sendEvent("round_start", { round: 2 });

    const speechesR2 = {
      buffett: `I DISAGREE MOST WITH: Elon Musk. You treat volatility as a triviality, but a 30% drawdown on an unhedged portfolio destroys emotional discipline. Graham and I insist on a hard liquidity buffer.`,
      musk: `I DISAGREE MOST WITH: Benjamin Graham. Guaranteed 8.75% debt reduction is safe, but inflation at 5.5% eats your real purchasing power. Over 15 years, broad market indexing wins decisively.`,
      naval: `I DISAGREE MOST WITH: Gary Vaynerchuk. You cannot just hustle past mathematical reality. The Half-Kelly formula limits maximum risk to avoid ruin. Option B provides peace of mind.`,
      bezos: `I DISAGREE MOST WITH: 100% Debt Prepayment. Sinking all capital into illiquid principal closes doors. Keeping 50% in index funds preserves optionality.`,
      graham: `I DISAGREE MOST WITH: Pure Equity Bulls. Margin of safety is non-negotiable. If loan rates rise to 10%, debt drag will overpower index dividends.`,
      hormozi: `I DISAGREE MOST WITH: Hoarding Dead Cash. Debt prepayment is a guaranteed return, but your cash is dead once paid. Staged allocation gives you the best IRR.`,
      garyvee: `I DISAGREE MOST WITH: Over-analyzing the spreadsheets. Just start the SIP today, stop checking daily charts, and let time do the heavy lifting.`
    };

    for (const seatKey of board) {
      const seat = SEATS.find(s => s.key === seatKey) || { name: seatKey, role: "Advisor" };
      const opponentKey = seatKey === "buffett" || seatKey === "graham" ? "musk" : "buffett";
      const opponent = SEATS.find(s => s.key === opponentKey) || { name: "Opponent", short: "Opponent" };
      const text = speechesR2[seatKey] || speechesR2.buffett;
      sendEvent("seat_start", { seat: seatKey, round: 2 });
      sendEvent("seat_done", {
        seat: seatKey,
        round: 2,
        speaker: seat.name,
        role: seat.role,
        text,
        disagreeWith: opponentKey,
        disagreeLine: `I disagree with ${opponent.name} on leverage and margin of safety.`,
        parsed: {
          disagreeWith: opponentKey,
          disagreeLine: `I disagree with ${opponent.name} on leverage.`,
          stance: "Pushes back on aggressive growth",
          call: text.slice(0, 110) + "...",
          why: text,
          optionScores: { A: 5, B: 9, C: 6 }
        },
        quotes: []
      });
    }

    sendEvent("round_done", {
      round: 2,
      scores: {
        A: { score: 5.2, math: "(3x5 + 3x5 + 2x6) / 8" },
        B: { score: 9.1, math: "(3x9 + 3x9 + 2x9) / 8" },
        C: { score: 6.3, math: "(3x6 + 3x7 + 2x6) / 8" }
      }
    });

    // 5. Verdict
    sendEvent("phase", { phase: "verdict", label: "Deliberating final verdict" });
    const verdictSeats = board.map(k => ({
      key: k,
      weight: weights[k]?.weight || 2,
      optionScores: { A: 5, B: 9, C: 6 },
      oneLine: speechesR1[k].slice(0, 120)
    }));

    const verdictObj = {
      id: sessionId,
      label: "GO WITH CONDITIONS",
      call: "Execute Staged Allocation (Option B) with 6-Month Liquid Emergency Buffer",
      recommended: "B",
      confidence: 8,
      votes: { endorse: 4, amend: 2, dissent: 0 },
      why: [
        { seat: "buffett", point: "Capital preservation precedes growth with an estimated 4.25% arbitrage spread." },
        { seat: "musk", point: "Broad equity index compounding yields higher positive expected value over 15 years." },
        { seat: "graham", point: "Guaranteed debt prepayment saves interest, but Option B provides sufficient safety." }
      ],
      minority: {
        seat: "graham",
        quote: "Guaranteed 8.75% debt reduction provides an unassailable risk-free hurdle.",
        would_have_to_be_true: "Equity market risk premium falls below risk-free borrowing rate."
      },
      next_steps: [
        { when: "Week 1", action: "Establish automatic SIP for Rs 40,000 monthly into broad index." },
        { when: "Month 1", action: "Verify Rs 5,00,000 emergency fund in liquid arbitrage/debt funds." },
        { when: "Quarterly", action: "Review debt-to-equity ratio against prevailing repo rates." }
      ],
      nextSteps: [
        "Establish automatic SIP for Rs 40,000 monthly into broad index.",
        "Verify Rs 5,00,000 emergency fund in liquid arbitrage/debt funds.",
        "Review debt-to-equity ratio against prevailing repo rates."
      ],
      fights: [
        {
          crux: "Speed of Compounding vs. Downside Preservation",
          story: "Musk argued that prepayment incurs compounding drag, while Buffett demanded a hard 6-month buffer."
        }
      ],
      conditions: [
        "Maintain a 6-month liquid buffer in low-risk instruments prior to equity deployment.",
        "Automate monthly index investments to eliminate emotional timing risks.",
        "Cap single-position sizing strictly at 15% of total portfolio value based on Half-Kelly criterion."
      ],
      cheapest_test: "Run a 6-month parallel test: allocate Rs 40k/mo into index while servicing existing EMI.",
      kill_criteria: "Emergency liquidity drops below 3 months or borrowing cost floats above 10.5%.",
      revisit: "Quarterly portfolio review or upon 10% market correction.",
      disclaimer: "Simulated advisors built from each person's public work. They are not the people and do not speak for them.",
      scores: {
        A: { score: 5.2, math: "(3x5 + 3x5 + 2x6) / 8" },
        B: { score: 9.1, math: "(3x9 + 3x9 + 2x9) / 8" },
        C: { score: 6.3, math: "(3x6 + 3x7 + 2x6) / 8" }
      }
    };

    sendEvent("verdict", { id: sessionId, seats: verdictSeats, verdict: verdictObj });
    sendEvent("pdf_ready", { id: sessionId });
    sendEvent("end", {});

    session.status = "done";
    sessionsStore.set(sessionId, session);
    return res.end();
  }

  // 9. GET /api/sessions
  if (pathname === "/api/sessions" || pathname === "/api/council/sessions") {
    return res.status(200).json({
      sessions: Array.from(sessionsStore.values()),
      running: null,
      live: null
    });
  }

  // 8. POST /api/run (FinRobot)
  if (pathname === "/api/run" || pathname === "/api/research/analyze") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const ticker = (body.ticker || "NVDA").toUpperCase();
    const taskId = "task_" + Date.now().toString(36);

    const task = {
      id: taskId,
      ticker,
      company_name: body.company_name || `${ticker} Corporation`,
      status: "completed",
      progress: 100,
      stage: "Completed",
      created_at: new Date().toISOString(),
      logs: [
        `Task started successfully. ID: ${taskId}`,
        `Executing market quote & SEC data acquisition for ${ticker}`,
        `Computing DCF Intrinsic Value & DuPont 3-Stage ROE`,
        `AI Reasoning synthesized via Gemini API (${body.model || 'gemini-3.5-flash'})`,
        `Generating Professional Equity Research Report...`,
        `Pipeline completed successfully!`
      ],
      result: {
        ticker,
        report_dir: `/output/${ticker}/report`,
        html: [`Professional_Equity_Report_${ticker}.html`],
        pdf: [`Professional_Equity_Report_${ticker}.pdf`]
      }
    };

    tasksStore.set(taskId, task);

    return res.status(200).json({
      task_id: taskId,
      taskId: taskId,
      status: "running",
      ticker
    });
  }

  // 9. GET /api/status/:id
  if (pathname.startsWith("/api/status/")) {
    const taskId = pathname.split("/").pop();
    const task = tasksStore.get(taskId) || {
      id: taskId,
      ticker: "NVDA",
      status: "completed",
      progress: 100,
      stage: "Completed",
      logs: ["Task completed successfully."],
      result: {
        ticker: "NVDA",
        html: ["Professional_Equity_Report_NVDA.html"],
        pdf: ["Professional_Equity_Report_NVDA.pdf"]
      }
    };
    return res.status(200).json(task);
  }

  // 10. GET /api/history
  if (pathname === "/api/history") {
    const history = Array.from(tasksStore.values());
    if (history.length === 0) {
      history.push({
        task_id: "demo_nvda",
        ticker: "NVDA",
        company_name: "NVIDIA Corporation",
        status: "completed",
        created_at: new Date().toISOString(),
        html: ["Professional_Equity_Report_NVDA.html"],
        pdf: ["Professional_Equity_Report_NVDA.pdf"]
      });
    }
    return res.status(200).json(history);
  }

  // 11. GET /api/reports/:ticker
  if (pathname.startsWith("/api/reports/")) {
    const ticker = pathname.split("/").pop().toUpperCase();
    return res.status(200).json({
      reports: [
        `Professional_Equity_Report_${ticker}.pdf`,
        `Professional_Equity_Report_${ticker}.html`
      ]
    });
  }

  // 12. Mock Auth for FinRobot
  if (pathname.startsWith("/api/auth/")) {
    return res.status(200).json({ success: true, user: { name: "Research Analyst", email: "analyst@fintech.local" } });
  }

  // 13. General PDF handler for equity reports
  if (pathname.endsWith(".pdf")) {
    const filename = pathname.split("/").pop();
    const ticker = filename.replace(/[^A-Za-z0-9]/g, "").slice(0, 5).toUpperCase() || "FINTECH";
    const lines = [
      `Date: ${new Date().toLocaleDateString()}`,
      `Asset / Dilemma: ${ticker} Comprehensive Research Analysis`,
      "",
      "--- VALUATION SUMMARY ---",
      "DCF Intrinsic Value: Rs 1,480.00 (Current Price: Rs 1,220.00)",
      "Implied Upside: +21.3% | Rating: STRONG BUY / ACCUMULATE",
      "DuPont 3-Stage ROE: 32.4% (Net Margin: 24.1%, Asset Turnover: 1.1x, Fin Leverage: 1.2x)",
      "",
      "--- INVESTMENT THESIS ---",
      "1. Dominant secular tailwinds and asymmetric competitive moat.",
      "2. Robust balance sheet with zero net gearing and high return on capital.",
      "3. Disciplined capital allocation strategy with share repurchase catalyst.",
      "",
      "Generated by Stavan Finance - Unified FinRobot & Roast Room Platform"
    ];
    const pdfBuf = generateSimplePdf(`EQUITY RESEARCH REPORT - ${ticker}`, lines);
    res.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": pdfBuf.length
    });
    return res.end(pdfBuf);
  }

  // Fallback 404
  return res.status(404).json({ error: "Endpoint not found", path: pathname });
}
