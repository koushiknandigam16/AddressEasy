/* =========================================================
   AddressEasy — Interactive Directory & Marketplace Engine
   ========================================================= */

const CATEGORIES = [
  { name: "Restaurants", icon: "fa-utensils", bg: "#FFF2E8", color: "#FF6B00" },
  { name: "Hotels & Travel", icon: "fa-hotel", bg: "#EBF3FF", color: "#0052CC" },
  { name: "Doctors & Hospitals", icon: "fa-stethoscope", bg: "#E6F7EE", color: "#0F9D58" },
  { name: "Home Services", icon: "fa-screwdriver-wrench", bg: "#F3E8FF", color: "#7E22CE" },
  { name: "B2B & Wholesale", icon: "fa-industry", bg: "#E0F2FE", color: "#0284C7" },
  { name: "Real Estate", icon: "fa-building", bg: "#FEF3C7", color: "#D97706" },
  { name: "Education & Coaching", icon: "fa-graduation-cap", bg: "#FCE7F3", color: "#DB2777" },
  { name: "Auto Care & Rentals", icon: "fa-car", bg: "#DCFCE7", color: "#15803D" },
  { name: "Beauty & Spa", icon: "fa-spa", bg: "#FFE4E6", color: "#E11D48" },
  { name: "Packers & Movers", icon: "fa-truck-fast", bg: "#E0E7FF", color: "#4338CA" },
  { name: "Electronics & Mobiles", icon: "fa-laptop", bg: "#F1F5F9", color: "#334155" },
  { name: "Wedding & Events", icon: "fa-champagne-glasses", bg: "#FAE8FF", color: "#A21CAF" },
  { name: "Fitness & Gyms", icon: "fa-dumbbell", bg: "#FFEDD5", color: "#EA580C" },
  { name: "Courier & Logistics", icon: "fa-box-open", bg: "#CCFBF1", color: "#0F766E" },
  { name: "Contractors & Interiors", icon: "fa-compass-drafting", bg: "#FEF9C3", color: "#A16207" },
  { name: "Legal & CA Services", icon: "fa-scale-balanced", bg: "#E2E8F0", color: "#1E293B" },
  { name: "Pet Care & Vets", icon: "fa-paw", bg: "#FCE7F3", color: "#BE185D" },
  { name: "Pest Control", icon: "fa-shield-virus", bg: "#DCFCE7", color: "#166534" },
  { name: "Security & CCTV", icon: "fa-video", bg: "#DBEAFE", color: "#1D4ED8" },
  { name: "Pharmacies 24/7", icon: "fa-pills", bg: "#FEE2E2", color: "#B91C1C" }
];

