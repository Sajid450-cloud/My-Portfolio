(function () {
  "use strict";
  const d = portfolio;
  const $ = (s) => document.querySelector(s);

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (v) => esc(v).replace(/\[[^\]]*\]/g, '<mark class="todo">$&</mark>');
  const isUrl = (u) => /^https?:\/\//i.test(u || "");
  const link = (url, label) => isUrl(url)
    ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : "";
  const list = (items, cls = "") => `<ul class="${cls}">${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;

  // Fill text placeholders
  document.querySelectorAll("[data-text]").forEach((el) => {
    el.innerHTML = t(d[el.dataset.text]);
  });
  document.title = `${d.name} | IT Portfolio`;

  // About
  const a = d.about;
  $("#about-body").innerHTML = `
    <p class="lead">${t(a.bio)}</p>
    <h3>Motivation</h3><p>${t(a.motivation)}</p>
    <div class="two">
      <div><h3>Interests</h3>${list(a.interests)}</div>
      <div><h3>Strengths</h3>${list(a.strengths)}</div>
    </div>
    <h3>Career direction</h3><p>${t(a.direction)}</p>`;

  $("#specialization").innerHTML = `<strong>Preferred specialization:</strong> ${t(d.specialization)}`;

  // Education / Experience timeline
  const timeline = (items) => `<ol class="timeline">${items.map((e) => `
    <li><h3>${t(e.title)}</h3>
      <p class="meta"><span>${t(e.place)}</span><span>${t(e.date)}</span></p>
      ${list(e.points || [])}</li>`).join("")}</ol>`;
  $("#education-body").innerHTML = timeline(d.education);
  $("#experience-body").innerHTML = timeline(d.experience);

  // Skills
  $("#skills-body").innerHTML = `<dl class="skills">${Object.entries(d.skills).map(([k, v]) =>
    `<div><dt>${t(k)}</dt><dd>${list(v, "chips")}</dd></div>`).join("")}</dl>`;

  // Projects (buttons open the inline demo modal)
  $("#projects-body").innerHTML = d.projects.map((p) => `
    <article class="project">
      <div class="project-banner" aria-hidden="true">&lt;/&gt; ${esc(p.banner || "")}</div>
      <div>
        <h3>${t(p.title)}</h3>
        ${p.tag ? `<p class="tag">${t(p.tag)}</p>` : ""}
        <h4>Problem</h4><p>${t(p.problem)}</p>
        <h4>Solution</h4><p>${t(p.solution)}</p>
        ${list(p.stack, "chips")}
        <p class="links">
          ${p.demoId ? `<button type="button" class="btn btn-solid" data-open-demo="${esc(p.demoId)}">Open demo</button>` : ""}
          ${link(p.code, "View source code")}
          ${link(p.live, "Visit live site")}
        </p>
      </div>
    </article>`).join("");

  // Case study
  const c = d.caseStudy;
  $("#case-body").innerHTML = `<h3>${t(c.project)}</h3><dl class="case">${[
    ["My role", c.role],
    ["Process", c.process],
    ["Implementation choices", c.choices],
    ["Challenges", c.challenges],
    ["Outcome", c.outcome]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join("")}</dl>`;

  // Certifications / Achievements
  const records = (items, empty) => items.length
    ? `<ul class="records">${items.map((r) => `<li><h3>${t(r.title)}</h3>
        <p class="meta"><span>${t(r.place)}</span><span>${t(r.date)}</span></p>
        ${link(r.link, "Verify certificate")}</li>`).join("")}</ul>`
    : `<p>${t(empty)}</p>`;
  $("#certifications-body").innerHTML = records(d.certifications, d.noCertifications);
  $("#achievements-body").innerHTML = records(d.achievements, d.noAchievements);

  // Optional sections
  $("#optional").innerHTML = d.optional.filter((s) => s.items.length).map((s) => `
    <section id="${esc(s.id)}" class="section tint"><div class="wrap split">
      <h2>${t(s.title)}</h2><div>${list(s.items)}</div></div></section>`).join("");

  // CV links
  document.querySelectorAll("[data-cv]").forEach((el) => { el.href = d.cv; });

  // Profiles + email
  const profiles = d.profiles.filter((p) => isUrl(p.url));
  $("#profiles-body").innerHTML = profiles.length
    ? profiles.map((p) => `<li>${link(p.url, p.label)}<span>${esc(p.url.replace(/^https?:\/\/(www\.)?/, ""))}</span></li>`).join("")
    : `<li><mark class="todo">[Add your GitHub and LinkedIn URLs in js/data.js]</mark></li>`;

  const validEmail = /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(d.email);
  $("#email").innerHTML = validEmail
    ? `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`
    : t(d.email);

  $("#footer-links").innerHTML =
    profiles.map((p) => `<li>${link(p.url, p.label)}</li>`).join("") +
    (validEmail ? `<li><a href="mailto:${esc(d.email)}">Email</a></li>` : "");
  $("#year").textContent = new Date().getFullYear();

  // Contact form
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    if (!validEmail) {
      $("#form-status").textContent = "The email address has not been set up yet.";
      return;
    }
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")}`;
    window.location.href = `mailto:${d.email}?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
    $("#form-status").textContent = `Draft requested. If no email app opened, write to ${d.email}.`;
  });

  /* ============================================================
     INLINE DEMO MODAL
     Opens the matching DEMOS[id] inside #demo-modal on the same page.
     ============================================================ */
  const modal = $("#demo-modal");
  const modalTitle = $("#demo-modal-title");
  const modalBody = $("#demo-modal-body");
  let lastFocus = null;

  function openDemo(id) {
    const demo = window.DEMOS && window.DEMOS[id];
    if (!demo || !modal) return;
    lastFocus = document.activeElement;
    modalTitle.textContent = demo.title || "Demo";
    modalBody.innerHTML = demo.html || "";
    // Inject scoped CSS once per demo
    if (demo.css) {
      const styleId = `demo-css-${id}`;
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = demo.css;
        document.head.appendChild(style);
      }
    }
    // Run init after the HTML is in the DOM
    if (typeof demo.init === "function") {
      try { demo.init(modalBody); } catch (e) { console.error(e); }
    }
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".demo-modal-close")?.focus();
  }

  function closeDemo() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modalBody.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-demo]");
    if (openBtn) {
      e.preventDefault();
      openDemo(openBtn.getAttribute("data-open-demo"));
      return;
    }
    if (e.target.closest("[data-close-modal]")) {
      closeDemo();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeDemo();
  });

  // Theme toggle
  const root = document.documentElement, themeBtn = $(".theme-btn");
  const setTheme = (mode) => {
    root.dataset.theme = mode;
    themeBtn.textContent = mode === "dark" ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile menu
  const btn = $(".menu-btn"), nav = $("#menu");
  const setMenu = (open) => {
    btn.setAttribute("aria-expanded", open);
    nav.classList.toggle("open", open);
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
  });

  // Scroll-spy in menu
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((l) => l.hash === `#${en.target.id}`
      ? l.setAttribute("aria-current", "true")
      : l.removeAttribute("aria-current"));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();