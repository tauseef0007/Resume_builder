// ═══════════════════════════════════════════════
// builder.js — Resume HTML Generator
// ═══════════════════════════════════════════════

function buildResume(s) {
  const nameParts = (s.name || "Your Name").trim().split(" ");
  const lastName = nameParts.pop();
  const firstName = nameParts.join(" ");

  const photoHTML = s.photo
    ? `<img src="${s.photo}" alt="Profile Photo">`
    : `<span class="photo-placeholder">👤</span>`;

  const statsHTML = `
    <div class="stat"><div class="stat-n">${s.yexp || "0+"}</div><div class="stat-l">Years Exp.</div></div>
    <div class="stat"><div class="stat-n">${s.dexp || "0+"}</div><div class="stat-l">Cloud/DevOps</div></div>
    <div class="stat"><div class="stat-n">${s.comp || "0"}</div><div class="stat-l">Companies</div></div>
    <div class="stat"><div class="stat-n">${s.expert || "—"}</div><div class="stat-l">Expert</div></div>
  `;

  const contactsHTML = [
    s.phone    ? `<div class="hc"><div class="hc-icon">📞</div>${s.phone}</div>` : "",
    s.email    ? `<div class="hc"><div class="hc-icon">✉️</div>${s.email}</div>` : "",
    s.location ? `<div class="hc"><div class="hc-icon">📍</div>${s.location}</div>` : "",
    s.linkedin ? `<div class="hc"><div class="hc-icon">🔗</div>${s.linkedin}</div>` : "",
  ].join("");

  // Skills
  const skillsHTML = (s.skills || []).map(sk => {
    const dots = Array.from({length: 5}, (_, i) =>
      `<div class="${i < (sk.dots||5) ? 'dot-f' : 'dot-e'}"></div>`
    ).join("");
    return `
      <div class="skill-item">
        <div class="skill-icon">${sk.icon || "🔧"}</div>
        <span class="skill-name">${sk.name}</span>
        <div class="skill-dots">${dots}</div>
      </div>`;
  }).join("");

  // Tools
  const toolsHTML = (s.tools || []).map(t =>
    `<div class="tool-badge"><span>${t.icon || "🔧"}</span>${t.name}</div>`
  ).join("");

  // Languages
  const langsHTML = (s.langs || []).map(l =>
    `<div class="lang-item"><div class="lang-dot"></div>${l}</div>`
  ).join("");

  // Experience
  const expHTML = (s.experience || []).map(job => {
    const bullets = (job.bullets || []).map(b => `<li>${b}</li>`).join("");
    return `
      <div class="job">
        <div class="job-head">
          <div class="job-title">${job.title || "Job Title"}</div>
          <span class="job-badge">${job.dates || "Dates"}</span>
        </div>
        <div class="job-company">🏢 ${job.company || "Company"}</div>
        <ul class="job-bullets">${bullets}</ul>
      </div>`;
  }).join("");

  // Education
  const eduHTML = (s.education || []).map(e => `
    <div class="edu-card">
      <div class="edu-icon">${e.icon || "🎓"}</div>
      <div>
        <div class="edu-deg">${e.degree || "Degree"}</div>
        <div class="edu-inst">${e.institute || "Institute"}</div>
      </div>
      <div class="edu-year">${e.year || "Year"}</div>
    </div>`
  ).join("");

  // Achievements
  const achHTML = (s.achievements || []).map(a => `
    <div class="ach-item">
      <div class="ach-icon">${a.icon || "🏆"}</div>
      <div class="ach-text">${a.text}</div>
    </div>`
  ).join("");

  // Footer tags
  const ftagsHTML = (s.ftags || []).map(t => `<span class="ftag">${t}</span>`).join("");

  return `
    <!-- HERO -->
    <div class="hero">
      <div class="hero-photo">
        <div class="photo-box">${photoHTML}</div>
      </div>
      <div class="hero-info">
        <div class="hero-badge">${s.badge || "Professional"}</div>
        <div class="hero-name">${firstName} <span>${lastName}</span></div>
        <div class="hero-role">${s.role || "Your Role"}</div>
        <div class="hero-stats">${statsHTML}</div>
        <div class="hero-contacts">${contactsHTML}</div>
      </div>
    </div>

    <!-- BODY -->
    <div class="body-wrap">

      <!-- SIDEBAR -->
      <div class="sidebar">
        <div class="s-section">
          <div class="s-title">Core Skills</div>
          ${skillsHTML}
        </div>
        <div class="s-section">
          <div class="s-title">Tools & Stack</div>
          <div class="tools-wrap">${toolsHTML}</div>
        </div>
        <div class="s-section">
          <div class="s-title">Personal Info</div>
          <div class="pi"><div class="pi-key">Location</div><div class="pi-val">${s.location || "—"}</div></div>
          ${s.email ? `<div class="pi"><div class="pi-key">Email</div><div class="pi-val">${s.email}</div></div>` : ""}
          ${s.phone ? `<div class="pi"><div class="pi-key">Phone</div><div class="pi-val">${s.phone}</div></div>` : ""}
        </div>
        <div class="s-section">
          <div class="s-title">Languages</div>
          ${langsHTML}
        </div>
      </div>

      <!-- MAIN -->
      <div class="main">

        ${s.summary ? `
        <div class="m-section">
          <div class="m-title">
            <div class="m-title-icon">👤</div>
            <div class="m-title-text">Professional Summary</div>
          </div>
          <div class="summary-box">${s.summary}</div>
        </div>` : ""}

        ${s.experience && s.experience.length ? `
        <div class="m-section">
          <div class="m-title">
            <div class="m-title-icon">💼</div>
            <div class="m-title-text">Professional Experience</div>
          </div>
          ${expHTML}
        </div>` : ""}

        ${s.education && s.education.length ? `
        <div class="m-section">
          <div class="m-title">
            <div class="m-title-icon">🎓</div>
            <div class="m-title-text">Education</div>
          </div>
          ${eduHTML}
        </div>` : ""}

        ${s.achievements && s.achievements.length ? `
        <div class="m-section">
          <div class="m-title">
            <div class="m-title-icon">🏆</div>
            <div class="m-title-text">Key Achievements</div>
          </div>
          <div class="ach-grid">${achHTML}</div>
        </div>` : ""}

      </div>
    </div>

    <!-- FOOTER -->
    <div class="footer-bar">
      <div class="footer-tags">${ftagsHTML}</div>
      <div class="footer-sig">${s.name || "Your Name"}</div>
    </div>
  `;
}