let BUSINESSES = [
  {
    id: 1,
    name: "Coastal Spice Family Restaurant",
    category: "Restaurants",
    city: "Visakhapatnam",
    area: "MVP Colony, Sector 4",
    rating: 4.7,
    reviewsCount: 1240,
    verified: true,
    trust: true,
    openNow: true,
    hours: "11:00 AM - 11:00 PM",
    years: 12,
    phone: "9848011223",
    gradient: "linear-gradient(135deg, #FF6B00, #F59E0B)",
    icon: "fa-utensils",
    tags: ["Andhra Thali", "Seafood", "Family Dining", "Home Delivery"],
    reviews: [
      { user: "Ravi Teja", rating: 5, text: "Best prawn biryani and coastal thali in MVP Colony!" },
      { user: "Sneha Rao", rating: 4, text: "Quick service and hygienic family seating." }
    ]
  },
  {
    id: 2,
    name: "Apollo Care Multispeciality Clinic",
    category: "Doctors & Hospitals",
    city: "Visakhapatnam",
    area: "Jagadamba Junction",
    rating: 4.8,
    reviewsCount: 890,
    verified: true,
    trust: true,
    openNow: true,
    hours: "Open 24 Hours",
    years: 18,
    phone: "9848022334",
    gradient: "linear-gradient(135deg, #0F9D58, #10B981)",
    icon: "fa-stethoscope",
    tags: ["General Physician", "Diagnostics", "24/7 Emergency", "Cardiology"],
    reviews: [
      { user: "Prasad K", rating: 5, text: "Experienced doctors and zero waiting time with prior booking." }
    ]
  },
  {
    id: 3,
    name: "Vizag Rapid AC & Appliance Repairs",
    category: "Home Services",
    city: "Visakhapatnam",
    area: "Dwaraka Nagar",
    rating: 4.6,
    reviewsCount: 540,
    verified: true,
    trust: false,
    openNow: true,
    hours: "08:00 AM - 09:30 PM",
    years: 7,
    phone: "9848033445",
    gradient: "linear-gradient(135deg, #7E22CE, #A855F7)",
    icon: "fa-screwdriver-wrench",
    tags: ["AC Gas Refill", "Washing Machine", "Refrigerator", "60-Min Visit"],
    reviews: [
      { user: "Anil Kumar", rating: 5, text: "Technician arrived within 45 minutes and fixed split AC cooling issue." }
    ]
  },
  {
    id: 4,
    name: "BayView Grand Luxury Hotel",
    category: "Hotels & Travel",
    city: "Visakhapatnam",
    area: "Beach Road, RK Beach",
    rating: 4.9,
    reviewsCount: 2150,
    verified: true,
    trust: true,
    openNow: true,
    hours: "24/7 Check-in",
    years: 15,
    phone: "9848044556",
    gradient: "linear-gradient(135deg, #0052CC, #3B82F6)",
    icon: "fa-hotel",
    tags: ["Sea View Rooms", "Banquet Hall", "Free Breakfast", "Airport Pickup"],
    reviews: [
      { user: "Meghana S", rating: 5, text: "Stunning sunrise view right opposite RK Beach!" }
    ]
  },
  {
    id: 5,
    name: "Sri Kanaka Durga Packaging & B2B",
    category: "B2B & Wholesale",
    city: "Vijayawada",
    area: "Auto Nagar Industrial Estate",
    rating: 4.7,
    reviewsCount: 410,
    verified: true,
    trust: true,
    openNow: true,
    hours: "09:00 AM - 07:30 PM",
    years: 14,
    phone: "9849011223",
    gradient: "linear-gradient(135deg, #0284C7, #38BDF8)",
    icon: "fa-industry",
    tags: ["Corrugated Boxes", "Bulk Orders", "Custom Printing", "GST Billing"],
    reviews: [
      { user: "Suresh Babu", rating: 5, text: "Reliable wholesale supplier for e-commerce packaging boxes." }
    ]
  },
  {
    id: 6,
    name: "SafeShift Packers & Movers",
    category: "Packers & Movers",
    city: "Hyderabad",
    area: "Madhapur, HITEC City",
    rating: 4.6,
    reviewsCount: 980,
    verified: true,
    trust: true,
    openNow: true,
    hours: "07:00 AM - 10:00 PM",
    years: 11,
    phone: "9849055667",
    gradient: "linear-gradient(135deg, #4338CA, #6366F1)",
    icon: "fa-truck-fast",
    tags: ["Home Shifting", "Car Transport", "IBA Approved", "Transit Insurance"],
    reviews: [
      { user: "Karthik V", rating: 5, text: "Shifted 2BHK from Hyderabad to Vizag with zero damage." }
    ]
  },
  {
    id: 7,
    name: "PrimeNest Properties & Rentals",
    category: "Real Estate",
    city: "Bengaluru",
    area: "Koramangala 4th Block",
    rating: 4.5,
    reviewsCount: 620,
    verified: true,
    trust: false,
    openNow: true,
    hours: "09:30 AM - 08:00 PM",
    years: 9,
    phone: "9845011223",
    gradient: "linear-gradient(135deg, #D97706, #FBBF24)",
    icon: "fa-building",
    tags: ["2BHK/3BHK Flats", "Commercial Office", "Zero Brokerage Deals", "Verified Owners"],
    reviews: [
      { user: "Divya Nair", rating: 4, text: "Helped us find a gated apartment near Sony Signal quickly." }
    ]
  },
  {
    id: 8,
    name: "NextGen Coding & Cloud Academy",
    category: "Education & Coaching",
    city: "Hyderabad",
    area: "Ameerpet",
    rating: 4.8,
    reviewsCount: 1520,
    verified: true,
    trust: true,
    openNow: true,
    hours: "08:00 AM - 08:30 PM",
    years: 10,
    phone: "9849077889",
    gradient: "linear-gradient(135deg, #DB2777, #F472B6)",
    icon: "fa-graduation-cap",
    tags: ["Java & Spring Boot", "Python Full Stack", "Cloud & Linux", "Placement Support"],
    reviews: [
      { user: "Harsha Vardhan", rating: 5, text: "Hands-on real-time project training with great mentors." }
    ]
  },
  {
    id: 9,
    name: "Apex Car Care & Detailing Studio",
    category: "Auto Care & Rentals",
    city: "Visakhapatnam",
    area: "Gajuwaka",
    rating: 4.5,
    reviewsCount: 330,
    verified: true,
    trust: false,
    openNow: false,
    hours: "09:00 AM - 07:00 PM",
    years: 6,
    phone: "9848099001",
    gradient: "linear-gradient(135deg, #15803D, #22C55E)",
    icon: "fa-car",
    tags: ["Ceramic Coating", "Periodic Service", "Wheel Alignment", "Self-Drive Cars"],
    reviews: [
      { user: "Nikhil M", rating: 5, text: "Transparent pricing and genuine spare parts used." }
    ]
  },
  {
    id: 10,
    name: "Aura Glow Salon & Wellness Spa",
    category: "Beauty & Spa",
    city: "Vijayawada",
    area: "MG Road, Benz Circle",
    rating: 4.7,
    reviewsCount: 745,
    verified: true,
    trust: true,
    openNow: true,
    hours: "10:00 AM - 09:00 PM",
    years: 8,
    phone: "9849022446",
    gradient: "linear-gradient(135deg, #E11D48, #FB7185)",
    icon: "fa-spa",
    tags: ["Bridal Makeup", "Hair Styling", "Ayurvedic Spa", "Unisex Salon"],
    reviews: [
      { user: "Pooja Reddy", rating: 5, text: "Very relaxing ambience and polite staff." }
    ]
  },
  {
    id: 11,
    name: "Metro CCTV & Smart Security",
    category: "Security & CCTV",
    city: "Mumbai",
    area: "Andheri East",
    rating: 4.8,
    reviewsCount: 510,
    verified: true,
    trust: true,
    openNow: true,
    hours: "09:30 AM - 08:00 PM",
    years: 13,
    phone: "9820011223",
    gradient: "linear-gradient(135deg, #1D4ED8, #60A5FA)",
    icon: "fa-video",
    tags: ["IP Cameras", "Biometric Access", "AMC Support", "Mobile View Setup"],
    reviews: [
      { user: "Rohan Mehta", rating: 5, text: "Installed 8 HD cameras at our warehouse in a single day." }
    ]
  },
  {
    id: 12,
    name: "MedPlus 24/7 Express Pharmacy",
    category: "Pharmacies 24/7",
    city: "Delhi",
    area: "Connaught Place",
    rating: 4.6,
    reviewsCount: 1120,
    verified: true,
    trust: true,
    openNow: true,
    hours: "Open 24 Hours",
    years: 16,
    phone: "9811011223",
    gradient: "linear-gradient(135deg, #B91C1C, #EF4444)",
    icon: "fa-pills",
    tags: ["30-Min Delivery", "Surgical Supplies", "Cold Chain Meds", "Flat 15% Off"],
    reviews: [
      { user: "Amit Sharma", rating: 5, text: "Lifesaver for late-night emergency medicines." }
    ]
  }
];

