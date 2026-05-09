// ═══════════════════════════════════════════════
// theme.js — Color Themes for Resume
// ═══════════════════════════════════════════════

const THEMES = [
  {
    id: "ocean",
    name: "Ocean Dark",
    colors: { "r-header-bg": "#0D1B2A", "r-header-bg2": "#1a2f4a", "r-sidebar-bg": "#162032", "r-accent": "#00BCD4", "r-blue": "#1565C0", "r-blue2": "#1976D2", "r-blue3": "#E3F0FF" },
    preview: "linear-gradient(135deg,#0D1B2A,#00BCD4)",
  },
  {
    id: "emerald",
    name: "Emerald",
    colors: { "r-header-bg": "#064E3B", "r-header-bg2": "#065F46", "r-sidebar-bg": "#022C22", "r-accent": "#34D399", "r-blue": "#059669", "r-blue2": "#10B981", "r-blue3": "#D1FAE5" },
    preview: "linear-gradient(135deg,#064E3B,#34D399)",
  },
  {
    id: "royal",
    name: "Royal Purple",
    colors: { "r-header-bg": "#1E0A3C", "r-header-bg2": "#2D1B6E", "r-sidebar-bg": "#140727", "r-accent": "#A78BFA", "r-blue": "#7C3AED", "r-blue2": "#8B5CF6", "r-blue3": "#EDE9FE" },
    preview: "linear-gradient(135deg,#1E0A3C,#A78BFA)",
  },
  {
    id: "crimson",
    name: "Crimson",
    colors: { "r-header-bg": "#1C0A0A", "r-header-bg2": "#3B0F0F", "r-sidebar-bg": "#120606", "r-accent": "#F87171", "r-blue": "#DC2626", "r-blue2": "#EF4444", "r-blue3": "#FEE2E2" },
    preview: "linear-gradient(135deg,#1C0A0A,#F87171)",
  },
  {
    id: "slate",
    name: "Classic Slate",
    colors: { "r-header-bg": "#1E293B", "r-header-bg2": "#334155", "r-sidebar-bg": "#0F172A", "r-accent": "#38BDF8", "r-blue": "#0284C7", "r-blue2": "#0EA5E9", "r-blue3": "#E0F2FE" },
    preview: "linear-gradient(135deg,#1E293B,#38BDF8)",
  },
  {
    id: "gold",
    name: "Midnight Gold",
    colors: { "r-header-bg": "#1A1200", "r-header-bg2": "#2D1F00", "r-sidebar-bg": "#110C00", "r-accent": "#FBBF24", "r-blue": "#D97706", "r-blue2": "#F59E0B", "r-blue3": "#FEF9C3" },
    preview: "linear-gradient(135deg,#1A1200,#FBBF24)",
  },
];

let activeThemeId = "ocean";

function initThemeSwatches() {
  const container = document.getElementById("theme-swatches");
  container.innerHTML = THEMES.map(t => `
    <div class="swatch ${t.id === activeThemeId ? 'active' : ''}"
         onclick="applyTheme('${t.id}')"
         title="${t.name}">
      <div class="swatch-preview" style="background:${t.preview}"></div>
      ${t.name}
    </div>
  `).join("");
}

function applyTheme(id) {
  activeThemeId = id;
  const theme = THEMES.find(t => t.id === id);
  if (!theme) return;

  const resume = document.querySelector(".resume");
  Object.entries(theme.colors).forEach(([key, val]) => {
    resume.style.setProperty(`--${key}`, val);
  });

  // Sync color pickers
  document.getElementById("t-header-bg").value = theme.colors["r-header-bg"];
  document.getElementById("t-accent").value    = theme.colors["r-accent"];
  document.getElementById("t-blue").value      = theme.colors["r-blue"];
  document.getElementById("t-sidebar").value   = theme.colors["r-sidebar-bg"];

  // Update swatch UI
  document.querySelectorAll(".swatch").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".swatch").forEach(el => {
    if (el.title === theme.name) el.classList.add("active");
  });
}

function applyCustomTheme() {
  const resume = document.querySelector(".resume");
  const hbg  = document.getElementById("t-header-bg").value;
  const acc  = document.getElementById("t-accent").value;
  const blue = document.getElementById("t-blue").value;
  const side = document.getElementById("t-sidebar").value;

  resume.style.setProperty("--r-header-bg", hbg);
  resume.style.setProperty("--r-header-bg2", lighten(hbg, 20));
  resume.style.setProperty("--r-accent", acc);
  resume.style.setProperty("--r-blue", blue);
  resume.style.setProperty("--r-blue2", lighten(blue, 15));
  resume.style.setProperty("--r-sidebar-bg", side);

  // Deselect swatches
  document.querySelectorAll(".swatch").forEach(el => el.classList.remove("active"));
}

// Simple hex lightener
function lighten(hex, amount) {
  let num = parseInt(hex.slice(1), 16);
  let r = Math.min(255, (num >> 16) + amount);
  let g = Math.min(255, ((num >> 8) & 0xff) + amount);
  let b = Math.min(255, (num & 0xff) + amount);
  return "#" + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join("");
}
