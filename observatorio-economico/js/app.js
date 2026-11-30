const modules = [
  "inflacion",
  "tipo-cambio",
  "remesas",
  "canasta-basica",
  "salario-minimo",
  "recaudacion-sat",
  "empleo",
  "pobreza",
  "pib",
  "exportaciones",
  "importaciones",
  "combustibles",
  "deuda-publica"
];

const moduleLabels = {
  "inflacion": "Inflación",
  "tipo-cambio": "Tipo de cambio",
  "remesas": "Remesas",
  "canasta-basica": "Canasta básica",
  "salario-minimo": "Salario mínimo",
  "recaudacion-sat": "Recaudación SAT",
  "empleo": "Empleo",
  "pobreza": "Pobreza",
  "pib": "PIB",
  "exportaciones": "Exportaciones",
  "importaciones": "Importaciones",
  "combustibles": "Combustibles",
  "deuda-publica": "Deuda pública"
};

const apiBaseUrl = (window.DASHBOARD_GT_CONFIG?.apiBaseUrl || "").trim().replace(/\/+$/, "");
const hasRemoteApi = Boolean(apiBaseUrl);
const cacheKey = "observatorio-eaclepe-indicators-v2";
const updateKey = "observatorio-eaclepe-last-update-v2";
let chart;
let indicators = [];

const nav = document.querySelector("#moduleNav");
const summaryGrid = document.querySelector("#summaryGrid");
const activeTitle = document.querySelector("#activeTitle");
const activeBadge = document.querySelector("#activeBadge");
const activeDescription = document.querySelector("#activeDescription");
const themeToggle = document.querySelector("#themeToggle");
const themeLabel = document.querySelector("#themeLabel");
const themeIcon = document.querySelector("#themeIcon");
const syncButton = document.querySelector("#syncButton");
const syncLabel = document.querySelector("#syncLabel");
const syncStatus = document.querySelector("#syncStatus");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function getEmbeddedIndicator(key) {
  return (window.DEMO_INDICATORS || []).find((item) => item.slug === key);
}

function getEmbeddedIndicators() {
  return modules.map(getEmbeddedIndicator).filter(Boolean);
}

function ensureChartEngine() {
  if (window.Chart) return;
  window.Chart = class BasicChart {
    constructor(canvas, config) {
      this.canvas = canvas;
      this.config = config;
      this.draw();
    }

    destroy() {
      const ctx = this.canvas.getContext("2d");
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    draw() {
      const ctx = this.canvas.getContext("2d");
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      const values = this.config.data.datasets[0].data;
      const labels = this.config.data.labels;
      const width = rect.width;
      const height = rect.height;
      const padding = 42;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = max - min || 1;
      const color = this.config.data.datasets[0].borderColor || "#0d7c66";

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(120, 130, 145, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, height - padding);
      ctx.lineTo(width - padding, height - padding);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      values.forEach((value, index) => {
        const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
        const y = height - padding - ((value - min) / range) * (height - padding * 2);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.font = "12px Segoe UI, Arial, sans-serif";
      ctx.textAlign = "center";
      labels.forEach((label, index) => {
        const x = padding + (index * (width - padding * 2)) / Math.max(labels.length - 1, 1);
        ctx.fillText(label, x, height - 14);
      });
    }
  };
}

function formatValue(indicator) {
  const value = Number(indicator.demo_value);
  const formatted = Number.isFinite(value)
    ? value.toLocaleString("es-GT", { maximumFractionDigits: 2 })
    : String(indicator.demo_value ?? "");
  return `${formatted} ${indicator.unit || ""}`.trim();
}

function isDemoIndicator(indicator) {
  return !indicator?.data_status || String(indicator.data_status).toUpperCase().includes("DEMO");
}

function setStatus(message) {
  if (syncStatus) syncStatus.textContent = message;
}

function saveCache(items) {
  try {
    localStorage.setItem(cacheKey, JSON.stringify(items));
    localStorage.setItem(updateKey, new Date().toISOString());
  } catch {
    // Ignore storage quota or private mode restrictions.
  }
}

function readCache() {
  try {
    const cached = localStorage.getItem(cacheKey);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
}

function getLastUpdateLabel() {
  try {
    const stored = localStorage.getItem(updateKey);
    if (!stored) return "Instantáneas locales cargadas.";
    return `Última carga: ${new Date(stored).toLocaleString("es-GT")}`;
  } catch {
    return "Instantáneas locales cargadas.";
  }
}

function renderSummary(items) {
  summaryGrid.innerHTML = items.map((item) => {
    const demo = isDemoIndicator(item);
    return `
    <article class="metric-card" data-card-module="${escapeHtml(item.slug)}" tabindex="0" role="button">
      <div class="demo-badge">${demo ? "DEMO" : "OFICIAL"}</div>
      <h3>${escapeHtml(item.name)}</h3>
      <p class="metric-value">${escapeHtml(formatValue(item))}</p>
      <p class="metric-meta">${escapeHtml(item.period)} | ${demo ? "Fuente futura" : "Fuente"}: ${escapeHtml(item.future_source)}</p>
    </article>
  `;
  }).join("");

  summaryGrid.onclick = (event) => {
    const card = event.target.closest("[data-card-module]");
    if (card) selectModule(card.dataset.cardModule);
  };
  summaryGrid.onkeydown = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-card-module]");
    if (!card) return;
    event.preventDefault();
    selectModule(card.dataset.cardModule);
  };
}

function renderNav() {
  const bySlug = new Map(indicators.map((item) => [item.slug, item]));
  nav.innerHTML = modules.map((key) => {
    const item = bySlug.get(key);
    const demo = isDemoIndicator(item);
    return `
    <button class="module-button" type="button" data-module="${escapeHtml(key)}" aria-current="false">
      <span>${escapeHtml(moduleLabels[key] || key)}</span>
      <span class="demo-badge">${demo ? "DEMO" : "OFICIAL"}</span>
    </button>
  `;
  }).join("");

  nav.onclick = (event) => {
    const button = event.target.closest("[data-module]");
    if (!button) return;
    selectModule(button.dataset.module);
  };
}

async function loadLocalIndicator(key) {
  const candidateUrls = [`./data/demo/${key}.json`, `../data/demo/${key}.json`];
  for (const url of candidateUrls) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) return await response.json();
    } catch {
      // Fall through to next source
    }
  }
  const embedded = getEmbeddedIndicator(key);
  if (!embedded) throw new Error(`No se pudo cargar el indicador local: ${key}`);
  return embedded;
}