// Application State
let state = {
  city: "Visakhapatnam",
  category: "All",
  search: "",
  verifiedOnly: false,
  topRatedOnly: false,
  openNowOnly: false,
  savedOnly: false,
  sortBy: "relevance",
  showAllCategories: false,
  savedIds: [1, 4],
  revealedPhones: {},
  currentUser: null,
  activeWaBiz: null
};

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  populateCategoryDropdowns();
  updateSavedCount();
  applyFilters();
});

// Render Category Grid
function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  const visibleCats = state.showAllCategories ? CATEGORIES : CATEGORIES.slice(0, 10);

  grid.innerHTML = visibleCats.map(cat => `
    <div class="cat-item ${state.category === cat.name ? 'active' : ''}" onclick="filterByCategory('${cat.name}')">
      <div class="cat-icon-box" style="background:${cat.bg}; color:${cat.color};">
        <i class="fa-solid ${cat.icon}"></i>
      </div>
      <span>${cat.name}</span>
    </div>
  `).join("");

  const toggleBtn = document.getElementById("toggleCatsBtn");
  toggleBtn.innerHTML = state.showAllCategories
    ? `Show Less <i class="fa-solid fa-chevron-up"></i>`
    : `View All 20 Categories <i class="fa-solid fa-chevron-down"></i>`;
}

