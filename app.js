// ═══════════════════════════════════════════════
// app.js — Main Controller
// ═══════════════════════════════════════════════

// ── TAB SWITCHING ──
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

// ── RENDER RESUME ──
function render() {
  readFormToState();
  document.getElementById("resume-output").innerHTML = buildResume(state);
  applyTheme(activeThemeId);
}

function readFormToState() {
  const f = id => document.getElementById(id)?.value || "";
  state.name     = f("f-name");
  state.role     = f("f-role");
  state.badge    = f("f-badge");
  state.summary  = f("f-summary");
  state.phone    = f("f-phone");
  state.email    = f("f-email");
  state.location = f("f-location");
  state.linkedin = f("f-linkedin");
  state.photo    = f("f-photo");
  state.yexp     = f("f-yexp");
  state.dexp     = f("f-dexp");
  state.comp     = f("f-comp");
  state.expert   = f("f-expert");
}

function fillFormFromState() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ""; };
  set("f-name",     state.name);
  set("f-role",     state.role);
  set("f-badge",    state.badge);
  set("f-summary",  state.summary);
  set("f-phone",    state.phone);
  set("f-email",    state.email);
  set("f-location", state.location);
  set("f-linkedin", state.linkedin);
  set("f-photo",    state.photo);
  set("f-yexp",     state.yexp);
  set("f-dexp",     state.dexp);
  set("f-comp",     state.comp);
  set("f-expert",   state.expert);

  renderSkillsList();
  renderToolsList();
  renderLangsList();
  renderExpList();
  renderEduList();
  renderAchList();
  renderFtagsList();
}

