// BetsAPI In-Play Odds Tracker Demo
// ---------------------------------------------------------------
// No API token is stored in this code. Each visitor pastes their
// own BetsAPI token into the page; it is saved only in the
// visitor's browser (localStorage).
//
// Event and odds endpoint versions checked against the official BetsAPI documentation:
//   GET https://api.b365api.com/v3/events/inplay?token=TOKEN&sport_id=1
//   GET https://api.b365api.com/v2/event/odds?token=TOKEN&event_id=ID
//   (1X2 odds live in results.odds["1_1"][0]: home_od/draw_od/away_od)
// ---------------------------------------------------------------

const CONFIG = {
  API_BASE: "https://api.b365api.com",
  EVENTS_ENDPOINT: "/v3/events/inplay",
  ODDS_ENDPOINT: "/v2/event/odds",
  SPORT_ID: "1",
  REFRESH_MS: 5000,
  MAX_HISTORY_ROWS: 200,
  TOKEN_KEY: "betsapi_token",
};

const eventSelect = document.getElementById("event-select");
const trackBtn    = document.getElementById("track-btn");
const exportBtn   = document.getElementById("export-btn");
const statusEl    = document.getElementById("status");
const lastUpdEl   = document.getElementById("last-update");
const historyBody = document.getElementById("history-body");
const oddHomeEl   = document.getElementById("odd-home");
const oddDrawEl   = document.getElementById("odd-draw");
const oddAwayEl   = document.getElementById("odd-away");
const tokenForm   = document.getElementById("token-form");
const tokenInput  = document.getElementById("token-input");
const tokenSave   = document.getElementById("token-save");
const changeBtn   = document.getElementById("change-token");

let tracking = false;
let timerId = null;
let history = [];
let prevOdds = null;

// ---- Token handling (stored only in the visitor's browser) ----
function getToken() {
  return localStorage.getItem(CONFIG.TOKEN_KEY) || "";
}

function showTokenForm() {
  tokenForm.style.display = "flex";
  changeBtn.style.display = "none";
}

function hideTokenForm() {
  tokenForm.style.display = "none";
  changeBtn.style.display = "";
}

tokenSave.addEventListener("click", function () {
  var t = tokenInput.value.trim();
  if (!t) { setStatus("error", "Please paste a token first"); return; }
  localStorage.setItem(CONFIG.TOKEN_KEY, t);
  hideTokenForm();
  loadEvents();
});

changeBtn.addEventListener("click", function () {
  tokenInput.value = getToken();
  showTokenForm();
  setStatus("", "Paste your token and press Save");
});

// ---- Load live events (verified mapping) ----
async function loadEvents() {
  if (!getToken()) {
    setStatus("error", "Add your BetsAPI token above to load live events");
    showTokenForm();
    return;
  }
  try {
    const res = await fetch(
      CONFIG.API_BASE + CONFIG.EVENTS_ENDPOINT +
      "?token=" + encodeURIComponent(getToken()) +
      "&sport_id=" + encodeURIComponent(CONFIG.SPORT_ID)
    );
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data.success !== 1) throw new Error("API returned success=" + data.success);

    const events = (data.results || []).filter(function (ev) {
      return String(ev.time_status) === "1";
    });

    var selectedEventId = eventSelect.value;
    eventSelect.innerHTML = '<option value="">Select a live event...</option>';
    events.forEach(function (ev) {
      var opt = document.createElement("option");
      opt.value = String(ev.id);
      opt.textContent = (ev.home && ev.home.name || "Home") + " vs " + (ev.away && ev.away.name || "Away");
      eventSelect.appendChild(opt);
    });
    if (selectedEventId && events.some(function (ev) { return String(ev.id) === selectedEventId; })) {
      eventSelect.value = selectedEventId;
    }
    if (!tracking) setStatus("ok", events.length + " live events loaded");
  } catch (err) {
    setStatus("error", "Could not load events: " + err.message);
  }
}

// ---- Fetch 1X2 odds (verified mapping) ----
async function fetchOdds(eventId) {
  const res = await fetch(
    CONFIG.API_BASE + CONFIG.ODDS_ENDPOINT +
    "?token=" + encodeURIComponent(getToken()) +
    "&event_id=" + encodeURIComponent(eventId)
  );
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  if (data.success !== 1) throw new Error("API returned success=" + data.success);

  var market1x2 = data.results && data.results.odds && data.results.odds["1_1"];
  var first = Array.isArray(market1x2) ? market1x2[0] : null;
  if (!first) return null;
  return {
    home: num(first.home_od),
    draw: num(first.draw_od),
    away: num(first.away_od),
  };
}

