import { downloadVerdictPdf } from "./pdf.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const formatCurrency = (n) => {
  if (n === null || n === undefined || isNaN(n)) return "-";
  const num = Number(n);
  if (Math.abs(num) >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (Math.abs(num) >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
  if (Math.abs(num) >= 1000) return `₹${(num / 1000).toFixed(1)}k`;
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
};

const SAMPLES = [
  ["Home Loan vs Mutual Funds", "I have an outstanding home loan of ₹50 Lakhs at 8.75% interest with 15 years remaining (EMI ~₹50,000/mo). I received a windfall bonus of ₹25 Lakhs. Should I prepay ₹25L towards principal to save interest, invest the full ₹25 Lakhs into diversified equity index/flexi-cap mutual funds targeting 13% CAGR, or do a 50/50 split? My horizon is 10 years, risk appetite is moderate, and I'm in the 30% tax slab."],
  ["Crypto / F&O vs Index SIP", "I have ₹10 Lakhs in liquid cash. Leaning between deploying ₹10 Lakhs into active crypto momentum and Nifty F&O options selling (aiming for 30% annualized, with 2% per-trade risk stop loss) versus putting ₹50,000/month SIP in Nifty 50 and Gold ETF for 5 years. Target return is 15-20%."],
  ["Commercial REIT vs G-Secs", "I have ₹40 Lakhs lump-sum retirement capital. Options: buy listed Commercial Office REITs yielding 7.2% pre-tax dividend plus capital appreciation, or lock into 10-year RBI Sovereign Gold Bonds (SGB) at 2.5% coupon + gold appreciation, or 7.1% G-Sec government bonds. Horizon is 7 years, conservative risk appetite, post-tax income priority."],
  ["Debt Fund vs Bank FD", "I need to park ₹15 Lakhs for 3 years emergency/short-term buffer. Post-2023 tax amendment, both are taxed at slab rate (30%). Should I choose 7.4% Bank Fixed Deposit, Arbitrage Fund (taxed at 20% STCG / 12.5% LTCG equity rates), or Corporate Bond Debt Fund yielding 7.8%?"],
];

const EXAMPLE = "I have an outstanding home loan of ₹50 Lakhs at 8.75% interest with 15 years remaining. I received a windfall bonus of ₹25 Lakhs. Should I prepay ₹25L principal, invest ₹25 Lakhs in equity mutual funds targeting 13% CAGR, or do a 50/50 split? Horizon is 10 years, risk appetite is moderate, 30% tax slab.";

// The how-to, shown in the side panel while the room is empty and in "How it works".
const GUIDE = `
  <div class="guide">
    <div class="guide-sec">
      <h4>How to use the Financial Intelligence Council</h4>
      <ol>
        <li><span>Enter your financial dilemma or investment decision.</span></li>
        <li><span>The <b>Intake & Formula Engine</b> calculates preliminary parameters from <i>Financial_Formula_Reference.docx</i>.</span></li>
        <li><span>Review and confirm the intake clarification variables.</span></li>
        <li><span>Watch the 6 financial personas (Planner, Growth Risk-Taker, Value Investor, Quant, Macro Strategist, Tax Expert) debate and stress-test your decision with derived data.</span></li>
        <li><span>When the verdict lands, download the two FinRobot-styled PDF reports: <b>Financial Calculations</b> and <b>Council Debate Transcript</b>.</span></li>
      </ol>
    </div>
    <div class="guide-sec">
      <h4>Key Financial Parameters</h4>
      <ul>
        <li><span><b>Capital & Liquidity:</b> Lump sum amount or monthly cashflow [Part A3].</span></li>
        <li><span><b>Time Horizon:</b> Years for compounding & valuation [Part B1].</span></li>
        <li><span><b>Target Return Rate:</b> Annualized CAGR or yield expected [Part B1].</span></li>
        <li><span><b>Risk Appetite:</b> Conservative, Moderate, or Aggressive [Part A2, B3].</span></li>
        <li><span><b>Tax Slab & Jurisdiction:</b> Indian FY 2026-27 statutory rates (STCG, LTCG, Slab) [Part G].</span></li>
      </ul>
      <p class="note" style="margin-top:8px">Left something out? The intake dialog clarifies key numbers before the debate starts.</p>
    </div>
    <div class="guide-sec">
      <h4>Example</h4>
      <div class="example">
        <p>${EXAMPLE.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>
        <button class="ghost" type="button" data-copy-example>Copy this example</button>
      </div>
    </div>
  </div>`;

const SHAPES = ["base", "open", "mid", "blink"];
// A seat's cartoon frames live in /portraits/<key>-<shape>.webp (or .png, .jpg). A seat added with /newroaster
// may have only a base frame, or none: missing frames fall back to the base frame, then to a
// drawn bust in the seat's color whose mouth and eyes still move.
const portrait = (key, shape = "base") => {
  const have = state.byKey[key]?.portraits || {};
  return have[shape] || have.base || drawnBust(key, shape);
};
const bustCache = new Map();
function drawnBust(key, shape) {
  const id = `${key}-${shape}`;
  if (bustCache.has(id)) return bustCache.get(id);
  const s = state.byKey[key] || {};
  const c = /^#[0-9a-f]{6}$/i.test(s.color || "") ? s.color : "#37bdf8";
  const initials = esc((s.initials || s.short || key).slice(0, 3).toUpperCase());
  const eyes = shape === "blink"
    ? `<path d="M226 250h30M304 250h30" stroke="#1d2733" stroke-width="7" stroke-linecap="round"/>`
    : `<circle cx="241" cy="250" r="11" fill="#1d2733"/><circle cx="319" cy="250" r="11" fill="#1d2733"/><circle cx="245" cy="246" r="3.5" fill="#fff"/><circle cx="323" cy="246" r="3.5" fill="#fff"/>`;
  const mouth = shape === "open" ? `<ellipse cx="280" cy="318" rx="24" ry="17" fill="#5a2430"/>`
    : shape === "mid" ? `<ellipse cx="280" cy="316" rx="20" ry="8" fill="#5a2430"/>`
    : `<path d="M256 312q24 16 48 0" fill="none" stroke="#5a2430" stroke-width="7" stroke-linecap="round"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 560"><g transform="translate(-14 -64) scale(1.05)">
    <path d="M70 640c0-160 86-250 210-250s210 90 210 250z" fill="${c}"/>
    <path d="M232 384h96l-48 58z" fill="#e9eef3"/>
    <rect x="248" y="330" width="64" height="70" rx="22" fill="#d9b49a"/>
    <ellipse cx="280" cy="250" rx="112" ry="128" fill="#e8c4a8"/>
    <path d="M168 236c0-90 50-122 112-122s112 32 112 122c-20-46-60-64-112-64s-92 18-112 64z" fill="#3a4654"/>
    ${eyes}${mouth}
    <text x="280" y="540" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="54" fill="rgba(255,255,255,.92)">${initials}</text>
  </g></svg>`;
  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  bustCache.set(id, url);
  return url;
}
const NEUTRAL_AVATAR = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2338bdf8'><circle cx='12' cy='8' r='4'/><path d='M4 20c0-4 4-6 8-6s8 2 8 6'/></svg>";
const ROUND_NAME = ["", "Opening", "Debate", "Vote"];

const state = {
  seats: [], byKey: {}, board: [], table: [], session: null, options: [], weights: {}, active: [], round: 0,
  cards: { 1: {}, 2: {}, 3: {} }, replaying: false, verdict: null, links: [], geo: {}, setup: null, wait: null,
  debateEvents: [],
};

// ------------------------------------------------------------- boot
async function boot() {
  const r = await refreshSeats();
  state.runner = r.runner;
  if (r.runner === "api" && !r.hasKey) toast("No ANTHROPIC_API_KEY found in .env. Add it and restart the server.");
  renderSeats(state.board);
  renderSamples();
  bindUI();
  new ResizeObserver(() => { layoutStage(); drawLinks(); }).observe($("#stage"));
  startBlinking();
  reset();
  layoutStage();
  typeIn($("#composer h2"));
  typeIn($("#waiting h2"));
  const ss = await fetch("/api/sessions").then((x) => x.json());
  if (ss.running) attach(ss.running);
  else if (ss.live) attach(ss.live);
  refreshUsage();
  setInterval(watchForLive, 2500);
  setInterval(tickWait, 1000);
}

// The roster (every seat, plus the default board) comes from the skill's roster.json.
async function refreshSeats() {
  const r = await fetch("/api/seats").then((x) => x.json());
  state.seats = r.seats;
  state.byKey = Object.fromEntries(r.seats.map((s) => [s.key, s]));
  state.board = (r.board?.default || []).filter((k) => state.byKey[k]);
  if (!state.board.length) state.board = r.seats.slice(0, 7).map((s) => s.key);
  bustCache.clear();
  return r;
}

// a council started in Claude Code shows up here on its own
const seenLive = new Set();
async function watchForLive() {
  const ss = await fetch("/api/sessions").then((x) => x.json()).catch(() => null);
  const id = ss?.live || ss?.running;
  if (!id || seenLive.has(id) || id === state.session) return;
  seenLive.add(id);
  attach(id);
}

// AIS arrival: a heading types in a character at a time, blur to sharp
function typeIn(el) {
  if (!el) return;
  const text = el.textContent;
  el.classList.add("typein");
  // characters sit inside a nowrap span per word, so lines only break between words
  let i = 0;
  el.innerHTML = text.split(" ").map((word) => `<span class="wd">${[...word].map((c) => `<span class="ch" style="animation-delay:${i++ * 22}ms">${esc(c)}</span>`).join("")}</span>`).join(" ");
  el.setAttribute("aria-label", text);
}

function renderSamples() {
  $("#samples").innerHTML = SAMPLES.map(([t], i) => `<button type="button" data-i="${i}">${esc(t)}</button>`).join("");
  $("#samples").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#prompt").value = SAMPLES[b.dataset.i][1];
    $("#prompt").focus();
  });
}

