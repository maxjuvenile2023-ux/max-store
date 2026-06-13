const products = [
  {
    id: 1,
    categoryKey: "dress",
    name: { en: "Noir Bias-Cut Dress", zh: "黑色斜裁连衣裙" },
    category: { en: "Silk Dress", zh: "真丝连衣裙" },
    price: 495,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    material: { en: "100% Mulberry Silk", zh: "100% 桑蚕丝" },
    sizes: "XS, S, M, L",
    description: {
      en: "A fluid bias-cut silhouette with a softly draped neckline, designed to follow the body with understated elegance.",
      zh: "流畅斜裁廓形搭配柔和垂坠领口，贴合身体曲线，呈现克制而优雅的气质。"
    }
  },
  {
    id: 2,
    categoryKey: "top",
    name: { en: "Ivory Draped Blouse", zh: "象牙白垂坠衬衫" },
    category: { en: "Silk Blouse", zh: "真丝衬衫" },
    price: 285,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
    material: { en: "94% Silk, 6% Elastane", zh: "94% 真丝，6% 氨纶" },
    sizes: "XS, S, M, L, XL",
    description: {
      en: "An essential silk blouse with a relaxed drape, refined collar and subtle lustre for effortless day-to-evening dressing.",
      zh: "宽松垂坠的真丝衬衫，搭配精致领型与低调光泽，轻松适配从日间到晚间的穿着场景。"
    }
  },
  {
    id: 3,
    categoryKey: "dress",
    name: { en: "Champagne Column Dress", zh: "香槟色直筒礼服" },
    category: { en: "Silk Dress", zh: "真丝连衣裙" },
    price: 560,
    image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1000&q=85",
    material: { en: "100% Heavy Silk Satin", zh: "100% 重磅真丝缎" },
    sizes: "XS, S, M, L",
    description: {
      en: "A statuesque column dress rendered in luminous silk satin, finished with slender straps and a clean low back.",
      zh: "挺拔修长的直筒礼服采用光泽真丝缎制成，以纤细肩带和简洁低背设计收尾。"
    }
  },
  {
    id: 4,
    categoryKey: "tailoring",
    name: { en: "The Fluid Trouser", zh: "流线垂坠长裤" },
    category: { en: "Acetate Tailoring", zh: "醋酸纤维剪裁" },
    price: 340,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85",
    material: { en: "82% Naia™ Acetate, 18% Viscose", zh: "82% Naia™ 醋酸纤维，18% 粘胶纤维" },
    sizes: "US 2, 4, 6, 8, 10, 12",
    description: {
      en: "High-rise tailored trousers with a long, fluid line and precise pressed pleats, cut from premium Japanese acetate.",
      zh: "高腰剪裁长裤拥有修长流畅的线条与利落压褶，选用优质日本醋酸面料制成。"
    }
  },
  {
    id: 5,
    categoryKey: "tailoring",
    name: { en: "Sculpted Silk Jacket", zh: "立体真丝西装外套" },
    category: { en: "Silk Tailoring", zh: "真丝剪裁" },
    price: 625,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=1000&q=85",
    material: { en: "72% Silk, 28% Wool", zh: "72% 真丝，28% 羊毛" },
    sizes: "XS, S, M, L",
    description: {
      en: "Softly structured tailoring with a defined waist and satin lapel, balancing modern precision with feminine ease.",
      zh: "柔和立体的剪裁结合收腰设计与缎面翻领，在现代利落感与从容女性气质之间取得平衡。"
    }
  },
  {
    id: 6,
    categoryKey: "set",
    name: { en: "Midnight Two-Piece Set", zh: "午夜黑两件套" },
    category: { en: "Acetate Set", zh: "醋酸纤维套装" },
    price: 720,
    image: "https://images.unsplash.com/photo-1548454782-15b189d129ab?auto=format&fit=crop&w=1000&q=85",
    material: { en: "86% Naia™ Acetate, 14% Polyester", zh: "86% Naia™ 醋酸纤维，14% 聚酯纤维" },
    sizes: "XS, S, M, L",
    description: {
      en: "A refined evening set pairing a clean architectural top with a floor-skimming skirt in deep midnight black.",
      zh: "精致晚装套装以简洁建筑感上衣搭配曳地长裙，呈现深邃纯粹的午夜黑。"
    }
  }
];

