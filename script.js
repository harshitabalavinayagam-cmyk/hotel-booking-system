/* =========================================================
   AURELIA STAYS — script.js
   ========================================================= */

/* ---------- DATA ---------- */
const HOTELS = [
  { id:1, name:"Azure Horizon Resort", loc:"Santorini, Greece", type:"beach", price:320, rating:4.9,
    img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
    amenities:["Free WiFi","Pool","Spa","Sea View"] },
  { id:2, name:"The Kyoto Pavilion", loc:"Kyoto, Japan", type:"city", price:210, rating:4.7,
    img:"https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
    amenities:["Free WiFi","Garden","Tea Room","Onsen"] },
  { id:3, name:"Palm Maldives Overwater Villas", loc:"Maldives", type:"beach", price:480, rating:5.0,
    img:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=800",
    amenities:["Private Pool","Snorkeling","Butler","All Inclusive"] },
  { id:4, name:"Hôtel Le Marais", loc:"Paris, France", type:"city", price:265, rating:4.6,
    img:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800",
    amenities:["Free WiFi","Breakfast","Rooftop Bar","Gym"] },
  { id:5, name:"Burj Al Sands", loc:"Dubai, UAE", type:"city", price:410, rating:4.8,
    img:"https://images.unsplash.com/photo-1512632578888-169bbbc64f33?q=80&w=800",
    amenities:["Valet","Infinity Pool","Spa","Skyline View"] },
  { id:6, name:"Ubud Canopy Retreat", loc:"Bali, Indonesia", type:"mountain", price:180, rating:4.8,
    img:"https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800",
    amenities:["Jungle View","Yoga Deck","Pool","Breakfast"] }
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=700",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=700", // <-- Replaced with a valid luxury hotel image
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=700",
  "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=700",,
  "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?q=80&w=700",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=700",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=700",
];

const TESTIMONIALS = [
  { name:"Ritika Menon", role:"Travel Blogger", text:"Aurelia found us a villa in Bali that wasn't even listed elsewhere. Booking took two minutes." },
  { name:"James Whitfield", role:"Frequent Flyer", text:"The concierge line actually answers at 3am. Rebooked my whole trip during a storm delay." },
  { name:"Fatima Al-Sayed", role:"Honeymooner", text:"Every detail from the room to the checkout was exactly as promised. Would book again instantly." },
  { name:"Daniel Cho", role:"Business Traveler", text:"Clean interface, transparent pricing, no surprise fees at checkout. Rare these days." }
];

const FAQS = [
  { q:"Can I cancel or modify my booking?", a:"Yes, most rooms offer free cancellation up to 48 hours before check-in. Modify anytime from your confirmation email." },
  { q:"Is breakfast included in the room price?", a:"Breakfast inclusion varies by property and is clearly marked on each hotel card and at checkout." },
  { q:"Do you price-match other websites?", a:"Yes — find a lower verified price within 24 hours of booking and we'll match it plus give you 5% off." },
  { q:"How do I contact the hotel directly?", a:"Your confirmation email includes the property's direct line and address for any on-site requests." }
];

/* ---------- STATE ---------- */
let favorites = JSON.parse(localStorage.getItem("aurelia_favs") || "[]");
let bookingHistory = JSON.parse(localStorage.getItem("aurelia_bookings") || "[]");
let currentFilter = "all";
let maxPrice = 500;
let testIndex = 0;

/* ---------- LOADER ---------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hide"), 1200);
});

/* ---------- CURSOR GLOW ---------- */
const glow = document.getElementById("cursorGlow");
document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ---------- SCROLL PROGRESS + NAVBAR + SCROLL TOP ---------- */
const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  scrollProgress.style.width = scrolled + "%";
  navbar.classList.toggle("scrolled", h.scrollTop > 60);
  scrollTopBtn.classList.toggle("show", h.scrollTop > 500);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

/* ---------- HAMBURGER ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------- THEME TOGGLE (DARK MODE) ---------- */
const themeToggle = document.getElementById("themeToggle");
function applyTheme(dark){
  document.body.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("aurelia_theme", dark ? "dark" : "light");
}
applyTheme(localStorage.getItem("aurelia_theme") === "dark");
themeToggle.addEventListener("click", () => applyTheme(!document.body.classList.contains("dark")));

/* ---------- TOAST ---------- */
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ---------- RIPPLE EFFECT ---------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-ripple");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = (e.clientX - rect.left - size/2) + "px";
  ripple.style.top = (e.clientY - rect.top - size/2) + "px";
  btn.style.position = btn.style.position || "relative";
  btn.style.overflow = "hidden";
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
});

