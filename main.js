/* ========================================
   ARKAN AUTO — Premium Showroom Scripts
   ======================================== */

/* ---------- Data ---------- */
const CARS = [
  { name:"Toyota Fortuner", img:"toyota-fortuner.jpg", year:2025, price:"943,500", cashback:"53,100", cat:"luxury", tag:"PREMIUM" },
  { name:"Volkswagen Tiguan", img:"vw-tiguan.jpg", year:2025, price:"575,000", cashback:"36,000", cat:"suv", tag:"NEW" },
  { name:"Kia Sportage", img:"kia-sportage.jpg", year:2025, price:"468,150", cashback:"32,600", cat:"suv", tag:"PREMIUM" },
  { name:"Jetour T2", img:"jetour-t2.jpg", year:2025, price:"495,000", cashback:"26,900", cat:"suv", tag:"OFFROAD" },
  { name:"Jetour T1", img:"jetour-t1.jpg", year:2025, price:"437,000", cashback:"24,000", cat:"suv", tag:"NEW" },
  { name:"Hyundai Tucson", img:"hyundai-tucson.jpg", year:2025, price:"398,550", cashback:"23,500", cat:"suv", tag:"P1" },
  { name:"Toyota Corolla", img:"toyota-corolla.jpg", year:2025, price:"390,000", cashback:"22,800", cat:"sedan", tag:"P5" },
  { name:"Nissan Sunny", img:"nissan-sunny.jpg", year:2024, price:"136,300", cashback:"10,400", cat:"used", tag:"USED" },
];

const REVIEWS = [
  { name:"أحمد المصري", img:"https://i.pravatar.cc/120?img=12", stars:5, text:"تجربة شراء استثنائية! الفريق محترف وأسعارهم لا تقبل المنافسة. أنصح بهم بشدة." },
  { name:"محمد عبد الرحمن", img:"https://i.pravatar.cc/120?img=33", stars:5, text:"اشتريت سيارتي من أركان أوتو وكانت إجراءات سهلة وسريعة. خدمة ما بعد البيع ممتازة." },
  { name:"سارة حسن", img:"https://i.pravatar.cc/120?img=47", stars:5, text:"معرض راقي وموظفين متعاونين جداً. حصلت على أفضل عرض تقسيط ممكن." },
  { name:"كريم فؤاد", img:"https://i.pravatar.cc/120?img=15", stars:4, text:"شكراً أركان أوتو على الثقة والمصداقية. السيارة جاءت بحالة ممتازة كما وعدوا." },
];

/* ---------- Preloader ---------- */
function hidePreloader() {
  const p = document.getElementById("preloader");
  if (p) p.classList.add("hide");
}
window.addEventListener("load", () => setTimeout(hidePreloader, 400));
document.addEventListener("DOMContentLoaded", () => setTimeout(hidePreloader, 800));
setTimeout(hidePreloader, 2000);

/* ---------- Navbar scroll ---------- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  document.getElementById("backTop").classList.toggle("show", window.scrollY > 500);
});

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks  = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------- Render Cars ---------- */
const carsGrid = document.getElementById("carsGrid");
function renderCars(filter = "all") {
  carsGrid.innerHTML = "";
  CARS.filter(c => filter === "all" || c.cat === filter).forEach((c, i) => {
    const card = document.createElement("article");
    card.className = "car-card";
    card.style.animationDelay = (i * 0.08) + "s";
    card.dataset.cat = c.cat;
    card.innerHTML = `
      <div class="car-img">
        <span class="car-tag">${c.tag}</span>
        <img src="${c.img}" alt="${c.name}" loading="lazy" />
      </div>
      <div class="car-body">
        <h3>${c.name}</h3>
        <div class="car-meta"><span>📅 ${c.year}</span><span>💸 كاش باك ${c.cashback}</span></div>
        <div class="car-price">${c.price} <small>جنيه مصري</small></div>
        <a href="#contact" class="btn btn-primary btn-sm">تفاصيل السيارة</a>
      </div>`;
    carsGrid.appendChild(card);
  });
}
renderCars();

/* ---------- Filter buttons ---------- */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCars(btn.dataset.filter);
  });
});

/* ---------- Countdown (7 days from first visit) ---------- */
const KEY = "arkan_cd_end";
let endTime = parseInt(localStorage.getItem(KEY) || "0", 10);
if (!endTime || endTime < Date.now()) {
  endTime = Date.now() + 7 * 24 * 60 * 60 * 1000;
  localStorage.setItem(KEY, endTime);
}
function tick() {
  const d = Math.max(0, endTime - Date.now());
  const days = Math.floor(d / 86400000);
  const hrs  = Math.floor((d % 86400000) / 3600000);
  const min  = Math.floor((d % 3600000) / 60000);
  const sec  = Math.floor((d % 60000) / 1000);
  document.getElementById("cdDays").textContent  = String(days).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(hrs).padStart(2, "0");
  document.getElementById("cdMins").textContent  = String(min).padStart(2, "0");
  document.getElementById("cdSecs").textContent  = String(sec).padStart(2, "0");
}
tick(); setInterval(tick, 1000);

/* ---------- Reviews slider ---------- */
const track = document.getElementById("reviewsTrack");
const dots  = document.getElementById("reviewsDots");
REVIEWS.forEach((r, i) => {
  const slide = document.createElement("div");
  slide.className = "review";
  slide.innerHTML = `
    <img src="${r.img}" alt="${r.name}" loading="lazy" />
    <h4>${r.name}</h4>
    <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
    <p>"${r.text}"</p>`;
  track.appendChild(slide);
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", "review " + (i + 1));
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goTo(i));
  dots.appendChild(dot);
});
let rIndex = 0;
function goTo(i) {
  rIndex = (i + REVIEWS.length) % REVIEWS.length;
  track.style.transform = `translateX(${rIndex * 100}%)`; // RTL flips direction naturally
  dots.querySelectorAll("button").forEach((d, idx) => d.classList.toggle("active", idx === rIndex));
}
setInterval(() => goTo(rIndex + 1), 5000);

/* ---------- Gallery Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
document.querySelectorAll("#gallery img").forEach(img => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lb.hidden = false;
  });
});
document.getElementById("lbClose").addEventListener("click", () => lb.hidden = true);
lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Counter animation ---------- */
const counters = document.querySelectorAll("[data-count]");
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count, 10);
    const dur = 1600; const start = performance.now();
    const step = now => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.floor(target * (0.5 - Math.cos(p * Math.PI) / 2)).toLocaleString("ar-EG");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

/* ---------- Back to top ---------- */
document.getElementById("backTop").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

/* ---------- Contact form validation ---------- */
const form = document.getElementById("contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input,textarea").forEach(inp => {
    const wrapper = inp.closest(".field");
    if (!inp.checkValidity()) { wrapper.classList.add("error"); valid = false; }
    else wrapper.classList.remove("error");
  });
  if (!valid) return;
  const success = document.getElementById("formSuccess");
  success.classList.add("show");
  form.reset();
  setTimeout(() => success.classList.remove("show"), 5000);
});

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
