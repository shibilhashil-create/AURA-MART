/* ==========================================================
   Aura Mart — Hidden Admin Portal Logic
   Passcode-gated editor syncing live with index.html
   ========================================================== */

const CATALOG_STORAGE_KEY = "aura-mart-products-v1";
const SETTINGS_STORAGE_KEY = "aura-mart-settings-v1";
const PASS_STORAGE_KEY = "aura-mart-admin-pass-v1";
const SESSION_KEY = "aura-mart-admin-session-v1";

const DEFAULT_PASSCODE = "aura2026";

const DEFAULT_SETTINGS = {
  whatsappNumber: "918590486268",
  whatsappDisplay: "85904 86268",
  instagramHandle: "@_aura.mart",
};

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

/* ---------- Helpers ---------- */
let draft = [];
let toastTimer = null;

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function escAttr(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getPasscode() {
  return localStorage.getItem(PASS_STORAGE_KEY) || DEFAULT_PASSCODE;
}

function loadProducts() {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return clone(DEFAULT_PRODUCTS);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : clone(DEFAULT_PRODUCTS);
  } catch {
    return clone(DEFAULT_PRODUCTS);
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------- Auth Gate ---------- */
const loginView = document.getElementById("loginView");
const adminView = document.getElementById("adminView");
const loginForm = document.getElementById("loginForm");
const loginPass = document.getElementById("loginPass");
const loginError = document.getElementById("loginError");

function enterDashboard() {
  loginView.hidden = true;
  adminView.hidden = false;
  draft = loadProducts();
  renderStats();
  renderCatalogue();
  populateSettings();
}

function exitDashboard() {
  sessionStorage.removeItem(SESSION_KEY);
  adminView.hidden = true;
  loginView.hidden = false;
  loginPass.value = "";
  loginError.hidden = true;
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (loginPass.value === getPasscode()) {
    sessionStorage.setItem(SESSION_KEY, "1");
    enterDashboard();
  } else {
    loginError.textContent = "Incorrect passcode.";
    loginError.hidden = false;
    loginForm.classList.remove("anim-shake");
    void loginForm.offsetWidth;
    loginForm.classList.add("anim-shake");
    loginPass.select();
  }
});

document.getElementById("logoutBtn").addEventListener("click", exitDashboard);

/* ---------- Tabs ---------- */
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll(".tab").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.getElementById("tabCatalogue").hidden = target !== "catalogue";
    document.getElementById("tabSettings").hidden = target !== "settings";
  });
});

/* ---------- Stats & Catalogue Editor ---------- */
function renderStats() {
  document.getElementById("statProducts").textContent = draft.length;
  document.getElementById("statChips").textContent = draft.filter((p) => p.category === "chips").length;
  document.getElementById("statMixes").textContent = draft.filter((p) => p.category === "dry-mix").length;
  document.getElementById("statSizes").textContent = draft.reduce((sum, p) => sum + p.sizes.length, 0);
}

const catalogList = document.getElementById("catalogList");
const catalogError = document.getElementById("catalogError");