function toggleMoreCategories() {
  state.showAllCategories = !state.showAllCategories;
  renderCategories();
}

function populateCategoryDropdowns() {
  const filterSelect = document.getElementById("categoryFilter");
  const newBizSelect = document.getElementById("newBizCategory");

  CATEGORIES.forEach(cat => {
    filterSelect.innerHTML += `<option value="${cat.name}">${cat.name}</option>`;
    newBizSelect.innerHTML += `<option value="${cat.name}">${cat.name}</option>`;
  });
}

// Search & Filter Handlers
function handleCityChange() {
  state.city = document.getElementById("citySelect").value;
  state.savedOnly = false;
  applyFilters();
}

function selectCityQuick(cityName) {
  document.getElementById("citySelect").value = cityName;
  state.city = cityName;
  state.savedOnly = false;
  applyFilters();
}

function handleSearchInput() {
  const val = document.getElementById("searchInput").value;
  state.search = val.trim();
  document.getElementById("clearSearchBtn").style.display = val ? "inline-block" : "none";
  applyFilters();
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  state.search = "";
  document.getElementById("clearSearchBtn").style.display = "none";
  applyFilters();
}

function filterByCategory(categoryName) {
  state.category = categoryName;
  state.savedOnly = false;
  document.getElementById("categoryFilter").value = categoryName;
  renderCategories();
  applyFilters();
  document.getElementById("directorySection").scrollIntoView({ behavior: "smooth" });
}

function toggleChip(type) {
  if (type === "verified") {
    state.verifiedOnly = !state.verifiedOnly;
    document.getElementById("chipVerified").classList.toggle("active", state.verifiedOnly);
  } else if (type === "topRated") {
    state.topRatedOnly = !state.topRatedOnly;
    document.getElementById("chipTopRated").classList.toggle("active", state.topRatedOnly);
  } else if (type === "openNow") {
    state.openNowOnly = !state.openNowOnly;
    document.getElementById("chipOpenNow").classList.toggle("active", state.openNowOnly);
  }
  applyFilters();
}

function toggleSavedView() {
  state.savedOnly = !state.savedOnly;
  const icon = document.getElementById("savedNavIcon");
  icon.className = state.savedOnly ? "fa-solid fa-bookmark text-accent" : "fa-regular fa-bookmark";
  applyFilters();
  document.getElementById("directorySection").scrollIntoView({ behavior: "smooth" });
  showToast(state.savedOnly ? "Showing your saved bookmarks" : "Showing all businesses");
}

