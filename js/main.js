(function () {
  "use strict";
  const d = portfolio;
  const $ = (s) => document.querySelector(s);

  // Escape text, then highlight any unfinished [placeholder].
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (v) => esc(v).replace(/\[[^\]]*\]/g, '<mark class="todo">$&</mark>');
  const isUrl = (u) => /^https?:\/\//i.test(u || "");
  const link = (url, label) => isUrl(url)
    ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : "";
  const list = (items, cls = "") => `<ul class="${cls}">${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;

  document.querySelectorAll("[data-text]").forEach((el) => { el.innerHTML = t(d[el.dataset.text]); });
  document.title = `${d.name.replace(/[\[\]]/g, "")} | IT Portfolio`;

  // Hero photo: use the src already in HTML if present, otherwise fall back to data.js.
  // Both routes still fall back to assets/avatar.svg if the image fails to load.
  const photo = $("#photo");
  if (photo) {
    if (!photo.getAttribute("src")) photo.src = d.photo;
    photo.alt = `Profile picture of ${d.name.replace(/[\[\]]/g, "")}`;
    photo.onerror = () => { photo.onerror = null; photo.src = "assets/avatar.svg"; };
  }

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

  const timeline = (items) => `<ol class="timeline">${items.map((e) => `
    <li><h3>${t(e.title)}</h3>
      <p class="meta"><span>${t(e.place)}</span><span>${t(e.date)}</span></p>
      ${list(e.points || [])}</li>`).join("")}</ol>`;
  $("#education-body").innerHTML = timeline(d.education);
  $("#experience-body").innerHTML = timeline(d.experience);

  $("#skills-body").innerHTML = `<dl class="skills">${Object.entries(d.skills).map(([k, v]) =>
    `<div><dt>${t(k)}</dt><dd>${list(v, "chips")}</dd></div>`).join("")}</dl>`;

  $("#projects-body").innerHTML = d.projects.map((p) => `
    <article class="project">
      <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="1200" height="750" loading="lazy">
      <div>
        <h3>${t(p.title)}</h3>
        ${p.tag ? `<p class="tag">${t(p.tag)}</p>` : ""}
        <h4>Problem</h4><p>${t(p.problem)}</p>
        <h4>Solution</h4><p>${t(p.solution)}</p>
        ${list(p.stack, "chips")}
        <p class="links">${p.demo ? `<a class="btn btn-solid" href="${esc(p.demo)}">Open demo</a>` : ""}${link(p.code, "View source code")}${link(p.live, "Visit live site")}</p>
      </div>
    </article>`).join("");

  const c = d.caseStudy;
  $("#case-body").innerHTML = `<h3>${t(c.project)}</h3><dl class="case">${[
    ["My role", c.role], ["Process", c.process], ["Implementation choices", c.choices],
    ["Challenges", c.challenges], ["Outcome", c.outcome]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join("")}</dl>`;

  const records = (items, empty) => items.length
    ? `<ul class="records">${items.map((r) => `<li><h3>${t(r.title)}</h3>
        <p class="meta"><span>${t(r.place)}</span><span>${t(r.date)}</span></p>
        ${link(r.link, "Verify certificate")}</li>`).join("")}</ul>`
    : `<p>${t(empty)}</p>`;
  $("#certifications-body").innerHTML = records(d.certifications, d.noCertifications);
  $("#achievements-body").innerHTML = records(d.achievements, d.noAchievements);

  $("#optional").innerHTML = d.optional.filter((s) => s.items.length).map((s) => `
    <section id="${esc(s.id)}" class="section tint"><div class="wrap split">
      <h2>${t(s.title)}</h2><div>${list(s.items)}</div></div></section>`).join("");

  document.querySelectorAll("[data-cv]").forEach((el) => { el.href = d.cv; });

  const profiles = d.profiles.filter((p) => isUrl(p.url));
  $("#profiles-body").innerHTML = profiles.length
    ? profiles.map((p) => `<li>${link(p.url, p.label)}<span>${esc(p.url.replace(/^https?:\/\/(www\.)?/, ""))}</span></li>`).join("")
    : `<li><mark class="todo">[Add your GitHub and LinkedIn URLs in js/data.js]</mark></li>`;

  const validEmail = /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(d.email);
  $("#email").innerHTML = validEmail ? `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : t(d.email);
  $("#footer-links").innerHTML = profiles.map((p) => `<li>${link(p.url, p.label)}</li>`).join("") +
    (validEmail ? `<li><a href="mailto:${esc(d.email)}">Email</a></li>` : "");
  $("#year").textContent = new Date().getFullYear();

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

  // Light / dark theme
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
  const setMenu = (open) => { btn.setAttribute("aria-expanded", open); nav.classList.toggle("open", open); };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
  });

  // Mark the section currently on screen in the menu
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((l) => l.hash === `#${en.target.id}`
      ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Content is rendered by script, so jump to a shared #section link afterwards.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();