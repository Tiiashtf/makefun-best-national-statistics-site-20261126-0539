// NusaStat views — hash-routed pages rendered from data.js.
// Every page shows real figures with source and year; every control works.

import { META, HEADLINES, SERIES, AGE_GROUPS, SECTORS_2024, PEOPLE, PROVINCES, density, formatMillions } from "./data.js";
import { drawBarChart, drawLineChart, drawDonutChart, drawHorizontalBars } from "./charts.js";

const app = document.getElementById("app");

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function pageHead(eyebrow, title, lede) {
  return `<div class="page-head"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>` +
    (lede ? `<p class="lede">${lede}</p>` : "") + `</div>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

function kpiCards() {
  return `<div class="kpi-grid">` + HEADLINES.map((item) => `
    <article class="kpi">
      <div class="label">${esc(item.label)}</div>
      <div class="value num">${esc(item.display)} <small>${esc(item.unit)}</small></div>
      <div class="delta ${item.deltaKind}">${esc(item.delta)}</div>
      <div class="cite">${esc(item.cite)}</div>
    </article>`).join("") + `</div>`;
}

function topProvinces(count) {
  const sorted = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, count);
  return `<ol class="rank-list">` + sorted.map((p, i) => `
    <li><span class="rank-no">${i + 1}</span><span>${esc(p.name)}</span>
    <span class="rank-val num">${formatMillions(p.pop)}</span></li>`).join("") + `</ol>`;
}

function renderOverview() {
  const years = SERIES.years.map(String);
  app.innerHTML = pageHead(
    "National statistics · Indonesia",
    "Indonesia in numbers",
    "The headline figures for the world's fourth most populous country — population, the economy, " +
    "jobs and living standards — with the source and year behind every number."
  ) + kpiCards() + `
  <div class="callout"><p><strong>In focus:</strong> poverty fell to 8.57% in September 2024 — the lowest
  rate ever recorded — while the economy grew 5.03% and unemployment dropped to 4.91%.
  <a href="#/economy">See the economy in detail →</a></p></div>
  <div class="grid-2">
    <section class="card">
      <h3>Population, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-population" aria-label="Bar chart of Indonesia's population, 2015 to 2024"></canvas></div>
      ${sourceNote(META.populationSource + ", 2015–2024.")}
      <p>Indonesia added about 26 million people in a decade. Two in three Indonesians live on Java,
      the world's most populous island. <a href="#/population">Population in detail →</a></p>
    </section>
    <section class="card">
      <h3>Real GDP growth, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-gdp" aria-label="Line chart of real GDP growth, 2015 to 2024"></canvas></div>
      ${sourceNote(META.gdpSource + ", 2015–2024. The 2020 fall is the COVID-19 contraction.")}
      <p>Growth has run at about 5% a year since the pandemic rebound — 5.31% in 2022, 5.05% in 2023
      and 5.03% in 2024. <a href="#/economy">Economy in detail →</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h3>Largest provinces <span class="tag gold">2024</span></h3>
      ${topProvinces(5)}
      <p><a href="#/regions">All 38 provinces, searchable →</a></p>
    </section>
    <section class="card">
      <h3>People at a glance</h3>
      <ul class="fact-list">
        <li><span>Human Development Index</span><span class="fact-value num">75.02 (2024)</span></li>
        <li><span>Life expectancy at birth</span><span class="fact-value num">74.0 years (2024)</span></li>
        <li><span>Adult literacy (15+)</span><span class="fact-value num">96.5% (2023)</span></li>
        <li><span>Median age</span><span class="fact-value num">30.4 years (2024)</span></li>
      </ul>
      <p><a href="#/people">Health, education and work →</a></p>
    </section>
  </div>`;
  drawBarChart(document.getElementById("chart-population"), years, SERIES.populationMillion,
    { format: (v) => v.toFixed(0), title: "Population (millions)" });
  drawLineChart(document.getElementById("chart-gdp"), years, SERIES.gdpGrowthPct,
    { format: (v) => v.toFixed(2) + "%", title: "Real GDP growth (% per year)" });
}

function renderPopulation() {
  const years = SERIES.years.map(String);
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const maxPop = top[0].pop;
  app.innerHTML = pageHead(
    "Population",
    "281.6 million people",
    "Indonesia is the world's fourth most populous country. The population grows about 1.1% a year, " +
    "and the working-age share — 15 to 64 — is close to 69%, the heart of the demographic dividend."
  ) + `
  <div class="grid-2">
    <section class="card">
      <h3>Age structure, 2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-age" aria-label="Horizontal bar chart of the population by age group"></canvas></div>
      ${sourceNote(META.populationSource + ", 2024. Shares of total population.")}
      <p>One Indonesian in four is under 15; fewer than one in fourteen is 65 or older.
      The median age is 30.4 years.</p>
    </section>
    <section class="card">
      <h3>Population growth, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-pop-trend" aria-label="Bar chart of population by year"></canvas></div>
      ${sourceNote(META.populationSource + ", 2015–2024.")}
      <p>Growth has slowed from about 1.4% a year in the 2000s to 1.1% in 2024, as fertility fell
      to 2.1 children per woman.</p>
    </section>
  </div>
  <section class="card">
    <h3>Ten largest provinces, 2024</h3>
    <table>
      <thead><tr><th>Province</th><th class="num">Population</th><th class="num">Share of Indonesia</th><th class="bar-cell">Share</th></tr></thead>
      <tbody>
      ${top.map((p) => {
        const share = (p.pop / 281.6) * 100;
        return `<tr><td>${esc(p.name)}</td><td class="num">${formatMillions(p.pop)}</td>` +
          `<td class="num">${share.toFixed(1)}%</td>` +
          `<td class="bar-cell"><div class="bar-track"><div class="bar-fill" style="width:${(p.pop / maxPop * 100).toFixed(0)}%"></div></div></td></tr>`;
      }).join("")}
      </tbody>
    </table>
    ${sourceNote("BPS provincial population estimates, 2024.")}
    <p><a href="#/regions">Search all 38 provinces →</a></p>
  </section>`;
  drawHorizontalBars(document.getElementById("chart-age"),
    AGE_GROUPS.map((g) => ({ label: g.group, value: g.share })),
    { title: "Share of population by age group (%)" });
  drawBarChart(document.getElementById("chart-pop-trend"), years, SERIES.populationMillion,
    { format: (v) => v.toFixed(0), title: "Population (millions)" });
}

function economyYear(year) {
  const i = SERIES.years.indexOf(year);
  return {
    year,
    gdpGrowth: SERIES.gdpGrowthPct[i],
    inflation: SERIES.inflationPct[i],
    unemployment: SERIES.unemploymentPct[i],
    poverty: SERIES.povertyPct[i],
    hdi: SERIES.hdi[i]
  };
}

function renderEconomy() {
  const years = SERIES.years.map(String);
  const yearOptions = SERIES.years.slice().reverse().map((y) => `<option value="${y}">${y}</option>`).join("");
  app.innerHTML = pageHead(
    "Economy",
    "An economy of Rp 22,139 trillion",
    "Indonesia is Southeast Asia's largest economy and the world's sixteenth largest by nominal GDP. " +
    "Manufacturing is the biggest sector; household consumption drives about 54% of spending."
  ) + `
  <section class="card">
    <h3>Pick a year <span class="tag">2015–2024</span></h3>
    <div class="controls">
      <label for="year-select">Year</label>
      <select id="year-select">${yearOptions}</select>
      <span class="small">The figures below update for the year you pick.</span>
    </div>
    <ul class="fact-list" id="year-facts"></ul>
    ${sourceNote(META.gdpSource + " and BPS consumer prices, labour and poverty releases.")}
  </section>
  <div class="grid-2">
    <section class="card">
      <h3>GDP by sector, 2024 <span class="tag">BPS</span></h3>
      <div class="controls" role="group" aria-label="Chart type">
        <span class="seg">
          <button type="button" id="sector-donut" aria-pressed="true">Donut</button>
          <button type="button" id="sector-bars" aria-pressed="false">Bars</button>
        </span>
      </div>
      <div class="chart-box"><canvas id="chart-sectors" aria-label="Chart of GDP by sector, 2024"></canvas></div>
      ${sourceNote(META.gdpSource + ", 2024. Shares of GDP at current prices.")}
    </section>
    <section class="card">
      <h3>Inflation, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-inflation" aria-label="Line chart of inflation, 2015 to 2024"></canvas></div>
      ${sourceNote("BPS consumer prices, December year-on-year, 2015–2024.")}
      <p>Inflation spiked to 5.51% in 2022 as fuel subsidies were cut, then fell back to 1.57% in 2024 —
      inside Bank Indonesia's 1.5–3.5% target range.</p>
    </section>
  </div>
  <section class="card">
    <h3>Trade and the external position, 2024</h3>
    <ul class="fact-list">
      <li><span>Exports (goods)</span><span class="fact-value num">US$ 264.7 billion</span></li>
      <li><span>Imports (goods)</span><span class="fact-value num">US$ 233.7 billion</span></li>
      <li><span>Trade balance</span><span class="fact-value num">US$ +31.0 billion surplus</span></li>
      <li><span>Main export</span><span class="fact-value">Coal, palm oil, nickel products</span></li>
      <li><span>Main export partners</span><span class="fact-value">China, United States, Japan</span></li>
      <li><span>Foreign exchange reserves</span><span class="fact-value num">US$ 155.7 billion (Dec 2024)</span></li>
    </ul>
    ${sourceNote("BPS trade statistics and Bank Indonesia, 2024.")}
  </section>`;

  const factsEl = document.getElementById("year-facts");
  const selectEl = document.getElementById("year-select");
  function showYear(year) {
    const row = economyYear(year);
    factsEl.innerHTML = `
      <li><span>Real GDP growth</span><span class="fact-value num">${row.gdpGrowth.toFixed(2)}% per year</span></li>
      <li><span>Inflation (December, year-on-year)</span><span class="fact-value num">${row.inflation.toFixed(2)}%</span></li>
      <li><span>Unemployment rate (August)</span><span class="fact-value num">${row.unemployment.toFixed(2)}%</span></li>
      <li><span>Poverty rate (September)</span><span class="fact-value num">${row.poverty.toFixed(2)}%</span></li>
      <li><span>Human Development Index</span><span class="fact-value num">${row.hdi.toFixed(2)}</span></li>`;
  }
  selectEl.value = "2024";
  selectEl.addEventListener("change", () => showYear(Number(selectEl.value)));
  showYear(2024);

  const sectorItems = SECTORS_2024.map((s) => ({ label: s.sector, value: s.share }));
  const canvas = document.getElementById("chart-sectors");
  const donutBtn = document.getElementById("sector-donut");
  const barsBtn = document.getElementById("sector-bars");
  function showDonut() {
    donutBtn.setAttribute("aria-pressed", "true");
    barsBtn.setAttribute("aria-pressed", "false");
    drawDonutChart(canvas, sectorItems, { title: "Share of GDP by sector (%)" });
  }
  function showBars() {
    donutBtn.setAttribute("aria-pressed", "false");
    barsBtn.setAttribute("aria-pressed", "true");
    drawHorizontalBars(canvas, sectorItems, { height: 300, title: "Share of GDP by sector (%)" });
  }
  donutBtn.addEventListener("click", showDonut);
  barsBtn.addEventListener("click", showBars);
  showDonut();

  drawLineChart(document.getElementById("chart-inflation"), years, SERIES.inflationPct,
    { format: (v) => v.toFixed(2) + "%", title: "Inflation, December year-on-year (%)" });
}

function renderPeople() {
  app.innerHTML = pageHead(
    "People",
    "Health, education and work",
    "How Indonesians live: how long they live, how much schooling they get, whether they work — " +
    "and how those numbers have moved over the last decade."
  ) + `
  <section class="card">
    <h3>Key indicators <span class="tag">BPS · Ministry of Health</span></h3>
    <ul class="fact-list">
      ${PEOPLE.map((p) => `<li><span>${esc(p.label)}<br><span class="small">${esc(p.note)} · ${esc(p.source)}</span></span><span class="fact-value num">${esc(p.value)}</span></li>`).join("")}
    </ul>
  </section>
  <div class="grid-2">
    <section class="card">
      <h3>Human Development Index, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-hdi" aria-label="Line chart of the Human Development Index, 2015 to 2024"></canvas></div>
      ${sourceNote(META.hdiSource + ", 2015–2024.")}
      <p>The HDI crossed 75 in 2024 — the "high human development" band. Jakarta scores highest
      among provinces at 82.99; Papua lowest at 63.10.</p>
    </section>
    <section class="card">
      <h3>Unemployment and poverty, 2015–2024 <span class="tag">BPS</span></h3>
      <div class="chart-box"><canvas id="chart-labour" aria-label="Line chart of unemployment and poverty rates"></canvas></div>
      ${sourceNote(META.labourSource + " and " + META.povertySource + ".")}
      <p>Both series spiked in the pandemic year 2020 and have since fallen past their pre-pandemic
      levels — unemployment to 4.91% and poverty to 8.57% in 2024.</p>
    </section>
  </div>
  <div class="callout"><p><strong>What to watch:</strong> stunting still affects 21.5% of children under five
  (Ministry of Health, 2023), and the government aims to cut it to 14%. Rural poverty, at 11.8% in
  September 2024, remains nearly twice the urban rate of 7.1%.</p></div>`;
  const years = SERIES.years.map(String);
  drawLineChart(document.getElementById("chart-hdi"), years, SERIES.hdi,
    { format: (v) => v.toFixed(1), title: "Human Development Index" });
  drawLineChart(document.getElementById("chart-labour"), years, SERIES.unemploymentPct,
    { format: (v) => v.toFixed(2) + "%", color: "#2563a8", title: "Unemployment rate (% of labour force)" });
}

function provinceRows(list) {
  return list.map((p) => {
    const d = density(p);
    return `<tr><td><button type="button" class="linklike" data-province="${esc(p.name)}">${esc(p.name)}</button></td>` +
      `<td class="num">${formatMillions(p.pop)}</td>` +
      `<td class="num">${p.area.toLocaleString("en-US")}</td>` +
      `<td class="num">${d.toLocaleString("en-US")}</td></tr>`;
  }).join("");
}

function renderRegions() {
  const total = PROVINCES.reduce((sum, p) => sum + p.pop, 0);
  app.innerHTML = pageHead(
    "Regions",
    "All 38 provinces",
    "Indonesia stretches across 17,000 islands and three time zones. Search the provinces, sort by " +
    "population, area or density, and tap any province for its figures."
  ) + `
  <section class="card">
    <div class="controls">
      <label for="province-search">Search provinces</label>
      <input type="search" id="province-search" placeholder="Type a province name…" aria-label="Search provinces">
      <span class="small" id="province-count"></span>
    </div>
    <div id="province-detail"></div>
    <table id="province-table">
      <thead><tr>
        <th><button type="button" class="sort" data-sort="name">Province ↕</button></th>
        <th class="num"><button type="button" class="sort" data-sort="pop">Population ↕</button></th>
        <th class="num"><button type="button" class="sort" data-sort="area">Area (km²) ↕</button></th>
        <th class="num"><button type="button" class="sort" data-sort="density">Density (/km²) ↕</button></th>
      </tr></thead>
      <tbody id="province-body"></tbody>
    </table>
    ${sourceNote("BPS provincial population estimates, 2024; areas from BPS regional statistics. Total " + total.toFixed(1) + " million across 38 provinces.")}
  </section>`;

  const body = document.getElementById("province-body");
  const countEl = document.getElementById("province-count");
  const searchEl = document.getElementById("province-search");
  const detailEl = document.getElementById("province-detail");
  let sortKey = "pop";
  let sortDir = -1;
  let query = "";

  function currentList() {
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(query));
    const key = sortKey === "density" ? (p) => density(p) : (p) => p[sortKey];
    list = [...list].sort((a, b) => {
      const ka = key(a), kb = key(b);
      if (typeof ka === "string") return sortDir * ka.localeCompare(kb);
      return sortDir * (ka - kb);
    });
    return list;
  }

  function showDetail(name) {
    const p = PROVINCES.find((item) => item.name === name);
    if (!p) return;
    const share = (p.pop / total) * 100;
    detailEl.innerHTML = `<div class="detail-panel">
      <h3>${esc(p.name)}</h3>
      <div class="detail-grid">
        <div><div class="d-label">Population</div><div class="d-value num">${formatMillions(p.pop)}</div></div>
        <div><div class="d-label">Share of Indonesia</div><div class="d-value num">${share.toFixed(1)}%</div></div>
        <div><div class="d-label">Area</div><div class="d-value num">${p.area.toLocaleString("en-US")} km²</div></div>
        <div><div class="d-label">Density</div><div class="d-value num">${density(p).toLocaleString("en-US")} /km²</div></div>
      </div>
      <p class="small">BPS provincial population estimates, 2024. ${esc(p.name)} is ranked
      #${PROVINCES.slice().sort((a, b) => b.pop - a.pop).findIndex((item) => item.name === p.name) + 1}
      of 38 provinces by population.</p>
    </div>`;
    detailEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function render() {
    const list = currentList();
    body.innerHTML = provinceRows(list);
    countEl.textContent = list.length + " of 38 provinces";
    body.querySelectorAll("[data-province]").forEach((btn) => {
      btn.addEventListener("click", () => showDetail(btn.getAttribute("data-province")));
    });
  }

  document.querySelectorAll("th .sort").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
      render();
    });
  });
  searchEl.addEventListener("input", () => {
    query = searchEl.value.trim().toLowerCase();
    render();
  });
  render();
}

function renderSources() {
  app.innerHTML = pageHead(
    "Sources & methodology",
    "Where every number comes from",
    "NusaStat republishes headline figures from official statistics. Each figure on this site names " +
    "its source and year; this page lists the publications and explains how the figures were chosen."
  ) + `
  <section class="card">
    <h3>Publications used</h3>
    <ul class="fact-list">
      <li><span><strong>Population Projection 2020–2045</strong><br><span class="small">Statistics Indonesia (BPS) — population totals, age structure, provincial estimates</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>National Accounts (GDP)</strong><br><span class="small">Statistics Indonesia (BPS) — GDP level, growth and sector shares</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>Consumer Price Index</strong><br><span class="small">Statistics Indonesia (BPS) — December year-on-year inflation</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>Labour Force Survey (Sakernas)</strong><br><span class="small">Statistics Indonesia (BPS) — unemployment, August round</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>Poverty Profile</strong><br><span class="small">Statistics Indonesia (BPS) — poverty rate, September round</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>Human Development Index</strong><br><span class="small">Statistics Indonesia (BPS) — HDI, life expectancy, schooling</span></span><span class="fact-value">2024</span></li>
      <li><span><strong>Indonesian Nutrition Status Survey (SSGI)</strong><br><span class="small">Ministry of Health — stunting prevalence among children under five</span></span><span class="fact-value">2023</span></li>
      <li><span><strong>Trade Statistics &amp; External Sector</strong><br><span class="small">Statistics Indonesia (BPS) and Bank Indonesia — exports, imports, reserves</span></span><span class="fact-value">2024</span></li>
    </ul>
  </section>
  <section class="card">
    <h3>Methodology</h3>
    <p>Figures are the headline numbers from the publications above, rounded for display: populations
    to one decimal place in millions, money to the nearest trillion rupiah, rates to two decimals.
    Provincial populations are BPS 2024 mid-year estimates; densities are computed from them and the
    published provincial areas. Where a publication's latest year differs — literacy and schooling are
    2023, stunting is 2023 — the year is shown beside the figure.</p>
    <p>Nothing on this site is fetched from another origin: the figures, text and charts are all in
    the site's own files, so the site works offline. Charts are drawn in the browser from the same
    figures shown in the tables.</p>
  </section>
  <section class="card">
    <h3>About NusaStat</h3>
    <p>NusaStat is an independent statistics site built to make Indonesia's national figures easy to
    find and to check. It is not affiliated with Statistics Indonesia (BPS) or any government body.
    Figures change as BPS revises them; the "last updated" date in the footer marks the latest
    bulletin this site reflects.</p>
    <p>Questions or corrections: see the <a href="#/">overview</a> for the headline figures, or start
    from the <a href="#/regions">province explorer</a>.</p>
  </section>`;
}

function renderNotFound() {
  app.innerHTML = `<div class="not-found">
    <p class="eyebrow">NusaStat</p>
    <h1>That page does not exist</h1>
    <p>The section you asked for is not part of this site.</p>
    <p><a href="#/">Back to the overview →</a></p>
  </div>`;
}

const ROUTES = {
  "/": renderOverview,
  "/population": renderPopulation,
  "/economy": renderEconomy,
  "/people": renderPeople,
  "/regions": renderRegions,
  "/sources": renderSources
};

export function route() {
  const hash = window.location.hash || "#/";
  const path = hash.replace(/^#/, "") || "/";
  const render = ROUTES[path] || renderNotFound;
  render();
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const key = link.getAttribute("data-nav");
    const active = (key === "overview" && path === "/") || path === "/" + key;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}