function resetFilters() {
  state.category = "All";
  state.search = "";
  state.verifiedOnly = false;
  state.topRatedOnly = false;
  state.openNowOnly = false;
  state.savedOnly = false;
  state.sortBy = "relevance";

  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").style.display = "none";
  document.getElementById("categoryFilter").value = "All";
  document.getElementById("sortSelect").value = "relevance";
  document.getElementById("chipVerified").classList.remove("active");
  document.getElementById("chipTopRated").classList.remove("active");
  document.getElementById("chipOpenNow").classList.remove("active");
  document.getElementById("savedNavIcon").className = "fa-regular fa-bookmark";

  renderCategories();
  applyFilters();
}

// Core Filter & Render Engine
function applyFilters() {
  state.category = document.getElementById("categoryFilter").value;
  state.sortBy = document.getElementById("sortSelect").value;

  let filtered = BUSINESSES.filter(biz => {
    if (state.savedOnly && !state.savedIds.includes(biz.id)) return false;
    if (!state.savedOnly && state.city !== "All Cities" && biz.city !== state.city) return false;
    if (state.category !== "All" && biz.category !== state.category) return false;
    if (state.verifiedOnly && !biz.verified) return false;
    if (state.topRatedOnly && biz.rating < 4.5) return false;
    if (state.openNowOnly && !biz.openNow) return false;

    if (state.search) {
      const q = state.search.toLowerCase();
      const matchName = biz.name.toLowerCase().includes(q);
      const matchCat = biz.category.toLowerCase().includes(q);
      const matchArea = biz.area.toLowerCase().includes(q);
      const matchTags = biz.tags.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchArea && !matchTags) return false;
    }
    return true;
  });

  // Sort results
  if (state.sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "reviews") {
    filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
  } else if (state.sortBy === "experience") {
    filtered.sort((a, b) => b.years - a.years);
  }

  // Update Heading & Pills
  const heading = document.getElementById("resultsHeading");
  if (state.savedOnly) {
    heading.textContent = "Your Saved Businesses";
  } else {
    const catLabel = state.category === "All" ? "Top Businesses" : state.category;
    heading.textContent = `${catLabel} in ${state.city}`;
  }
  document.getElementById("resultsCount").textContent = `(${filtered.length} listings)`;

  renderActivePills();
  renderListings(filtered);
}

function renderActivePills() {
  const container = document.getElementById("activePills");
  const pills = [];
  if (state.category !== "All") pills.push(`Category: ${state.category}`);
  if (state.search) pills.push(`Search: "${state.search}"`);
  if (state.verifiedOnly) pills.push("AE Verified");
  if (state.topRatedOnly) pills.push("4.5+ Rated");
  if (state.openNowOnly) pills.push("Open Now");
  if (state.savedOnly) pills.push("Saved Bookmarks");

  container.innerHTML = pills.map(p => `<span class="active-pill">${p}</span>`).join("");
}