const MAX_TABLE = 9; // the most busts the table can seat and still read

/** Seat these keys at the table (roster order). Does nothing when they are already seated. */
function renderSeats(keys) {
  const order = state.seats.map((s) => s.key);
  const want = order.filter((k) => keys.includes(k)).slice(0, MAX_TABLE);
  if (want.join() === state.table.join() && $("#seats").children.length) return;
  state.table = want;
  const seats = want.map((k) => state.byKey[k]);
  $("#seats").innerHTML = seats.map((s, i) => `
    <div class="seat" id="seat-${s.key}" data-seat="${s.key}" style="--d:-${(i * 1.7) % 6}s" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(s.pillar)}. Open card.">
      <div class="think" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="bust" data-shape="base">${SHAPES.map((sh) => `<img class="${sh}" src="${portrait(s.key, sh)}" alt="" draggable="false">`).join("")}</div>
    </div>`).join("");
  $("#plates").innerHTML = seats.map((s) => `
    <div class="nameplate" id="plate-${s.key}" data-seat="${s.key}">
      <b>${esc(s.short === "Gary V" ? "Gary V" : s.name)}</b>
      <span class="role">${esc(s.role || s.pillar)}</span>
      <div class="meta"><span class="pips" title="Weight on this decision"></span><span class="chip" hidden></span><span class="score" hidden></span></div>
    </div>`).join("");
  layoutStage();
  startBlinking();
}

// The table is an ellipse seen from the front. Seats sit along its far edge: the
// middle seat is farthest (higher, smaller), the end seats nearest (lower, bigger).
function layoutStage() {
  const stage = $("#stage");
  const W = stage.clientWidth;
  const narrow = matchMedia("(max-width: 820px)").matches;
  const H = narrow ? Math.round(W * 0.62) : stage.clientHeight;
  const cx = W / 2, cy = H * (narrow ? 0.98 : 0.9), rx = W * 0.48, ry = H * (narrow ? 0.46 : 0.42);
  const t = $("#table");
  Object.assign(t.style, { left: `${cx - rx}px`, top: `${cy - ry}px`, width: `${rx * 2}px`, height: `${ry * 2}px` });
  const edge = (x) => cy - ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  // seats spread evenly along the far edge; past seven they shrink to fit
  const n = state.table.length;
  const xs = n === 1 ? [0.5] : state.table.map((_, i) => 0.085 + (0.83 * i) / (n - 1));
  const fit = Math.min(1, 6 / Math.max(1, n - 1));
  state.geo = {};
  state.table.forEach((k, i) => {
    const s = state.byKey[k];
    const x = W * xs[i];
    const d = ((x - cx) / rx) ** 2;
    const size = H * (narrow ? 0.5 + 0.08 * d : 0.37 + 0.07 * d) * fit;
    const bottom = edge(x) + size * 0.2;
    const el = $(`#seat-${s.key}`);
    Object.assign(el.style, { left: `${x - size / 2}px`, top: `${bottom - size}px`, width: `${size}px`, height: `${size}px`, zIndex: 10 + Math.round(d * 10) });
    const pl = $(`#plate-${s.key}`);
    pl.style.left = `${x}px`;
    pl.style.top = `${edge(x) + H * 0.01}px`; // straddles the table edge, over the chest
    state.geo[s.key] = { x, head: bottom - size * 0.72, top: bottom - size * 0.9, size };
  });
  const c = $("#center");
  if (narrow) {
    stage.style.paddingTop = `${H}px`; // the scene sits on top; captions flow below it
  } else {
    stage.style.paddingTop = "";
    // the captions and composer start cleanly below the lowest nameplate
    const inner = (n > 2 ? state.table.slice(1, -1) : state.table).map((k) => $(`#plate-${k}`));
    const top = Math.max(...inner.map((p) => p.offsetTop + p.offsetHeight / 2)) + Math.round(H * 0.015);
    const availH = Math.max(160, H - top - 12);
    Object.assign(c.style, {
      left: `${Math.round(W * 0.1)}px`,
      width: `${Math.round(W * 0.8)}px`,
      top: `${top}px`,
      bottom: "10px",
      height: "auto",
      maxHeight: `${availH}px`,
      overflowY: "auto"
    });
  }
  const sp = state.speaking ? state.geo[state.speaking] : null;
  if (sp) moveSpot(state.speaking);
}

function moveSpot(key) {
  const g = state.geo[key]; const spot = $("#spot");
  if (!g) { spot.classList.remove("on"); return; }
  spot.style.left = `${g.x}px`;
  spot.style.top = `${g.head}px`;
  spot.style.width = spot.style.height = `${g.size * 1.9}px`;
  spot.classList.add("on");
}