const storageKey = "luxe-silk-cart";
const languageStorageKey = "luxe-silk-language";
const translations = {
  en: {
    pageTitle: "LUXE SILK | Timeless Luxury Womenswear",
    pageDescription: "LUXE SILK — Refined silk and acetate womenswear for the modern woman.",
    mainNavigation: "Main navigation",
    navHome: "Home",
    navCollection: "Collection",
    navAbout: "About",
    navContact: "Contact",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    switchLanguage: "Switch to Chinese",
    languageButton: "中文",
    mobileLanguageButton: "中文 / USD",
    openBag: "Open shopping bag",
    closeBag: "Close shopping bag",
    heroEyebrow: "The Art of Modern Dressing",
    heroTitle: "Elevate Your Everyday",
    shopCollection: "Shop The Collection",
    scrollDiscover: "Scroll to discover",
    season: "Spring / Summer 2026",
    collectionTitle: "The Signature Collection",
    collectionDescription: "Fluid silhouettes, precise tailoring and luminous natural fabrics, designed for an effortless modern wardrobe.",
    atelierImage: "Silk garments in the LUXE SILK atelier",
    philosophyEyebrow: "Our Philosophy",
    philosophyTitle: "Quiet luxury,<br>made to endure.",
    philosophyParagraphOne: "LUXE SILK creates refined essentials from exceptional silk and premium acetate. Every piece is considered, cut and finished by skilled hands to bring ease, confidence and enduring elegance to daily life.",
    philosophyParagraphTwo: "We believe true luxury is felt: in the weight of a fabric, the precision of a seam and the lasting relevance of a timeless silhouette.",
    discoverCollection: "Discover The Collection",
    deliveryTitle: "Complimentary Delivery",
    deliveryDescription: "On orders over $500",
    craftTitle: "Considered Craft",
    craftDescription: "Made with exceptional materials",
    serviceTitle: "Personal Service",
    serviceDescription: "Available Monday to Friday",
    footerDescription: "Timeless womenswear, crafted with intention for a life of modern elegance.",
    clientServices: "Client Services",
    serviceHours: "Mon–Fri, 9am–6pm EST",
    follow: "Follow",
    information: "Information",
    shippingReturns: "Shipping & Returns",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
    copyright: "© 2026 LUXE SILK. All rights reserved.",
    paymentMethods: "Accepted payment methods",
    shoppingBag: "Shopping Bag",
    closeProduct: "Close product details",
    material: "Material",
    sizes: "Sizes",
    addToBag: "Add To Bag",
    yourBag: "Your Bag",
    subtotal: "Subtotal",
    checkoutNote: "Shipping and taxes calculated at checkout.",
    checkout: "Proceed To Checkout",
    viewProduct: "View",
    quickView: "Quick View",
    add: "Add +",
    addProduct: "Add {name} to bag",
    emptyBag: "Your bag is empty.",
    exploreCollection: "Explore Collection",
    decreaseQuantity: "Decrease quantity",
    increaseQuantity: "Increase quantity",
    remove: "Remove",
    addedToBag: "Added to your bag",
    checkoutReady: "Checkout is ready for integration",
    categoryFilter: "Filter by category",
    priceFilter: "Filter by price",
    filterAllCategories: "All Categories",
    filterDresses: "Dresses",
    filterTops: "Tops",
    filterTailoring: "Tailoring",
    filterSets: "Sets",
    filterAllPrices: "All Prices",
    filterUnder350: "Under $350",
    filter350to550: "$350 – $550",
    filterOver550: "Over $550",
    filterResultCount: "{count} products",
    filterResultCountOne: "{count} product",
    noFilterResults: "No products match these filters.",
    clearFilters: "Clear Filters"
  },
  zh: {
    pageTitle: "LUXE SILK | 经典奢华女装",
    pageDescription: "LUXE SILK，为现代女性打造精致的真丝与醋酸纤维服饰。",
    mainNavigation: "主导航",
    navHome: "首页",
    navCollection: "系列",
    navAbout: "关于",
    navContact: "联系",
    openNavigation: "打开导航",
    closeNavigation: "关闭导航",
    switchLanguage: "切换为英文",
    languageButton: "EN",
    mobileLanguageButton: "EN / USD",
    openBag: "打开购物袋",
    closeBag: "关闭购物袋",
    heroEyebrow: "现代着装艺术",
    heroTitle: "升华每日穿着",
    shopCollection: "选购系列",
    scrollDiscover: "向下探索",
    season: "2026 春夏系列",
    collectionTitle: "标志性系列",
    collectionDescription: "流畅廓形、精准剪裁与富有光泽的天然面料，为轻松从容的现代衣橱而设计。",
    atelierImage: "LUXE SILK 工作室内的真丝服装",
    philosophyEyebrow: "品牌理念",
    philosophyTitle: "静奢之美，<br>历久弥新。",
    philosophyParagraphOne: "LUXE SILK 以卓越真丝与优质醋酸面料打造精致必备单品。每件作品都经过深思、剪裁与匠心收尾，为日常生活带来自在、自信与恒久优雅。",
    philosophyParagraphTwo: "我们相信真正的奢华源于切身感受：面料的重量、缝线的精准，以及经典廓形经久不衰的魅力。",
    discoverCollection: "探索系列",
    deliveryTitle: "免费配送",
    deliveryDescription: "订单满 500 美元",
    craftTitle: "考究工艺",
    craftDescription: "甄选卓越材质制作",
    serviceTitle: "专属服务",
    serviceDescription: "周一至周五提供服务",
    footerDescription: "以匠心打造恒久女装，诠释现代生活的优雅。",
    clientServices: "客户服务",
    serviceHours: "周一至周五，美东时间上午 9 点至下午 6 点",
    follow: "关注我们",
    information: "相关信息",
    shippingReturns: "配送与退货",
    privacyPolicy: "隐私政策",
    termsConditions: "条款与条件",
    copyright: "© 2026 LUXE SILK。保留所有权利。",
    paymentMethods: "支持的付款方式",
    shoppingBag: "购物袋",
    closeProduct: "关闭商品详情",
    material: "材质",
    sizes: "尺码",
    addToBag: "加入购物袋",
    yourBag: "购物袋",
    subtotal: "小计",
    checkoutNote: "配送费用与税费将在结账时计算。",
    checkout: "前往结账",
    viewProduct: "查看",
    quickView: "快速查看",
    add: "加入 +",
    addProduct: "将{name}加入购物袋",
    emptyBag: "购物袋为空。",
    exploreCollection: "浏览系列",
    decreaseQuantity: "减少数量",
    increaseQuantity: "增加数量",
    remove: "移除",
    addedToBag: "已加入购物袋",
    checkoutReady: "结账功能已准备好接入",
    categoryFilter: "按品类筛选",
    priceFilter: "按价格筛选",
    filterAllCategories: "全部品类",
    filterDresses: "连衣裙",
    filterTops: "上装",
    filterTailoring: "剪裁单品",
    filterSets: "套装",
    filterAllPrices: "全部价格",
    filterUnder350: "350 美元以下",
    filter350to550: "350 至 550 美元",
    filterOver550: "550 美元以上",
    filterResultCount: "共 {count} 件商品",
    filterResultCountOne: "共 {count} 件商品",
    noFilterResults: "没有符合当前筛选条件的商品。",
    clearFilters: "清除筛选"
  }
};
const productGrid = document.querySelector("#product-grid");
const productModal = document.querySelector("#product-modal");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const cartCounts = document.querySelectorAll(".cart-count");
const cartTitleCount = document.querySelector("#cart-title-count");
const cartTotal = document.querySelector("#cart-total");
const siteHeader = document.querySelector("#site-header");
const menuToggle = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const toast = document.querySelector("#toast");
const languageToggles = document.querySelectorAll(".language-toggle");
const categoryFilter = document.querySelector("#category-filter");
const priceFilter = document.querySelector("#price-filter");
const filterResultCount = document.querySelector("#filter-result-count");
const productEmptyState = document.querySelector("#product-empty-state");
const clearFiltersButton = document.querySelector("#clear-filters");
let activeProductId = null;
let toastTimer;
let currentLanguage = localStorage.getItem(languageStorageKey) === "zh" ? "zh" : "en";
let activeCategoryFilter = "all";
let activePriceFilter = "all";

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
}

