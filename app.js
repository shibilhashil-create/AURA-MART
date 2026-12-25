/* ==========================================================
   Aura Mart — Minimal Storefront + Surgical Pro Animations
   ========================================================== */

const WHATSAPP_NUMBER = "918590486268";
const WHATSAPP_DISPLAY = "85904 86268";
const STORAGE_KEY = "aura-mart-bag-v1";
const CATALOG_STORAGE_KEY = "aura-mart-products-v1";
const SETTINGS_STORAGE_KEY = "aura-mart-settings-v1";

const DEFAULT_SETTINGS = {
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  instagramHandle: "@_aura.mart",
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

let STORE_SETTINGS = loadSettings();

const HERO_SLIDES = [
  {
    src: "assets/real/golden-crunch-poster.jpg",
    alt: "Aura Mart Golden Crunch — Vacuum Dried Jackfruit Chips poster",
    pos: "50% 50%",
    fit: "contain",
    bg: "linear-gradient(180deg, #7C2925 0%, #7C2925 63%, #E1D9CE 63%, #E1D9CE 100%)",
    href: "#shop",
  },
  {
    src: "assets/real/jackfruit-black-waterfall.jpg",
    alt: "Black Aura Mart Vacuum Dried Jackfruit Chips pouch held over a sparkling Kerala waterfall stream",
    pos: "50% 58%",
  },
  {
    src: "assets/real/combo-packs-flowers-flatlay.jpg",
    alt: "Aura Mart Jackfruit and Sweet Potato Chips pouches arranged on sunlit grass with yellow flowers",
    pos: "50% 48%",
  },
  {
    src: "assets/real/jackfruit-hand-flowers-canal.jpg",
    alt: "Hand holding white Aura Mart Jackfruit Chips pouch over a yellow flower field and canal",
    pos: "50% 52%",
  },
  {
    src: "assets/real/combo-jackfruit-sweet-potato.jpg",
    alt: "Aura Mart Jackfruit Chips and Sweet Potato Chips white pouches side by side on flowers",
    pos: "50% 50%",
  },
  {
    src: "assets/real/sweet-potato-hand-grass.jpg",
    alt: "Hand holding white Aura Mart Sweet Potato Chips pouch in golden grass",
    pos: "50% 48%",
  },
  {
    src: "assets/real/jackfruit-black-leaves.jpg",
    alt: "Two black Aura Mart Vacuum Dried Jackfruit Chips pouches on dark green leaves",
    pos: "50% 54%",
  },
  {
    src: "assets/real/jackfruit-birds-wetland.jpg",
    alt: "Aura Mart black Jackfruit Chips pouch held by a Kerala wetland full of white birds",
    pos: "50% 68%",
  },
];

const DEFAULT_PRODUCTS = [
  {
    id: "dry-fruits-mix",
    name: "Dry Fruits Mix",
    category: "dry-mix",
    images: [
      { src: "assets/dry-fruits-mix.jpg", alt: "Wooden bowl filled with dried fruit chips", pos: "50% 50%" },
    ],
    sizes: [{ label: "250g", price: 429 }],
  },
  {
    id: "dried-jackfruit-chips",
    name: "Dried Jackfruit Chips",
    category: "chips",
    images: [
      { src: "assets/real/jackfruit-black-waterfall.jpg", alt: "Black Aura Mart Vacuum Dried Jackfruit Chips pouch over waterfall stream", pos: "50% 58%" },
      { src: "assets/real/jackfruit-white-flowers.jpg", alt: "White Aura Mart Jackfruit Chips pouch resting on grass with yellow flowers", pos: "50% 48%" },
      { src: "assets/real/jackfruit-paddy-grass.jpg", alt: "Hand holding white Aura Mart Jackfruit Chips pouch in green paddy grass", pos: "50% 52%" },
      { src: "assets/real/jackfruit-hand-flowers-canal.jpg", alt: "White Aura Mart Jackfruit Chips pouch over yellow flower field", pos: "50% 52%" },
      { src: "assets/real/jackfruit-grass-flowers-wide.jpg", alt: "White Aura Mart Jackfruit Chips pouches on sunlit grass with blossoms", pos: "50% 48%" },
      { src: "assets/real/jackfruit-black-leaves.jpg", alt: "Two black Aura Mart Jackfruit Chips pouches on green foliage", pos: "50% 54%" },
      { src: "assets/real/jackfruit-chips-real-closeup.jpg", alt: "Close-up of actual golden vacuum dried jackfruit chips", pos: "50% 50%" },
      { src: "assets/real/jackfruit-white-three-packs.jpg", alt: "Three Aura Mart white Jackfruit Chips pouches on ledge", pos: "50% 56%" },
      { src: "assets/real/jackfruit-black-paddy.jpg", alt: "Two black Aura Mart Jackfruit Chips pouches with Kerala paddy field", pos: "50% 82%" },
      { src: "assets/real/jackfruit-birds-wetland.jpg", alt: "Black Aura Mart Jackfruit Chips pouch at Kerala wetland", pos: "50% 68%" },
      { src: "assets/real/jackfruit-black-ledge.jpg", alt: "Two black Aura Mart Jackfruit Chips pouches on stone ledge", pos: "50% 68%" },
    ],
    sizes: [
      { label: "100g", price: 199 },
      { label: "250g", price: 499 },
    ],
  },
  {
    id: "dry-vegetables-mix",
    name: "Dry Vegetables Mix",
    category: "dry-mix",
    images: [
      { src: "assets/dry-vegetables-mix.jpg", alt: "Bowl of crispy vacuum-dried vegetable chips", pos: "50% 50%" },
    ],
    sizes: [
      { label: "250g", price: 399 },
      { label: "500g", price: 769 },
    ],
  },
  {
    id: "sweet-potato-chips",
    name: "Sweet Potato Chips",
    category: "chips",
    images: [
      { src: "assets/real/sweet-potato-hand-grass.jpg", alt: "Hand holding white Aura Mart Sweet Potato Chips pouch in golden grass", pos: "50% 48%" },
      { src: "assets/real/sweet-potato-two-packs.jpg", alt: "Two white Aura Mart Sweet Potato Chips pouches", pos: "50% 62%" },
      { src: "assets/real/sweet-potato-riverside.jpg", alt: "Aura Mart Sweet Potato Chips pouch held by a Kerala river", pos: "50% 62%" },
      { src: "assets/real/combo-jackfruit-sweet-potato.jpg", alt: "Sweet Potato Chips and Jackfruit Chips pouches on yellow flowers", pos: "50% 50%" },
      { src: "assets/real/combo-packs-flowers-1.jpg", alt: "White Sweet Potato and Jackfruit pouches surrounded by blossoms", pos: "50% 50%" },
      { src: "assets/real/sweet-potato-chips-real-closeup.jpg", alt: "Close-up of actual crispy golden sweet potato chips", pos: "50% 50%" },
    ],
    sizes: [
      { label: "250g", price: 249 },
      { label: "500g", price: 498 },
    ],
  },
];

function cloneProducts(list) {
  return JSON.parse(JSON.stringify(list));
}

function loadProducts() {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return cloneProducts(DEFAULT_PRODUCTS);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return cloneProducts(DEFAULT_PRODUCTS);
  } catch {
    return cloneProducts(DEFAULT_PRODUCTS);
  }
}

