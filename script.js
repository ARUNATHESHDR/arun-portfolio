var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
var projects = [
  {
    name: "VocalClone AI",
    description: "Detects AI voice cloning and speaker takeover during high-value transactions, without retaining audio.",
    tags: ["RawNet2", "ECAPA-TDNN", "LightGBM", "FastAPI", "gRPC", "Next.js"],
    repo: "VoiceClone-AI"
  },
  {
    name: "RoadSentinel AI",
    description: "Finds and explains highway accidents in traffic-camera video, reducing false alarms from normal traffic.",
    tags: ["YOLOv8", "ByteTrack", "OpenCV", "FastAPI"],
    repo: "RoadSentinel-AI"
  },
  {
    name: "LearnLoop",
    description: "Turns PDF, image, or text syllabi into adaptive study plans with handwritten-answer grading and mastery tracking.",
    tags: ["FastAPI", "Tesseract OCR", "Groq", "Next.js", "Tailwind"],
    repo: "LearnLoop"
  },
  {
    name: "RepoRanger",
    description: "A GitHub agent that reviews repositories, answers codebase questions with RAG, and asks before opening issues.",
    tags: ["LangGraph", "Gemini Flash", "ChromaDB", "FastAPI"],
    repo: "RepoRanger"
  },
  {
    name: "ARK",
    description: "An all-in-one career growth platform connecting tailored resumes, interview practice, coding progress, matched opportunities, and application tracking.",
    tags: ["Career platform", "AI interviews", "Code Mode", "Voice navigation"],
    url: "https://lnkd.in/dhkgMhyT"
  }
];

function makeProjectCard(project) {
  var card = document.createElement("a");
  card.className = "card reveal";
  card.href = project.url || "https://github.com/ARUNATHESHDR/" + project.repo;
  card.target = "_blank";
  card.rel = "noopener noreferrer";

  var title = document.createElement("h3");
  title.textContent = project.name;
  card.appendChild(title);

  var description = document.createElement("p");
  description.textContent = project.description;
  card.appendChild(description);

  var tags = document.createElement("div");
  tags.className = "tags";
  project.tags.forEach(function (tag) {
    var item = document.createElement("span");
    item.textContent = tag;
    tags.appendChild(item);
  });
  card.appendChild(tags);

  var linkLabel = document.createElement("b");
  linkLabel.textContent = project.url ? "Open ARK link ↗" : "View repo ↗";
  card.appendChild(linkLabel);
  return card;
}

var projectList = document.getElementById("plist");
projects.forEach(function (project) {
  projectList.appendChild(makeProjectCard(project));
});

var menuButton = document.getElementById("menubtn");
var menuPanel = document.getElementById("menu");
var themeButton = document.getElementById("theme-toggle");
var themeLabel = document.getElementById("theme-label");
var themeIcon = document.getElementById("theme-icon");
var themeColor = document.getElementById("theme-color");

function setTheme(theme) {
  var isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeButton.setAttribute("aria-pressed", String(isLight));
  themeButton.setAttribute("aria-label", "Switch to " + (isLight ? "dark" : "light") + " mode");
  themeLabel.textContent = isLight ? "Dark" : "Light";
  themeIcon.textContent = isLight ? "◐" : "☼";
  themeColor.setAttribute("content", isLight ? "#f7f7f5" : "#090909");
}

function setMenuOpen(open) {
  menuPanel.classList.toggle("open", open);
  menuPanel.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.querySelector("span").textContent = open ? "Close" : "Menu";
}

function paintStat(element, value) {
  var number = Number(element.dataset.n);
  var decimals = Number(element.dataset.d || 0);
  element.textContent = value.toFixed(decimals) + (element.dataset.s || "");
}

function animateStat(element) {
  var target = Number(element.dataset.n);
  var start = performance.now();
  var duration = 1000;

  function update(now) {
    var progress = Math.min(1, (now - start) / duration);
    paintStat(element, target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

menuButton.addEventListener("click", function () {
  setMenuOpen(!menuPanel.classList.contains("open"));
});

themeButton.addEventListener("click", function () {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

menuPanel.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenuOpen(false);
  });
});

addEventListener("keydown", function (event) {
  if (event.key === "Escape") setMenuOpen(false);
});

var nameHeading = document.getElementById("name");
"ARUNATHESH".split("").forEach(function (character) {
  var letter = document.createElement("span");
  letter.className = "ch";
  letter.textContent = character;
  letter.setAttribute("aria-hidden", "true");
  nameHeading.appendChild(letter);
});

document.documentElement.classList.add("js");

var revealTargets = document.querySelectorAll(
  ".section-kicker, section h2, .section-intro, .aboutgrid, .education-panel, .projects, .skills-grid, .stats, .social-cards, .contact-details, .site-footer"
);
revealTargets.forEach(function (element) {
  element.classList.add("reveal");
});

if (reduceMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach(function (element) {
    element.classList.add("is-visible");
  });
  document.querySelectorAll("[data-n]").forEach(function (element) {
    paintStat(element, Number(element.dataset.n));
  });
} else {
  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.matches(".stats")) {
        entry.target.querySelectorAll("[data-n]").forEach(animateStat);
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll(".reveal").forEach(function (element) {
    revealObserver.observe(element);
  });
}

var bot = document.getElementById("bot");
var animationFrame = 0;

function placeRobot() {
  animationFrame = 0;
  if (reduceMotion) return;

  var width = innerWidth;
  var height = innerHeight;
  var maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
  var progress = Math.min(1, Math.max(0, scrollY / maxScroll));
  var sidePadding = width < 700 ? 54 : 86;
  var minX = sidePadding;
  var maxX = Math.max(minX, width - sidePadding);
  var x = minX + (maxX - minX) * (0.5 - 0.5 * Math.cos(progress * Math.PI * 4));
  var y = height * (0.2 + 0.6 * (0.5 - 0.5 * Math.cos(progress * Math.PI * 2)));
  var scale = width < 700 ? 0.76 : 1;
  bot.style.transform = "translate3d(" + x + "px, " + y + "px, 0) translate(-50%, -50%) scale(" + scale + ")";
}

function requestRobotPosition() {
  if (animationFrame) return;
  animationFrame = requestAnimationFrame(placeRobot);
}

if (!reduceMotion) {
  addEventListener("scroll", requestRobotPosition, { passive: true });
  addEventListener("resize", requestRobotPosition);
  placeRobot();
} else {
  bot.hidden = true;
}

var pointerFrame = 0;
var pointerX = 0;
var pointerY = 0;

if (matchMedia("(pointer: fine)").matches && !reduceMotion) {
  addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    document.body.classList.add("has-pointer-glow");
    if (pointerFrame) return;

    pointerFrame = requestAnimationFrame(function () {
      pointerFrame = 0;
      document.documentElement.style.setProperty("--pointer-x", pointerX + "px");
      document.documentElement.style.setProperty("--pointer-y", pointerY + "px");
    });
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", function () {
    document.body.classList.remove("has-pointer-glow");
  });
}
