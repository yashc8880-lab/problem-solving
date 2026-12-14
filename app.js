const STORAGE_KEY = "skillswap-data-v1";
const CONTACT_KEY = "skillswap-contact-messages";
const DAY_MS = 24 * 60 * 60 * 1000;
const ROLL_NUMBER = "26CS1047";

const members = [
  { id: "m1", name: "Aarav Kapoor", initials: "AK", avatar: "./assets/caricatures/aarav.svg" },
  { id: "m2", name: "Meera Shah", initials: "MS", avatar: "./assets/caricatures/meera.svg" },
  { id: "m3", name: "Rohan Verma", initials: "RV", avatar: "./assets/caricatures/rohan.svg" },
  { id: "m4", name: "Isha Nair", initials: "IN", avatar: "./assets/caricatures/isha.svg" },
  { id: "m5", name: "Kabir Singh", initials: "KS", avatar: "./assets/caricatures/kabir.svg" },
  { id: "m6", name: "Zoya Khan", initials: "ZK", avatar: "./assets/caricatures/zoya.svg" },
  { id: "m7", name: "Dev Patel", initials: "DP", avatar: "./assets/caricatures/dev.svg" },
  { id: "m8", name: "Nina Rao", initials: "NR", avatar: "./assets/caricatures/nina.svg" }
];

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 60 * 60 * 1000);
}

function futureSlots(countPerDay = 2) {
  const slots = [];
  for (let day = 1; day <= 7; day++) {
    for (let i = 0; i < countPerDay; i++) {
      const date = new Date();
      date.setDate(date.getDate() + day);
      date.setHours(10 + i * 4, 0, 0, 0);
      slots.push({ id: `slot-${Date.now()}-${day}-${i}-${Math.random().toString(36).slice(2, 7)}`, start: date.toISOString() });
    }
  }
  return slots;
}

const skillImages = {
  "JavaScript Basics": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=85",
  "Spoken English": "https://images.unsplash.com/photo-1523240795612-9a054b0db755?auto=format&fit=crop&w=900&q=85",
  "UI/UX with Figma": "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=85",
  "Guitar for Beginners": "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85",
  "Calculus Made Simple": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=85",
  "Python Data Analysis": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
  "Watercolour Painting": "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85",
  "Public Speaking": "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85",
  "Photography Fundamentals": "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=900&q=85",
  "French Conversation": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
  "Advanced Excel": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=85",
  "Organic Chemistry": "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=85"
};

function seedData() {
  const ledgers = {};
  members.forEach(member => ledgers[member.id] = []);
  const offerSeed = [
    ["JavaScript Basics", "m2", "Programming", "Beginner", 60, 3, 4.8, 36],
    ["Spoken English", "m4", "Languages", "Beginner", 30, 2, 4.7, 24],
    ["UI/UX with Figma", "m3", "Design", "Intermediate", 60, 4, 4.9, 21],
    ["Guitar for Beginners", "m6", "Music", "Beginner", 60, 3, 4.6, 18],
    ["Calculus Made Simple", "m5", "Academics", "Intermediate", 60, 3, 4.8, 42],
    ["Python Data Analysis", "m7", "Programming", "Advanced", 60, 5, 4.9, 29],
    ["Watercolour Painting", "m8", "Creative Arts", "Beginner", 60, 2, 4.5, 16],
    ["Public Speaking", "m1", "Soft Skills", "Intermediate", 30, 2, 4.7, 33],
    ["Photography Fundamentals", "m3", "Creative Arts", "Beginner", 60, 3, 4.6, 20],
    ["French Conversation", "m4", "Languages", "Intermediate", 30, 3, 4.8, 27],
    ["Advanced Excel", "m7", "Technology", "Advanced", 60, 4, 4.7, 31],
    ["Organic Chemistry", "m5", "Academics", "Advanced", 60, 5, 4.9, 19]
  ];
  const offers = offerSeed.map((item, i) => ({
    id: `offer-${i + 1}`,
    title: item[0],
    mentorId: item[1],
    category: item[2],
    level: item[3],
    duration: item[4],
    cost: item[5],
    baseRating: item[6],
    baseRatingCount: item[7],
    image: skillImages[item[0]],
    preview: i % 2 === 0
      ? "A practical 1-on-1 session with examples and guided practice."
      : "An interactive peer-led session with a short overview and questions.",
    format: i % 3 === 0 ? "Small group" : "1-on-1",
    slots: futureSlots(i % 3 === 0 ? 1 : 2)
  }));
  return { members, ledgers, offers, sessions: [] };
}

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.offers) && Array.isArray(saved.sessions)) return normalizeState(saved);
  } catch (error) {
    console.warn("Could not read saved SkillSwap data", error);
  }
  const seeded = seedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function normalizeState(saved) {
  const ledgers = {};
  members.forEach(member => {
    ledgers[member.id] = Array.isArray(saved.ledgers?.[member.id])
      ? saved.ledgers[member.id].filter(entry =>
          entry && Number.isFinite(Number(entry.amount)) && typeof entry.type === "string")
      : [];
  });

  const sessions = Array.from(saved.sessions || []).map(session => {
    if (!session || !session.id) return null;
    const offer = (saved.offers || []).find(item => item.id === session.offerId);
    const duration = Number(offer?.duration || 60);
    return {
      ...session,
      status: ["Booked", "Completed", "Cancelled"].includes(session.status) ? session.status : "Cancelled",
      credits: Number.isInteger(session.credits) && session.credits >= 1 ? session.credits : 1,
      end: session.end || addHours(new Date(session.start), duration / 60).toISOString(),
      rating: session.rating >= 1 && session.rating <= 5 ? session.rating : null
    };
  }).filter(Boolean);

  return {
    members: members.map(member => ({ ...member })),
    ledgers,
    offers: Array.isArray(saved.offers)
      ? saved.offers.map(offer => ({
          ...offer,
          image: skillImages[offer.title] || "./assets/courses/general.svg"
        }))
      : [],
    sessions
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function commitStateMutation() {
  for (const member of state.members) {
    if (!assertLedgerInvariant(member.id)) {
      throw new Error(`Invalid credit ledger for ${member.name}`);
    }
  }
  saveState();
}

function memberById(id) { return state.members.find(member => member.id === id); }
function offerById(id) { return state.offers.find(offer => offer.id === id); }
function initials(name) {
  return name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();
}

let currentMemberId = localStorage.getItem("skillswap-current-member") || "m1";
let currentView = "marketplace";
let toastTimer;
let walletFilter = "All";

function applyRollNumber() {
  document.querySelectorAll("#hero-roll-number, .roll-tag").forEach(element => {
    element.textContent = `ROLL NO: ${ROLL_NUMBER}`;
  });
}
applyRollNumber();

function assertLedgerInvariant(memberId) {
  const ledger = state.ledgers[memberId] || [];
  const balance = 10 + ledger.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
  return Number.isFinite(balance) && balance >= 0;
}

function addLedgerEntry(memberId, type, amount, sessionId, offerId, note) {
  if (!state.ledgers[memberId]) state.ledgers[memberId] = [];
  state.ledgers[memberId].push({
    id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    amount,
    date: new Date().toISOString(),
    sessionId,
    offerId,
    note
  });
}

function memberBalance(memberId) {
  return 10 + (state.ledgers[memberId] || []).reduce((sum, entry) => sum + entry.amount, 0);
}

function getMemberOptions() {
  return state.members.map(member => `<option value="${member.id}" ${member.id === currentMemberId ? "selected" : ""}>${member.name}</option>`).join("");
}

const memberSelect = document.getElementById("member-select");
memberSelect.innerHTML = getMemberOptions();
memberSelect.addEventListener("change", event => {
  currentMemberId = event.target.value;
  localStorage.setItem("skillswap-current-member", currentMemberId);
  walletFilter = "All";
  closeDemoTools();
  setMemberAvatar();
  render();
});
setMemberAvatar();

function setMemberAvatar() {
  const member = memberById(currentMemberId);
  const avatar = document.getElementById("member-avatar");
  avatar.innerHTML = `<img src="${member.avatar}" alt="Caricature of ${member.name}" onerror="this.hidden=true;this.parentElement.textContent='${initials(member.name)}'" />`;
}

document.getElementById("reset-demo").addEventListener("click", () => {
  const seeded = seedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  localStorage.removeItem(CONTACT_KEY);
  state = seeded;
  currentMemberId = "m1";
  walletFilter = "All";
  localStorage.setItem("skillswap-current-member", currentMemberId);
  memberSelect.innerHTML = getMemberOptions();
  setMemberAvatar();
  closeDemoTools();
  currentView = "marketplace";
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === "marketplace"));
  document.getElementById("hero").style.display = "flex";
  render();
  toast("Demo data reset · every member has 10 credits");
});

