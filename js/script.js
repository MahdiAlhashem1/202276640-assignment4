import { projects } from "./data.js";
import { filterProjects, calculateSubnet, validateContact, safeRepositoryURL } from "./core.js";

const $ = id => document.getElementById(id);
const storagePrefix = "mahdi-a4-";
const username = "mahdialhashem1";
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback; }
  catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(storagePrefix + key, JSON.stringify(value)); }
  catch { /* Storage is an enhancement; controls still work in this visit. */ }
};
function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

// Restore only known values: old or edited localStorage is untrusted input.
const stored = read("filters", {});
const state = { query: "", category: "All", level: "All", sort: "featured", savedOnly: false };
for (const [key, id] of [["category", "category-filter"], ["level", "level-filter"], ["sort", "sort-projects"]]) {
  if (stored && [...$(id).options].some(option => option.value === stored[key])) state[key] = stored[key];
  $(id).value = state[key];
}
if (stored && typeof stored.query === "string") state.query = stored.query.slice(0, 100);
$("project-search").value = state.query;
let saved = read("saved", []);
saved = Array.isArray(saved) ? [...new Set(saved.filter(id => projects.some(project => project.id === id)))] : [];

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === "light";
  $("theme-toggle").setAttribute("aria-pressed", String(isLight));
  $("theme-toggle").setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
  $("theme-label").textContent = isLight ? "Dark" : "Light";
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f7faf5" : "#141916";
}
const savedTheme = read("theme", "dark");
applyTheme(savedTheme === "light" ? "light" : "dark");
$("theme-toggle").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme); write("theme", theme);
});

const bookmarkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
function renderProjects() {
  const visible = filterProjects(projects, state, saved);
  $("projects-summary").textContent = `${visible.length} ${visible.length === 1 ? "project" : "projects"}${state.savedOnly ? " saved" : " to explore"}`;
  $("saved-count").textContent = saved.length;
  $("saved-toggle").setAttribute("aria-pressed", String(state.savedOnly));
  $("export-shortlist").setAttribute("aria-label", `Download ${saved.length} saved projects`);
  const cards = visible.map(project => {
    const card = element("article", "project-card");
    const art = element("div", "project-art");
    const image = element("img"); image.src = project.image; image.alt = ""; image.width = 480; image.height = 250; image.loading = "lazy";
    art.append(image);
    const content = element("div", "project-card-content");
    const meta = element("div", "project-meta");
    meta.append(element("span", "pill", project.category), element("span", "pill", project.level));
    const title = element("h3", "", project.title);
    const description = element("p", "description", project.description);
    const footer = element("div", "project-card-footer");
    const details = element("button", "quiet-button", "View project notes");
    details.type = "button"; details.dataset.details = project.id;
    details.setAttribute("aria-label", `View notes for ${project.title}`);
    const save = element("button", "save-button");
    save.type = "button"; save.dataset.save = project.id;
    save.setAttribute("aria-pressed", String(saved.includes(project.id)));
    save.setAttribute("aria-label", `${saved.includes(project.id) ? "Unsave" : "Save"} ${project.title}`);
    save.innerHTML = bookmarkIcon; // Constant trusted icon; never interpolates user or API text.
    footer.append(details, save); content.append(meta, title, description, footer); card.append(art, content); return card;
  });
  if (!cards.length) {
    const empty = element("div", "empty-state");
    empty.append(element("h3", "", "Nothing here just yet."), element("p", "", state.savedOnly ? "Save a project using its bookmark button, or turn off the Saved filter." : "Try another search or reset your filters to see all projects."));
    cards.push(empty);
  }
  $("projects-list").replaceChildren(...cards);
}
function updateFilters() {
  state.query = $("project-search").value;
  state.category = $("category-filter").value;
  state.level = $("level-filter").value;
  state.sort = $("sort-projects").value;
  write("filters", { query: state.query, category: state.category, level: state.level, sort: state.sort });
  renderProjects();
}
$("filters-form").addEventListener("submit", event => event.preventDefault());
$("project-search").addEventListener("input", updateFilters);
["category-filter", "level-filter", "sort-projects"].forEach(id => $(id).addEventListener("change", updateFilters));
$("reset-filters").addEventListener("click", () => {
  $("filters-form").reset(); state.savedOnly = false; updateFilters(); $("project-search").focus();
});
$("saved-toggle").addEventListener("click", () => { state.savedOnly = !state.savedOnly; renderProjects(); });
const dialog = $("project-dialog");
$("projects-list").addEventListener("click", event => {
  const save = event.target.closest("button[data-save]");
  if (save) {
    const id = save.dataset.save;
    saved = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id];
    write("saved", saved); renderProjects();
    const replacement = document.querySelector(`button[data-save="${id}"]`);
    (replacement || $("saved-toggle")).focus();
    $("project-feedback").textContent = `${projects.find(project => project.id === id).title} ${saved.includes(id) ? "saved" : "removed from saved projects"}.`;
    return;
  }
  const details = event.target.closest("button[data-details]");
  if (!details) return;
  const project = projects.find(project => project.id === details.dataset.details);
  $("dialog-category").textContent = project.tags.join(" / ");
  $("dialog-title").textContent = project.title;
  $("dialog-summary").textContent = project.summary;
  $("dialog-body").replaceChildren(...project.notes.map(([title, text]) => {
    const section = element("section"); section.append(element("h3", "", title), element("p", "", text)); return section;
  }));
  $("dialog-link").href = project.link; $("dialog-link").textContent = project.linkLabel;
  $("dialog-link").removeAttribute("target"); $("dialog-link").removeAttribute("rel");
  if (project.link.startsWith("https:")) { $("dialog-link").target = "_blank"; $("dialog-link").rel = "noopener noreferrer"; }
  dialog.showModal(); document.body.classList.add("dialog-open");
});
$("close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
$("dialog-link").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
renderProjects();

function downloadText(filename, text, feedback) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = element("a"); link.href = url; link.download = filename;
  document.body.append(link); link.click(); link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = `Download prepared: ${filename}`;
}
$("export-shortlist").addEventListener("click", () => {
  if (!saved.length) { $("project-feedback").textContent = "Save at least one project using a bookmark button first."; return; }
  const chosen = projects.filter(project => saved.includes(project.id));
  downloadText("mahdi-saved-projects.txt", ["Mahdi Al Hashem | Saved projects", "https://github.com/mahdialhashem1", "", ...chosen.map(project => `${project.title}\n${project.description}\nTechnologies: ${project.tags.join(", ")}\n`)].join("\n"), $("project-feedback"));
});