function saveProducts(list) {
  try {
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

let PRODUCTS = loadProducts();

/* ---------- State ---------- */
let activeFilter = "all";
let searchQuery = "";
let bag = loadBag();
const cardState = {};
PRODUCTS.forEach((p) => {
  cardState[p.id] = { sizeIdx: 0, qty: 1, imgIdx: 0 };
});

let heroIdx = 0;
let heroTimer = null;
let toastTimer = null;
let copyTimer = null;

/* ---------- Helpers ---------- */
const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const formatAddLabel = (inBagQty, qty, total) =>
  inBagQty > 0
    ? `<span class="add-long">Add ${qty} more</span><span class="add-short">+${qty} more</span> · ${formatPrice(total)}`
    : `<span class="add-long">Add to bag</span><span class="add-short">Add</span> · ${formatPrice(total)}`;
const bagKey = (productId, sizeLabel) => `${productId}__${sizeLabel}`;

function pulseClass(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function spawnRipple(target, event) {
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Don't add ripple inside circular slide arrows that already nudge
  if (target.classList.contains("slide-arrow")) return;

  target.classList.add("ripple-host");
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.1;
  const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
  const y = event.clientY ? event.clientY - rect.top : rect.height / 2;

  const wave = document.createElement("span");
  wave.className = "ripple";
  wave.style.width = `${size}px`;
  wave.style.height = `${size}px`;
  wave.style.left = `${x}px`;
  wave.style.top = `${y}px`;
  target.appendChild(wave);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
}

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  } catch {
    // Ignore storage quota errors
  }
}

function getBagSummary() {
  const entries = Object.entries(bag).filter(([, qty]) => qty > 0);
  let totalItems = 0;
  let totalPrice = 0;
  const items = [];

  for (const [key, qty] of entries) {
    const [productId, sizeLabel] = key.split("__");
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) continue;
    const size = product.sizes.find((s) => s.label === sizeLabel) || product.sizes[0];
    const lineTotal = size.price * qty;
    totalItems += qty;
    totalPrice += lineTotal;
    items.push({
      key,
      productId,
      name: product.name,
      sizeLabel: size.label,
      price: size.price,
      qty,
      lineTotal,
      image: product.images[0].src,
    });
  }

  return { totalItems, totalPrice, items };
}