const demoToolsToggle = document.getElementById("demo-tools-toggle");
const demoToolsMenu = document.getElementById("demo-tools-menu");
function closeDemoTools() {
  if (!demoToolsMenu || !demoToolsToggle) return;
  demoToolsMenu.hidden = true;
  demoToolsToggle.setAttribute("aria-expanded", "false");
}

demoToolsToggle.addEventListener("click", () => {
  const willOpen = demoToolsMenu.hidden;
  demoToolsMenu.hidden = !willOpen;
  demoToolsToggle.setAttribute("aria-expanded", String(willOpen));
});
demoToolsToggle.addEventListener("pointerdown", event => event.stopPropagation());
demoToolsToggle.addEventListener("click", event => event.stopPropagation());
demoToolsMenu.addEventListener("pointerdown", event => event.stopPropagation());
demoToolsMenu.addEventListener("click", event => event.stopPropagation());

demoToolsMenu.querySelectorAll("[data-demo-action]").forEach(button => {
  button.addEventListener("click", () => {
    const activeSession = state.sessions.find(session =>
      session.status === "Booked" && session.learnerId === currentMemberId);
    if (!activeSession) {
      toast("Book a session first, then use this helper.", true);
      closeDemoTools();
      return;
    }
    const offer = offerById(activeSession.offerId);
    const target = button.dataset.demoAction === "under-two-hours"
      ? new Date(Date.now() + 30 * 60 * 1000)
      : new Date(Date.now() - 30 * 60 * 1000);
    activeSession.start = target.toISOString();
    activeSession.end = addHours(target, (offer?.duration || 60) / 60).toISOString();
    saveState();
    demoToolsMenu.hidden = true;
    demoToolsToggle.setAttribute("aria-expanded", "false");
    render();
    toast(button.dataset.demoAction === "under-two-hours"
      ? "First active session moved to 30 minutes from now"
      : "First active session moved to past start time");
  });
});

document.addEventListener("click", event => {
  if (!demoToolsMenu.hidden &&
      !event.target.closest(".demo-tools")) {
    closeDemoTools();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !demoToolsMenu.hidden) {
    closeDemoTools();
    demoToolsToggle.focus();
  }
});

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

function switchView(view) {
  currentView = view;
  closeDemoTools();
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === view));
  document.getElementById("hero").style.display = view === "marketplace" ? "flex" : "none";
  render();
}

function toast(message, isError = false) {
  const element = document.getElementById("toast");
  element.textContent = message;
  element.style.background = isError ? "#3d2930" : "#252531";
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 3500);
}

