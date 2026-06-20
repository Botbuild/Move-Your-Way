const challengeKey = "move-your-way:challenges";
const galleryKey = "move-your-way:gallery";

const movements = [
  {
    title: "Dancing",
    copy: "Move to a song you love, even if the choreography only makes sense to you.",
    photo: "url('https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Walks With Friends",
    copy: "Trade the pressure to compete for a loop around the block and real conversation.",
    photo: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Exploring",
    copy: "Pick a street, trail, museum, or corner of town you have never really noticed.",
    photo: "url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Skateboarding",
    copy: "Roll, balance, cruise, try again. Style matters more than perfect landings.",
    photo: "url('https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Hiking",
    copy: "Go slow, breathe deep, and let the view be the finish line.",
    photo: "url('https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Pet Play",
    copy: "Fetch, chase, wander, repeat. Movement can start with someone wagging at the door.",
    photo: "url('https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1100&q=80')"
  },
  {
    title: "Creative Flow",
    copy: "Stretch while sketching, pace while writing, or turn your room into a studio.",
    photo: "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Casual Bike Rides",
    copy: "No racing kit. No stopwatch. Just wheels, weather, and a route that feels good.",
    photo: "url('https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80')"
  }
];

const styles = {
  explorer: {
    label: "Explorer",
    title: "Try a photo walk with a friend.",
    copy: "Choose a route, take five pictures of things you never noticed, and let curiosity set the pace.",
    photo: "url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80')",
    tags: ["Photo walk", "New route", "No scoreboard"]
  },
  creator: {
    label: "Creator",
    title: "Build a ten-minute movement mix.",
    copy: "Pick three songs and switch styles every time the beat changes. Make the movement look like your mood.",
    photo: "url('https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1400&q=80')",
    tags: ["Dance", "Freestyle", "Self-expression"]
  },
  socializer: {
    label: "Socializer",
    title: "Start a no-plan walk crew.",
    copy: "Invite one or two people, grab a drink, and walk until the conversation finds the destination.",
    photo: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80')",
    tags: ["Friends", "Conversation", "Low pressure"]
  },
  adventurer: {
    label: "Adventurer",
    title: "Practice one small wheel skill.",
    copy: "Cruise on a bike, board, or scooter and choose one tiny thing to improve. Tiny wins still count.",
    photo: "url('https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=1400&q=80')",
    tags: ["Skate", "Bike", "Try again"]
  },
  relaxed: {
    label: "Relaxed Mover",
    title: "Take a reset loop outside.",
    copy: "Walk, stretch, or wander for fifteen minutes with no pace goal. Let the calm be the point.",
    photo: "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80')",
    tags: ["Reset", "Fresh air", "Your pace"]
  }
};

const challenges = [
  {
    id: "walk",
    title: "15-Minute Walk",
    copy: "Take any route. Music, silence, friend, solo: your choice."
  },
  {
    id: "dance",
    title: "Learn A Move",
    copy: "Try one dance move and remix it until it feels like yours."
  },
  {
    id: "explore",
    title: "New Place",
    copy: "Visit a park, block, trail, shop, or hallway you rarely choose."
  },
  {
    id: "ride",
    title: "Casual Ride",
    copy: "Bike, skate, or scoot without racing anything but boredom."
  },
  {
    id: "outside",
    title: "Play Outside",
    copy: "Make up a game, toss a ball, chase bubbles, or just move around."
  }
];

const defaultGallery = [
  { name: "Maya", move: "Lunch-break dance circle", color: "#d7ff2f" },
  { name: "Jay", move: "Long route home with friends", color: "#73d7ff" },
  { name: "Alex", move: "Slow skate practice", color: "#b996ff" },
  { name: "Noor", move: "Sunset dog walk", color: "#ff9f43" }
];

const els = {
  movementGrid: document.querySelector("#movementGrid"),
  styleCards: [...document.querySelectorAll(".style-card")],
  recPanel: document.querySelector(".recommendation-panel"),
  recImage: document.querySelector("#recImage"),
  recLabel: document.querySelector("#recLabel"),
  recTitle: document.querySelector("#recTitle"),
  recCopy: document.querySelector("#recCopy"),
  recTags: document.querySelector("#recTags"),
  challengeGrid: document.querySelector("#challengeGrid"),
  progressCircle: document.querySelector("#progressCircle"),
  progressPercent: document.querySelector("#progressPercent"),
  badgeRow: document.querySelector("#badgeRow"),
  galleryForm: document.querySelector("#galleryForm"),
  galleryName: document.querySelector("#galleryName"),
  galleryMove: document.querySelector("#galleryMove"),
  galleryWall: document.querySelector("#galleryWall"),
  toast: document.querySelector("#toast")
};