function renderSubnet() {
  try {
    const result = calculateSubnet($("cidr-input").value);
    $("subnet-error").textContent = ""; $("cidr-input").removeAttribute("aria-invalid");
    $("subnet-results").removeAttribute("data-stale");
    $("prefix-badge").textContent = `/${result.prefix}`;
    for (const [key, value] of Object.entries({network: result.network, mask: result.mask, last: result.last, hosts: result.hosts.toLocaleString("en-US"), range: `${result.firstHost} – ${result.lastHost}`})) $("net-" + key).textContent = value;
    const bits = result.binary.split("").map((bit, index) => {
      const span = element("span", index < result.prefix ? "network-bits" : "host-bits", bit);
      const nodes = [span]; if ((index + 1) % 8 === 0 && index < 31) nodes.push(document.createTextNode(".")); return nodes;
    }).flat();
    $("binary-address").replaceChildren(...bits); $("subnet-note").textContent = result.note;
  } catch (error) {
    $("subnet-error").textContent = `${error.message} The panel below still shows the last valid result.`;
    $("cidr-input").setAttribute("aria-invalid", "true"); $("subnet-results").setAttribute("data-stale", "true"); $("cidr-input").focus();
  }
}
$("subnet-form").addEventListener("submit", event => { event.preventDefault(); renderSubnet(); });
document.querySelectorAll("[data-cidr]").forEach(button => button.addEventListener("click", () => { $("cidr-input").value = button.dataset.cidr; renderSubnet(); }));
renderSubnet();