function formatDate(iso) {
  return new Intl.DateTimeFormat("en-IN", { weekday:"short", day:"numeric", month:"short", hour:"numeric", minute:"2-digit" }).format(new Date(iso));
}

function formatShortDate(iso) {
  return new Intl.DateTimeFormat("en-IN", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" }).format(new Date(iso));
}

function openSlotCount(offer) {
  return offer.slots.filter(slot => {
    const session = state.sessions.find(item => item.slotId === slot.id && item.offerId === offer.id);
    return new Date(slot.start).getTime() > Date.now() && (!session || session.status === "Cancelled");
  }).length;
}

function offerRating(offer) {
  const ratings = state.sessions.filter(session => session.offerId === offer.id && session.rating);
  const total = offer.baseRating * offer.baseRatingCount + ratings.reduce((sum, session) => sum + session.rating, 0);
  const count = offer.baseRatingCount + ratings.length;
  return count ? (total / count).toFixed(1) : "0.0";
}

function render() {
  document.getElementById("hero-offers").textContent = state.offers.length;
  document.getElementById("hero-members").textContent = state.members.length;
  if (currentView === "marketplace") renderMarketplace();
  if (currentView === "wallet") renderWallet();
  if (currentView === "sessions") renderSessions();
  if (currentView === "desk") renderDesk();
  if (currentView === "contact") renderContact();
}

function renderMarketplace() {
  const categories = [...new Set(state.offers.map(offer => offer.category))].sort();
  const mentors = [...new Set(state.offers.map(offer => memberById(offer.mentorId).name))].sort();
  const categoryCounts = {};
  state.sessions
    .filter(session => session.learnerId === currentMemberId && ["Booked", "Completed"].includes(session.status))
    .forEach(session => {
      const category = offerById(session.offerId)?.category;
      if (category) categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });
  const preferredCategories = Object.keys(categoryCounts).sort((a,b) => categoryCounts[b] - categoryCounts[a]);
  const recommendations = state.offers
    .filter(offer => offer.mentorId !== currentMemberId &&
      openSlotCount(offer) > 0 &&
      (preferredCategories.length === 0 || preferredCategories.includes(offer.category)))
    .sort((a,b) => Number(offerRating(b)) - Number(offerRating(a)))
    .slice(0,3);
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="page">
      <div class="roll-tag">ROLL NO: ${ROLL_NUMBER}</div>
      <div class="page-head">
        <div><h2>Explore skills</h2><p>Find a peer who can help you level up.</p></div>
      </div>
      <div class="filters">
        <div class="search-wrap"><input class="control" id="search" placeholder="Search skill or mentor" /></div>
        <select class="control" id="category-filter"><option value="">All categories</option>${categories.map(category => `<option>${category}</option>`).join("")}</select>
        <select class="control" id="level-filter"><option value="">All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
        <select class="control" id="mentor-filter"><option value="">All mentors</option>${mentors.map(name => `<option>${name}</option>`).join("")}</select>
        <select class="control" id="duration-filter"><option value="">All durations</option><option value="30">30-minute sessions</option><option value="60">60-minute deep dives</option></select>
        <select class="control" id="sort"><option value="rating">Sort: Top rated</option><option value="cost-low">Credit cost: Low to high</option><option value="cost-high">Credit cost: High to low</option></select>
      </div>
      ${recommendations.length ? `<section class="recommendations" aria-label="Picked for you">
        <div class="recommendation-heading"><div><span>Picked for you</span><p>Based on your recent skill choices</p></div></div>
        <div class="recommendation-list">${recommendations.map(offer => `
          <button type="button" class="recommendation-item" data-recommend-book="${offer.id}">
            <span class="recommendation-category">${offer.category}</span>
            <strong>${offer.title}</strong>
            <span>★ ${offerRating(offer)} · ${offer.cost} credits · ${openSlotCount(offer)} slot${openSlotCount(offer) === 1 ? "" : "s"}</span>
          </button>`).join("")}</div>
      </section>` : ""}
      <div class="offer-grid" id="offer-grid"></div>
    </div>`;
  ["search","category-filter","level-filter","mentor-filter","duration-filter","sort"].forEach(id => document.getElementById(id).addEventListener("input", applyMarketplaceFilters));
  document.querySelectorAll("[data-recommend-book]").forEach(button =>
    button.addEventListener("click", () => openBookingModal(button.dataset.recommendBook)));
  applyMarketplaceFilters();
}

function applyMarketplaceFilters() {
  const search = document.getElementById("search")?.value.trim().toLowerCase() || "";
  const category = document.getElementById("category-filter")?.value || "";
  const level = document.getElementById("level-filter")?.value || "";
  const mentorName = document.getElementById("mentor-filter")?.value || "";
  const duration = document.getElementById("duration-filter")?.value || "";
  const sort = document.getElementById("sort")?.value || "rating";
  let offers = state.offers.filter(offer => {
    const mentor = memberById(offer.mentorId);
    return (!search || offer.title.toLowerCase().includes(search) || mentor.name.toLowerCase().includes(search))
      && (!category || offer.category === category)
      && (!level || offer.level === level)
      && (!mentorName || mentor.name === mentorName)
      && (!duration || String(offer.duration) === duration);
  });
  offers.sort((a,b) => {
    if (sort === "cost-low") return a.cost - b.cost;
    if (sort === "cost-high") return b.cost - a.cost;
    return Number(offerRating(b)) - Number(offerRating(a));
  });
  const grid = document.getElementById("offer-grid");
  if (!offers.length) {
    grid.innerHTML = `<div class="empty">No skills match those filters.</div>`;
    return;
  }
  grid.innerHTML = offers.map(offer => {
    const mentor = memberById(offer.mentorId);
    const openSlots = openSlotCount(offer);
    const nextSlot = offer.slots
      .filter(slot => new Date(slot.start).getTime() > Date.now())
      .sort((a,b) => new Date(a.start) - new Date(b.start))
      .find(slot => {
        const session = state.sessions.find(item => item.slotId === slot.id && item.offerId === offer.id);
        return !session || session.status === "Cancelled";
      });
    return `<article class="offer-card">
      <div class="skill-image">
        ${offer.image ? `<img src="${offer.image}" alt="${offer.title} skill session" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false" />` : ""}
        <div class="skill-image-fallback" ${offer.image ? "hidden" : ""}>${offer.category.slice(0, 2).toUpperCase()}</div>
      </div>
      <div class="card-top"><span class="category">${offer.category}</span><span class="level">${offer.level}</span></div>
      <h3>${offer.title}</h3>
      <div class="mentor"><span class="mini-avatar"><img src="${mentor.avatar}" alt="Caricature of ${mentor.name}" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="avatar-fallback" hidden>${initials(mentor.name)}</span></span><span>${mentor.name}</span></div>
      <p class="preview">${offer.preview || "Practical peer-led session with guided practice."}</p>
      <div class="card-badges"><span>${offer.format || "1-on-1"} · ${offer.duration} min</span><span class="${offer.duration === 30 ? "short" : "deep"}">${offer.duration === 30 ? "Quick session" : "Deep dive"}</span></div>
      <div class="slots ${openSlots ? "" : "none"}">${openSlots ? `Next: ${formatShortDate(nextSlot.start)} · ${openSlots} open slot${openSlots === 1 ? "" : "s"}` : "Fully Booked"}</div>
      <div class="card-meta">
        <span class="rating"><span>★</span> ${offerRating(offer)} <small>(${offer.baseRatingCount + state.sessions.filter(s => s.offerId === offer.id && s.rating).length})</small></span>
        <span class="cost">${offer.cost} <small>credits · ${offer.duration} min</small></span>
      </div>
      <div class="card-actions">
        <button class="btn" data-book="${offer.id}" ${openSlots ? "" : "disabled"} ${offer.mentorId === currentMemberId ? "disabled" : ""} title="${offer.mentorId === currentMemberId ? "This listing belongs to the currently selected member" : "Book this skill session"}">${offer.mentorId === currentMemberId ? "Your offer" : "Book session"}</button>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => openBookingModal(button.dataset.book)));
}