/* ---------- TYPING EFFECT ---------- */
const typingWords = ["quiet luxury.", "next escape.", "perfect view.", "dream stay."];
const typingEl = document.getElementById("typingText");
let twi = 0, tci = 0, deleting = false;
function typeLoop(){
  const word = typingWords[twi];
  if (!deleting){
    tci++;
    typingEl.textContent = word.slice(0, tci);
    if (tci === word.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
  } else {
    tci--;
    typingEl.textContent = word.slice(0, tci);
    if (tci === 0){ deleting = false; twi = (twi + 1) % typingWords.length; }
  }
  setTimeout(typeLoop, deleting ? 45 : 90);
}
typeLoop();

/* ---------- LIVE CLOCK ---------- */
function tickClock(){
  const el = document.getElementById("liveClock");
  const now = new Date();
  el.textContent = now.toLocaleDateString(undefined,{weekday:"long", month:"short", day:"numeric"}) +
    " • " + now.toLocaleTimeString();
}
tickClock();
setInterval(tickClock, 1000);

/* ---------- ANIMATED COUNTERS ---------- */
const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.done){
      entry.target.dataset.done = "1";
      const target = +entry.target.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.ceil(target/60));
      const iv = setInterval(() => {
        cur += step;
        if (cur >= target){ cur = target; clearInterval(iv); }
        entry.target.textContent = cur;
      }, 25);
    }
  });
}, { threshold:0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ---------- COUNTDOWN TIMER ---------- */
const dealDeadline = new Date().getTime() + (3*24*60*60*1000) + (7*60*60*1000);
function tickCountdown(){
  const dist = dealDeadline - new Date().getTime();
  if (dist < 0) return;
  const d = Math.floor(dist/(1000*60*60*24));
  const h = Math.floor((dist%(1000*60*60*24))/(1000*60*60));
  const m = Math.floor((dist%(1000*60*60))/(1000*60));
  const s = Math.floor((dist%(1000*60))/1000);
  document.getElementById("cd-d").textContent = String(d).padStart(2,"0");
  document.getElementById("cd-h").textContent = String(h).padStart(2,"0");
  document.getElementById("cd-m").textContent = String(m).padStart(2,"0");
  document.getElementById("cd-s").textContent = String(s).padStart(2,"0");
}
tickCountdown();
setInterval(tickCountdown, 1000);

/* ---------- SEARCH ---------- */
document.getElementById("searchBtn").addEventListener("click", () => {
  const dest = document.getElementById("destInput").value.trim();
  document.getElementById("hotels").scrollIntoView({ behavior:"smooth" });
  if (dest){
    showToast(`Showing results for "${dest}"`);
  } else {
    showToast("Showing all featured hotels");
  }
});

/* ---------- RENDER HOTEL CARDS ---------- */
const hotelGrid = document.getElementById("hotelGrid");
const bookHotelSelect = document.getElementById("bookHotel");

function renderHotels(){
  hotelGrid.innerHTML = "";
  HOTELS.forEach(h => {
    const isFav = favorites.includes(h.id);
    const card = document.createElement("div");
    card.className = "hotel-card reveal-init";
    card.dataset.type = h.type;
    card.dataset.price = h.price;
    card.innerHTML = `
      <div class="hotel-img-wrap">
        <img src="${h.img}" alt="${h.name}" loading="lazy">
        <span class="hotel-badge">${h.type[0].toUpperCase()+h.type.slice(1)}</span>
        <button class="fav-toggle ${isFav ? "active" : ""}" data-id="${h.id}">${isFav ? "♥" : "♡"}</button>
      </div>
      <div class="hotel-body">
        <h3 class="hotel-name">${h.name}</h3>
        <p class="hotel-loc">📍 ${h.loc}</p>
        <p class="hotel-rating">★ ${h.rating.toFixed(1)} / 5.0</p>
        <div class="hotel-amenities">${h.amenities.map(a => `<span>${a}</span>`).join("")}</div>
        <div class="hotel-footer">
          <div class="hotel-price">$${h.price}<small> /night</small></div>
          <button class="btn-ripple book-btn" data-id="${h.id}">Book Now</button>
        </div>
      </div>
    `;
    hotelGrid.appendChild(card);
  });

  bookHotelSelect.innerHTML = HOTELS.map(h => `<option value="${h.id}" data-price="${h.price}">${h.name} — $${h.price}/night</option>`).join("");
  applyFilters();
  observeReveals();
}

function applyFilters(){
  document.querySelectorAll(".hotel-card").forEach(card => {
    const typeMatch = currentFilter === "all" || card.dataset.type === currentFilter;
    const priceMatch = +card.dataset.price <= maxPrice;
    card.classList.toggle("hidden", !(typeMatch && priceMatch));
  });
}

document.getElementById("filterChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  currentFilter = chip.dataset.filter;
  applyFilters();
});