function renderCatalogue() {
  renderStats();
  catalogList.innerHTML = draft
    .map(
      (p, pi) => `
        <article class="cat-card" data-pi="${pi}">
          <div class="cat-top">
            <div class="thumb-col">
              <img class="cat-thumb" src="${escAttr(p.images[0]?.src || "assets/dry-fruits-mix.jpg")}" alt="${escAttr(p.name)}" />
              <label class="upload-pill">
                Cover photo
                <input type="file" accept="image/*" data-cover="${pi}" hidden />
              </label>
            </div>

            <div class="fields-row">
              <label class="field">
                <span>Product name</span>
                <input type="text" value="${escAttr(p.name)}" data-name="${pi}" placeholder="e.g. Banana Chips" />
              </label>
              <label class="field">
                <span>Category</span>
                <select data-category="${pi}">
                  <option value="chips" ${p.category === "chips" ? "selected" : ""}>Chips</option>
                  <option value="dry-mix" ${p.category === "dry-mix" ? "selected" : ""}>Dry mix</option>
                </select>
              </label>
            </div>

            <div class="card-tools">
              <button class="icon-btn" type="button" title="Move up" aria-label="Move up" data-move="${pi}" data-dir="-1" ${pi === 0 ? "disabled" : ""}>↑</button>
              <button class="icon-btn" type="button" title="Move down" aria-label="Move down" data-move="${pi}" data-dir="1" ${pi === draft.length - 1 ? "disabled" : ""}>↓</button>
              <button class="icon-btn danger" type="button" title="Delete product" aria-label="Delete product" data-del="${pi}">✕</button>
            </div>
          </div>

          <div class="gallery-row" aria-label="Product gallery">
            ${p.images
              .map(
                (img, ii) => `
                  <div class="gallery-chip">
                    <img src="${escAttr(img.src)}" alt="Slide ${ii + 1}" />
                    ${p.images.length > 1 ? `<button type="button" aria-label="Remove slide" data-del-img="${pi}" data-ii="${ii}">×</button>` : ""}
                  </div>
                `
              )
              .join("")}
            <label class="gallery-add">
              + Slide
              <input type="file" accept="image/*" data-add-img="${pi}" hidden />
            </label>
          </div>

          <div class="sizes-block">
            <div class="sizes-head">
              <span>Pack sizes &amp; prices (₹)</span>
              <button class="link-btn" type="button" data-add-size="${pi}">+ Add size</button>
            </div>
            ${p.sizes
              .map(
                (s, si) => `
                  <div class="size-row">
                    <input type="text" value="${escAttr(s.label)}" placeholder="e.g. 250g" data-slabel="${pi}" data-si="${si}" />
                    <input type="number" min="1" step="1" value="${escAttr(s.price)}" placeholder="Price ₹" data-sprice="${pi}" data-si="${si}" />
                    <button class="icon-btn danger" type="button" aria-label="Remove size" data-del-size="${pi}" data-si="${si}">×</button>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

catalogList.addEventListener("input", (e) => {
  const t = e.target;
  catalogError.hidden = true;
  if (t.dataset.name !== undefined) {
    draft[Number(t.dataset.name)].name = t.value;
  } else if (t.dataset.slabel !== undefined) {
    draft[Number(t.dataset.slabel)].sizes[Number(t.dataset.si)].label = t.value;
  } else if (t.dataset.sprice !== undefined) {
    draft[Number(t.dataset.sprice)].sizes[Number(t.dataset.si)].price = t.value;
  }
});

catalogList.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.dataset.category !== undefined) {
    draft[Number(t.dataset.category)].category = t.value;
    renderStats();
  } else if (t.dataset.cover !== undefined && t.files?.[0]) {
    const pi = Number(t.dataset.cover);
    try {
      const dataUrl = await compressImage(t.files[0]);
      draft[pi].images = [
        { src: dataUrl, alt: draft[pi].name || "Product photo", pos: "50% 50%" },
        ...draft[pi].images.slice(1),
      ];
      renderCatalogue();
      showToast("Cover photo updated");
    } catch {
      showToast("Could not read image");
    }
  } else if (t.dataset.addImg !== undefined && t.files?.[0]) {
    const pi = Number(t.dataset.addImg);
    try {
      const dataUrl = await compressImage(t.files[0]);
      draft[pi].images.push({ src: dataUrl, alt: draft[pi].name || "Product slide", pos: "50% 50%" });
      renderCatalogue();
      showToast("Slide photo added");
    } catch {
      showToast("Could not read image");
    }
  }
});