function openBookingModal(offerId) {
  const offer = offerById(offerId);
  if (!offer || offer.mentorId === currentMemberId) return;
  const available = offer.slots.filter(slot => {
    if (new Date(slot.start).getTime() <= Date.now()) return false;
    const session = state.sessions.find(item => item.slotId === slot.id && item.offerId === offerId);
    return !session || session.status === "Cancelled";
  }).sort((a,b) => new Date(a.start) - new Date(b.start));
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <h2>Book ${offer.title}</h2>
    <p class="modal-sub">with ${memberById(offer.mentorId).name} · ${offer.duration} minutes · ${offer.cost} credits</p>
    <p class="preview">${offer.preview || "Practical peer-led session with guided practice."}</p>
    <div class="slot-list">${available.length ? available.map(slot => `<button class="slot-option" data-slot="${slot.id}">${formatDate(slot.start)}</button>`).join("") : `<p class="empty">No available slots.</p>`}</div>
    <div class="booking-readout" id="booking-readout">
      <div><span>Credits</span><strong>${memberBalance(currentMemberId)} balance · ${offer.cost} cost</strong></div>
      <div><span>Active bookings</span><strong>${state.sessions.filter(session => session.status === "Booked" && session.learnerId === currentMemberId).length} / 3</strong></div>
      <div><span>Own offer</span><strong>No — this is another mentor</strong></div>
      <div><span>Selected slot</span><strong id="slot-check">Choose a time</strong></div>
    </div>
    <div class="modal-actions"><button class="btn secondary" data-close>Cancel</button><button class="btn" id="confirm-book" disabled>Confirm booking</button></div>`;
  document.getElementById("modal-backdrop").hidden = false;
  let selectedSlot = null;
  modal.querySelectorAll("[data-slot]").forEach(button => button.addEventListener("click", () => {
    modal.querySelectorAll("[data-slot]").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedSlot = button.dataset.slot;
    const slot = offer.slots.find(item => item.id === selectedSlot);
    const start = new Date(slot.start);
    const end = addHours(start, offer.duration / 60);
    const overlap = overlappingSessions(currentMemberId, start, end);
    const balanceOK = memberBalance(currentMemberId) >= offer.cost;
    const countOK = state.sessions.filter(session => session.status === "Booked" && session.learnerId === currentMemberId).length < 3;
    const slotOK = start.getTime() > Date.now() &&
      !state.sessions.find(session => session.slotId === slot.id && session.offerId === offerId && session.status !== "Cancelled");
    const ready = balanceOK && countOK && slotOK && !overlap && offer.mentorId !== currentMemberId;
    document.getElementById("slot-check").textContent = ready ? "Ready to book" : overlap ? "Time overlap" : "Check booking rules";
    document.getElementById("slot-check").className = ready ? "ready" : "not-ready";
    document.getElementById("confirm-book").disabled = !ready;
  }));
  modal.querySelector("[data-close]").addEventListener("click", closeModal);
  document.getElementById("confirm-book").addEventListener("click", () => bookSession(offerId, selectedSlot));
}

function closeModal() { document.getElementById("modal-backdrop").hidden = true; }
document.getElementById("modal-backdrop").addEventListener("click", event => { if (event.target.id === "modal-backdrop") closeModal(); });

function overlappingSessions(memberId, start, end) {
  return state.sessions.find(session => session.status === "Booked" && session.learnerId === memberId &&
    new Date(session.start).getTime() < end.getTime() && start.getTime() < new Date(session.end).getTime());
}

function bookSession(offerId, slotId) {
  const offer = offerById(offerId);
  const slot = offer?.slots.find(item => item.id === slotId);
  if (!offer || !slot) return showBookingError("This time slot is no longer available.");
  if (offer.mentorId === currentMemberId) return showBookingError("You cannot book your own offer.");
  if (memberBalance(currentMemberId) < offer.cost) return showBookingError("You do not have enough credits.");
  const start = new Date(slot.start);
  if (start.getTime() <= Date.now()) return showBookingError("This slot is in the past.");
  const taken = state.sessions.find(session => session.slotId === slotId && session.offerId === offerId && session.status !== "Cancelled");
  if (taken) return showBookingError("This slot is already taken.");
  const activeCount = state.sessions.filter(session => session.status === "Booked" && session.learnerId === currentMemberId).length;
  if (activeCount >= 3) return showBookingError("You already have 3 active bookings.");
  const end = addHours(start, offer.duration / 60);
  if (overlappingSessions(currentMemberId, start, end)) return showBookingError("This session overlaps another active booking.");

  const bookingId = `SS-${Date.now().toString(36).slice(-6).toUpperCase()}-${Math.floor(100 + Math.random()*900)}`;
  const session = { id: bookingId, offerId, slotId, learnerId: currentMemberId, mentorId: offer.mentorId, start: start.toISOString(), end: end.toISOString(), credits: offer.cost, status:"Booked", rating:null };
  state.sessions.push(session);
  addLedgerEntry(currentMemberId, "Booking", -offer.cost, bookingId, offer.id, `Booked ${offer.title}`);
  commitStateMutation();
  closeModal();
  render();
  toast(`Booking confirmed · ${bookingId}`);
}

function showBookingError(message) {
  closeModal();
  toast(message, true);
}

function renderWallet() {
  const balance = memberBalance(currentMemberId);
  const ledger = [...(state.ledgers[currentMemberId] || [])].sort((a,b) => new Date(b.date) - new Date(a.date));
  const ledgerSum = ledger.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
  const ledgerTypes = { Bookings:"Booking", Refunds:"Refund", Earnings:"Earning" };
  const visibleLedger = walletFilter === "All" ? ledger : ledger.filter(entry => entry.type === ledgerTypes[walletFilter]);
  const spent = ledger.filter(entry => entry.type === "Booking").reduce((sum, entry) => sum + Math.abs(entry.amount), 0);
  const earned = ledger.filter(entry => entry.type === "Earning").reduce((sum, entry) => sum + entry.amount, 0);
  const refunded = ledger.filter(entry => entry.type === "Refund").reduce((sum, entry) => sum + entry.amount, 0);
  const member = memberById(currentMemberId);
  const formulaSum = ledgerSum < 0 ? `− ${Math.abs(ledgerSum)}` : `+ ${ledgerSum}`;
  document.getElementById("app").innerHTML = `<div class="page">
    <div class="page-head"><div><h2>Credit wallet</h2><p>Your balance and complete transaction history.</p></div></div>
    <div class="ledger-reconciliation">
      <div><span>Ledger check</span><strong>10 ${formulaSum} ledger entries = ${balance} credits</strong></div>
      <span class="reconciled"><span>✓</span> Reconciled</span>
    </div>
    <div class="panel-grid">
      <div class="panel wallet-panel">
        <div class="ledger-heading">
          <div><h3>Transaction history</h3><p>Every credit movement for ${memberById(currentMemberId).name}</p></div>
          <div class="ledger-tools">
            <select id="wallet-type-filter" class="control" aria-label="Filter wallet transactions">
              ${["All","Bookings","Refunds","Earnings"].map(type => `<option ${walletFilter === type ? "selected" : ""}>${type}</option>`).join("")}
            </select>
            <span class="ledger-count">${ledger.length + 1} entries</span>
          </div>
        </div>
        <div class="ledger">
          <div class="ledger-row positive">
            <div class="ledger-icon">+</div>
            <div><h4>Starting credits</h4><p>Initial wallet allocation<br>Demo account</p></div>
            <div class="amount positive">+10</div>
          </div>
          ${visibleLedger.length ? visibleLedger.map(entry => `
          <div class="ledger-row ${entry.amount > 0 ? "positive" : ""}">
            <div class="ledger-icon">${entry.amount > 0 ? "+" : "−"}</div>
            <div><h4>${entry.type}</h4><p>${entry.note || "Time-credit transaction"} · ${entry.sessionId || "Starting wallet"}${entry.offerId ? ` · Offer ${entry.offerId}` : ""}<br>${formatShortDate(entry.date)}</p></div>
            <div class="amount ${entry.amount > 0 ? "positive" : "negative"}">${entry.amount > 0 ? "+" : ""}${entry.amount}</div>
          </div>`).join("") : `<div class="empty wallet-empty"><strong>No matching entries</strong><span>${walletFilter === "All" ? "Bookings, refunds, and earnings will appear here." : `No ${walletFilter.toLowerCase()} entries yet.`}</span></div>`}</div>
      </div>
      <aside class="wallet-sidebar">
        <div class="balance-card">
          <div class="balance-profile">
            <img src="${member.avatar}" alt="Caricature of ${member.name}" onerror="this.hidden=true;this.nextElementSibling.hidden=false" />
            <span class="avatar-fallback" hidden>${initials(member.name)}</span>
            <div><span>Wallet for</span><strong>${member.name}</strong></div>
          </div>
          <span class="balance-label">Available balance</span>
          <div class="balance-total"><strong>${balance}</strong><span>time credits</span></div>
          <div class="balance-check"><span>✓</span> Ledger balanced</div>
        </div>
        <div class="wallet-summary">
          <button type="button" data-wallet-filter="Bookings"><span class="summary-dot booking">−</span><p><strong>${spent}</strong><span>Spent</span></p></button>
          <button type="button" data-wallet-filter="Earnings"><span class="summary-dot earning">+</span><p><strong>${earned}</strong><span>Earned</span></p></button>
          <button type="button" data-wallet-filter="Refunds"><span class="summary-dot refund">↩</span><p><strong>${refunded}</strong><span>Refunded</span></p></button>
        </div>
      </aside>
    </div>
  </div>`;
  const walletFilterSelect = document.getElementById("wallet-type-filter");
  if (walletFilterSelect) {
    walletFilterSelect.addEventListener("change", event => {
      walletFilter = event.target.value;
      renderWallet();
    });
  }
  document.querySelectorAll("[data-wallet-filter]").forEach(button => {
    button.addEventListener("click", () => {
      walletFilter = button.dataset.walletFilter;
      renderWallet();
    });
  });
}

function readContactMessages() {
  try {
    const messages = JSON.parse(localStorage.getItem(CONTACT_KEY));
    return Array.isArray(messages) ? messages : [];
  } catch (error) {
    return [];
  }
}

function renderContact() {
  const member = memberById(currentMemberId);
  document.getElementById("app").innerHTML = `<div class="page contact-page">
    <div class="page-head">
      <div><h2>Contact support</h2><p>Send a question or tell us about a problem.</p></div>
    </div>
    <div class="contact-layout">
      <div class="panel contact-form-panel">
        <form id="contact-form" class="contact-form" novalidate>
          <div class="form-grid">
            <label>Name
              <input class="control" name="name" value="${member.name}" autocomplete="name" required />
            </label>
            <label>Email or roll number
              <input class="control" name="identity" value="${ROLL_NUMBER}" autocomplete="email" required />
            </label>
            <label class="full">Topic
              <select class="control" name="topic" required>
                <option value="">Choose a topic</option>
                <option>Session / Credit Issue</option>
                <option>Mentor Feedback</option>
                <option>General Question</option>
                <option>Bug Report</option>
              </select>
            </label>
            <label class="full">Message
              <textarea class="control" name="message" rows="5" placeholder="Briefly describe how we can help." required></textarea>
            </label>
          </div>
          <p class="form-error" id="contact-error" role="alert"></p>
          <div class="contact-submit-row">
            <span>Demo form — saved only on this device</span>
            <button class="btn" type="submit">Send message</button>
          </div>
        </form>
        <div class="contact-success" id="contact-success" role="status" hidden>
          <span>✓</span>
          <div><strong>Message sent</strong><p>Your message was saved for this demo. Thanks for the note.</p></div>
        </div>
      </div>
      <aside class="contact-info">
        <div class="support-card">
          <div class="support-icon">?</div>
          <h3>Demo support</h3>
          <p>Typical response: within 1–2 school days.</p>
          <p class="support-hours"><strong>Support hours</strong><br>Monday–Friday, 9:00 am–5:00 pm</p>
          <div class="support-links">
            <button class="btn secondary" data-contact-view="marketplace">Marketplace</button>
            <button class="btn secondary" data-contact-view="sessions">My Sessions</button>
          </div>
        </div>
        <div class="faq-card">
          <h3>Quick help</h3>
          <details><summary>Where do I find my credits?</summary><p>Open Wallet to see your balance and every booking, refund, or earning entry.</p></details>
          <details><summary>Why can't I cancel or book?</summary><p>Check that the session is still Booked and that you have enough credits or no overlap.</p></details>
        </div>
      </aside>
    </div>
  </div>`;

  document.querySelectorAll("[data-contact-view]").forEach(button => {
    button.addEventListener("click", () => switchView(button.dataset.contactView));
  });

  document.getElementById("contact-form").addEventListener("submit", submitContact);
}

function submitContact(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const identity = String(data.get("identity") || "").trim();
  const topic = String(data.get("topic") || "").trim();
  const message = String(data.get("message") || "").trim();
  const error = document.getElementById("contact-error");

  if (!name || !identity || !topic || !message) {
    error.textContent = "Please fill in name, email or roll number, topic, and message.";
    error.classList.add("show");
    return;
  }
  if (message.length < 10) {
    error.textContent = "Please enter a little more detail (at least 10 characters).";
    error.classList.add("show");
    return;
  }

  error.textContent = "";
  error.classList.remove("show");
  const messages = readContactMessages();
  messages.push({ id:`MSG-${Date.now().toString(36).toUpperCase()}`, memberId:currentMemberId, name, identity, topic, message, date:new Date().toISOString() });
  localStorage.setItem(CONTACT_KEY, JSON.stringify(messages));
  form.reset();
  form.elements.name.value = memberById(currentMemberId).name;
  form.elements.identity.value = ROLL_NUMBER;
  const success = document.getElementById("contact-success");
  success.hidden = false;
  toast("Message saved");
  setTimeout(() => { success.hidden = true; }, 5000);
}

function renderSessions() {
  const sessions = state.sessions.filter(session => session.learnerId === currentMemberId).sort((a,b) => new Date(a.start) - new Date(b.start));
  document.getElementById("app").innerHTML = `<div class="page">
    <div class="page-head"><div><h2>My sessions</h2><p>Upcoming and past learning sessions.</p></div></div>
    <div class="session-list">${sessions.length ? sessions.map(sessionRowLearner).join("") : `
      <div class="empty session-empty">
        <span class="empty-icon" aria-hidden="true">◷</span>
        <div><strong>No sessions yet</strong><p>You have no sessions booked. Browse the Marketplace to find a skill.</p></div>
        <button class="btn" type="button" data-browse-marketplace>Browse Marketplace</button>
      </div>`}</div>
  </div>`;
  document.querySelectorAll("[data-cancel]").forEach(button => button.addEventListener("click", () => cancelSession(button.dataset.cancel)));
  document.querySelectorAll("[data-rate]").forEach(button => button.addEventListener("click", () => openRatingModal(button.dataset.rate)));
  document.querySelectorAll("[data-browse-marketplace]").forEach(button => button.addEventListener("click", () => switchView("marketplace")));
}

function sessionRowLearner(session) {
  const offer = offerById(session.offerId);
  const mentor = memberById(session.mentorId);
  return `<div class="session-row">
    <div class="session-main"><span class="session-label">Skill</span><h3>${offer?.title || "Removed offer"}</h3><p class="booking-id">Booking ID · ${session.id}</p></div>
    <div class="session-person"><p class="session-mentor"><span class="mini-avatar"><img src="${mentor.avatar}" alt="Caricature of ${mentor.name}" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="avatar-fallback" hidden>${initials(mentor.name)}</span></span><span><span class="session-label">Mentor</span><strong>${mentor.name}</strong><span class="session-time">${formatDate(session.start)}</span></span></p></div>
    <div class="session-status"><span class="badge ${session.status}">${session.status}</span><strong class="session-credit">${session.credits} credits</strong></div>
    <div class="session-actions">
      ${session.status === "Booked" ? `<button class="btn danger" data-cancel="${session.id}" aria-label="Cancel booking ${session.id}">Cancel</button>` : ""}
      ${session.status === "Completed" && !session.rating ? `<button class="btn secondary" data-rate="${session.id}" aria-label="Rate session ${session.id}">Rate 1–5</button>` : ""}
      ${session.status === "Completed" && session.rating ? `<span class="rating"><span>★</span> ${session.rating}/5 rated</span>` : ""}
    </div>
  </div>`;
}

function cancelSession(sessionId) {
  const session = state.sessions.find(item => item.id === sessionId);
  if (!session || session.status !== "Booked") return toast("Only booked sessions can be cancelled.", true);
  if (session.learnerId !== currentMemberId) return toast("Only the learner who booked this session can cancel it.", true);
  const msUntilStart = new Date(session.start).getTime() - Date.now();
  const refund = msUntilStart >= 2 * 60 * 60 * 1000 ? session.credits : Math.floor(session.credits / 2);
  const modal = document.getElementById("modal");
  modal.innerHTML = `
    <h2>Cancel this session?</h2>
    <p class="modal-sub">${offerById(session.offerId)?.title || "Skill session"} · ${formatDate(session.start)}</p>
    <div class="refund-preview ${msUntilStart >= 7200000 ? "full" : "partial"}">
      <span>${msUntilStart >= 7200000 ? "Full refund" : "50% refund"}</span>
      <strong>${refund} credit${refund === 1 ? "" : "s"} returned</strong>
      <p>The time slot will reopen for another learner.</p>
    </div>
    <div class="modal-actions">
      <button class="btn secondary" data-close>Keep session</button>
      <button class="btn danger" id="confirm-cancel">Confirm cancellation</button>
    </div>`;
  document.getElementById("modal-backdrop").hidden = false;
  modal.querySelector("[data-close]").addEventListener("click", closeModal);
  document.getElementById("confirm-cancel").addEventListener("click", () => confirmCancelSession(sessionId));
}

function confirmCancelSession(sessionId) {
  const session = state.sessions.find(item => item.id === sessionId);
  if (!session || session.status !== "Booked") {
    closeModal();
    return toast("Only booked sessions can be cancelled.", true);
  }
  if (session.learnerId !== currentMemberId) {
    closeModal();
    return toast("Only the learner who booked this session can cancel it.", true);
  }
  const msUntilStart = new Date(session.start).getTime() - Date.now();
  const refund = msUntilStart >= 2 * 60 * 60 * 1000 ? session.credits : Math.floor(session.credits / 2);
  session.status = "Cancelled";
  addLedgerEntry(
    session.learnerId,
    "Refund",
    refund,
    session.id,
    session.offerId,
    `Refund for ${offerById(session.offerId)?.title || "session"} (${msUntilStart >= 7200000 ? "full" : "50%"})`
  );
  commitStateMutation();
  closeModal();
  render();
  toast(`Session cancelled · ${refund} credit${refund === 1 ? "" : "s"} refunded`);
}

function openRatingModal(sessionId) {
  const session = state.sessions.find(item => item.id === sessionId);
  if (!session || session.status !== "Completed" || session.rating) return;
  const offer = offerById(session.offerId);
  let rating = 0;
  const modal = document.getElementById("modal");
  modal.innerHTML = `<h2>Rate ${offer.title}</h2><p class="modal-sub">Your rating is public and can only be submitted once.</p>
    <div class="stars">${[1,2,3,4,5].map(value => `<button class="star" data-rating="${value}" aria-label="${value} stars">★</button>`).join("")}</div>
    <div class="modal-actions"><button class="btn secondary" data-close>Cancel</button><button class="btn" id="submit-rating" disabled>Submit rating</button></div>`;
  document.getElementById("modal-backdrop").hidden = false;
  modal.querySelectorAll("[data-rating]").forEach(button => button.addEventListener("click", () => {
    rating = Number(button.dataset.rating);
    modal.querySelectorAll("[data-rating]").forEach((star,index) => star.classList.toggle("active", index < rating));
    document.getElementById("submit-rating").disabled = false;
  }));
  modal.querySelector("[data-close]").addEventListener("click", closeModal);
  document.getElementById("submit-rating").addEventListener("click", () => {
    if (!rating) return;
    const current = state.sessions.find(item => item.id === sessionId);
    if (!current || current.learnerId !== currentMemberId) {
      closeModal();
      return toast("Only the learner who completed this session can rate it.", true);
    }
    if (current.status !== "Completed") {
      closeModal();
      return toast("Only completed sessions can be rated.", true);
    }
    if (current.rating) return closeModal();
    current.rating = rating;
    commitStateMutation();
    closeModal();
    render();
    toast(`Thanks! ${rating}/5 rating submitted`);
  });
}

function renderDesk() {
  const offers = state.offers.filter(offer => offer.mentorId === currentMemberId);
  const sessions = state.sessions.filter(session => session.mentorId === currentMemberId).sort((a,b) => new Date(a.start) - new Date(b.start));
  document.getElementById("app").innerHTML = `<div class="page">
    <div class="page-head"><div><h2>Mentor desk</h2><p>Create offers and manage your teaching sessions.</p></div></div>
    <div class="desk-layout">
      <div class="panel">
        <h3>Create a skill offer</h3>
        <form id="offer-form" class="form-grid">
          <label class="full">Title<input class="control" name="title" placeholder="e.g. Resume Writing" required /></label>
          <label>Category<input class="control" name="category" placeholder="Design" required /></label>
          <label>Level<select class="control" name="level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
          <label>Duration<select class="control" name="duration"><option value="30">30 minutes</option><option value="60">60 minutes</option></select></label>
          <label>Credit cost (1–5)<input class="control" name="cost" type="number" min="1" max="5" value="2" required /></label>
          <label class="full">First available slot<input class="control" name="slot" type="datetime-local" required /></label>
          <div class="full"><button class="btn" type="submit">Publish offer</button></div>
        </form>
      </div>
      <div>
        <h3 style="margin-top:0">Your bookings (${sessions.length})</h3>
        <div class="session-list">${sessions.length ? sessions.map(sessionRowMentor).join("") : `<div class="empty">No bookings on your offers yet.</div>`}</div>
      </div>
    </div>
  </div>`;
  document.getElementById("offer-form").addEventListener("submit", createOffer);
  document.querySelectorAll("[data-complete]").forEach(button => button.addEventListener("click", () => completeSession(button.dataset.complete)));
}

function createOffer(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const title = data.get("title").trim();
  const category = data.get("category").trim();
  const cost = Number(data.get("cost"));
  const level = data.get("level");
  const duration = Number(data.get("duration"));
  const slotValue = data.get("slot");
  if (!title || !category) return toast("Title and category are required.", true);
  if (!Number.isInteger(cost) || cost < 1 || cost > 5) return toast("Credit cost must be between 1 and 5.", true);
  if (!["Beginner", "Intermediate", "Advanced"].includes(level)) return toast("Choose a valid level.", true);
  if (![30, 60].includes(duration)) return toast("Duration must be 30 or 60 minutes.", true);
  if (!slotValue) return toast("Add at least one valid time slot.", true);
  const start = new Date(slotValue);
  if (start.getTime() <= Date.now()) return toast("The offer slot must be in the future.", true);
  const offer = {
    id:`offer-${Date.now()}`, title, mentorId:currentMemberId, category,
    level, duration, cost,
    baseRating:0, baseRatingCount:0,
    preview:"A practical peer-led session with guided practice and time for questions.",
    format:"1-on-1",
    image:"./assets/courses/general.svg",
    slots:[{ id:`slot-${Date.now()}-1`, start:start.toISOString() }]
  };
  state.offers.push(offer);
  commitStateMutation();
  form.reset();
  render();
  toast("Skill offer published");
}

function sessionRowMentor(session) {
  const offer = offerById(session.offerId);
  const learner = memberById(session.learnerId);
  const canComplete = session.status === "Booked" && new Date(session.start).getTime() <= Date.now();
  return `<div class="session-row">
    <div><h3>${offer?.title || "Removed offer"}</h3><p>${session.id}</p></div>
    <div><p class="session-mentor"><span class="mini-avatar"><img src="${learner.avatar}" alt="Caricature of ${learner.name}" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="avatar-fallback" hidden>${initials(learner.name)}</span></span><span><strong>${learner.name}</strong><br>${formatDate(session.start)}</span></p></div>
    <div><span class="badge ${session.status}">${session.status}</span> &nbsp; <strong>${session.credits} cr</strong></div>
    <div class="session-actions">${session.status === "Booked" ? `<button class="btn success" data-complete="${session.id}" ${canComplete ? "" : "disabled"} aria-label="Complete booking ${session.id}" title="${canComplete ? "" : "Available after the start time"}">Complete</button>` : ""}</div>
  </div>`;
}

function completeSession(sessionId) {
  const session = state.sessions.find(item => item.id === sessionId);
  if (!session || session.status !== "Booked") return toast("Only booked sessions can be completed.", true);
  if (session.mentorId !== currentMemberId) return toast("Only the mentor can complete this session.", true);
  if (new Date(session.start).getTime() > Date.now()) return toast("You can complete this session only after its start time.", true);
  const alreadyEarned = (state.ledgers[session.mentorId] || []).some(entry =>
    entry.type === "Earning" && entry.sessionId === session.id);
  if (alreadyEarned) return toast("Credits for this session have already been earned.", true);
  session.status = "Completed";
  addLedgerEntry(
    session.mentorId,
    "Earning",
    session.credits,
    session.id,
    session.offerId,
    `Earned for completed ${offerById(session.offerId)?.title || "session"}`
  );
  commitStateMutation();
  render();
  toast(`Session completed · ${session.credits} credits earned`);
}

render();