function num(v) {
  var n = parseFloat(v);
  return isNaN(n) ? null : n;
}

async function tick() {
  const eventId = eventSelect.value;
  if (!eventId) return;
  try {
    const odds = await fetchOdds(eventId);
    if (!odds || odds.home == null) {
      setStatus("error", "No 1X2 odds available for this event");
      return;
    }
    const row = { time: new Date(), home: odds.home, draw: odds.draw, away: odds.away };
    history.unshift(row);
    if (history.length > CONFIG.MAX_HISTORY_ROWS) history.pop();
    render(row);
    lastUpdEl.textContent = "Updated " + row.time.toLocaleTimeString();
    setStatus("ok", "Tracking live odds");
  } catch (err) {
    setStatus("error", "Request failed: " + err.message);
  }
}

function render(latest) {
  setOddsCard(oddHomeEl, latest.home, prevOdds && prevOdds.home);
  setOddsCard(oddDrawEl, latest.draw, prevOdds && prevOdds.draw);
  setOddsCard(oddAwayEl, latest.away, prevOdds && prevOdds.away);

  const tr = document.createElement("tr");
  const prev = prevOdds;
  tr.innerHTML =
    "<td>" + latest.time.toLocaleTimeString() + "</td>" +
    "<td>" + fmt(latest.home) + "</td>" +
    "<td>" + fmt(latest.draw) + "</td>" +
    "<td>" + fmt(latest.away) + "</td>" +
    "<td>" + changeLabel(latest, prev) + "</td>";
  if (historyBody.querySelector(".empty")) historyBody.innerHTML = "";
  historyBody.insertBefore(tr, historyBody.firstChild);
  if (historyBody.children.length > CONFIG.MAX_HISTORY_ROWS) historyBody.removeChild(historyBody.lastElementChild);
  prevOdds = latest;
  exportBtn.disabled = history.length === 0;
}

function setOddsCard(el, val, prevVal) {
  el.textContent = fmt(val);
  el.classList.remove("up", "down");
  if (prevVal != null && val != null) {
    if (val > prevVal) el.classList.add("up");
    if (val < prevVal) el.classList.add("down");
  }
}

function fmt(v) { return v == null ? "-" : v.toFixed(2); }

function changeLabel(cur, prev) {
  if (!prev) return '<span class="change-same">-</span>';
  var dHome = cur.home - prev.home;
  var dDraw = cur.draw == null || prev.draw == null ? 0 : cur.draw - prev.draw;
  var dAway = cur.away == null || prev.away == null ? 0 : cur.away - prev.away;
  var moved = Math.abs(dHome) + Math.abs(dDraw) + Math.abs(dAway);
  if (moved === 0) return '<span class="change-same">no change</span>';
  var parts = [];
  if (dHome !== 0) parts.push("H " + (dHome > 0 ? "+" : "") + dHome.toFixed(2));
  if (dDraw !== 0) parts.push("D " + (dDraw > 0 ? "+" : "") + dDraw.toFixed(2));
  if (dAway !== 0) parts.push("A " + (dAway > 0 ? "+" : "") + dAway.toFixed(2));
  var cls = (dHome + dDraw + dAway) > 0 ? "change-up" : "change-down";
  return '<span class="' + cls + '">' + parts.join(", ") + "</span>";
}

trackBtn.addEventListener("click", function () {
  if (tracking) {
    clearInterval(timerId);
    tracking = false;
    trackBtn.textContent = "Start tracking";
    trackBtn.classList.remove("tracking");
    setStatus("", "Paused");
  } else {
    if (!eventSelect.value) { setStatus("error", "Select a live event first"); return; }
    history = [];
    prevOdds = null;
    historyBody.innerHTML = "";
    tracking = true;
    trackBtn.textContent = "Stop";
    trackBtn.classList.add("tracking");
    tick();
    timerId = setInterval(tick, CONFIG.REFRESH_MS);
  }
});

exportBtn.addEventListener("click", function () {
  if (!history.length) return;
  var lines = ["time,home,draw,away"];
  history.slice().reverse().forEach(function (r) {
    lines.push([r.time.toISOString(), r.home, r.draw, r.away].join(","));
  });
  var blob = new Blob([lines.join("\n")], { type: "text/csv" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "odds-history.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});

function setStatus(cls, msg) {
  statusEl.className = "status " + cls;
  statusEl.textContent = msg;
}

loadEvents();
setInterval(loadEvents, 60000);