const state = {
  completed: loadJson(challengeKey, []),
  gallery: loadJson(galleryKey, defaultGallery)
};

function loadJson(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "null");
    return stored || fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function renderMovements() {
  els.movementGrid.innerHTML = movements.map((item, index) => `
    <article class="movement-card" style="--photo:${item.photo}" data-index="${index}">
      <div class="movement-card-content">
        <strong>${item.title}</strong>
        <p>${item.copy}</p>
        <button type="button" aria-label="Save ${item.title} idea" data-move="${item.title}">+</button>
      </div>
    </article>
  `).join("");
}

function setStyle(styleName) {
  const selected = styles[styleName];
  if (!selected) return;

  els.styleCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.style === styleName);
  });
  els.recPanel.style.setProperty("--rec-photo", selected.photo);
  els.recImage.style.setProperty("--rec-photo", selected.photo);
  els.recLabel.textContent = selected.label;
  els.recTitle.textContent = selected.title;
  els.recCopy.textContent = selected.copy;
  els.recTags.innerHTML = selected.tags.map((tag) => `<span>${tag}</span>`).join("");
}

function renderChallenges() {
  const completed = new Set(state.completed);
  els.challengeGrid.innerHTML = challenges.map((item) => {
    const done = completed.has(item.id);
    return `
      <article class="challenge-card ${done ? "done" : ""}">
        <div>
          <strong>${item.title}</strong>
          <p>${item.copy}</p>
        </div>
        <button type="button" aria-label="${done ? "Mark incomplete" : "Mark complete"}: ${item.title}" data-challenge="${item.id}">
          ${done ? "OK" : "+"}
        </button>
      </article>
    `;
  }).join("");
  renderProgress();
}

function renderProgress() {
  const percent = Math.round((state.completed.length / challenges.length) * 100);
  const circumference = 308;
  els.progressPercent.textContent = `${percent}%`;
  els.progressCircle.style.strokeDashoffset = String(circumference - (circumference * percent) / 100);

  const badges = [];
  if (state.completed.length >= 1) badges.push("First Move");
  if (state.completed.length >= 3) badges.push("Momentum Builder");
  if (state.completed.length === challenges.length) badges.push("Your Way Champion");

  els.badgeRow.innerHTML = badges.length
    ? badges.map((badge) => `<span class="badge">${badge}</span>`).join("")
    : `<span class="badge">Pick one challenge to unlock a badge</span>`;
}

function toggleChallenge(id) {
  if (state.completed.includes(id)) {
    state.completed = state.completed.filter((item) => item !== id);
  } else {
    state.completed = [...state.completed, id];
    showToast("Challenge tracked. Keep moving your way.");
  }
  saveJson(challengeKey, state.completed);
  renderChallenges();
}

function renderGallery() {
  els.galleryWall.innerHTML = state.gallery.map((item, index) => `
    <article class="gallery-tile" style="--tile-bg:${item.color || tileColor(index)}">
      <span>${item.name}</span>
      <strong>${item.move}</strong>
    </article>
  `).join("");
}

function tileColor(index) {
  const colors = ["#d7ff2f", "#73d7ff", "#b996ff", "#ff9f43", "#ff6f91", "#2fb56f"];
  return colors[index % colors.length];
}

function addGalleryItem(event) {
  event.preventDefault();
  const name = els.galleryName.value.trim();
  const move = els.galleryMove.value.trim();
  if (!name || !move) return;

  state.gallery = [{ name, move, color: tileColor(state.gallery.length + 2) }, ...state.gallery].slice(0, 12);
  saveJson(galleryKey, state.gallery);
  els.galleryForm.reset();
  renderGallery();
  showToast("Added to the movement wall.");
}

function bindEvents() {
  els.styleCards.forEach((card) => {
    card.addEventListener("click", () => setStyle(card.dataset.style));
  });

  els.challengeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-challenge]");
    if (button) toggleChallenge(button.dataset.challenge);
  });

  els.movementGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-move]");
    if (button) showToast(`${button.dataset.move} saved as a movement idea.`);
  });

  els.galleryForm.addEventListener("submit", addGalleryItem);
}

function setupReveal() {
  const cards = [...document.querySelectorAll(".movement-card")];
  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  cards.forEach((card) => observer.observe(card));
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function init() {
  renderMovements();
  setStyle("explorer");
  renderChallenges();
  renderGallery();
  bindEvents();
  setupReveal();
}

init();