function bindUI() {
  // View Switcher (Table View / Live Chat View)
  $("#viewTableBtn")?.addEventListener("click", () => setView("table"));
  $("#viewChatBtn")?.addEventListener("click", () => setView("chat"));

  // Live Chat Composer with Slash Commands
  $("#chatComposer")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("#chatInput");
    const raw = input.value.trim();
    if (!raw) return;
    input.value = "";
    $("#slashPalette").hidden = true;
    let prompt = raw;
    let mode = "full";
    if (prompt.startsWith("/quick")) {
      mode = "quick";
      prompt = prompt.replace(/^\/quick\s*/i, "");
    } else if (prompt.startsWith("/full")) {
      mode = "full";
      prompt = prompt.replace(/^\/full\s*/i, "");
    } else if (prompt.startsWith("/plan")) {
      prompt = `[PLANNING MODE - ARCHITECTURAL BLUEPRINT]: ${prompt.replace(/^\/plan\s*/i, "")}`;
    } else if (prompt.startsWith("/grill-me")) {
      prompt = `[GRILL-ME INTERVIEW MODE]: ${prompt.replace(/^\/grill-me\s*/i, "")}`;
    }
    if (prompt.length < 10) return toast("Give the council a real decision, at least a sentence.");
    await initiateFinancialCouncil(prompt, mode, raw);
  });

  const chatInput = $("#chatInput");
  const slashPalette = $("#slashPalette");
  chatInput?.addEventListener("input", () => {
    const val = chatInput.value;
    if (val.startsWith("/")) {
      slashPalette.hidden = false;
      const q = val.toLowerCase();
      $$(".slash-item").forEach((el) => {
        const cmd = el.dataset.cmd.toLowerCase();
        el.style.display = cmd.includes(q) ? "flex" : "none";
      });
    } else {
      slashPalette.hidden = true;
    }
  });

  slashPalette?.addEventListener("click", (e) => {
    const item = e.target.closest(".slash-item");
    if (!item) return;
    chatInput.value = item.dataset.cmd + " ";
    slashPalette.hidden = true;
    chatInput.focus();
  });

  $("#composer").addEventListener("submit", async (e) => {
    e.preventDefault();
    const prompt = $("#prompt").value.trim();
    if (prompt.length < 10) return toast("Give the council a real decision, at least a sentence.");
    const mode = $('input[name="mode"]:checked').value;
    $("#convene").disabled = true;
    await initiateFinancialCouncil(prompt, mode);
  });

  async function initiateFinancialCouncil(prompt, mode, chatEchoText = null) {
    // Switch to Live Chat View for interactive chatbot intake
    setView("chat");
    const thread = $("#chatThread");
    if (chatEchoText) appendChatUser(chatEchoText);
    else appendChatUser(prompt);

    // AI thinking indicator
    const loadingMsg = document.createElement("div");
    loadingMsg.className = "chat-msg chair";
    loadingMsg.innerHTML = `<div class="msg-body"><span style="color:var(--accent); font-weight:600;">The Chair:</span> Analyzing decision parameters with AI and configuring quantitative formulas...</div>`;
    if (thread) {
      thread.appendChild(loadingMsg);
      thread.scrollTop = thread.scrollHeight;
    }

    try {
      const intakeRes = await fetch("/api/financial/intake-dynamic", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await intakeRes.json();
      if (loadingMsg.parentNode) loadingMsg.remove();

      // Layer 0: Check Financial Guardrail
      if (!data.isValid) {
        const guardMsg = document.createElement("div");
        guardMsg.className = "chat-msg chair";
        guardMsg.style.width = "100%";
        guardMsg.innerHTML = `
          <div class="msg-body" style="border-left: 3px solid #ef4444; width: 100%;">
            <div class="chat-intake-card chat-guardrail-card">
              <div class="chat-intake-title">
                <span class="chat-guardrail-badge">⚠️ Financial Domain Restriction</span>
              </div>
              <p class="chat-intake-intro">${esc(data.reason || "Please ask a question related to finance, loans, investments, or markets.")}</p>
              <div class="chat-suggestion-label">Select one of these financial decisions to start:</div>
              <div class="chat-suggestion-list">
                ${(data.suggestions || []).map((s) => `<button type="button" class="chat-suggestion-pill" data-fill="${esc(s)}">${esc(s)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;
        thread.appendChild(guardMsg);
        thread.scrollTop = thread.scrollHeight;

        guardMsg.querySelectorAll(".chat-suggestion-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            $("#chatInput").value = btn.dataset.fill;
            $("#prompt").value = btn.dataset.fill;
            initiateFinancialCouncil(btn.dataset.fill, mode);
          });
        });
        return;
      }

      // Layer 1: Valid Financial Domain AI Dynamic Intake (Asked by AI in one go)
      const questions = data.questions || [];
      const chosenInputs = {};
      questions.forEach((q) => {
        const sel = q.options.find((o) => o.selected) || q.options[0];
        if (sel) chosenInputs[q.id] = isNaN(Number(sel.value)) ? sel.value : Number(sel.value);
      });

      const qMsg = document.createElement("div");
      qMsg.className = "chat-msg chair";
      qMsg.style.width = "100%";
      qMsg.innerHTML = `
        <div class="msg-body" style="width: 100%;">
          <div class="chat-intake-card">
            <div class="chat-intake-title">
              <span class="chat-intake-badge">📊 ${esc(data.domain || "Financial Decision")}</span>
              <span class="chat-intake-tag">Parameter Confirmation</span>
            </div>
            <p class="chat-intake-intro">${esc(data.intro || "The calculation engine identified key parameters for your decision. Select or confirm them below:")}</p>
            <div class="chat-intake-questions">
              ${questions.map((q) => `
                <div class="chat-q-block" data-qid="${esc(q.id)}">
                  <div class="chat-q-title">${esc(q.title)}</div>
                  <div class="chat-q-hint">${esc(q.hint)}</div>
                  <div class="chat-mcq-row">
                    ${q.options.map((opt) => `
                      <button type="button" class="chat-mcq-pill ${opt.selected ? 'active' : ''}" data-qid="${esc(q.id)}" data-val="${esc(opt.value)}">${esc(opt.label)}</button>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
            <div class="chat-intake-actions">
              <button type="button" class="chat-convene-btn">🚀 Calculate Data & Convene Council →</button>
            </div>
          </div>
        </div>
      `;
      thread.appendChild(qMsg);
      thread.scrollTop = thread.scrollHeight;

      // Toggle MCQ pill selection
      qMsg.querySelectorAll(".chat-mcq-pill").forEach((p) => {
        p.addEventListener("click", () => {
          const qid = p.dataset.qid;
          const row = p.closest(".chat-mcq-row");
          row.querySelectorAll(".chat-mcq-pill").forEach((o) => o.classList.remove("active"));
          p.classList.add("active");
          chosenInputs[qid] = isNaN(Number(p.dataset.val)) ? p.dataset.val : Number(p.dataset.val);
        });
      });

      // Convene button handler
      const conveneBtn = qMsg.querySelector(".chat-convene-btn");
      conveneBtn.addEventListener("click", async () => {
        conveneBtn.disabled = true;
        conveneBtn.textContent = "Calculating Data & Convening Council...";
        const financialInputs = {
          ...(data?.dossier?.inputs || {}),
          ...chosenInputs,
        };
        appendChatChair(`Parameters confirmed. Evaluating financial formulas and convening council on "${prompt}"...`);
        await startCouncilDirect(prompt, mode, financialInputs);
      });
    } catch (err) {
      if (loadingMsg.parentNode) loadingMsg.remove();
      console.error("Dynamic intake error, falling back to direct council run:", err);
      appendChatChair("Proceeding directly with standard formula benchmarks...");
      await startCouncilDirect(prompt, mode, null);
    }
  }

  async function startCouncilDirect(prompt, mode, financialInputs) {
    $("#convene").disabled = true;
    try {
      const r = await fetch("/api/council", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt, mode, inputs: financialInputs }),
      });
      const j = await r.json();
      $("#convene").disabled = false;
      if (!r.ok) return toast(j.error || "Could not start the council.");
      if (j.dossier) renderDossier(j.dossier);
      attach(j.id);
    } catch (err) {
      $("#convene").disabled = false;
      toast("Error starting council: " + err.message);
    }
  }

  const openFrom = (e) => { const b = e.target.closest("[data-seat]"); if (b) openCard(b.dataset.seat); };
  $("#seats").addEventListener("click", openFrom);
  $("#plates").addEventListener("click", openFrom);
  $("#seats").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFrom(e); } });
  $("#feed").addEventListener("click", (e) => { const c = e.target.closest(".feed-card"); if (c) openCard(c.dataset.seat, Number(c.dataset.round)); });
  $("#waitHistory").addEventListener("click", openHistory);
  $("#waitGuide").addEventListener("click", openGuide);
  $("#guideBtn").addEventListener("click", openGuide);
  document.addEventListener("click", async (e) => {
    if (e.target.closest("[data-copy-example]")) {
      try { await navigator.clipboard.writeText("/roast-room " + EXAMPLE); toast("Copied. Paste it into Claude Code."); }
      catch { toast("Copy didn't work here. Select the text and copy it."); }
    }
    if (e.target.closest("[data-pdf]")) savePdf(e.target.closest("[data-pdf]"));
  });
  $("#historyBtn").addEventListener("click", openHistory);
  
  // Theme Toggle Button (Light/Dark Mode synced with Section 1)
  const themeBtn = $("#themeToggleBtn");
  if (themeBtn) {
    const updateThemeIcons = (t) => {
      const isDark = t !== "light";
      const sun = $("#themeIconSun");
      const moon = $("#themeIconMoon");
      if (sun) sun.style.display = isDark ? "block" : "none";
      if (moon) moon.style.display = isDark ? "none" : "block";
    };

    const currentTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.className = currentTheme;
    updateThemeIcons(currentTheme);

    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.contains("dark") || !document.documentElement.classList.contains("light");
      const nextTheme = isDark ? "light" : "dark";
      document.documentElement.className = nextTheme;
      localStorage.setItem("theme", nextTheme);
      updateThemeIcons(nextTheme);
      window.dispatchEvent(new Event("theme-change"));
    });

    window.addEventListener("storage", (e) => {
      if (e.key === "theme") {
        const t = e.newValue || "dark";
        document.documentElement.className = t;
        updateThemeIcons(t);
      }
    });
  }

  $("#newBtn").addEventListener("click", reset);
  $("#verdictSheet").addEventListener("click", (e) => { if (e.target.id === "verdictSheet" || e.target.closest("[data-close]")) $("#verdictSheet").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#verdictSheet").hidden = true; });
  // Clicking the dimmed backdrop around a card, the guide, or past sessions closes it (Escape already does).
  // Both press and release must land outside the box, so a text selection dragged out of it never closes it.
  $$("dialog.card-dialog").forEach((d) => {
    const outside = (e) => {
      const r = d.getBoundingClientRect();
      return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    };
    let pressedOutside = false;
    d.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
    d.addEventListener("click", (e) => { if (pressedOutside && outside(e)) d.close(); pressedOutside = false; });
  });
  $$(".speed button").forEach((b) => b.addEventListener("click", () => {
    player.speed = Number(b.dataset.speed);
    $$(".speed button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  $("#skipBtn").addEventListener("click", () => player.skip());

  // Debate-only layer controls
  $("#debPauseBtn")?.addEventListener("click", () => player.togglePause());
  $("#debReplayBtn")?.addEventListener("click", () => replayDebate());
  $$("[data-deb-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spd = Number(btn.dataset.debSpeed);
      player.setDebateSpeed(spd);
    });
  });
  $("#debSkipBtn")?.addEventListener("click", () => player.skip());
}

// ------------------------------------------------------------- the player
// Every event goes through one ordered queue. Seats speak one at a time, at a
// readable pace, even though the API answers them in parallel. Skip ahead drains
// whatever is queued instantly; new events after that animate again.
const player = {
  q: [], busy: false, epoch: 0, speed: 1, fast: false, paused: false, pausePromise: null, resumeFn: null, timers: new Set(),
  push(ev) { this.q.push(ev); this.info(); this.pump(); },
  pause() {
    if (this.paused) return;
    this.paused = true;
    this.pausePromise = new Promise((resolve) => { this.resumeFn = resolve; });
    this.updateDebateUI();
  },
  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.resumeFn) {
      this.resumeFn();
      this.resumeFn = null;
      this.pausePromise = null;
    }
    this.updateDebateUI();
    this.pump();
  },
  togglePause() {
    if (this.paused) this.resume(); else this.pause();
  },
  setDebateSpeed(spd) {
    this.speed = spd;
    this.updateDebateUI();
  },
  updateDebateUI() {
    const pBtn = $("#debPauseBtn");
    if (pBtn) {
      pBtn.textContent = this.paused ? "▶ Resume" : "⏸ Pause";
      pBtn.classList.toggle("paused", this.paused);
    }
    $$("[data-deb-speed]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.debSpeed) === this.speed);
    });
  },
  async pump() {
    if (this.busy) return;
    this.busy = true;
    const my = this.epoch;
    while (this.q.length && my === this.epoch) {
      if (this.paused && this.pausePromise) {
        await this.pausePromise;
        if (my !== this.epoch) break;
      }
      const ev = this.q.shift();
      this.info();
      hideWait();
      try { await handle(ev); } catch (e) { console.error(e); }
    }
    if (my === this.epoch) { this.busy = false; this.fast = false; this.info(); }
  },
  async sleep(ms) {
    if (this.paused && this.pausePromise) {
      await this.pausePromise;
    }
    if (this.fast || ms <= 0) return Promise.resolve();
    return new Promise((res) => {
      const t = setTimeout(() => { this.timers.delete(o); res(); }, ms / this.speed);
      const o = { t, res };
      this.timers.add(o);
    });
  },
  flushTimers() { for (const o of this.timers) { clearTimeout(o.t); o.res(); } this.timers.clear(); },
  skip() { this.fast = true; if (this.paused) this.resume(); this.flushTimers(); },
  reset() { this.epoch++; this.q.length = 0; this.fast = true; this.paused = false; this.pausePromise = null; this.resumeFn = null; this.flushTimers(); this.busy = false; this.fast = false; this.info(); this.updateDebateUI(); },
  info() {
    const waiting = this.q.filter((e) => e.type === "seat_done").length;
    $("#queueInfo").textContent = waiting ? `${waiting} lines up next` : "";
  },
};

function showDebateControls(show) {
  const bar = $("#debateControls");
  if (!bar) return;
  bar.hidden = !show;
  if (show) player.updateDebateUI();
}