async function loadLocalIndicators() {
  const embedded = getEmbeddedIndicators();
  if (location.protocol === "file:" && embedded.length === modules.length) return embedded;
  return Promise.all(modules.map(loadLocalIndicator));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 3000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchRemoteIndicators() {
  const response = await fetchWithTimeout(`${apiBaseUrl}/api/indicadores`, { cache: "no-store" });
  if (!response.ok) throw new Error("API no disponible");
  return response.json();
}

async function syncIndicators(manual = false) {
  if (!hasRemoteApi) {
    indicators = await loadLocalIndicators();
    saveCache(indicators);
    renderNav();
    renderSummary(indicators);
    selectModule(document.querySelector(".module-button[aria-current='true']")?.dataset.module || "inflacion");
    setStatus(`${getLastUpdateLabel()} | Modo estático verificado (datos DEMO locales).`);
    return;
  }

  try {
    setStatus(manual ? "Consultando API configurada..." : "Buscando actualización remota...");
    const remoteItems = await fetchRemoteIndicators();
    indicators = modules.map((key) => remoteItems.find((item) => item.slug === key)).filter(Boolean);
    if (indicators.length < modules.length) {
      const localItems = await loadLocalIndicators();
      const remoteMap = new Map(indicators.map((item) => [item.slug, item]));
      indicators = localItems.map((item) => remoteMap.get(item.slug) || item);
    }
    saveCache(indicators);
    renderNav();
    renderSummary(indicators);
    selectModule(document.querySelector(".module-button[aria-current='true']")?.dataset.module || "inflacion");
    setStatus(`${getLastUpdateLabel()} | API remota conectada.`);
  } catch {
    const cached = readCache();
    indicators = cached || await loadLocalIndicators();
    if (!cached) saveCache(indicators);
    renderSummary(indicators);
    renderNav();
    selectModule(document.querySelector(".module-button[aria-current='true']")?.dataset.module || "inflacion");
    setStatus(`${getLastUpdateLabel()} | API no disponible; mostrando datos DEMO locales.`);
  }
}

function selectModule(key) {
  const item = indicators.find((indicator) => indicator.slug === key);
  if (!item) return;

  document.querySelectorAll(".module-button").forEach((button) => {
    button.setAttribute("aria-current", String(button.dataset.module === key));
  });

  activeTitle.textContent = item.name;
  const demo = isDemoIndicator(item);
  if (activeBadge) {
    activeBadge.textContent = demo ? "DEMO" : "OFICIAL";
  }
  activeDescription.textContent = demo
    ? `${item.description} Dato de ejemplo marcado como DEMO (no oficial). Fuente oficial prevista: ${item.future_source}.`
    : `${item.description} Estado: ${item.data_status}. Fuente: ${item.future_source}.`;

  const ctx = document.querySelector("#indicatorChart");
  const labels = item.series.map((point) => point.period);
  const values = item.series.map((point) => point.value);
  const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0d7c66";

  ensureChartEngine();
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: `${item.name} (${demo ? "DEMO" : "OFICIAL"})`,
        data: values,
        borderColor: color,
        backgroundColor: `${color}33`,
        borderWidth: 3,
        pointRadius: 4,
        tension: 0.32,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${context.parsed.y} ${item.unit}`
          }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: (value) => `${value} ${item.unit}`
          }
        }
      }
    }
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("observatorio-theme", theme);
  } catch {
    // Ignore storage errors
  }
  const isDark = theme === "dark";
  themeLabel.textContent = isDark ? "Modo claro" : "Modo oscuro";
  themeIcon.textContent = isDark ? "☀" : "☾";
  const current = document.querySelector(".module-button[aria-current='true']");
  if (current) selectModule(current.dataset.module);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  applyTheme(current === "dark" ? "light" : "dark");
});

syncButton.addEventListener("click", () => syncIndicators(true));

async function init() {
  if (syncLabel) {
    syncLabel.textContent = hasRemoteApi ? "Sincronizar API" : "Recargar instantáneas";
  }
  let initialTheme = "light";
  try {
    initialTheme = localStorage.getItem("observatorio-theme") || "light";
  } catch {
    initialTheme = "light";
  }
  applyTheme(initialTheme);
  indicators = await loadLocalIndicators();
  renderNav();
  renderSummary(indicators);
  selectModule("inflacion");
  if (hasRemoteApi) {
    syncIndicators(false);
    setInterval(() => syncIndicators(false), 60 * 1000);
  } else {
    saveCache(indicators);
    setStatus(`${getLastUpdateLabel()} | Modo estático verificado (datos DEMO locales).`);
  }
}

init().catch((error) => {
  summaryGrid.textContent = "";
  const article = document.createElement("article");
  article.className = "notice";
  const strong = document.createElement("strong");
  strong.textContent = "Error: ";
  article.append(strong, String(error?.message || error || "Error inesperado"));
  summaryGrid.append(article);
});