function buildOrderMessage() {
  const { totalItems, totalPrice, items } = getBagSummary();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const pin = document.getElementById("custPin").value.trim();
  const area = document.getElementById("custArea").value;
  const orderType = document.getElementById("custOrderType")?.value || "Retail";

  const lines = ["*Aura Mart — New Order*", ""];
  lines.push(`*Order type:* ${orderType}`);
  lines.push("*Items:*");
  items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name} (${item.sizeLabel}) × ${item.qty} = ${formatPrice(item.lineTotal)}`);
  });
  lines.push("");
  lines.push(`*Total items:* ${totalItems}`);
  lines.push(`*Order total:* ${formatPrice(totalPrice)} + delivery`);
  lines.push("");
  lines.push("*Delivery Details:*");
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (address) lines.push(`Address: ${address}`);
  if (pin) lines.push(`PIN: ${pin}`);
  lines.push(`Area: ${area}`);

  return lines.join("\n");
}

function getWhatsAppUrl() {
  return `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage())}`;
}

function updateWhatsAppLink() {
  const btn = document.getElementById("sendWhatsAppBtn");
  if (btn) btn.dataset.whatsappUrl = getWhatsAppUrl();
}

function showToast(text) {
  const toast = document.getElementById("toast");
  const { totalItems } = getBagSummary();
  toast.textContent = text;
  toast.classList.toggle("with-bar", totalItems > 0);
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ---------- Hero Carousel ---------- */
function renderHero() {
  const slidesEl = document.getElementById("heroSlides");
  const dotsEl = document.getElementById("heroDots");

  slidesEl.innerHTML = HERO_SLIDES.map(
    (s, i) => {
      const style = s.bg ? ` style="background:${s.bg}"` : "";
      const imgStyle = `object-position:${s.pos || "50% 50%"};object-fit:${s.fit || "cover"}`;
      const imgTag = `<img src="${s.src}" alt="${s.alt}" style="${imgStyle}" />`;
      const inner = s.href ? `<a href="${s.href}" class="slide-link" aria-label="${s.alt}">${imgTag}</a>` : imgTag;
      return `<div class="slide ${i === heroIdx ? "active" : ""}"${style}>${inner}</div>`;
    }
  ).join("");

  dotsEl.innerHTML = HERO_SLIDES.map(
    (_, i) => `
      <button type="button" class="dot ${i === heroIdx ? "active" : ""}" aria-label="Slide ${i + 1}" data-hero-dot="${i}"></button>
    `
  ).join("");
}

function syncHeroActive() {
  document.querySelectorAll("#heroSlides .slide").forEach((el, i) => el.classList.toggle("active", i === heroIdx));
  document.querySelectorAll("#heroDots .dot").forEach((el, i) => el.classList.toggle("active", i === heroIdx));
}

function stepHero(delta, btnEl) {
  heroIdx = (heroIdx + delta + HERO_SLIDES.length) % HERO_SLIDES.length;
  syncHeroActive();
  pulseClass(btnEl, delta < 0 ? "anim-nudge-left" : "anim-nudge-right");
  restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    heroIdx = (heroIdx + 1) % HERO_SLIDES.length;
    syncHeroActive();
  }, 4800);
}

/* ---------- Product Grid & Surgical Card Updates ---------- */
function getVisibleProducts() {
  const q = searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const matchCat = activeFilter === "all" || p.category === activeFilter;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sizes.some((s) => s.label.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const list = getVisibleProducts();

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = list
    .map((p, idx) => {
      const st = cardState[p.id];
      const size = p.sizes[st.sizeIdx] || p.sizes[0];
      const key = bagKey(p.id, size.label);
      const inBagQty = bag[key] || 0;
      const hasMultiImg = p.images.length > 1;
      const addTotal = size.price * st.qty;

      const mediaControls = hasMultiImg
        ? `
          <button class="slide-arrow prev" type="button" aria-label="Previous photo" data-card-img="${p.id}" data-delta="-1">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button class="slide-arrow next" type="button" aria-label="Next photo" data-card-img="${p.id}" data-delta="1">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          <div class="dots">
            ${p.images.map((_, i) => `<button type="button" class="dot ${i === st.imgIdx ? "active" : ""}" aria-label="Photo ${i + 1}" data-card-dot="${p.id}" data-idx="${i}"></button>`).join("")}
          </div>
        `
        : "";

      return `
        <article class="card" data-product="${p.id}" style="animation-delay:${idx * 55}ms">
          <div class="card-media">
            <div class="slides">
              ${p.images
                .map(
                  (img, i) => `
                  <div class="slide ${i === st.imgIdx ? "active" : ""}">
                    <img src="${img.src}" alt="${img.alt}" style="object-position:${img.pos || "50% 50%"}" loading="lazy" />
                  </div>
                `
                )
                .join("")}
            </div>
            ${mediaControls}
          </div>

          <div class="card-body">
            <h3>${p.name}</h3>

            <div class="size-pills" role="group" aria-label="${p.name} pack sizes">
              ${p.sizes
                .map(
                  (s, i) => `
                  <button
                    type="button"
                    class="size-pill"
                    data-size-product="${p.id}"
                    data-size-idx="${i}"
                    aria-pressed="${i === st.sizeIdx}"
                  >${s.label}</button>
                `
                )
                .join("")}
            </div>

            <div class="qty-row">
              <span class="in-bag-note">${inBagQty > 0 ? `${inBagQty} in bag` : ""}</span>
              <div class="stepper" role="group" aria-label="${p.name} quantity">
                <button type="button" data-card-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <output>${st.qty}</output>
                <button type="button" data-card-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
            </div>

            <div class="card-bottom">
              <div class="price-row">
                <span class="price">${formatPrice(size.price)}</span>
              </div>
              <button
                type="button"
                class="add-btn ${inBagQty > 0 ? "added" : ""}"
                data-add-product="${p.id}"
              >
                ${formatAddLabel(inBagQty, st.qty, addTotal)}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateCardUI(productId, reason = "") {
  const card = document.querySelector(`.card[data-product="${productId}"]`);
  if (!card) return;
  const p = PRODUCTS.find((item) => item.id === productId);
  const st = cardState[productId];
  const size = p.sizes[st.sizeIdx] || p.sizes[0];
  const inBagQty = bag[bagKey(productId, size.label)] || 0;
  const addTotal = size.price * st.qty;

  // Slides & dots
  card.querySelectorAll(".slide").forEach((el, i) => el.classList.toggle("active", i === st.imgIdx));
  card.querySelectorAll(".dot").forEach((el, i) => el.classList.toggle("active", i === st.imgIdx));

  // Size pills
  card.querySelectorAll(".size-pill").forEach((btn, i) => {
    btn.setAttribute("aria-pressed", String(i === st.sizeIdx));
  });

  // Qty & in-bag note
  const out = card.querySelector(".stepper output");
  if (out) {
    out.textContent = st.qty;
    if (reason === "qty" || reason === "add") pulseClass(out, "anim-num-pop");
  }

  const note = card.querySelector(".in-bag-note");
  if (note) {
    note.textContent = inBagQty > 0 ? `${inBagQty} in bag` : "";
    if (reason === "add" || reason === "bag") pulseClass(note, "anim-num-pop");
  }

  // Price
  const priceEl = card.querySelector(".price");
  if (priceEl) {
    priceEl.textContent = formatPrice(size.price);
    if (reason === "size") pulseClass(priceEl, "anim-price-tick");
  }

  // Add button
  const addBtn = card.querySelector(".add-btn");
  if (addBtn) {
    addBtn.classList.toggle("added", inBagQty > 0);
    addBtn.innerHTML = formatAddLabel(inBagQty, st.qty, addTotal);
    if (reason === "add") pulseClass(addBtn, "anim-btn-flash");
  }
}