catalogList.addEventListener("click", (e) => {
  const move = e.target.closest("[data-move]");
  if (move) {
    const pi = Number(move.dataset.move);
    const next = pi + Number(move.dataset.dir);
    if (next < 0 || next >= draft.length) return;
    [draft[pi], draft[next]] = [draft[next], draft[pi]];
    renderCatalogue();
    return;
  }
  const del = e.target.closest("[data-del]");
  if (del) {
    draft.splice(Number(del.dataset.del), 1);
    renderCatalogue();
    return;
  }
  const delImg = e.target.closest("[data-del-img]");
  if (delImg) {
    const pi = Number(delImg.dataset.delImg);
    const ii = Number(delImg.dataset.ii);
    if (draft[pi].images.length > 1) {
      draft[pi].images.splice(ii, 1);
      renderCatalogue();
    }
    return;
  }
  const addSize = e.target.closest("[data-add-size]");
  if (addSize) {
    draft[Number(addSize.dataset.addSize)].sizes.push({ label: "", price: "" });
    renderCatalogue();
    return;
  }
  const delSize = e.target.closest("[data-del-size]");
  if (delSize) {
    const pi = Number(delSize.dataset.delSize);
    const si = Number(delSize.dataset.si);
    if (draft[pi].sizes.length <= 1) {
      showToast("Keep at least one pack size");
      return;
    }
    draft[pi].sizes.splice(si, 1);
    renderCatalogue();
  }
});

document.getElementById("addProductBtn").addEventListener("click", () => {
  draft.unshift({
    id: `item-${Date.now()}`,
    name: "",
    category: "chips",
    images: [{ src: "assets/real/jackfruit-chips-real-closeup.jpg", alt: "Product photo", pos: "50% 50%" }],
    sizes: [{ label: "250g", price: 299 }],
  });
  catalogError.hidden = true;
  renderCatalogue();
  const input = catalogList.querySelector('input[data-name="0"]');
  if (input) input.focus();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  draft = clone(DEFAULT_PRODUCTS);
  catalogError.hidden = true;
  renderCatalogue();
  showToast("Defaults loaded — click Save & publish");
});

document.getElementById("saveCatalogBtn").addEventListener("click", () => {
  if (draft.length === 0) {
    catalogError.textContent = "Keep at least one product.";
    catalogError.hidden = false;
    return;
  }
  for (let i = 0; i < draft.length; i++) {
    const p = draft[i];
    p.name = p.name.trim();
    if (!p.name) {
      catalogError.textContent = `Enter a name for product #${i + 1}.`;
      catalogError.hidden = false;
      return;
    }
    const sizes = p.sizes
      .map((s) => ({ label: s.label.trim(), price: Number(s.price) }))
      .filter((s) => s.label && Number.isFinite(s.price) && s.price > 0);
    if (sizes.length === 0) {
      catalogError.textContent = `Add a valid size & price for "${p.name}".`;
      catalogError.hidden = false;
      return;
    }
    p.sizes = sizes;
  }

  try {
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(draft));
    showToast("Saved & published to store!");
  } catch {
    catalogError.textContent = "Storage full — remove a large photo and try again.";
    catalogError.hidden = false;
  }
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "aura-mart-catalogue.json";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("Exported aura-mart-catalogue.json");
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Invalid");
      draft = parsed;
      renderCatalogue();
      showToast("Imported JSON — click Save & publish");
    } catch {
      showToast("Invalid catalogue JSON file");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

/* ---------- Store Settings ---------- */
function populateSettings() {
  const s = loadSettings();
  document.getElementById("setWaNum").value = s.whatsappNumber;
  document.getElementById("setWaDisplay").value = s.whatsappDisplay;
  document.getElementById("setIgHandle").value = s.instagramHandle;
  document.getElementById("setNewPass").value = "";
}

document.getElementById("settingsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const next = {
    whatsappNumber: document.getElementById("setWaNum").value.replace(/\D/g, "") || DEFAULT_SETTINGS.whatsappNumber,
    whatsappDisplay: document.getElementById("setWaDisplay").value.trim() || DEFAULT_SETTINGS.whatsappDisplay,
    instagramHandle: document.getElementById("setIgHandle").value.trim() || DEFAULT_SETTINGS.instagramHandle,
  };
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));

  const newPass = document.getElementById("setNewPass").value.trim();
  if (newPass) {
    localStorage.setItem(PASS_STORAGE_KEY, newPass);
    document.getElementById("setNewPass").value = "";
    showToast("Settings & passcode updated!");
  } else {
    showToast("Store settings saved!");
  }
});

/* ---------- Boot ---------- */
if (sessionStorage.getItem(SESSION_KEY) === "1") {
  enterDashboard();
}
