document.documentElement.classList.add("js");

// Views
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const aliases = { research: "experience", service: "experience" };

function show(moveFocus) {
  const hash = location.hash.slice(1);
  const wanted = aliases[hash] || hash;
  const view = views.find((v) => v.id === wanted) || views[0];

  views.forEach((v) => v.classList.toggle("shown", v === view));
  navLinks.forEach((a) => {
    if (a.hash === `#${view.id}`) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  const title = view.querySelector("h2");
  document.body.dataset.view = view.id;
  document.title = view === views[0] ? "Samuel Matia" : `${title.textContent} | Samuel Matia`;
  if (moveFocus) title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => show(true));
show(false);