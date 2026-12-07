gsap.registerPlugin(ScrollTrigger);

var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  card.className = "card";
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

function setMenuOpen(open) {
  menuPanel.classList.toggle("open", open);
  menuPanel.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.querySelector("span").textContent = open ? "CLOSE" : "MENU";
}

menuButton.addEventListener("click", function () {
  setMenuOpen(!menuPanel.classList.contains("open"));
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

var bot = document.getElementById("bot");
var pad = document.getElementById("pad");
gsap.set(bot, { xPercent: -50, yPercent: -50, transformPerspective: 900 });

if (!reduce) {
  gsap.from(".ch,.ghost,.glass,.pill,.stack,.hero-role,.logo,.links a,.menubtn", {
    x: function (index, element) {
      var rect = element.getBoundingClientRect();
      return innerWidth / 2 - (rect.left + rect.width / 2);
    },
    y: function (index, element) {
      var rect = element.getBoundingClientRect();
      return innerHeight * 0.54 - (rect.top + rect.height / 2);
    },
    scale: 2.8,
    opacity: 0,
    duration: 1.8,
    ease: "power4.inOut",
    stagger: { amount: 0.35, from: "center" },
    clearProps: "transform,opacity"
  });

  gsap.to(".titleblock", {
    yPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
  });

  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--mx", (x + 0.5) * 100 + "%");
      card.style.setProperty("--my", (y + 0.5) * 100 + "%");
      gsap.to(card, { rotationY: x * 16, rotationX: -y * 16, transformPerspective: 900, duration: 0.4 });
    });

    card.addEventListener("pointerleave", function () {
      gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6 });
    });

    gsap.from(card, {
      y: 90,
      rotationX: -25,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 90%" }
    });
  });

  document.querySelectorAll(".blob").forEach(function (blob) {
    gsap.to(blob, {
      y: function () { return -document.body.scrollHeight * Number(blob.dataset.d) * 0.35; },
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true }
    });
  });

  gsap.from("#about .panel", {
    y: 60,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    scrollTrigger: { trigger: "#about", start: "top 70%" }
  });
}

document.querySelectorAll("[data-n]").forEach(function (element) {
  var number = Number(element.dataset.n);
  var decimals = Number(element.dataset.d || 0);
  var suffix = element.dataset.s || "";
  var value = { current: 0 };

  function paint() {
    element.textContent = value.current.toFixed(decimals) + suffix;
  }

  if (reduce) {
    value.current = number;
    paint();
    return;
  }

  gsap.to(value, {
    current: number,
    duration: 1.6,
    ease: "power2.out",
    onUpdate: paint,
    scrollTrigger: { trigger: element, start: "top 85%" }
  });
});

var xTo = gsap.quickTo(bot, "x", { duration: 0.8, ease: "power3.out" });
var yTo = gsap.quickTo(bot, "y", { duration: 0.8, ease: "power3.out" });
var rotationTo = gsap.quickTo(bot, "rotation", { duration: 0.5 });
var yawTo = gsap.quickTo(bot, "rotationY", { duration: 0.7, ease: "power2.inOut" });
var scaleXTo = gsap.quickTo(bot, "scaleX", { duration: 0.8 });
var scaleYTo = gsap.quickTo(bot, "scaleY", { duration: 0.8 });
var pitchTo = gsap.quickTo(bot, "rotationX", { duration: 0.6 });
var lastX = 0;
var direction = 1;
var landed = false;

function smoothStep(start, end, value) {
  var t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function placeRobot() {
  var width = innerWidth;
  var height = innerHeight;
  var mobileScale = width < 700 ? 0.62 : 1;
  var amplitude = width < 700 ? 0.3 : 0.36;
  var maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
  var progress = Math.min(1, scrollY / maxScroll);
  var heroProgress = smoothStep(0.05, 0.95, scrollY / height);
  var heroX = width * 0.5;
  var heroY = height * 0.54;
  var wanderX = width * 0.5 + Math.sin(progress * Math.PI * 7) * width * amplitude;
  var wanderY = height * 0.36 + Math.sin(progress * Math.PI * 4 + 1) * height * 0.15;
  var depth = 0.82 + 0.3 * Math.sin(progress * Math.PI * 5 + 0.5);
  var landingProgress = smoothStep(0.86, 0.985, progress);
  var padRect = pad.getBoundingClientRect();
  var targetX = padRect.left + padRect.width / 2;
  var targetY = padRect.top - 66 * mobileScale * 1.05;
  var x = lerp(lerp(heroX, wanderX, heroProgress), targetX, landingProgress);
  var y = lerp(lerp(heroY, wanderY, heroProgress), targetY, landingProgress);
  var deltaX = x - lastX;
  lastX = x;
  var scale = lerp(lerp(mobileScale, mobileScale * depth, heroProgress), mobileScale * 1.05, landingProgress);

  if (Math.abs(deltaX) > 2 && heroProgress > 0.2) direction = deltaX > 0 ? 1 : -1;
  xTo(x);
  yTo(y);
  scaleXTo(scale);
  scaleYTo(scale);
  yawTo(landingProgress > 0.9 || heroProgress < 0.2 ? 0 : direction > 0 ? 0 : 180);
  rotationTo(Math.min(14, Math.abs(deltaX) * 0.5) * (1 - landingProgress));
  pitchTo(Math.min(18, Math.abs(deltaX) * 0.6) * (1 - landingProgress));

  var isLanded = progress > 0.985;
  if (isLanded !== landed) {
    landed = isLanded;
    bot.classList.toggle("landed", landed);
  }
}

if (reduce) {
  gsap.set(bot, { x: innerWidth - 90, y: innerHeight - 90, scale: 0.6 });
} else {
  var initialScale = innerWidth < 700 ? 0.62 : 1;
  gsap.set(bot, { x: innerWidth / 2, y: innerHeight * 0.54, scale: 0, rotation: -60 });
  gsap.to(bot, {
    scale: initialScale,
    rotation: 0,
    duration: 1.6,
    delay: 0.3,
    ease: "back.out(1.7)",
    onComplete: function () {
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: placeRobot });
      placeRobot();
    }
  });
}

addEventListener("resize", function () {
  ScrollTrigger.refresh();
  if (!reduce) placeRobot();
});