/* ---------- Bag & Checkout Rendering ---------- */
function renderBagUI(animateTotals = false) {
  const { totalItems, totalPrice, items } = getBagSummary();

  const badge = document.getElementById("bagCount");
  const prevCount = Number(badge.textContent);
  badge.textContent = totalItems;
  if (animateTotals && totalItems !== prevCount) {
    pulseClass(badge, "anim-bag-pop");
    pulseClass(document.getElementById("openBag"), "anim-bag-bump");
  }

  const bar = document.getElementById("cartBar");
  const wasShown = bar.classList.contains("show");
  bar.classList.toggle("show", totalItems > 0);
  document.getElementById("cartBarTotal").textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"} · ${formatPrice(totalPrice)}`;
  if (animateTotals && wasShown && totalItems > 0) {
    pulseClass(bar, "anim-bar-bump");
  }

  const drawerBody = document.getElementById("drawerBody");
  const drawerFoot = document.getElementById("drawerFoot");

  if (items.length === 0) {
    drawerBody.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p></div>`;
    drawerFoot.style.display = "none";
  } else {
    drawerFoot.style.display = "block";
    drawerBody.innerHTML = items.map((item, i) => renderBagItemHTML(item, i)).join("");
  }

  const dCount = document.getElementById("drawerItemCount");
  const dTotal = document.getElementById("drawerSubtotal");
  dCount.textContent = totalItems;
  dTotal.textContent = formatPrice(totalPrice);
  if (animateTotals) pulseClass(dTotal, "anim-price-tick");

  const checkoutItems = document.getElementById("checkoutItems");
  checkoutItems.innerHTML = items.length === 0 ? `<div class="bag-empty"><p>No items.</p></div>` : items.map((item, i) => renderBagItemHTML(item, i)).join("");
  document.getElementById("checkoutItemCount").textContent = totalItems;
  const cTotal = document.getElementById("checkoutSubtotal");
  cTotal.textContent = formatPrice(totalPrice);
  if (animateTotals) pulseClass(cTotal, "anim-price-tick");

  updateWhatsAppLink();
}

function renderBagItemHTML(item, idx = 0) {
  return `
    <div class="bag-item" data-bag-row="${item.key}" style="animation-delay:${idx * 40}ms">
      <img src="${item.image}" alt="${item.name}" />
      <div class="bag-item-meta">
        <div class="bag-item-title">${item.name} — ${item.sizeLabel}</div>
        <div class="bag-item-sub">${formatPrice(item.price)} × ${item.qty} = <strong>${formatPrice(item.lineTotal)}</strong></div>
        <div class="bag-item-actions">
          <div class="stepper">
            <button type="button" data-bag-qty="${item.key}" data-delta="-1" aria-label="Decrease ${item.name}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-bag-qty="${item.key}" data-delta="1" aria-label="Increase ${item.name}">+</button>
          </div>
          <button type="button" class="bag-remove" data-bag-remove="${item.key}">Remove</button>
        </div>
      </div>
    </div>
  `;
}

function removeBagItemAnimated(key) {
  const rows = document.querySelectorAll(`.bag-item[data-bag-row="${key}"]`);
  rows.forEach((row) => row.classList.add("removing"));
  const [productId] = key.split("__");
  setTimeout(() => {
    delete bag[key];
    saveBag();
    renderBagUI(true);
    updateCardUI(productId, "bag");
  }, 210);
}

function adjustBagItem(key, delta) {
  const next = (bag[key] || 0) + delta;
  if (next <= 0) {
    removeBagItemAnimated(key);
    return;
  }
  const [productId] = key.split("__");
  bag[key] = next;
  saveBag();
  renderBagUI(true);
  updateCardUI(productId, "bag");
}

/* ---------- Modal & Drawer Controls ---------- */
const backdrop = document.getElementById("backdrop");
const drawer = document.getElementById("bagDrawer");
const checkoutModal = document.getElementById("checkoutModal");

function openDrawer() {
  closeCheckout(false);
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDrawer(hideBackdrop = true) {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  if (hideBackdrop) {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

function openCheckout() {
  const { totalItems } = getBagSummary();
  if (totalItems === 0) {
    showToast("Add an item first");
    return;
  }
  closeDrawer(false);
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("formError").hidden = true;
  updateWhatsAppLink();
}

function closeCheckout(hideBackdrop = true) {
  checkoutModal.classList.remove("open");
  checkoutModal.setAttribute("aria-hidden", "true");
  if (hideBackdrop) {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

function closeAllOverlays() {
  closeDrawer(false);
  closeCheckout(false);
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function syncCardStates() {
  PRODUCTS.forEach((p) => {
    if (!cardState[p.id]) {
      cardState[p.id] = { sizeIdx: 0, qty: 1, imgIdx: 0 };
    } else {
      cardState[p.id].sizeIdx = Math.min(cardState[p.id].sizeIdx, p.sizes.length - 1);
      cardState[p.id].imgIdx = Math.min(cardState[p.id].imgIdx, Math.max(0, p.images.length - 1));
    }
  });
}

function applySettingsToDOM() {
  const waNum = STORE_SETTINGS.whatsappNumber || WHATSAPP_NUMBER;
  const waDisp = STORE_SETTINGS.whatsappDisplay || WHATSAPP_DISPLAY;
  const ig = STORE_SETTINGS.instagramHandle || "@_aura.mart";
  const igUrl = `https://www.instagram.com/${ig.replace(/^@/, "")}`;
  const waUrl = `https://wa.me/${waNum}`;

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
    if (a.id === "sendWhatsAppBtn") return;
    if (a.href.includes("?text=")) {
      const query = a.href.slice(a.href.indexOf("?"));
      a.href = `${waUrl}${query}`;
    } else {
      a.href = waUrl;
    }
    if (a.textContent.includes("85904") || /\d{5}\s?\d{5}/.test(a.textContent)) {
      a.textContent = a.textContent.replace(/\d{5}\s?\d{5}/, waDisp);
    }
  });
  document.querySelectorAll('a[href^="https://www.instagram.com/"]').forEach((a) => {
    a.href = igUrl;
    if (a.textContent.includes("@")) a.textContent = a.textContent.replace(/@[\w.]+/, ig);
  });
  const handleEl = document.querySelector(".insta-handle");
  if (handleEl) handleEl.textContent = ig;
  updateWhatsAppLink();
}