// A failed public API never prevents the rest of the portfolio from working.
let repositoryRequestRunning = false;
function renderRepositories(repos) {
  const cards = repos.filter(repo => repo && !repo.fork && typeof repo.name === "string" && safeRepositoryURL(repo.html_url, username)).slice(0, 6).map(repo => {
    const card = element("article", "repo-card");
    const heading = element("h3"); const link = element("a", "", repo.name);
    link.href = safeRepositoryURL(repo.html_url, username); link.target = "_blank"; link.rel = "noopener noreferrer"; heading.append(link);
    const description = typeof repo.description === "string" && repo.description ? repo.description.slice(0, 220) : "Explore the source and project details on GitHub.";
    card.append(heading, element("p", "", description), element("span", "repo-footer", typeof repo.language === "string" ? repo.language : "Public repository")); return card;
  });
  $("github-repos").replaceChildren(...cards);
  if (!cards.length) $("github-repos").append(element("p", "empty-state", "No public repositories to display. You can still visit my GitHub profile."));
  return cards.length;
}
async function loadRepositories() {
  if (repositoryRequestRunning) return;
  repositoryRequestRunning = true; $("retry-github").disabled = true; $("github-repos").setAttribute("aria-busy", "true");
  $("github-status").textContent = "Loading public repositories…";
  const controller = new AbortController(); const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=18`, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(response.status === 403 || response.status === 429 ? "rate-limit" : "unavailable");
    const repos = await response.json(); if (!Array.isArray(repos)) throw new Error("invalid-data");
    const count = renderRepositories(repos);
    write("github-cache", { repos, at: Date.now() });
    $("github-status").textContent = `${count} public ${count === 1 ? "repository" : "repositories"} · Updated just now`;
  } catch {
    const cache = read("github-cache", null);
    if (cache && Array.isArray(cache.repos) && Number.isFinite(cache.at) && cache.at >= 0 && cache.at <= Date.now()) {
      renderRepositories(cache.repos);
      $("github-status").textContent = `Showing saved repositories from ${new Date(cache.at).toLocaleDateString("en", {year:"numeric",month:"short",day:"numeric"})}. Live updates are unavailable.`;
    } else {
      $("github-repos").replaceChildren(element("p", "empty-state", "GitHub is unavailable right now. Try again, or use the profile link above."));
      $("github-status").textContent = "The live feed could not be loaded. The rest of the portfolio is ready to explore.";
    }
  } finally {
    clearTimeout(timeout); repositoryRequestRunning = false;
    $("retry-github").disabled = false; $("github-repos").setAttribute("aria-busy", "false");
  }
}
$("retry-github").addEventListener("click", loadRepositories);
// Defer the external request until the section is near the viewport.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); loadRepositories(); } }, { rootMargin: "300px" });
  observer.observe($("github"));
} else loadRepositories();

$("contact-form").addEventListener("submit", event => {
  event.preventDefault(); const values = {}; const fields = ["name", "email", "message"];
  fields.forEach(field => { values[field] = $("contact-" + field).value; });
  const errors = validateContact(values);
  fields.forEach(field => {
    $(field + "-error").textContent = errors[field] || "";
    $("contact-" + field).setAttribute("aria-invalid", String(Boolean(errors[field])));
  });
  if (Object.keys(errors).length) {
    $("form-message").textContent = "Check the highlighted fields before downloading your draft.";
    $("contact-" + Object.keys(errors)[0]).focus(); return;
  }
  downloadText("message-for-mahdi.txt", `Message for Mahdi Al Hashem\nFrom: ${values.name.trim()}\nReply email: ${values.email.trim()}\n\n${values.message.trim()}\n\nThis is a local draft. It has not been sent.`, $("form-message"));
});
["name", "email", "message"].forEach(field => $("contact-" + field).addEventListener("input", () => { $(field + "-error").textContent = ""; $("contact-" + field).removeAttribute("aria-invalid"); }));

$("menu-toggle").addEventListener("click", () => {
  const open = $("menu-toggle").getAttribute("aria-expanded") !== "true";
  $("main-nav").classList.toggle("is-open", open); $("menu-toggle").setAttribute("aria-expanded", String(open));
});
$("main-nav").addEventListener("click", event => {
  if (event.target.closest("a")) { $("main-nav").classList.remove("is-open"); $("menu-toggle").setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("main-nav").classList.contains("is-open")) {
    $("main-nav").classList.remove("is-open"); $("menu-toggle").setAttribute("aria-expanded", "false"); $("menu-toggle").focus();
  }
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !dialog.open && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
    event.preventDefault(); $("project-search").focus();
  }
});
$("current-year").textContent = new Date().getFullYear();