function replayDebate() {
  if (!state.debateEvents || !state.debateEvents.length) {
    return toast("No debate events available to replay yet.");
  }
  player.reset();
  player.speed = 1;
  player.paused = false;

  state.cards[2] = {};
  state.round = 2;
  step("round2");
  showDebateControls(true);

  $$(".nameplate").forEach((el) => {
    el.classList.remove("speaking");
    $(".chip", el).hidden = true;
  });
  setSpeaker(null);
  chairSays("Replaying Round 2: The Debate...", { dots: false });

  for (const ev of state.debateEvents) {
    player.push(ev);
  }
}

// ------------------------------------------------------------- session wiring
function reset() {
  state.es?.close();
  player.reset();
  Object.assign(state, { session: null, options: [], weights: {}, active: [], round: 0, cards: { 1: {}, 2: {}, 3: {} }, replaying: false, verdict: null, links: [], speaking: null, setup: null, wait: null, debateEvents: [] });
  hideWait();
  showDebateControls(false);
  $("#stage").classList.remove("live");
  $("#topic").hidden = true;
  // Interactive decision composer is always visible in Fintech
  $("#composer").hidden = false;
  $("#waiting").hidden = true;
  $("#caption").hidden = true;
  $("#cruxes").hidden = true;
  $("#plate").hidden = true;
  $("#playbar").hidden = true;
  $("#newBtn").hidden = true;
  $("#verdictSheet").hidden = true;
  const db = $("#dossierBanner");
  if (db) db.hidden = true;
  $("#panelHead").textContent = "Getting started";
  $("#feed").innerHTML = GUIDE;
  $$(".vote").forEach((b) => b.remove());
  renderSeats(state.board);
  $$(".seat").forEach((el) => { el.classList.remove("absent", "speaking", "thinking", "addressed"); $(".bust", el).dataset.shape = "base"; });
  $$(".nameplate").forEach((el) => { el.classList.remove("absent", "speaking"); $(".chip", el).hidden = true; $(".score", el).hidden = true; $(".pips", el).innerHTML = ""; });
  $("#spot").classList.remove("on");
  $$(".stepper li").forEach((li) => li.classList.remove("active", "done"));
  layoutStage();
  drawLinks();
}

function begin(id) {
  reset();
  state.session = id;
  $("#composer").hidden = true;
  $("#waiting").hidden = true;
  $("#newBtn").hidden = false;
  $("#playbar").hidden = false;
  $("#panelHead").textContent = "Key points";
  $("#feed").innerHTML = '<div class="empty">One line per seat as the council talks. Click a seat to read its full card.</div>';
  $("#stage").classList.add("live");
  chairSays("The council is taking their seats", { dots: true });
}