const priceRange = document.getElementById("priceRange");
priceRange.addEventListener("input", () => {
  maxPrice = +priceRange.value;
  document.getElementById("priceVal").textContent = maxPrice;
  applyFilters();
});

/* Favorites + Book Now (delegated) */
hotelGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest(".fav-toggle");
  const bookBtn = e.target.closest(".book-btn");

  if (favBtn){
    const id = +favBtn.dataset.id;
    if (favorites.includes(id)){
      favorites = favorites.filter(f => f !== id);
      favBtn.classList.remove("active");
      favBtn.textContent = "♡";
      showToast("Removed from saved hotels");
    } else {
      favorites.push(id);
      favBtn.classList.add("active");
      favBtn.textContent = "♥";
      showToast("Saved to your favorites");
    }
    localStorage.setItem("aurelia_favs", JSON.stringify(favorites));
    updateFavCount();
  }

  if (bookBtn){
    bookHotelSelect.value = bookBtn.dataset.id;
    document.getElementById("booking").scrollIntoView({ behavior:"smooth" });
    updateSummary();
  }
});

function updateFavCount(){
  document.getElementById("favCount").textContent = favorites.length;
}
document.getElementById("favBtn").addEventListener("click", () => {
  if (favorites.length === 0){ showToast("No saved hotels yet"); return; }
  currentFilter = "all";
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  document.querySelector('.chip[data-filter="all"]').classList.add("active");
  maxPrice = 500; priceRange.value = 500; document.getElementById("priceVal").textContent = 500;
  document.querySelectorAll(".hotel-card").forEach(card => {
    const id = +card.querySelector(".fav-toggle").dataset.id;
    card.classList.toggle("hidden", !favorites.includes(id));
  });
  document.getElementById("hotels").scrollIntoView({ behavior:"smooth" });
});

/* ---------- GALLERY ---------- */
const galleryGrid = document.getElementById("galleryGrid");
galleryGrid.innerHTML = GALLERY_IMAGES.map(src => `
  <div class="gallery-item reveal-init"><img src="${src}" alt="Hotel gallery" loading="lazy"></div>
`).join("");

/* ---------- TESTIMONIALS SLIDER ---------- */
const testTrack = document.getElementById("testimonialTrack");
const testDots = document.getElementById("testDots");

function renderTestimonial(i){
  const t = TESTIMONIALS[i];
  testTrack.innerHTML = `
    <div class="testimonial-slide">
      <p>"${t.text}"</p>
      <h5>${t.name}</h5>
      <span>${t.role}</span>
    </div>
  `;
  testDots.innerHTML = TESTIMONIALS.map((_, idx) => `<span class="${idx===i?"active":""}" data-idx="${idx}"></span>`).join("");
}
renderTestimonial(0);

document.getElementById("prevTest").addEventListener("click", () => {
  testIndex = (testIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
  renderTestimonial(testIndex);
});
document.getElementById("nextTest").addEventListener("click", () => {
  testIndex = (testIndex + 1) % TESTIMONIALS.length;
  renderTestimonial(testIndex);
});
testDots.addEventListener("click", (e) => {
  const dot = e.target.closest("span");
  if (!dot) return;
  testIndex = +dot.dataset.idx;
  renderTestimonial(testIndex);
});
setInterval(() => {
  testIndex = (testIndex + 1) % TESTIMONIALS.length;
  renderTestimonial(testIndex);
}, 6000);

/* ---------- FAQ ACCORDION ---------- */
const faqList = document.getElementById("faqList");
faqList.innerHTML = FAQS.map((f, i) => `
  <div class="faq-item">
    <button class="faq-q"><span>${f.q}</span><span class="plus">+</span></button>
    <div class="faq-a"><p>${f.a}</p></div>
  </div>
`).join("");
faqList.addEventListener("click", (e) => {
  const q = e.target.closest(".faq-q");
  if (!q) return;
  const item = q.parentElement;
  const wasOpen = item.classList.contains("open");
  faqList.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
  if (!wasOpen) item.classList.add("open");
});

/* ---------- BOOKING FORM VALIDATION ---------- */
const bookingForm = document.getElementById("bookingForm");
const fields = {
  fullName: { el: document.getElementById("fullName"), validate: v => v.trim().length >= 3, msg:"Please enter your full name (min 3 characters)." },
  email: { el: document.getElementById("email"), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg:"Please enter a valid email address." },
  phone: { el: document.getElementById("phone"), validate: v => /^[0-9]{10}$/.test(v.replace(/\D/g,"")), msg:"Please enter a valid 10-digit phone number." },
  bookCheckin: { el: document.getElementById("bookCheckin"), validate: v => v.length > 0, msg:"Please select a check-in date." },
  bookCheckout: { el: document.getElementById("bookCheckout"), validate: v => v.length > 0, msg:"Please select a check-out date." },
};

function validateField(key){
  const f = fields[key];
  const valid = f.validate(f.el.value);
  f.el.classList.toggle("invalid", !valid);
  document.getElementById("err-" + key).textContent = valid ? "" : f.msg;
  return valid;
}
Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener("input", () => validateField(key));
  fields[key].el.addEventListener("change", () => { validateField(key); updateSummary(); });
});