// ── DYNAMIC: SKILLS ──
function renderSkillsList() {
  const container = document.getElementById("skills-list");
  container.innerHTML = state.skills.map((sk, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('skills',${i})">✕</button>
      <label>Icon (emoji)</label>
      <input value="${sk.icon||''}" oninput="state.skills[${i}].icon=this.value;render()" style="width:60px;display:inline-block">
      <input value="${sk.name||''}" oninput="state.skills[${i}].name=this.value;render()" placeholder="Skill Name" style="width:calc(100% - 68px);display:inline-block;margin-left:4px">
      <div class="dot-slider">
        <label>Level: ${sk.dots||5}/5</label>
        <input type="range" min="1" max="5" value="${sk.dots||5}"
          oninput="state.skills[${i}].dots=+this.value;this.previousElementSibling.textContent='Level: '+this.value+'/5';render()">
      </div>
    </div>`).join("");
}

function addSkill() {
  state.skills.push({ icon: "🔧", name: "New Skill", dots: 3 });
  renderSkillsList();
  render();
}

// ── DYNAMIC: TOOLS ──
function renderToolsList() {
  const container = document.getElementById("tools-list");
  container.innerHTML = state.tools.map((t, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('tools',${i})">✕</button>
      <input value="${t.icon||''}" oninput="state.tools[${i}].icon=this.value;render()" placeholder="Icon" style="width:50px;display:inline-block">
      <input value="${t.name||''}" oninput="state.tools[${i}].name=this.value;render()" placeholder="Tool Name" style="width:calc(100% - 58px);display:inline-block;margin-left:4px">
    </div>`).join("");
}

function addTool() {
  state.tools.push({ icon: "🔧", name: "New Tool" });
  renderToolsList();
  render();
}

// ── DYNAMIC: LANGUAGES ──
function renderLangsList() {
  const container = document.getElementById("langs-list");
  container.innerHTML = state.langs.map((l, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('langs',${i})">✕</button>
      <input value="${l}" oninput="state.langs[${i}]=this.value;render()" placeholder="Language">
    </div>`).join("");
}

function addLang() {
  state.langs.push("New Language");
  renderLangsList();
  render();
}

// ── DYNAMIC: EXPERIENCE ──
function renderExpList() {
  const container = document.getElementById("exp-list");
  container.innerHTML = state.experience.map((job, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('experience',${i})">✕</button>
      <label>Job Title</label>
      <input value="${job.title||''}" oninput="state.experience[${i}].title=this.value;render()" placeholder="DevOps Engineer">
      <label>Company Name</label>
      <input value="${job.company||''}" oninput="state.experience[${i}].company=this.value;render()" placeholder="Company Name">
      <label>Date Range</label>
      <input value="${job.dates||''}" oninput="state.experience[${i}].dates=this.value;render()" placeholder="Jan 2020 – Dec 2022">
      <label>Bullet Points (ek line = ek bullet)</label>
      <textarea rows="5" oninput="state.experience[${i}].bullets=this.value.split('\\n').filter(Boolean);render()"
        placeholder="Kaam kiya... (har naya kaam naye line mein)">${(job.bullets||[]).join("\n")}</textarea>
    </div>`).join("");
}

function addExp() {
  state.experience.push({ title: "", company: "", dates: "", bullets: [] });
  renderExpList();
  render();
}

// ── DYNAMIC: EDUCATION ──
function renderEduList() {
  const container = document.getElementById("edu-list");
  container.innerHTML = state.education.map((e, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('education',${i})">✕</button>
      <label>Icon</label>
      <input value="${e.icon||'🎓'}" oninput="state.education[${i}].icon=this.value;render()" style="width:50px;display:inline-block">
      <label>Degree / Course</label>
      <input value="${e.degree||''}" oninput="state.education[${i}].degree=this.value;render()" placeholder="B.Tech — Computer Science">
      <label>Institute / University</label>
      <input value="${e.institute||''}" oninput="state.education[${i}].institute=this.value;render()" placeholder="MDU Rohtak">
      <label>Year</label>
      <input value="${e.year||''}" oninput="state.education[${i}].year=this.value;render()" placeholder="2009 – 2013">
    </div>`).join("");
}

function addEdu() {
  state.education.push({ icon: "🎓", degree: "", institute: "", year: "" });
  renderEduList();
  render();
}

// ── DYNAMIC: ACHIEVEMENTS ──
function renderAchList() {
  const container = document.getElementById("ach-list");
  container.innerHTML = state.achievements.map((a, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('achievements',${i})">✕</button>
      <input value="${a.icon||'🏆'}" oninput="state.achievements[${i}].icon=this.value;render()" placeholder="Icon" style="width:50px;display:inline-block">
      <textarea rows="3" oninput="state.achievements[${i}].text=this.value;render()"
        placeholder="Achievement ka description...">${a.text||''}</textarea>
    </div>`).join("");
}

function addAch() {
  state.achievements.push({ icon: "🏆", text: "" });
  renderAchList();
  render();
}

// ── DYNAMIC: FOOTER TAGS ──
function renderFtagsList() {
  const container = document.getElementById("ftags-list");
  container.innerHTML = state.ftags.map((t, i) => `
    <div class="dyn-item">
      <button class="remove-btn" onclick="removeItem('ftags',${i})">✕</button>
      <input value="${t}" oninput="state.ftags[${i}]=this.value;render()" placeholder="☁️ Tag Name">
    </div>`).join("");
}

function addFtag() {
  state.ftags.push("🔧 New Tag");
  renderFtagsList();
  render();
}

// ── REMOVE ITEM ──
function removeItem(key, idx) {
  state[key].splice(idx, 1);
  // Re-render the right list
  const fns = {
    skills: renderSkillsList,
    tools: renderToolsList,
    langs: renderLangsList,
    experience: renderExpList,
    education: renderEduList,
    achievements: renderAchList,
    ftags: renderFtagsList,
  };
  fns[key] && fns[key]();
  render();
}

// ── SAMPLE & CLEAR ──
function loadSample() {
  state = JSON.parse(JSON.stringify(SAMPLE_DATA));
  fillFormFromState();
  render();
}

function clearAll() {
  if (!confirm("Sab data clear ho jaayega. Confirm?")) return;
  state = {
    name:"", role:"", badge:"", summary:"", phone:"", email:"", location:"",
    linkedin:"", photo:"", yexp:"", dexp:"", comp:"", expert:"",
    skills:[], tools:[], langs:[], experience:[], education:[], achievements:[], ftags:[]
  };
  fillFormFromState();
  render();
}

// ── INIT ──
window.addEventListener("DOMContentLoaded", () => {
  initThemeSwatches();
  fillFormFromState();
  render();
});