// Live sync when edits are saved in the separate Admin Portal tab
window.addEventListener("storage", (e) => {
  if (e.key === CATALOG_STORAGE_KEY) {
    PRODUCTS = loadProducts();
    syncCardStates();
    Object.keys(bag).forEach((key) => {
      const [pid, label] = key.split("__");
      const prod = PRODUCTS.find((p) => p.id === pid);
      if (!prod || !prod.sizes.some((s) => s.label === label)) delete bag[key];
    });
    saveBag();
    renderProducts();
    renderBagUI(true);
  } else if (e.key === SETTINGS_STORAGE_KEY) {
    STORE_SETTINGS = loadSettings();
    applySettingsToDOM();
  }
});

/* ---------- Global Click Ripple + Delegated Handlers ---------- */
document.addEventListener("click", (e) => {
  const rippleTarget = e.target.closest(".btn, .chip, .size-pill, .add-btn, .bag-btn, .stepper button, .icon-close, .text-btn, .bag-remove");
  if (rippleTarget) spawnRipple(rippleTarget, e);

  const heroNav = e.target.closest("[data-hero-nav]");
  if (heroNav) {
    stepHero(Number(heroNav.dataset.heroNav), heroNav);
    return;
  }
  const heroDot = e.target.closest("[data-hero-dot]");
  if (heroDot) {
    heroIdx = Number(heroDot.dataset.heroDot);
    syncHeroActive();
    restartHeroTimer();
    return;
  }

  const chip = e.target.closest(".chip[data-filter]");
  if (chip) {
    if (activeFilter === chip.dataset.filter) return;
    activeFilter = chip.dataset.filter;
    document.querySelectorAll(".chip[data-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn === chip));
    });
    renderProducts();
    return;
  }

  const cardImgBtn = e.target.closest("[data-card-img]");
  if (cardImgBtn) {
    const pid = cardImgBtn.dataset.cardImg;
    const p = PRODUCTS.find((item) => item.id === pid);
    const delta = Number(cardImgBtn.dataset.delta);
    cardState[pid].imgIdx = (cardState[pid].imgIdx + delta + p.images.length) % p.images.length;
    pulseClass(cardImgBtn, delta < 0 ? "anim-nudge-left" : "anim-nudge-right");
    updateCardUI(pid, "img");
    return;
  }
  const cardDot = e.target.closest("[data-card-dot]");
  if (cardDot) {
    const pid = cardDot.dataset.cardDot;
    cardState[pid].imgIdx = Number(cardDot.dataset.idx);
    updateCardUI(pid, "img");
    return;
  }

  const sizeBtn = e.target.closest("[data-size-product]");
  if (sizeBtn) {
    const pid = sizeBtn.dataset.sizeProduct;
    const nextIdx = Number(sizeBtn.dataset.sizeIdx);
    if (cardState[pid].sizeIdx === nextIdx) return;
    cardState[pid].sizeIdx = nextIdx;
    updateCardUI(pid, "size");
    return;
  }

  const qtyBtn = e.target.closest("[data-card-qty]");
  if (qtyBtn) {
    const pid = qtyBtn.dataset.cardQty;
    cardState[pid].qty = Math.max(1, Math.min(25, cardState[pid].qty + Number(qtyBtn.dataset.delta)));
    updateCardUI(pid, "qty");
    return;
  }

  const addBtn = e.target.closest("[data-add-product]");
  if (addBtn) {
    const pid = addBtn.dataset.addProduct;
    const p = PRODUCTS.find((item) => item.id === pid);
    const st = cardState[pid];
    const size = p.sizes[st.sizeIdx] || p.sizes[0];
    const key = bagKey(pid, size.label);
    const addedQty = st.qty;
    bag[key] = (bag[key] || 0) + addedQty;
    st.qty = 1;
    saveBag();
    renderBagUI(true);
    updateCardUI(pid, "add");
    showToast(`${addedQty} × ${p.name} (${size.label}) added`);
    return;
  }

  const bagQtyBtn = e.target.closest("[data-bag-qty]");
  if (bagQtyBtn) {
    adjustBagItem(bagQtyBtn.dataset.bagQty, Number(bagQtyBtn.dataset.delta));
    return;
  }
  const bagRemoveBtn = e.target.closest("[data-bag-remove]");
  if (bagRemoveBtn) {
    removeBagItemAnimated(bagRemoveBtn.dataset.bagRemove);
    return;
  }
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("openBag").addEventListener("click", openDrawer);
document.getElementById("closeBag").addEventListener("click", () => closeDrawer(true));
document.getElementById("cartBarCheckout").addEventListener("click", openCheckout);
document.getElementById("drawerPlaceOrder").addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", () => closeCheckout(true));
document.getElementById("backToBagBtn").addEventListener("click", openDrawer);
document.getElementById("continueShoppingBtn").addEventListener("click", () => closeAllOverlays());
backdrop.addEventListener("click", closeAllOverlays);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllOverlays();
});