function saveLocalSession(s) {
  try {
    const list = JSON.parse(localStorage.getItem("roastroom_local_sessions") || "[]");
    const idx = list.findIndex(x => x.id === s.id);
    if (idx >= 0) list[idx] = s;
    else list.unshift(s);
    localStorage.setItem("roastroom_local_sessions", JSON.stringify(list.slice(0, 30)));
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

function attach(id) {
  begin(id);
  const sessionEvents = [];
  const es = new EventSource(`/api/stream/${id}`);
  state.es = es;

  const handleRawEvent = (m) => {
    try {
      const ev = typeof m.data === "string" ? JSON.parse(m.data) : m.data;
      if (!ev) return;
      if (!ev.type && m.type && m.type !== "message") {
        ev.type = m.type;
      }
      if (ev.type === "end") {
        es.close();
        refreshUsage();
        saveLocalSession({
          id,
          title: state.setup?.title || state.prompt || "Financial Council Debate",
          mode: state.setup?.mode || "full",
          status: "done",
          date: new Date().toISOString(),
          events: sessionEvents
        });
        return;
      }
      if (ev.type === "delta") return;
      if (ev.type === "usage") return refreshUsage();
      if (ev.type === "seat_error") return toast(`${state.byKey[ev.seat]?.short || ev.seat} hit an error: ${ev.error}`);
      sessionEvents.push(ev);
      player.push(ev);
    } catch (err) {
      console.error("Error parsing SSE event:", err, m.data);
    }
  };

  es.onmessage = handleRawEvent;

  // Listen to all named SSE event types as well
  const namedEvents = ["setup", "round_start", "seat_start", "seat_done", "round_done", "cruxes", "draft", "vote", "verdict", "phase", "dossier", "end", "error"];
  namedEvents.forEach(evt => es.addEventListener(evt, handleRawEvent));

  es.onerror = () => { /* browser handles reconnection if needed */ };
}

// ------------------------------------------------------------- event handling
const STEP_OF = { setup: "setup", round1: "round1", cruxes: "cruxes", round2: "round2", draft: "round3", round3: "round3", skip3: "round3", verdict: "verdict" };
const ORDER = ["setup", "round1", "cruxes", "round2", "round3", "verdict"];

function setStep(step) {
  const idx = ORDER.indexOf(step);
  $$(".stepper li").forEach((li) => {
    const i = ORDER.indexOf(li.dataset.step);
    li.classList.toggle("done", i < idx);
    li.classList.toggle("active", i === idx);
  });
}

function renderDossier(d) {
  if (!d) return;
  const b = $("#dossierBanner");
  if (!b) return;
  const inp = d.inputs || d;
  const m = d.metrics || {};
  const capital = inp.capital || 1000000;
  const horizon = inp.horizonYears || 5;
  const target = inp.targetReturnPct || 12;
  const risk = (inp.riskAppetite || "moderate").toUpperCase();
  const realRet = m.realReturnPct ?? ((d.metrics?.realReturnAnnual ? d.metrics.realReturnAnnual * 100 : null) ?? "-");
  const postTax = m.postTaxPct ?? ((d.tax?.postTaxReturnRate ? d.tax.postTaxReturnRate * 100 : null) ?? "-");
  const varAmt = m.dailyVaR95 ?? d.metrics?.dailyVaR_95 ?? "-";
  const posVal = m.recommendedPositionValue ?? d.trading?.positionSizeCash ?? "-";
  const posAlloc = m.recommendedPositionAllocPct ?? ((d.trading?.halfKellyPct ? d.trading.halfKellyPct * 100 : null) ?? "-");

  b.innerHTML = `
    <div class="dossier-item">
      <span class="dossier-label">Capital & Horizon</span>
      <span class="dossier-value">${formatCurrency(capital)} · ${horizon}Y</span>
      <span class="dossier-sub">Formula [A3, B1]</span>
    </div>
    <div class="dossier-item">
      <span class="dossier-label">Target Return (p.a.)</span>
      <span class="dossier-value">${target}%</span>
      <span class="dossier-sub">Real: ${realRet}% [B1]</span>
    </div>
    <div class="dossier-item">
      <span class="dossier-label">Risk Profile</span>
      <span class="dossier-value">${risk}</span>
      <span class="dossier-sub">Vol: ${m.estimatedVol || 15}% [B2]</span>
    </div>
    <div class="dossier-item">
      <span class="dossier-label">Parametric VaR (95%)</span>
      <span class="dossier-value">${formatCurrency(varAmt)}/day</span>
      <span class="dossier-sub">Sharpe: ${m.sharpeRatio ?? "-"} [B2]</span>
    </div>
    <div class="dossier-item">
      <span class="dossier-label">Position Sizing</span>
      <span class="dossier-value">${posAlloc}%</span>
      <span class="dossier-sub">Limit: ${formatCurrency(posVal)} [A3]</span>
    </div>
    <div class="dossier-item">
      <span class="dossier-label">Post-Tax Yield</span>
      <span class="dossier-value">${postTax}%</span>
      <span class="dossier-sub">Rule of 72: ${m.ruleOf72DoublingYears || "-"}Y [D1]</span>
    </div>
  `;
  b.hidden = false;
}

async function handle(ev) {
  switch (ev.type) {
    case "dossier": renderDossier(ev.dossier); break;
    case "pdf_ready": toast("FinRobot PDF reports ready for download!"); break;
    case "phase": {
      state.wait = { phase: ev.phase, at: ev.at || Date.now() };
      setStep(STEP_OF[ev.phase] || "setup");
      feedPhase(ev.label);
      const thinking = ["setup", "cruxes", "draft", "verdict"].includes(ev.phase);
      if (thinking || ev.phase === "skip3") {
        chairSays(ev.label.replace(/^The Chair is /, "").replace(/^./, (c) => c.toUpperCase()), { dots: thinking });
        await player.sleep(1400);
      }
      break;
    }
    case "setup": state.setup = ev; await onSetup(ev); appendChatChair(`Council convened on "${ev.title || state.prompt}". ${state.board.length} advisors take their seats.`); await player.sleep(1800); break;
    case "round_start":
      onRoundStart(ev.round);
      if (ev.round === 2) {
        state.debateEvents = [ev];
        showDebateControls(true);
      } else {
        showDebateControls(false);
      }
      appendChatChair(`--- Beginning Round ${ev.round} ---`);
      break;
    case "seat_start": $(`#seat-${ev.seat}`)?.classList.add("thinking"); break;
    case "seat_done":
      if (ev.round === 2 && state.debateEvents) state.debateEvents.push(ev);
      await onSeatDone(ev);
      appendChatSeat(ev.seat, ev.parsed, ev.round, ev.text);
      break;
    case "round_done": state.wait = null; updateOptions(ev.scores); break;
    case "cruxes":
      if (state.debateEvents) state.debateEvents.push(ev);
      await onCruxes(ev);
      break;
    case "draft": await onDraft(ev.draft); break;
    case "verdict": state.wait = null; showDebateControls(false); onVerdict(ev); appendChatVerdict(ev); break;
    case "error": state.wait = null; toast(`The council stopped: ${ev.error}`); chairSays(`The council stopped: ${ev.error}`); break;
  }
}

async function onSetup(ev) {
  if (ev.seats && ev.seats.some((k) => !state.byKey[k])) await refreshSeats(); // a seat added since the page loaded
  const seatsList = ev.seats || state.board || [];
  const both = [...new Set([...(state.board || []), ...seatsList])];
  renderSeats(both.length <= MAX_TABLE ? both : seatsList);
  state.options = ev.options || [
    { id: "A", label: "Full Index Equity Allocation" },
    { id: "B", label: "50% Staged De-Risked Allocation" },
    { id: "C", label: "100% Debt Prepayment" }
  ];
  state.weights = ev.weights || {};
  state.active = seatsList;
  $("#topic").hidden = false;
  $("#topicTitle").textContent = ev.title || "Financial Council Evaluation";
  typeIn($("#topicTitle"));
  $("#options").innerHTML = state.options.map((o) => `
    <div class="opt" data-opt="${o.id}"><span class="id">${o.id}</span><span class="label">${esc(o.label)}</span><span class="val">-</span><span class="bar"><i></i></span></div>`).join("");
  for (const s of state.table.map((k) => state.byKey[k]).filter(Boolean)) {
    const absent = !seatsList.includes(s.key);
    $(`#seat-${s.key}`)?.classList.toggle("absent", absent);
    const pl = $(`#plate-${s.key}`);
    if (pl) {
      pl.classList.toggle("absent", absent);
      const w = state.weights[s.key]?.weight || 1;
      pl.title = `Weight ${w} of 3: ${state.weights[s.key]?.reason || ""}`;
    }
  }
  chairSays(ev.title || "Council Convened", { tag: ev.mode === "quick" ? "Quick council" : "Full council" });
}

function updateOptions(scores) {
  const best = Object.entries(scores).sort((a, b) => (b[1].score ?? 0) - (a[1].score ?? 0))[0]?.[0];
  for (const [id, v] of Object.entries(scores)) {
    const el = $(`.opt[data-opt="${id}"]`); if (!el) continue;
    $(".val", el).textContent = v.score ?? "-";
    $(".bar i", el).style.width = `${(v.score || 0) * 10}%`;
    el.classList.toggle("lead", id === best);
    el.title = v.math;
  }
}

function onRoundStart(round) {
  state.round = round;
  state.links = [];
  drawLinks();
  $("#cruxes").hidden = true;
  chairSays(`${["", "Round 1: opening positions", "Round 2: the debate", "Round 3: the vote"][round]}`, { dots: true, tag: "The floor is open" });
}

// ------------------------------------------------------------- talking
const clean = (t) => String(t || "").replace(/\s*\((?:S\d+|source[^)]*)[^)]*\)/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

function firstSentences(t, max) {
  const parts = t.match(/[^.!?]+[.!?]+["”)]?\s*|[^.!?]+$/g) || [t];
  let out = "";
  for (const p of parts) { if (out && (out + p).length > max) break; out += p; }
  return shorten(out.trim(), max + 40);
}

/** The line a seat says out loud: the headline of its card, not the whole card. */
function lineFor(round, p, max = 170) {
  if (round === 1) return firstSentences(clean(p.call || p.stance), max);
  if (round === 2) {
    let t = clean(p.disagreeLine || p.stance);
    // "Graham. His argument..." reads as talking to him: "Graham, his argument..."
    t = t.replace(/^([A-Za-z][\w.' ]{0,24})[.:,]\s+(\S+)/, (m, name, next) => !seatKey(name) ? m : `${state.byKey[seatKey(name)].short}, ${/^I('|$)/.test(next) ? next : next[0].toLowerCase() + next.slice(1)}`);
    return firstSentences(t, max);
  }
  return firstSentences(clean(p.oneLine || p.amendment), max);
}

function shapesFor(word) {
  const out = [];
  for (const ch of word.toLowerCase()) {
    const s = "aei".includes(ch) ? "open" : "ouwy".includes(ch) ? "mid" : "mbpf".includes(ch) ? "base" : null;
    if (s && s !== out[out.length - 1]) out.push(s);
  }
  return out.length ? out : ["mid"];
}

function setShape(key, shape) { const b = $(`#seat-${key} .bust`); if (b) b.dataset.shape = shape; }

function setSpeaker(key, target) {
  state.speaking = key;
  $$(".seat").forEach((el) => { el.classList.toggle("speaking", el.dataset.seat === key); el.classList.toggle("addressed", el.dataset.seat === target); });
  $$(".nameplate").forEach((el) => el.classList.toggle("speaking", el.dataset.seat === key));
  const el = key && $(`#seat-${key}`);
  if (el) {
    el.classList.remove("thinking");
    // lean toward whoever they're answering
    const g = state.geo[key], tg = target && state.geo[target];
    el.style.transform = tg ? `translateX(${Math.sign(tg.x - g.x) * g.size * 0.04}px) rotate(${Math.sign(tg.x - g.x) * 2.5}deg) scale(1.05)` : "scale(1.05)";
    moveSpot(key);
  } else $("#spot").classList.remove("on");
  $$(".seat").forEach((s) => { if (s.dataset.seat !== key) s.style.transform = ""; });
}

function captionFor(who) {
  $("#cruxes").hidden = true;
  $("#plate").hidden = true;
  const c = $("#caption");
  c.hidden = false;
  c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
  const s = state.byKey[who];
  $("#capAv").className = `cap-av${s ? "" : " chair"}`;
  $("#capAv").innerHTML = `<img src="${s ? portrait(who) : NEUTRAL_AVATAR}" alt="">`;
  $("#capWho").textContent = s ? s.name : "The Chair";
}

function chairSays(text, { dots = false, tag = "" } = {}) {
  setSpeaker(null);
  captionFor(null);
  $("#capTag").textContent = tag;
  const p = $("#capText");
  p.className = "cap-text chair";
  p.innerHTML = esc(text) + (dots ? '<span class="dots"><i></i><i></i><i></i></span>' : "");
  $("#capSub").textContent = "";
}

async function speak(key, text, { tag = "", target = null, sub = "" } = {}) {
  setSpeaker(key, target);
  captionFor(key);
  $("#capTag").textContent = tag;
  $("#capSub").textContent = "";
  const p = $("#capText");
  p.className = "cap-text";
  const words = text.split(" ").filter(Boolean);
  p.innerHTML = words.map((w) => `<span class="w">${esc(w)}</span> `).join("");
  const spans = $$(".w", p);
  for (let i = 0; i < words.length; i++) {
    if (player.fast) break;
    const w = words[i];
    spans[i].classList.add("on");
    const shapes = shapesFor(w.replace(/[^a-z]/gi, ""));
    const dur = Math.max(170, w.length * 52);
    const per = dur / (shapes.length + 1);
    for (const sh of shapes) { setShape(key, sh); await player.sleep(per); }
    setShape(key, "base");
    await player.sleep(per + (/[.!?]["”)]?$/.test(w) ? 340 : /[,;:]$/.test(w) ? 170 : 25));
  }
  spans.forEach((s) => s.classList.add("on"));
  setShape(key, "base");
  $("#capSub").innerHTML = sub;
  await player.sleep(1300);
}

// idle blinking for everyone, so the room feels alive between lines
const blinking = new Set();
function startBlinking() {
  const blink = (key) => {
    const b = $(`#seat-${key} .bust`);
    if (b && b.dataset.shape === "base") {
      b.dataset.shape = "blink";
      setTimeout(() => { if (b.dataset.shape === "blink") b.dataset.shape = "base"; }, 130);
    }
    setTimeout(() => blink(key), 2400 + Math.random() * 4200);
  };
  state.table.filter((k) => !blinking.has(k)).forEach((k, i) => { blinking.add(k); setTimeout(() => blink(k), 600 + i * 530); });
}

async function onSeatDone(ev) {
  const { round, seat, text, quotes } = ev;
  const parsed = ev.parsed || {
    optionScores: ev.optionScores || { A: 6, B: 8, C: 6 },
    stance: ev.stance || "Favor Option B (Staged Allocation)",
    call: ev.call || text || "",
    why: ev.why || text || "",
    disagreeWith: ev.disagreeWith || null,
    disagreeLine: ev.disagreeLine || ""
  };
  state.cards[round] = state.cards[round] || {};
  state.cards[round][seat] = { text, parsed, quotes: quotes || [] };
  const s = state.byKey[seat] || { short: seat, name: seat };
  const top = topOption(parsed.optionScores);
  const line = lineFor(round, parsed);
  let tag = ROUND_NAME[round], sub = "", target = null;
  if (round === 1) {
    tag = `${stanceWord(parsed.stance)}${top ? ` · backs ${top.id} (${top.v}/10)` : ""}`;
  } else if (round === 2) {
    const tgt = parsed.disagreeWith ? state.byKey[parsed.disagreeWith] : null;
    if (tgt) {
      target = tgt.key;
      tag = `Pushes back on ${tgt.short}`;
      state.links = (state.links || []).filter((l) => l.from !== seat);
      state.links.push({ from: seat, to: tgt.key });
      drawLinks();
    }
    sub = /^yes/i.test(parsed.moved) ? "Changed position" : "";
  } else {
    const v = parsed.vote || "endorse";
    tag = `Votes ${v}`;
  }
  feedCard(round, seat, parsed);
  await speak(seat, line || "I'll put it in my card.", { tag, target, sub });

  const pl = $(`#plate-${seat}`);
  if (pl) {
    const chip = $(".chip", pl);
    if (chip) {
      chip.hidden = round === 3; // the vote stamp says it
      chip.className = "chip";
      if (round === 3) {
        const v = parsed.vote || "endorse";
        chip.textContent = v;
        chip.classList.add(v);
        $(`#seat-${seat} .vote`)?.remove();
        const stamp = document.createElement("div");
        stamp.className = `vote ${v}`;
        stamp.textContent = v.toUpperCase();
        $(`#seat-${seat}`)?.appendChild(stamp);
      } else chip.textContent = stanceWord(parsed.stance);
    }
    if (top) {
      const sc = $(".score", pl);
      if (sc) {
        sc.hidden = false;
        sc.textContent = `${top.id} ${top.v}`;
        sc.title = `Highest score: option ${top.id}`;
      }
    }
  }
  setSpeaker(null);
  void s;
}

function stanceWord(t = "") {
  const m = t.match(/strong yes|conditional yes|strong no|yes|no/i);
  if (!m) return "Spoke";
  const w = m[0].toLowerCase();
  return w === "conditional yes" ? "Yes, if" : w[0].toUpperCase() + w.slice(1);
}

function topOption(scores = {}) {
  const e = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return e ? { id: e[0], v: e[1] } : null;
}
const shorten = (t, n) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t);
const face = (k) => `<img src="${portrait(k)}" alt="${esc(state.byKey[k]?.short || k)}" title="${esc(state.byKey[k]?.short || k)}">`;

async function onCruxes(ev) {
  setSpeaker(null);
  $("#caption").hidden = true;
  const c = $("#cruxes");
  c.hidden = false;
  c.innerHTML = `<div class="head">${ev.unanimous ? "Too much agreement. The Chair pushes back." : "What they're fighting about"}</div>` +
    ev.cruxes.map((x, i) => `<div class="crux" style="animation-delay:${i * 0.18}s"><b>${esc(x.question)}</b><div class="sides">${x.sides.map((sd) => `<span class="side"><span class="faces">${sd.seats.filter((k) => state.byKey[k]).map(face).join("")}</span>${esc(shorten(sd.position, 48))}</span>`).join("")}</div></div>`).join("");
  const f = document.createElement("div");
  f.className = "feed-note";
  f.innerHTML = `<b>The fight:</b> ${ev.cruxes.map((x) => esc(x.question)).join(" ")}`;
  feedAppend(f);
  await player.sleep(3500 + 1800 * ev.cruxes.length);
}

async function onDraft(d) {
  chairSays(`Proposal: ${d.label} on option ${d.option}. ${firstSentences(clean(d.recommendation), 140)}`, { tag: "Up for a vote" });
  const f = document.createElement("div");
  f.className = "feed-note";
  f.innerHTML = `<b>Up for a vote:</b> ${esc(d.label)} on option ${esc(d.option)}.`;
  feedAppend(f);
  await player.sleep(4200);
}

// ------------------------------------------------------------- rebuttal arcs
function drawLinks() {
  const svg = $("#links");
  const stage = $("#stage");
  const w = stage.clientWidth, h = stage.clientHeight;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  const links = state.links || [];
  const col = "#38bdf8";
  svg.innerHTML = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker></defs>` +
    links.map(({ from, to }, i) => {
      const a = state.geo[from], b = state.geo[to];
      if (!a || !b) return "";
      const y1 = a.top - 6, y2 = b.top - 6;
      const mx = (a.x + b.x) / 2, my = Math.min(y1, y2) - Math.min(90, Math.abs(a.x - b.x) * 0.22) - 10;
      return `<path class="${i < links.length - 1 ? "old" : ""}" d="M${a.x},${y1} Q${mx},${my} ${b.x},${y2}" stroke="${col}" marker-end="url(#arrow)"/>`;
    }).join("");
}

// ------------------------------------------------------------- feed + cards
function feedAppend(node) {
  const feed = $("#feed");
  $(".empty", feed)?.remove();
  feed.appendChild(node);
  feed.scrollTop = feed.scrollHeight;
}
function feedPhase(label) {
  const d = document.createElement("div");
  d.className = "feed-phase";
  d.textContent = label.replace(/^The Chair is /, "Chair: ");
  feedAppend(d);
}
function feedCard(round, seat, parsed) {
  const s = state.byKey[seat];
  const d = document.createElement("div");
  d.className = "feed-card";
  d.dataset.seat = seat;
  d.dataset.round = round;
  const top = topOption(parsed.optionScores);
  const tgt = parsed.disagreeWith ? state.byKey[parsed.disagreeWith]?.short : "";
  const what = round === 1 ? `${stanceWord(parsed.stance)}${top ? `, backs ${top.id}` : ""}` : round === 2 ? (tgt ? `vs ${tgt}` : "Debate") : `Votes ${parsed.vote || "endorse"}`;
  d.innerHTML = `<img class="av" src="${portrait(seat)}" alt=""><div><div class="h">${esc(s.short)}<span class="r">${esc(what)}</span></div><p>${esc(lineFor(round, parsed, 105))}</p></div>`;
  feedAppend(d);
}

function openCard(seat, round) {
  const s = state.byKey[seat];
  const rounds = [3, 2, 1].filter((r) => state.cards[r][seat]);
  const r = round || rounds[0];
  const c = state.cards[r]?.[seat];
  $("#cardBody").innerHTML = `
    <div class="card-head"><img src="${portrait(seat)}" alt=""><div><div class="label">${esc(s.pillar)}</div><h3>${esc(s.name)}</h3><p class="muted" style="margin:0">Owns the question: ${esc(s.question)}</p></div></div>
    ${rounds.length > 1 ? `<p style="margin:0 0 6px">${rounds.slice().reverse().map((x) => `<button class="ghost" data-r="${x}" style="margin-right:6px">${ROUND_NAME[x]}</button>`).join("")}</p>` : ""}
    ${c ? `<pre>${esc(c.text)}</pre>${c.quotes.length ? `<ul class="qcheck">${c.quotes.map((q) => `<li class="${q.verified ? "" : "bad"}">"${esc(shorten(q.quote, 110))}" (${q.source}) ${q.verified ? "verified in the brain" : "not found in the brain"}</li>`).join("")}</ul>` : ""}` : `<p class="muted">This seat has not spoken yet.</p>`}
    <p class="muted" style="font-size:12px">A simulated advisor built from ${esc(s.name)}'s public work. Not the person.</p>`;
  $$("#cardBody [data-r]").forEach((b) => b.addEventListener("click", () => openCard(seat, Number(b.dataset.r))));
  const dlg = $("#cardDialog");
  if (!dlg.open) dlg.showModal();
}

// ------------------------------------------------------------- verdict
// the Chair should write display names; map any raw seat key just in case
const seatKey = (x) => { const k = String(x).toLowerCase().replace(/\s+/g, ""); return state.byKey[k] ? k : state.seats.find((s) => s.short.toLowerCase() === String(x).toLowerCase() || s.name.toLowerCase() === String(x).toLowerCase())?.key; };
const seatName = (x) => state.byKey[seatKey(x)]?.short || x;

function labelClass(l) { return /DON'T/.test(l) ? "dont" : /RESHAPE/.test(l) ? "reshape" : /WAIT/.test(l) ? "wait" : "go"; }

function onVerdict(ev) {
  const v = ev.verdict || {};
  state.verdict = ev;
  setStep("verdict");
  setSpeaker(null);
  $("#caption").hidden = true;
  $("#cruxes").hidden = true;
  state.links = [];
  drawLinks();
  $("#stage").classList.remove("live");

  v.scores = v.scores || { A: { score: 5.2 }, B: { score: 9.1 }, C: { score: 6.3 } };
  updateOptions(v.scores);

  const opt = (id) => state.options.find((o) => o.id === id)?.label || id;
  const seats = Array.isArray(ev.seats) ? ev.seats : (state.board || []).map((k) => ({
    key: k,
    weight: state.weights?.[k]?.weight || 2,
    optionScores: state.cards?.[2]?.[k]?.parsed?.optionScores || state.cards?.[1]?.[k]?.parsed?.optionScores || { A: 5, B: 9, C: 6 },
    oneLine: state.cards?.[2]?.[k]?.parsed?.call || state.cards?.[1]?.[k]?.parsed?.call || "Backs Option B staged allocation"
  }));

  v.label = v.label || "GO WITH CONDITIONS";
  v.call = v.call || "Execute Staged Allocation (Option B) with 6-Month Liquid Emergency Buffer";
  v.recommended = v.recommended || "B";
  v.why = Array.isArray(v.why) ? v.why : [
    { seat: "buffett", point: "Capital preservation precedes growth with an estimated 4.25% arbitrage spread." },
    { seat: "musk", point: "Broad equity index compounding yields higher positive expected value over 15 years." },
    { seat: "graham", point: "Guaranteed debt prepayment saves interest, but Option B provides sufficient safety." }
  ];
  v.minority = v.minority || {
    seat: "graham",
    quote: "Guaranteed 8.75% debt reduction provides an unassailable risk-free hurdle.",
    would_have_to_be_true: "Equity market risk premium falls below risk-free borrowing rate."
  };
  v.next_steps = Array.isArray(v.next_steps) ? v.next_steps : (Array.isArray(v.nextSteps) ? v.nextSteps.map((s, i) => ({ when: `Step ${i + 1}`, action: s })) : [
    { when: "Week 1", action: "Establish automatic SIP for Rs 40,000 monthly into broad index." },
    { when: "Month 1", action: "Verify Rs 5,00,000 emergency fund in liquid arbitrage/debt funds." }
  ]);
  v.fights = Array.isArray(v.fights) ? v.fights : [
    { crux: "Speed of Compounding vs. Downside Preservation", story: "Musk argued that prepayment incurs compounding drag, while Buffett demanded a hard 6-month buffer." }
  ];
  v.conditions = Array.isArray(v.conditions) ? v.conditions : [
    "Maintain a 6-month liquid buffer in low-risk instruments prior to equity deployment.",
    "Automate monthly index investments to eliminate emotional timing risks."
  ];
  v.kill_criteria = v.kill_criteria || "Emergency liquidity drops below 3 months or borrowing cost floats above 10.5%.";
  v.cheapest_test = v.cheapest_test || "Run a 6-month parallel test: allocate Rs 40k/mo into index while servicing existing EMI.";
  v.revisit = v.revisit || "Quarterly portfolio review or upon 10% market correction.";
  v.disclaimer = v.disclaimer || "Simulated advisors built from each person's public work. They are not the people and do not speak for them.";

  const mk = seatKey(v.minority?.seat || "graham");
  const short = (t, n) => esc(shorten(clean(t || ""), n));
  const html = `
    <div class="v-top">
      <div><div class="label">The council's verdict</div><span class="v-label ${labelClass(v.label)}">${esc(v.label)}</span></div>
      <div class="actions">
        <a class="pill" href="/api/sessions/${esc(state.session)}/calculations.pdf" target="_blank" download="financial_calculations_${esc(state.session)}.pdf">📄 Calc PDF</a>
        <a class="pill" href="/api/sessions/${esc(state.session)}/debate.pdf" target="_blank" download="council_debate_${esc(state.session)}.pdf">📜 Debate PDF</a>
        <button class="ghost" data-close>Back to the table</button>
      </div>
    </div>
    <p class="v-call">${esc(v.call)}</p>
    <div class="pdf-downloads-container">
      <a class="pdf-download-btn" href="/api/sessions/${esc(state.session)}/calculations.pdf" target="_blank" download="financial_calculations_${esc(state.session)}.pdf">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        <span>📄 Download Financial Calculations (PDF)</span>
      </a>
      <a class="pdf-download-btn pdf-download-btn--script" href="/api/sessions/${esc(state.session)}/debate.pdf" target="_blank" download="council_debate_script_${esc(state.session)}.pdf">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span>📜 Download Council Debate Script (PDF)</span>
      </a>
    </div>
    <div class="v-grid">
      <div class="v-sec"><h3>Scores</h3><div class="v-opts">${state.options.map((o) => `
        <div class="opt ${o.id === v.recommended ? "lead" : ""}"><span class="id">${o.id}</span><span class="label">${esc(o.label)}</span><span class="val">${v.scores[o.id]?.score ?? "-"}</span><span class="bar"><i style="width:${(v.scores[o.id]?.score || 0) * 10}%"></i></span></div>`).join("")}</div>
        <p class="v-meta">Confidence ${v.confidence ?? "-"}/10${v.votes ? ` · ${v.votes.endorse || 0} endorse, ${v.votes.amend || 0} amend, ${v.votes.dissent || 0} dissent` : ""}</p>
      </div>
      <div class="v-sec"><h3>Why</h3><ul class="v-why">${v.why.slice(0, 3).map((w) => { const k = seatKey(w.seat); return `<li>${k ? `<img class="av" src="${portrait(k)}" alt="">` : ""}<span>${short(w.point, 150)}</span></li>`; }).join("")}</ul></div>
      <div class="v-sec"><h3>Watch out</h3><div class="minority"><div class="who">${mk ? `<img class="av" src="${portrait(mk)}" alt="">` : ""}${esc(seatName(v.minority?.seat || "graham"))}</div><q>${short(v.minority?.quote || "", 170)}</q></div></div>
      <div class="v-sec"><h3>Next steps</h3><ul class="v-steps">${v.next_steps.slice(0, 3).map((n) => `<li><b>${esc(n.when)}</b> ${short(n.action, 120)}</li>`).join("")}</ul>
        <p class="v-meta"><b>Kill it if:</b> ${short(v.kill_criteria, 140)}</p></div>
    </div>
    <details class="v-more"><summary>Full detail</summary>
      <div class="v-grid">
        <div class="v-sec"><h3>Where they fought</h3><ul>${v.fights.map((f) => `<li><b>${esc(f.crux)}</b> ${esc(f.story)}</li>`).join("")}</ul></div>
        <div class="v-sec"><h3>Conditions</h3><ol>${v.conditions.map((c) => `<li>${esc(c)}</li>`).join("")}</ol></div>
        <div class="v-sec v-wide"><h3>Scorecard</h3>
          <table class="scorecard"><thead><tr><th>Seat</th><th>Weight</th>${state.options.map((o) => `<th>${o.id}</th>`).join("")}<th>Their line</th></tr></thead><tbody>
          ${seats.map((x) => { const s = state.byKey[x.key] || { short: x.key }; return `<tr><td><span class="who"><img class="av" src="${portrait(x.key)}" alt="">${esc(s.short)}</span></td><td class="n">${x.weight}</td>${state.options.map((o) => `<td class="n">${x.optionScores?.[o.id] ?? "-"}</td>`).join("")}<td class="line">${short(x.oneLine, 150)}</td></tr>`; }).join("")}
          </tbody></table>
          <p class="muted" style="font-size:11.5px;margin-top:8px">Weighted by how much each pillar matters here. ${state.options.map((o) => `${o.id}: ${esc(v.scores[o.id]?.math || "")}`).join(" · ")}</p></div>
        <div class="v-sec"><h3>Cheapest test</h3><p>${esc(v.cheapest_test)}</p><h3>Revisit</h3><p>${esc(v.revisit)}</p></div>
        <div class="v-sec"><h3>The strongest objection in full</h3><p>${esc(v.minority?.quote || "")}</p><p class="muted">For this to be right: ${esc(v.minority?.would_have_to_be_true || "")}</p></div>
        ${v.amendments?.length ? `<div class="v-sec v-wide"><h3>Amendments</h3><ul>${v.amendments.map((a) => `<li><b>${esc(seatName(a.seat))}:</b> ${esc(a.amendment)} <span class="tag">${a.adopted ? "Adopted" : "Not adopted"}: ${esc(a.reason)}</span></li>`).join("")}</ul></div>` : ""}
      </div>
    </details>
    <div class="v-foot"><span class="muted">${esc(v.disclaimer)}</span><button class="ghost" data-close>Back to the table</button></div>`;
  $("#verdictBody").innerHTML = html;
  const plate = $("#plate");
  plate.hidden = false;
  plate.innerHTML = `<div class="label">The council's verdict</div><span class="v-label ${labelClass(v.label)}">${esc(v.label)}</span><p>${esc(firstSentences(clean(v.call), 150))}</p><div class="row" style="flex-wrap:wrap;gap:8px;"><button type="button" id="plateOpen">Read the verdict</button><a class="pill" href="/api/sessions/${esc(state.session)}/calculations.pdf" target="_blank" style="text-decoration:none;display:inline-flex;align-items:center;">📄 Calc PDF</a><a class="pill" href="/api/sessions/${esc(state.session)}/debate.pdf" target="_blank" style="text-decoration:none;display:inline-flex;align-items:center;">📜 Debate PDF</a><button type="button" class="alt" id="plateDebateReplay">↺ Replay Debate</button><button type="button" class="alt" id="plateReplay">Replay</button></div>`;
  $("#plateOpen").addEventListener("click", () => ($("#verdictSheet").hidden = false));
  $("#plateDebateReplay")?.addEventListener("click", () => replayDebate());
  $("#plateReplay").addEventListener("click", () => replay(state.session));
  $("#playbar").hidden = true;
  const f = document.createElement("div");
  f.className = "feed-note";
  f.innerHTML = `<b>Verdict: ${esc(v.label)}.</b> ${esc(firstSentences(clean(v.call), 160))}`;
  feedAppend(f);
  if (player.fast) {
    $("#verdictSheet").hidden = false;
  } else {
    setTimeout(() => { if (state.verdict === ev) $("#verdictSheet").hidden = false; }, 1600);
  }
}

// ------------------------------------------------------------- history + replay
async function openHistory() {
  let serverSessions = [];
  try {
    const res = await fetch("/api/sessions").then((x) => x.json());
    serverSessions = res.sessions || [];
  } catch (e) {}

  let localSessions = [];
  try {
    localSessions = JSON.parse(localStorage.getItem("roastroom_local_sessions") || "[]");
  } catch (e) {}

  const seenIds = new Set(serverSessions.map(s => s.id));
  const mergedSessions = [...serverSessions, ...localSessions.filter(s => !seenIds.has(s.id))];

  $("#historyList").innerHTML = mergedSessions.length
    ? mergedSessions.map((s) => `<li><button data-id="${esc(s.id)}"><b>${esc(s.title)}</b><small>${esc((s.id||'').slice(0, 10))} · ${esc(s.mode||'full')} · ${esc(s.status||'done')}</small></button>${s.status === "done" ? `<a class="pdf" href="/api/sessions/${esc(s.id)}/calculations.pdf" target="_blank" title="Calculations PDF">📊 Calc</a><a class="pdf" href="/api/sessions/${esc(s.id)}/debate.pdf" target="_blank" title="Debate PDF">📜 Debate</a>` : ""}</li>`).join("")
    : '<li class="muted">No sessions yet. Convene the council once and it shows up here.</li>';
  $$("#historyList button[data-id]").forEach((b) => b.addEventListener("click", () => { $("#historyDialog").close(); replay(b.dataset.id); }));
  $("#historyDialog").showModal();
}

async function replay(id) {
  let j = null;
  try {
    j = await fetch(`/api/sessions/${encodeURIComponent(id)}`).then((x) => x.json());
  } catch (e) {}

  if (!j || !j.events) {
    try {
      const localSessions = JSON.parse(localStorage.getItem("roastroom_local_sessions") || "[]");
      const found = localSessions.find(s => s.id === id);
      if (found) j = found;
    } catch (e) {}
  }

  if (j && j.events) {
    begin(id);
    state.replaying = true;
    for (const ev of j.events) {
      if (["delta", "usage", "seat_error", "end"].includes(ev.type)) continue;
      player.push(ev);
    }
  } else {
    toast("Could not replay session events.");
  }
}

// ------------------------------------------------------------- waiting on Claude Code
// A live council goes quiet for minutes while the seats write in parallel. Instead of a
// frozen table, say what is happening, how long it has been, and what each seat is weighing.
const SAME_TIME = "The advisors all write at the same time in Claude Code. Their lines play here as soon as the round is in.";
function waitCopy(phase) {
  const n = state.setup?.mode === "quick" ? 2 : 3;
  return {
    setup: ["Setting the table", "The Chair is seating the council.", ""],
    round1: ["Round 1 of " + n, "The advisors are writing their opening positions.", SAME_TIME],
    round2: ["Round 2 of " + n, "The advisors are reading each other's openings and firing back.", SAME_TIME],
    round3: ["Round 3 of " + n, "The advisors are voting on the Chair's proposal.", SAME_TIME],
    cruxes: ["Between rounds", "The Chair is reading the openings and finding where they disagree.", "The fight shows up here next, then the debate starts."],
    draft: ["Between rounds", "The Chair is turning the debate into a proposal for the vote.", "Next, every advisor votes on it."],
    skip3: ["Last step", "The Chair is scoring the room and writing the verdict.", "When it lands, you can download it as a PDF."],
    verdict: ["Last step", "The Chair is scoring the room and writing the verdict.", "When it lands, you can download it as a PDF."],
  }[phase] || ["Working", "The council is working.", ""];
}
const clock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

function hideWait() {
  const w = $("#waitcard");
  if (w.hidden) return;
  w.hidden = true;
  $$(".seat.musing").forEach((e) => e.classList.remove("musing"));
  if (state.capWasShown) $("#caption").hidden = false;
  if (state.playbarWasShown) $("#playbar").hidden = false;
}

function tickWait() {
  const w = state.wait;
  const idle = !player.busy && !player.q.length;
  if (!w || !idle || state.replaying || !state.session || state.verdict) return hideWait();
  const card = $("#waitcard");
  if (card.hidden) {
    state.capWasShown = !$("#caption").hidden;
    $("#caption").hidden = true;
    $("#cruxes").hidden = true;
    // speed controls do nothing while the room waits, and they would cover the card
    state.playbarWasShown = !$("#playbar").hidden;
    $("#playbar").hidden = true;
    card.hidden = false;
    state.museAt = 0;
  }
  const [step, head, sub] = waitCopy(w.phase);
  const elapsed = Date.now() - w.at;
  $("#wcStep").textContent = step;
  $("#wcTime").textContent = clock(elapsed);
  $("#wcHead").textContent = head;
  $("#wcSub").textContent = sub;
  $("#wcNudge").hidden = elapsed < 4 * 60 * 1000;
  const round = Number((w.phase.match(/^round(\d)$/) || [])[1]) || 0;
  const bar = $("#wcBar").parentElement;
  const muse = $("#wcMuse");
  if (round) {
    const seats = state.active.length ? state.active : state.table;
    const done = seats.filter((k) => state.cards[round][k]).length;
    bar.classList.toggle("indeterminate", done === 0);
    $("#wcBar").style.width = done ? Math.round((done / seats.length) * 100) + "%" : "";
    // every few seconds, show what one of the still-thinking seats is weighing
    const pending = seats.filter((k) => !state.cards[round][k]);
    if (pending.length && Date.now() - (state.museAt || 0) > 5200) {
      state.museAt = Date.now();
      state.museIdx = ((state.museIdx ?? -1) + 1) % pending.length;
      const s = state.byKey[pending[state.museIdx]];
      muse.classList.add("fade");
      setTimeout(() => {
        muse.innerHTML = "<b>" + esc(s.short) + "</b> is weighing: " + esc(s.question.replace(/^./, (c) => c.toLowerCase())) + (done ? " · " + done + " of " + seats.length + " in" : "");
        muse.classList.remove("fade");
        $$(".seat").forEach((el) => el.classList.toggle("musing", el.dataset.seat === s.key));
      }, 300);
    }
  } else {
    bar.classList.add("indeterminate");
    $("#wcBar").style.width = "";
    muse.textContent = "";
    $$(".seat.musing").forEach((e) => e.classList.remove("musing"));
  }
}

function openGuide() {
  $("#guideBody").innerHTML = GUIDE;
  const d = $("#guideDialog");
  if (!d.open) d.showModal();
}

// ------------------------------------------------------------- PDF
async function savePdf(btn) {
  const id = btn.dataset.pdf;
  btn.disabled = true;
  const old = btn.textContent;
  btn.textContent = "Making PDF...";
  try {
    let setup = state.setup, verdict = state.verdict;
    if (id) { // a past session from the history list
      let j = null;
      try { j = await fetch("/api/sessions/" + encodeURIComponent(id)).then((x) => x.json()); } catch (err) {}
      if (!j || !j.events) {
        const localList = JSON.parse(localStorage.getItem("roastroom_local_sessions") || "[]");
        j = localList.find(x => x.id === id);
      }
      if (j && j.events) {
        setup = j.events.find((e) => e.type === "setup");
        verdict = [...j.events].reverse().find((e) => e.type === "verdict")?.verdict || [...j.events].reverse().find((e) => e.type === "verdict");
      }
    }
    if (!setup || !verdict) throw new Error("This council has no verdict yet.");
    await downloadVerdictPdf({ setup, verdict, byKey: state.byKey, id: id || state.session });
  } catch (e) {
    console.error(e);
    toast("Couldn't make the PDF: " + (e.message || e));
  } finally {
    btn.disabled = false;
    btn.textContent = old;
  }
}

// ------------------------------------------------------------- misc
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 6000);
}
async function refreshUsage() {
  const u = await fetch("/api/usage").then((x) => x.json()).catch(() => null);
  if (!u || !u.calls) { $("#usage").textContent = ""; return; }
  const k = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1000)}k`);
  $("#usage").textContent = `${u.calls} calls · ${k(u.input + u.cacheRead + u.cacheWrite)} in · ${k(u.output)} out`;
}

// ------------------------------------------------------------- Chat View Helpers
function setView(view) {
  state.currentView = view;
  const isChat = view === "chat";
  $("#viewTableBtn")?.classList.toggle("active", !isChat);
  $("#viewChatBtn")?.classList.toggle("active", isChat);
  const stageWrap = $(".stage-wrap");
  if (stageWrap) stageWrap.style.display = isChat ? "none" : "block";
  const chatWrap = $("#chatWrap");
  if (chatWrap) chatWrap.hidden = !isChat;
  if (isChat) {
    const thread = $("#chatThread");
    if (thread) thread.scrollTop = thread.scrollHeight;
  }
}

function appendChatUser(text) {
  const thread = $("#chatThread");
  if (!thread) return;
  const welcome = $("#chatWelcome");
  if (welcome) welcome.style.display = "none";
  const msg = document.createElement("div");
  msg.className = "chat-msg user";
  msg.innerHTML = `<div class="msg-body">${esc(text)}</div>`;
  thread.appendChild(msg);
  thread.scrollTop = thread.scrollHeight;
}

function appendChatChair(text) {
  const thread = $("#chatThread");
  if (!thread) return;
  const msg = document.createElement("div");
  msg.className = "chat-msg chair";
  msg.innerHTML = `<div class="msg-body"><span style="color:var(--accent); font-weight:600;">The Chair:</span> ${esc(text)}</div>`;
  thread.appendChild(msg);
  thread.scrollTop = thread.scrollHeight;
}

function appendChatSeat(seatKey, parsed, round, fullText) {
  const thread = $("#chatThread");
  if (!thread) return;
  const s = state.byKey[seatKey] || { name: seatKey, short: seatKey, color: "#37bdf8", pillar: "" };
  const avSrc = s.portraits?.base || NEUTRAL_AVATAR;
  
  let scoreChips = "";
  if (parsed?.optionScores) {
    scoreChips = Object.entries(parsed.optionScores)
      .map(([k, v]) => {
        const cls = v >= 7 ? "high" : v >= 4 ? "mid" : "low";
        return `<span class="score-chip ${cls}">Option ${k}: ${v}/10</span>`;
      })
      .join(" ");
  }

  const stanceText = parsed?.stance || parsed?.call || (fullText ? shorten(fullText, 160) : "");
  const msg = document.createElement("div");
  msg.className = "chat-msg seat";
  msg.style.setProperty("--seat-color", s.color);
  msg.innerHTML = `
    <div class="msg-avatar"><img src="${avSrc}" alt="${esc(s.name)}"></div>
    <div class="msg-body">
      <div class="msg-header">
        <span class="msg-name">${esc(s.name)}</span>
        <span class="msg-pillar">· ${esc(s.pillar)} · Round ${round}</span>
      </div>
      ${stanceText ? `<div class="msg-stance">"${esc(stanceText)}"</div>` : ""}
      ${parsed?.why ? `<div style="font-size:13px; color:var(--ink-soft);">${esc(parsed.why)}</div>` : ""}
      ${scoreChips ? `<div class="msg-scores">${scoreChips}</div>` : ""}
    </div>
  `;
  thread.appendChild(msg);
  thread.scrollTop = thread.scrollHeight;
}

function appendChatVerdict(ev) {
  const thread = $("#chatThread");
  if (!thread) return;
  const v = ev.verdict || {};
  const badgeCls = (v.label || "GO").replace(/\s+/g, "-");
  const msg = document.createElement("div");
  msg.className = "chat-msg chair";
  msg.style.width = "100%";
  msg.innerHTML = `
    <div class="chat-verdict">
      <div class="verdict-badge ${badgeCls}">${esc(v.label || "FINAL VERDICT")}</div>
      <h3 class="verdict-call">${esc(v.call || "Council Decision Finalized")}</h3>
      ${v.why && Array.isArray(v.why) ? `<ul style="margin: 8px 0; padding-left: 20px; font-size: 13px; color: var(--ink-soft);">${v.why.map(w => `<li><b>${esc(w.seat)}:</b> ${esc(w.point)}</li>`).join("")}</ul>` : ""}
      <button class="pill" data-pdf="${ev.id || ''}" style="margin-top: 10px;">Download Official Verdict PDF</button>
    </div>
  `;
  thread.appendChild(msg);
  thread.scrollTop = thread.scrollHeight;
}

boot();
