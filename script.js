(() => {
  const data = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);

  // Escape user-supplied text before inserting it as HTML
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Basic fields ---------- */
  document.querySelectorAll("[data-field]").forEach((el) => {
    const v = data[el.dataset.field];
    if (Array.isArray(v)) el.innerHTML = v.map((t) => `<p>${esc(t)}</p>`).join("");
    else if (v) el.textContent = v;
  });
  document.title = `${data.name} — Portfolio`;
  $("#year").textContent = new Date().getFullYear();

  const email = $("#emailLink");
  email.href = `mailto:${data.email}`;
  email.textContent = data.email;

  const resume = $("#resumeLink");
  if (data.resume) resume.href = data.resume;
  else resume.remove();

  $("#skills").innerHTML = data.skills.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#socials").innerHTML = data.socials
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`)
    .join("");

  /* ---------- Projects ---------- */
  const palette = ["#e07a5f", "#3d5a80", "#81b29a", "#f2cc8f", "#9c6ade", "#4a9fb5"];
  const grid = $("#projectGrid");

  const thumb = (p, i) =>
    p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" class="${p.imageFit === "contain" ? "fit-contain" : ""}" style="object-position: ${esc(p.imagePosition || "center")}" />`
      : `<div class="placeholder" style="--c:${palette[i % palette.length]}"><span>${String(i + 1).padStart(2, "0")}</span></div>`;

  const renderGrid = (filter = "All") => {
    grid.innerHTML = data.projects
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => filter === "All" || p.category === filter)
      .map(
        ({ p, i }) => `
        <article class="card" tabindex="0" data-index="${i}">
          <div class="card-media">${thumb(p, i)}</div>
          <div class="card-body">
            <div class="card-meta"><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
          </div>
        </article>`
      )
      .join("");
  };

  /* ---------- Filters ---------- */
  const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
  const filters = $("#filters");
  filters.innerHTML = categories
    .map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b === btn));
    renderGrid(btn.dataset.cat);
  });

  /* ---------- Modal ---------- */
  const modal = $("#projectModal");
  const figures = (images = [], alt = "") =>
    images.length
      ? `<div class="cs-figures${images.length > 1 ? " is-row" : ""}">${images
          .map(
            (im) => `<figure>
              <img src="${esc(im.src)}" alt="${esc(im.caption || alt)}" loading="lazy" />
              ${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ""}
            </figure>`
          )
          .join("")}</div>`
      : "";

  const openProject = (i) => {
    const p = data.projects[i];
    const steps = p.steps || [];
    $("#modalContent").innerHTML = `
      <header class="cs-head">
        <div class="card-meta"><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
        <h2 id="modalTitle">${esc(p.title)}</h2>
        <p class="cs-summary">${esc(p.summary)}</p>
        <dl class="cs-meta">
          ${p.deliverables ? `<div><dt>Deliverables</dt><dd>${p.deliverables.map(esc).join(", ")}</dd></div>` : ""}
          ${p.tags ? `<div><dt>Tools &amp; skills</dt><dd>${p.tags.map(esc).join(", ")}</dd></div>` : ""}
        </dl>
        ${steps.length ? `<ol class="cs-path" aria-label="Case study outline">
          <li>Brief</li>${steps.map((s) => `<li>${esc(s.title)}</li>`).join("")}<li>Solution</li>
        </ol>` : ""}
      </header>
      ${p.brief ? `<section class="cs-section">
        <p class="cs-label">The brief</p>
        <p>${esc(p.brief)}</p>
      </section>` : ""}
      ${steps
        .map(
          (s, n) => `<section class="cs-section">
            <p class="cs-label">Step ${n + 1} of ${steps.length}</p>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
            ${figures(s.images, p.title)}
          </section>`
        )
        .join("")}
      ${p.solution ? `<section class="cs-section cs-solution">
        <p class="cs-label">The solution</p>
        <p>${esc(p.solution.text)}</p>
        ${figures(p.solution.images, p.title)}
        ${p.solution.embed ? `<figure class="cs-embed">
          <div class="cs-phone"><iframe src="${esc(p.solution.embed.src)}" title="${esc(p.solution.embed.title || p.title)}" loading="lazy"></iframe></div>
          ${p.solution.embed.caption ? `<figcaption>${esc(p.solution.embed.caption)}</figcaption>` : ""}
        </figure>` : ""}
        ${(() => {
          const links = [...(p.links || []), ...(p.link ? [{ url: p.link, label: p.linkLabel || "View project" }] : [])];
          return links.length
            ? `<div class="cs-links">${links
                .map((l, n) => `<a class="btn ${n === 0 ? "btn-primary" : "btn-ghost"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
                .join("")}</div>`
            : "";
        })()}
      </section>` : ""}
      <div class="cs-close"><button class="btn btn-ghost" type="button" data-close>← Back to all projects</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
    // Let the phone/browser Back button close the project instead of leaving the site
    try { history.pushState({ project: true }, ""); } catch {}
  };
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProject(card.dataset.index);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".card");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openProject(card.dataset.index);
    }
  });
  const closeProject = () => modal.open && modal.close();
  $("#modalClose").addEventListener("click", closeProject);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close]")) closeProject(); // backdrop or "Back to all projects"
  });
  // However the panel closes (×, Esc, backdrop, button), drop the history entry we added
  modal.addEventListener("close", () => {
    try { if (history.state && history.state.project) history.back(); } catch {}
  });
  window.addEventListener("popstate", closeProject);

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch {}
  $("#themeToggle").addEventListener("click", () => {
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  /* ---------- Copy email ---------- */
  const copyBtn = $("#copyEmail");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      copyBtn.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(email); // fallback: select the address
      copyBtn.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
  });

  renderGrid();
})();