["custName", "custPhone", "custAddress", "custPin", "custArea", "custOrderType"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", () => {
    document.getElementById("formError").hidden = true;
    updateWhatsAppLink();
  });
  el.addEventListener("change", updateWhatsAppLink);
});

function validateCheckoutForm() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.replace(/\D/g, "");
  const address = document.getElementById("custAddress").value.trim();
  const pin = document.getElementById("custPin").value.replace(/\D/g, "");
  const errEl = document.getElementById("formError");
  const form = document.getElementById("orderForm");

  let msg = "";
  if (!name) msg = "Enter your name.";
  else if (phone.length < 10) msg = "Enter a valid 10-digit phone number.";
  else if (address.length < 6) msg = "Enter your delivery address.";
  else if (pin.length !== 6) msg = "Enter a valid 6-digit PIN code.";

  if (msg) {
    errEl.textContent = msg;
    errEl.hidden = false;
    pulseClass(form, "anim-shake");
    return false;
  }

  errEl.hidden = true;
  return true;
}

let sendBusy = false;
let sendResetTimer = null;

function setSendBtnState(state, label) {
  const btn = document.getElementById("sendWhatsAppBtn");
  const labelEl = document.getElementById("sendBtnLabel");
  if (!btn || !labelEl) return;
  btn.dataset.state = state;
  btn.disabled = state === "sending";
  labelEl.textContent = label;
}