let cart = loadCart();

function translate(key, replacements = {}) {
  let text = translations[currentLanguage][key] || key;
  Object.entries(replacements).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, value);
  });
  return text;
}

function getLocalizedValue(value) {
  return typeof value === "object" ? value[currentLanguage] : value;
}

function formatPrice(price) {
  return new Intl.NumberFormat(currentLanguage === "zh" ? "zh-CN" : "en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}

function matchesPriceFilter(product) {
  if (activePriceFilter === "under350") return product.price < 350;
  if (activePriceFilter === "350to550") return product.price >= 350 && product.price <= 550;
  if (activePriceFilter === "over550") return product.price > 550;
  return true;
}

function renderProducts() {
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategoryFilter === "all" || product.categoryKey === activeCategoryFilter;
    return matchesCategory && matchesPriceFilter(product);
  });

  productGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card group" data-product-id="${product.id}" tabindex="0" aria-label="${translate("viewProduct")} ${getLocalizedValue(product.name)}">
      <div class="product-image-wrap aspect-[4/5]">
        <img
          src="${product.image}"
          alt="${getLocalizedValue(product.name)}"
          class="product-image h-full w-full object-cover"
          loading="lazy"
        >
        <button class="product-quick-view uppercase" data-view-product="${product.id}">${translate("quickView")}</button>
      </div>
      <div class="mt-6 flex items-start justify-between gap-5">
        <div>
          <p class="text-[10px] font-light uppercase tracking-[0.24em] text-black/40">${getLocalizedValue(product.category)}</p>
          <h3 class="mt-3 text-sm font-light tracking-wide">${getLocalizedValue(product.name)}</h3>
          <p class="mt-3 text-xs font-light text-black/50">${formatPrice(product.price)}</p>
        </div>
        <button
          class="add-button shrink-0 pt-1 text-[10px] font-normal uppercase tracking-[0.2em]"
          data-add-product="${product.id}"
          aria-label="${translate("addProduct", { name: getLocalizedValue(product.name) })}"
        >
          ${translate("add")}
        </button>
      </div>
    </article>
  `).join("");

  const resultCountKey = filteredProducts.length === 1 ? "filterResultCountOne" : "filterResultCount";
  filterResultCount.textContent = translate(resultCountKey, { count: filteredProducts.length });
  productGrid.classList.toggle("hidden", filteredProducts.length === 0);
  productEmptyState.classList.toggle("hidden", filteredProducts.length !== 0);
}

function saveCart() {
  localStorage.setItem(storageKey, JSON.stringify(cart));
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  const quantity = getCartQuantity();
  cartCounts.forEach((count) => {
    count.textContent = quantity;
  });
  cartTitleCount.textContent = `(${quantity})`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="flex h-full flex-col items-center justify-center py-16 text-center">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="mb-5 text-black/35" aria-hidden="true">
          <path d="M6 8h12l1 13H5L6 8Z"></path>
          <path d="M9 9V6a3 3 0 0 1 6 0v3"></path>
        </svg>
        <p class="text-sm font-light">${translate("emptyBag")}</p>
        <button class="mt-5 text-[10px] font-medium uppercase tracking-[0.18em] underline underline-offset-4" data-close-cart>
          ${translate("exploreCollection")}
        </button>
      </div>
    `;
    cartTotal.textContent = formatPrice(0);
    return;
  }

  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `
      <div class="cart-item flex gap-4 border-b border-black/10 py-6">
        <img src="${product.image}" alt="${getLocalizedValue(product.name)}" class="h-32 w-24 bg-neutral-100 object-cover">
        <div class="flex min-w-0 flex-1 flex-col">
          <p class="text-[10px] uppercase tracking-[0.16em] text-black/40">${getLocalizedValue(product.category)}</p>
          <h3 class="mt-2 text-sm">${getLocalizedValue(product.name)}</h3>
          <p class="mt-2 text-xs text-black/55">${formatPrice(product.price)}</p>
          <div class="mt-auto flex items-end justify-between">
            <div class="flex items-center border border-black/15">
              <button class="h-7 w-7 text-sm" data-change-quantity="${product.id}" data-delta="-1" aria-label="${translate("decreaseQuantity")}">−</button>
              <span class="w-7 text-center text-[11px]">${item.quantity}</span>
              <button class="h-7 w-7 text-sm" data-change-quantity="${product.id}" data-delta="1" aria-label="${translate("increaseQuantity")}">+</button>
            </div>
            <button class="text-[10px] uppercase tracking-[0.12em] text-black/45 underline underline-offset-4" data-remove-product="${product.id}">
              ${translate("remove")}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  cartTotal.textContent = formatPrice(total);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(translate("addedToBag"));
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function changeQuantity(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  renderCart();
}

function setPageLock() {
  const shouldLock =
    productModal.classList.contains("is-open") ||
    cartDrawer.classList.contains("is-open") ||
    mobileMenu.classList.contains("is-open");
  document.body.classList.toggle("is-locked", shouldLock);
}

function openProductModal(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  activeProductId = productId;
  document.querySelector("#modal-product-image").src = product.image;
  document.querySelector("#modal-product-image").alt = getLocalizedValue(product.name);
  document.querySelector("#modal-product-category").textContent = getLocalizedValue(product.category);
  document.querySelector("#modal-product-name").textContent = getLocalizedValue(product.name);
  document.querySelector("#modal-product-price").textContent = formatPrice(product.price);
  document.querySelector("#modal-product-description").textContent = getLocalizedValue(product.description);
  document.querySelector("#modal-product-material").textContent = getLocalizedValue(product.material);
  document.querySelector("#modal-product-sizes").textContent = product.sizes;
  productModal.classList.add("is-open");
  productModal.setAttribute("aria-hidden", "false");
  setPageLock();
}

function closeProductModal() {
  productModal.classList.remove("is-open");
  productModal.setAttribute("aria-hidden", "true");
  activeProductId = null;
  setPageLock();
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  setPageLock();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  setPageLock();
}

function toggleMobileMenu(forceClose = false) {
  const shouldOpen = forceClose ? false : !mobileMenu.classList.contains("is-open");
  mobileMenu.classList.toggle("is-open", shouldOpen);
  menuToggle.classList.toggle("is-open", shouldOpen);
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  menuToggle.setAttribute("aria-label", translate(shouldOpen ? "closeNavigation" : "openNavigation"));
  mobileMenu.setAttribute("aria-hidden", String(!shouldOpen));
  setPageLock();
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = translate("pageTitle");
  document.querySelector('meta[name="description"]').content = translate("pageDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = translate(element.dataset.i18nAlt);
  });
  languageToggles.forEach((button, index) => {
    button.textContent = translate(index === 0 ? "languageButton" : "mobileLanguageButton");
    button.setAttribute("aria-label", translate("switchLanguage"));
  });

  menuToggle.setAttribute(
    "aria-label",
    translate(mobileMenu.classList.contains("is-open") ? "closeNavigation" : "openNavigation")
  );
  renderProducts();
  renderCart();

  if (activeProductId) {
    const product = products.find((entry) => entry.id === activeProductId);
    document.querySelector("#modal-product-image").alt = getLocalizedValue(product.name);
    document.querySelector("#modal-product-category").textContent = getLocalizedValue(product.category);
    document.querySelector("#modal-product-name").textContent = getLocalizedValue(product.name);
    document.querySelector("#modal-product-price").textContent = formatPrice(product.price);
    document.querySelector("#modal-product-description").textContent = getLocalizedValue(product.description);
    document.querySelector("#modal-product-material").textContent = getLocalizedValue(product.material);
  }
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "zh" : "en";
  localStorage.setItem(languageStorageKey, currentLanguage);
  applyLanguage();
}

function applyFilters() {
  activeCategoryFilter = categoryFilter.value;
  activePriceFilter = priceFilter.value;
  renderProducts();
}

function clearFilters() {
  activeCategoryFilter = "all";
  activePriceFilter = "all";
  categoryFilter.value = "all";
  priceFilter.value = "all";
  renderProducts();
}

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-product]");
  if (addButton) {
    event.stopPropagation();
    addToCart(Number(addButton.dataset.addProduct));
    return;
  }

  const card = event.target.closest("[data-product-id]");
  if (card) {
    openProductModal(Number(card.dataset.productId));
  }
});

productGrid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-product-id]")) {
    event.preventDefault();
    openProductModal(Number(event.target.dataset.productId));
  }
});

document.querySelector("#modal-add-cart").addEventListener("click", () => {
  if (activeProductId) addToCart(activeProductId);
});

document.querySelectorAll("[data-open-cart]").forEach((button) => button.addEventListener("click", openCart));
document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeProductModal));
document.querySelectorAll("[data-close-cart]").forEach((button) => button.addEventListener("click", closeCart));
languageToggles.forEach((button) => button.addEventListener("click", toggleLanguage));
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
clearFiltersButton.addEventListener("click", clearFilters);
menuToggle.addEventListener("click", () => toggleMobileMenu());
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => toggleMobileMenu(true));
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-change-quantity]");
  const removeButton = event.target.closest("[data-remove-product]");
  const closeButton = event.target.closest("[data-close-cart]");

  if (quantityButton) {
    changeQuantity(Number(quantityButton.dataset.changeQuantity), Number(quantityButton.dataset.delta));
  } else if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeProduct));
  } else if (closeButton) {
    closeCart();
  }
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  showToast(cart.length ? translate("checkoutReady") : translate("emptyBag"));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeProductModal();
  closeCart();
  if (mobileMenu.classList.contains("is-open")) toggleMobileMenu(true);
});

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}, { passive: true });

applyLanguage();