function renderListings(list) {
  const grid = document.getElementById("listingsGrid");
  const empty = document.getElementById("emptyState");

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  grid.innerHTML = list.map(biz => {
    const isSaved = state.savedIds.includes(biz.id);
    const phoneRevealed = state.revealedPhones[biz.id];
    const phoneDisplay = phoneRevealed ? `+91 ${biz.phone}` : "Show Number";

    return `
      <article class="biz-card">
        <div class="biz-thumb" style="background:${biz.gradient};" onclick="openBusinessDetail(${biz.id})">
          <i class="fa-solid ${biz.icon}"></i>
          <span class="years-badge">${biz.years} Yrs in Biz</span>
        </div>

        <div class="biz-body">
          <div>
            <div class="biz-top-row">
              <h3 class="biz-title" onclick="openBusinessDetail(${biz.id})">${biz.name}</h3>
              <button class="bookmark-btn ${isSaved ? 'saved' : ''}" onclick="toggleBookmark(${biz.id})" title="Save Business">
                <i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
              </button>
            </div>

            <div class="biz-badges">
              <span class="rating-pill">${biz.rating.toFixed(1)} <i class="fa-solid fa-star"></i></span>
              <span class="reviews-text">${biz.reviewsCount} Ratings</span>
              ${biz.verified ? `<span class="badge-verified"><i class="fa-solid fa-circle-check"></i> Verified</span>` : ""}
              ${biz.trust ? `<span class="badge-trust"><i class="fa-solid fa-shield"></i> AE Trust</span>` : ""}
            </div>

            <div class="biz-meta">
              <span><i class="fa-solid fa-location-dot text-accent"></i> ${biz.area}, ${biz.city}</span>
              <span class="${biz.openNow ? 'status-open' : 'status-closed'}">
                <i class="fa-regular fa-clock"></i> ${biz.openNow ? 'Open Now' : 'Closed'}
              </span>
            </div>

            <div class="biz-tags">
              ${biz.tags.slice(0, 3).map(tag => `<span class="service-tag">${tag}</span>`).join("")}
            </div>
          </div>

          <div class="biz-actions">
            <button class="btn-call" onclick="revealPhone(${biz.id}, '${biz.phone}')">
              <i class="fa-solid fa-phone"></i> ${phoneDisplay}
            </button>
            <button class="btn-quote" onclick="openQuoteModal(${biz.id})">
              <i class="fa-solid fa-bolt"></i> Get Best Deal
            </button>
            <button class="btn-wa" onclick="openWaDrawer(${biz.id})">
              <i class="fa-brands fa-whatsapp"></i> Chat
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Interactive Features
function revealPhone(id, phone) {
  state.revealedPhones[id] = true;
  applyFilters();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(phone).catch(() => {});
  }
  showToast(`Number +91 ${phone} revealed & copied!`);
}

function toggleBookmark(id) {
  const idx = state.savedIds.indexOf(id);
  if (idx === -1) {
    state.savedIds.push(id);
    showToast("Saved to your bookmarks!");
  } else {
    state.savedIds.splice(idx, 1);
    showToast("Removed from bookmarks");
  }
  updateSavedCount();
  applyFilters();
}

function updateSavedCount() {
  document.getElementById("savedCount").textContent = state.savedIds.length;
}

// Business Detail Modal & Live Reviews
function openBusinessDetail(id) {
  const biz = BUSINESSES.find(b => b.id === id);
  if (!biz) return;

  const body = document.getElementById("detailModalBody");
  body.innerHTML = `
    <div class="detail-hero">
      <div class="detail-icon" style="background:${biz.gradient};">
        <i class="fa-solid ${biz.icon}"></i>
      </div>
      <div>
        <h2>${biz.name}</h2>
        <div class="biz-badges" style="margin-top:6px;">
          <span class="rating-pill">${biz.rating.toFixed(1)} ★</span>
          <span class="reviews-text">(${biz.reviewsCount} Ratings)</span>
          ${biz.verified ? `<span class="badge-verified"><i class="fa-solid fa-circle-check"></i> AE Verified</span>` : ""}
          ${biz.trust ? `<span class="badge-trust"><i class="fa-solid fa-shield"></i> AE Trust</span>` : ""}
        </div>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">
          <i class="fa-solid fa-location-dot text-accent"></i> ${biz.area}, ${biz.city}
        </p>
      </div>
    </div>

    <div class="detail-info-grid">
      <div><strong>Category:</strong> ${biz.category}</div>
      <div><strong>Experience:</strong> ${biz.years} Years in Business</div>
      <div><strong>Timings:</strong> ${biz.hours}</div>
      <div><strong>Direct Phone:</strong> +91 ${biz.phone}</div>
    </div>

    <div>
      <strong>Services & Highlights:</strong>
      <div class="biz-tags" style="margin-top:8px;">
        ${biz.tags.map(t => `<span class="service-tag">${t}</span>`).join("")}
      </div>
    </div>

    <div class="biz-actions" style="margin-top:16px;">
      <button class="btn-call" onclick="revealPhone(${biz.id}, '${biz.phone}')"><i class="fa-solid fa-phone"></i> Call +91 ${biz.phone}</button>
      <button class="btn-quote" onclick="closeModal('detailModal'); openQuoteModal(${biz.id})"><i class="fa-solid fa-bolt"></i> Get Best Deal</button>
      <button class="btn-wa" onclick="closeModal('detailModal'); openWaDrawer(${biz.id})"><i class="fa-brands fa-whatsapp"></i> WhatsApp Chat</button>
    </div>

    <hr style="margin:20px 0; border:none; border-top:1px solid var(--border);" />

    <h4>Customer Reviews (${biz.reviews.length})</h4>
    <div id="detailReviewsList">
      ${biz.reviews.map(r => `
        <div class="review-card">
          <div class="review-head">
            <strong>${r.user}</strong>
            <span style="color:#0F9D58; font-weight:700;">${"★".repeat(r.rating)}</span>
          </div>
          <p style="font-size:0.84rem; color:var(--text-muted);">${r.text}</p>
        </div>
      `).join("")}
    </div>

    <form onsubmit="submitReview(event, ${biz.id})" style="margin-top:16px; background:#F8FAFC; padding:14px; border-radius:12px;">
      <h5 style="margin-bottom:8px;">Write a Review</h5>
      <div class="form-row">
        <div class="form-group">
          <input type="text" id="revUser" required placeholder="Your Name" />
        </div>
        <div class="form-group">
          <select id="revRating">
            <option value="5">5 ★ - Excellent</option>
            <option value="4">4 ★ - Very Good</option>
            <option value="3">3 ★ - Average</option>
            <option value="2">2 ★ - Poor</option>
            <option value="1">1 ★ - Terrible</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <textarea id="revText" rows="2" required placeholder="Share your experience with this business..."></textarea>
      </div>
      <button type="submit" class="btn-primary">Post Review</button>
    </form>
  `;

  openModal("detailModal");
}

function submitReview(e, bizId) {
  e.preventDefault();
  const biz = BUSINESSES.find(b => b.id === bizId);
  if (!biz) return;

  const user = document.getElementById("revUser").value.trim();
  const rating = parseInt(document.getElementById("revRating").value, 10);
  const text = document.getElementById("revText").value.trim();

  biz.reviews.unshift({ user, rating, text });
  const totalScore = biz.rating * biz.reviewsCount + rating;
  biz.reviewsCount += 1;
  biz.rating = parseFloat((totalScore / biz.reviewsCount).toFixed(1));

  applyFilters();
  openBusinessDetail(bizId);
  showToast("Thank you! Your review is live.");
}

// Quote Modal
function openQuoteModal(id) {
  const biz = BUSINESSES.find(b => b.id === id);
  document.getElementById("quoteBizId").value = id;
  document.getElementById("quoteTargetText").textContent = biz
    ? `Requesting best price quote from ${biz.name} (${biz.city}).`
    : "Receive competitive quotes within 15 minutes.";
  openModal("quoteModal");
}

function submitQuoteForm(e) {
  e.preventDefault();
  const name = document.getElementById("quoteUserName").value;
  closeModal("quoteModal");
  e.target.reset();
  addNotification(`Quote Request Sent`, `Hi ${name}, your inquiry has been shared with verified vendors.`);
  showToast("Best deal inquiry sent! Expect a callback shortly.");
}

// Free Business Listing
function submitListingForm(e) {
  e.preventDefault();
  const name = document.getElementById("newBizName").value.trim();
  const category = document.getElementById("newBizCategory").value;
  const city = document.getElementById("newBizCity").value;
  const area = document.getElementById("newBizArea").value.trim();
  const phone = document.getElementById("newBizPhone").value.trim();
  const rawTags = document.getElementById("newBizTags").value.trim();

  const catObj = CATEGORIES.find(c => c.name === category) || CATEGORIES[0];
  const tags = rawTags ? rawTags.split(",").map(t => t.trim()).filter(Boolean) : [category, "Verified Service"];

  const newBiz = {
    id: BUSINESSES.length + 1,
    name,
    category,
    city,
    area,
    rating: 5.0,
    reviewsCount: 1,
    verified: true,
    trust: false,
    openNow: true,
    hours: "09:00 AM - 09:00 PM",
    years: 1,
    phone,
    gradient: `linear-gradient(135deg, ${catObj.color}, #0052CC)`,
    icon: catObj.icon,
    tags,
    reviews: [{ user: "AddressEasy Team", rating: 5, text: "Newly listed business on AddressEasy!" }]
  };

  BUSINESSES.unshift(newBiz);
  document.getElementById("citySelect").value = city;
  state.city = city;
  state.category = "All";
  document.getElementById("categoryFilter").value = "All";

  closeModal("listingModal");
  e.target.reset();
  applyFilters();
  document.getElementById("directorySection").scrollIntoView({ behavior: "smooth" });
  addNotification("Business Published!", `${name} is now live in ${city}.`);
  showToast(`${name} is now live on AddressEasy!`);
}

// Login Form
function submitLoginForm(e) {
  e.preventDefault();
  const name = document.getElementById("loginName").value.trim();
  state.currentUser = name;
  document.getElementById("authBtn").innerHTML = `<i class="fa-solid fa-user-check"></i> <span>${name.split(" ")[0]}</span>`;
  closeModal("loginModal");
  showToast(`Welcome back, ${name}!`);
}

// WhatsApp Chat Drawer
function openWaDrawer(id) {
  const biz = BUSINESSES.find(b => b.id === id);
  if (!biz) return;
  state.activeWaBiz = biz;

  document.getElementById("waBizName").textContent = biz.name;
  document.getElementById("waMessages").innerHTML = `
    <div class="wa-msg bot">Hello! Welcome to <strong>${biz.name}</strong> (${biz.area}). How can we help you today?</div>
  `;
  document.getElementById("waDrawer").classList.add("open");
}

function closeWaDrawer() {
  document.getElementById("waDrawer").classList.remove("open");
}

function sendWaMessage() {
  const input = document.getElementById("waInput");
  const msg = input.value.trim();
  if (!msg) return;

  const box = document.getElementById("waMessages");
  box.innerHTML += `<div class="wa-msg user">${msg}</div>`;
  input.value = "";
  box.scrollTop = box.scrollHeight;

  setTimeout(() => {
    const biz = state.activeWaBiz;
    box.innerHTML += `<div class="wa-msg bot">Thanks for reaching out! Our representative at +91 ${biz ? biz.phone : ''} will share details shortly.</div>`;
    box.scrollTop = box.scrollHeight;
  }, 700);
}

// GPS & Voice Simulations
function detectLocation() {
  showToast("Detecting GPS location...");
  setTimeout(() => {
    document.getElementById("citySelect").value = "Visakhapatnam";
    state.city = "Visakhapatnam";
    applyFilters();
    showToast("Location set to Visakhapatnam, Andhra Pradesh");
  }, 600);
}

function triggerVoiceSearch() {
  const btn = document.getElementById("voiceBtn");
  btn.classList.add("listening");
  showToast("Listening... Speak now");
  setTimeout(() => {
    btn.classList.remove("listening");
    const sampleQuery = "Restaurants";
    document.getElementById("searchInput").value = sampleQuery;
    handleSearchInput();
    showToast(`Searched for "${sampleQuery}"`);
  }, 1300);
}

function sendAppLink() {
  const phone = document.getElementById("appSmsPhone").value.trim();
  const feedback = document.getElementById("smsFeedback");
  if (!/^[6-9]\d{9}$/.test(phone)) {
    feedback.textContent = "Please enter a valid 10-digit Indian mobile number.";
    return;
  }
  feedback.textContent = `✓ Download link sent via SMS to +91 ${phone}!`;
  document.getElementById("appSmsPhone").value = "";
  showToast("Android App link sent via SMS!");
}

// Utilities: Modals, Notifications, Toast
function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function closeModalOnBackdrop(e, id) {
  if (e.target.id === id) closeModal(id);
}

function addNotification(title, text) {
  const list = document.getElementById("notifList");
  list.insertAdjacentHTML("afterbegin", `
    <div class="notif-item">
      <strong>${title}</strong>
      <p>${text}</p>
    </div>
  `);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("customToast");
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