document.getElementById("sendWhatsAppBtn").addEventListener("click", async () => {
  if (sendBusy) return;
  if (!validateCheckoutForm()) return;

  sendBusy = true;
  clearTimeout(sendResetTimer);
  const waUrl = getWhatsAppUrl();
  setSendBtnState("sending", "Sending…");

  // Smooth motion SendButton async delay before opening WhatsApp
  await new Promise((resolve) => setTimeout(resolve, 800));

  const win = window.open(waUrl, "_blank");
  if (win) {
    win.opener = null;
  } else {
    window.location.assign(waUrl);
  }
  setSendBtnState("sent", "Sent to WhatsApp");
  pulseClass(document.getElementById("sendWhatsAppBtn"), "anim-btn-flash");
  showToast(`Order ready on WhatsApp ${STORE_SETTINGS.whatsappDisplay}`);

  sendResetTimer = setTimeout(() => {
    setSendBtnState("idle", "Send order on WhatsApp");
    sendBusy = false;
  }, 2400);
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  const btn = document.getElementById("copyOrderBtn");
  try {
    await navigator.clipboard.writeText(buildOrderMessage());
    btn.textContent = "✓ Copied!";
    pulseClass(btn, "anim-btn-flash");
    showToast(`Copied! Paste in WhatsApp ${STORE_SETTINGS.whatsappDisplay}`);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      btn.textContent = "Copy message";
    }, 1800);
  } catch {
    showToast("Could not copy message");
  }
});

/* ---------- Touch Swipe Support for Carousels ---------- */
let touchStartX = 0;
let touchStartY = 0;
let touchCarousel = null;

document.addEventListener("touchstart", (e) => {
  const carousel = e.target.closest("#heroSlider, .card-media");
  if (!carousel || e.touches.length !== 1) return;
  touchCarousel = carousel;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener("touchend", (e) => {
  if (!touchCarousel || e.changedTouches.length !== 1) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  const target = touchCarousel;
  touchCarousel = null;

  if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
  const delta = dx < 0 ? 1 : -1;

  if (target.id === "heroSlider") {
    stepHero(delta, target.querySelector(delta < 0 ? ".slide-arrow.prev" : ".slide-arrow.next"));
  } else {
    const card = target.closest(".card[data-product]");
    if (!card) return;
    const pid = card.dataset.product;
    const p = PRODUCTS.find((item) => item.id === pid);
    if (!p || p.images.length < 2) return;
    cardState[pid].imgIdx = (cardState[pid].imgIdx + delta + p.images.length) % p.images.length;
    updateCardUI(pid, "img");
  }
}, { passive: true });

// Init
applySettingsToDOM();
renderHero();
restartHeroTimer();
renderProducts();
renderBagUI(false);