function nightsBetween(){
  const ci = new Date(document.getElementById("bookCheckin").value);
  const co = new Date(document.getElementById("bookCheckout").value);
  const diff = Math.round((co - ci) / (1000*60*60*24));
  return diff > 0 ? diff : 0;
}
function updateSummary(){
  const opt = bookHotelSelect.selectedOptions[0];
  const rate = opt ? +opt.dataset.price : 0;
  const nights = nightsBetween();
  document.getElementById("sumRate").textContent = "$" + rate;
  document.getElementById("sumNights").textContent = nights;
  document.getElementById("sumTotal").textContent = "$" + (rate * nights);
}
bookHotelSelect.addEventListener("change", updateSummary);
["bookCheckin","bookCheckout"].forEach(id => document.getElementById(id).addEventListener("change", updateSummary));
updateSummary();

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let allValid = true;
  Object.keys(fields).forEach(key => { if (!validateField(key)) allValid = false; });
  if (!allValid){ showToast("Please fix the errors in the form"); return; }

  const opt = bookHotelSelect.selectedOptions[0];
  const nights = nightsBetween();
  const booking = {
    id: Date.now(),
    name: document.getElementById("fullName").value,
    hotel: opt.textContent.split(" — ")[0],
    room: document.getElementById("roomType").value,
    checkin: document.getElementById("bookCheckin").value,
    checkout: document.getElementById("bookCheckout").value,
    nights,
    total: (+opt.dataset.price) * nights
  };
  bookingHistory.unshift(booking);
  localStorage.setItem("aurelia_bookings", JSON.stringify(bookingHistory));
  renderHistory();
  openSuccessModal(booking);
  bookingForm.reset();
  Object.keys(fields).forEach(key => { fields[key].el.classList.remove("invalid"); document.getElementById("err-"+key).textContent = ""; });
  updateSummary();
});

function renderHistory(){
  const list = document.getElementById("historyList");
  if (bookingHistory.length === 0){
    list.innerHTML = `<p class="empty-msg">No bookings yet. Your confirmed stays will appear here.</p>`;
    return;
  }
  list.innerHTML = bookingHistory.map(b => `
    <div class="history-card">
      <span><strong>${b.hotel}</strong> — ${b.room}</span>
      <span>${b.checkin} → ${b.checkout} (${b.nights} nights)</span>
      <span>Total: $${b.total}</span>
    </div>
  `).join("");
}
renderHistory();

/* ---------- SUCCESS MODAL + CONFETTI ---------- */
const successModal = document.getElementById("successModal");
function openSuccessModal(booking){
  document.getElementById("modalMsg").textContent =
    `Your stay at ${booking.hotel} (${booking.nights} nights) is reserved. A confirmation has been sent to your email.`;
  successModal.classList.add("show");
  fireConfetti();
}
document.getElementById("closeModal").addEventListener("click", () => successModal.classList.remove("show"));
successModal.addEventListener("click", (e) => { if (e.target === successModal) successModal.classList.remove("show"); });

function fireConfetti(){
  const wrap = document.getElementById("confettiWrap");
  wrap.innerHTML = "";
  const colors = ["#c9a24b","#e8cf8a","#10404b","#ffffff"];
  for (let i = 0; i < 40; i++){
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random()*100 + "%";
    piece.style.width = piece.style.height = (4 + Math.random()*6) + "px";
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDelay = (Math.random()*0.5) + "s";
    piece.style.animationDuration = (1.8 + Math.random()*1) + "s";
    wrap.appendChild(piece);
  }
}

/* ---------- NEWSLETTER ---------- */
document.getElementById("newsletterBtn").addEventListener("click", () => {
  const val = document.getElementById("newsletterEmail").value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){
    showToast("Subscribed! Watch your inbox for offers.");
    document.getElementById("newsletterEmail").value = "";
  } else {
    showToast("Please enter a valid email address.");
  }
});

/* ---------- REVEAL ON SCROLL ---------- */
function observeReveals(){
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.12 });
  document.querySelectorAll(".reveal-init:not(.revealed)").forEach(el => revealObserver.observe(el));
}

const whyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting){
      setTimeout(() => entry.target.classList.add("reveal"), i * 120);
      whyObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.2 });
document.querySelectorAll(".why-card").forEach(c => whyObserver.observe(c));

/* ---------- INIT ---------- */
renderHotels();
updateFavCount();
observeReveals();