const products = [
  {
    id: 1,
    category: "pens",
    price: 25,
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Көк калем",
      description: "Күнүмдүк жазууга ыңгайлуу, жумшак сыялуу калем.",
      category: "Калемдер"
    },
    ru: {
      name: "Синяя ручка",
      description: "Удобная ручка с мягким письмом для учебы и офиса.",
      category: "Ручки"
    }
  },
  {
    id: 2,
    category: "notebooks",
    price: 65,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "48 барактуу дептер",
      description: "Клетка дептер, мектеп жана конспект үчүн.",
      category: "Дептерлер"
    },
    ru: {
      name: "Тетрадь 48 листов",
      description: "Тетрадь в клетку для школы и конспектов.",
      category: "Тетради"
    }
  },
  {
    id: 3,
    category: "art",
    price: 180,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Түстүү карандаштар",
      description: "12 түс, сүрөт тартуу жана чыгармачылык иштер үчүн.",
      category: "Чыгармачылык"
    },
    ru: {
      name: "Цветные карандаши",
      description: "12 цветов для рисования и творческих занятий.",
      category: "Творчество"
    }
  },
  {
    id: 4,
    category: "office",
    price: 120,
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Документ папкасы",
      description: "A4 форматындагы документтерди сактоого ылайык.",
      category: "Кеңсе"
    },
    ru: {
      name: "Папка для документов",
      description: "Для хранения документов формата A4.",
      category: "Офис"
    }
  },
  {
    id: 5,
    category: "pens",
    price: 45,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Маркер",
      description: "Маанилүү тексттерди белгилөө үчүн ачык түстүү маркер.",
      category: "Калемдер"
    },
    ru: {
      name: "Маркер",
      description: "Яркий маркер для выделения важных текстов.",
      category: "Ручки"
    }
  },
  {
    id: 6,
    category: "office",
    price: 95,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Стикерлер",
      description: "Эскертме жазууга жана пландаштырууга ыңгайлуу.",
      category: "Кеңсе"
    },
    ru: {
      name: "Стикеры",
      description: "Для заметок, планирования и быстрых напоминаний.",
      category: "Офис"
    }
  },
  {
    id: 7,
    category: "notebooks",
    price: 210,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Блокнот",
      description: "Катуу мукабалуу, пландар жана идеялар үчүн.",
      category: "Дептерлер"
    },
    ru: {
      name: "Блокнот",
      description: "С твердой обложкой для планов и идей.",
      category: "Тетради"
    }
  },
  {
    id: 8,
    category: "art",
    price: 150,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80",
    ky: {
      name: "Өчүргүч жана учтагыч",
      description: "Карандаш менен иштегендер үчүн практикалык комплект.",
      category: "Чыгармачылык"
    },
    ru: {
      name: "Ластик и точилка",
      description: "Практичный набор для работы с карандашами.",
      category: "Творчество"
    }
  }
];

const translations = {
  ky: {
    brandLine: "Канцтовар онлайн магазини",
    navCatalog: "Каталог",
    navDelivery: "Жеткирүү",
    navContacts: "Байланыш",
    eyebrow: "Мектепке, кеңсеге, чыгармачылыкка",
    heroTitle: "kalam - канцтоварды оңой тандап заказ кыл",
    heroText: "Дептер, калем, маркер, папка жана кеңсе буюмдары. Себетке кошуп, байланыш аркылуу заказды тактап аласың.",
    shopNow: "Каталогду көрүү",
    callUs: "Чалуу",
    searchLabel: "Издөө",
    searchPlaceholder: "Мисалы: дептер",
    catalogEyebrow: "Каталог",
    catalogTitle: "Популярдуу канцтоварлар",
    deliveryTitle: "Жеткирүү жана заказ",
    deliveryText: "Азырынча бул демо магазин: себет даяр болот, андан кийин WhatsApp же телефон аркылуу заказды жөнөтө аласың. Кийин төлөм, админ панель, товар кошуу сыяктуу бөлүктөрдү кеңейтүүгө болот.",
    step1: "1. Товар танда",
    step2: "2. Себетке кош",
    step3: "3. Заказды жөнөт",
    contactsEyebrow: "Байланыш",
    contactsTitle: "Kalam менен байланыш",
    cartTitle: "Себет",
    total: "Жалпы",
    checkout: "WhatsApp аркылуу заказ берүү",
    all: "Баары",
    pens: "Калемдер",
    notebooks: "Дептерлер",
    office: "Кеңсе",
    art: "Чыгармачылык",
    add: "Кошуу",
    itemsFound: "товар табылды",
    emptyCatalog: "Бул издөө боюнча товар табылган жок.",
    emptyCart: "Себет азыр бош.",
    som: "сом",
    whatsappHello: "Саламатсызбы! Kalam магазинден заказ бергим келет:"
  },
  ru: {
    brandLine: "Онлайн-магазин канцтоваров",
    navCatalog: "Каталог",
    navDelivery: "Доставка",
    navContacts: "Контакты",
    eyebrow: "Для школы, офиса и творчества",
    heroTitle: "kalam - выбери канцтовары и оформи заказ",
    heroText: "Тетради, ручки, маркеры, папки и офисные товары. Добавь в корзину и уточни заказ через связь.",
    shopNow: "Смотреть каталог",
    callUs: "Позвонить",
    searchLabel: "Поиск",
    searchPlaceholder: "Например: тетрадь",
    catalogEyebrow: "Каталог",
    catalogTitle: "Популярные канцтовары",
    deliveryTitle: "Доставка и заказ",
    deliveryText: "Пока это демо-магазин: корзина уже работает, а заказ можно отправить через WhatsApp или телефон. Позже можно добавить оплату, админ-панель и управление товарами.",
    step1: "1. Выбери товар",
    step2: "2. Добавь в корзину",
    step3: "3. Отправь заказ",
    contactsEyebrow: "Контакты",
    contactsTitle: "Связаться с Kalam",
    cartTitle: "Корзина",
    total: "Итого",
    checkout: "Заказать через WhatsApp",
    all: "Все",
    pens: "Ручки",
    notebooks: "Тетради",
    office: "Офис",
    art: "Творчество",
    add: "Добавить",
    itemsFound: "товаров найдено",
    emptyCatalog: "По этому запросу товары не найдены.",
    emptyCart: "Корзина пока пустая.",
    som: "сом",
    whatsappHello: "Здравствуйте! Хочу оформить заказ в магазине Kalam:"
  }
};

let lang = localStorage.getItem("kalamLang") || "ky";
if (!translations[lang]) {
  lang = "ky";
  localStorage.setItem("kalamLang", lang);
}
let activeCategory = "all";
let searchTerm = "";
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("kalamCart") || "[]");
  cart = Array.isArray(savedCart) ? savedCart : [];
} catch {
  localStorage.removeItem("kalamCart");
}

const productGrid = document.getElementById("productGrid");
const categoryTabs = document.getElementById("categoryTabs");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const langSwitch = document.getElementById("langSwitch");
const cartOpen = document.getElementById("cartOpen");
const cartClose = document.getElementById("cartClose");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutLink = document.getElementById("checkoutLink");

function t(key) {
  return translations[lang][key];
}

function formatPrice(price) {
  return `${price} ${t("som")}`;
}

function saveCart() {
  localStorage.setItem("kalamCart", JSON.stringify(cart));
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  langSwitch.textContent = lang === "ky" ? "RU" : "KG";
}

function buildCategories() {
  const categories = ["all", "pens", "notebooks", "office", "art"];
  categoryTabs.innerHTML = categories.map((category) => `
    <button type="button" class="${category === activeCategory ? "active" : ""}" data-category="${category}">
      ${t(category)}
    </button>
  `).join("");
}

function getFilteredProducts() {
  const normalized = searchTerm.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const text = `${product.ky.name} ${product.ky.description} ${product.ru.name} ${product.ru.description}`.toLowerCase();
    return matchesCategory && text.includes(normalized);
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  resultCount.textContent = `${filtered.length} ${t("itemsFound")}`;

  if (!filtered.length) {
    productGrid.innerHTML = `<p class="cart-empty">${t("emptyCatalog")}</p>`;
    return;
  }

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product[lang].name}" loading="lazy">
      <div class="product-body">
        <div class="product-top">
          <h3>${product[lang].name}</h3>
          <span class="badge">${product[lang].category}</span>
        </div>
        <p>${product[lang].description}</p>
        <div class="buy-row">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" type="button" data-add="${product.id}">${t("add")}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const current = cart.find((item) => item.id === id);
  if (current) {
    current.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateQty(id, change) {
  cart = cart.map((item) => item.id === id ? { ...item, qty: item.qty + change } : item)
    .filter((item) => item.qty > 0);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (!cart.length) {
    cartItems.innerHTML = `<p class="cart-empty">${t("emptyCart")}</p>`;
    checkoutLink.href = "#";
    return;
  }

  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product[lang].name}">
        <div>
          <h3>${product[lang].name}</h3>
          <p>${formatPrice(product.price)} × ${item.qty}</p>
        </div>
        <div class="qty">
          <button type="button" data-qty="${product.id}" data-change="-1">−</button>
          <strong>${item.qty}</strong>
          <button type="button" data-qty="${product.id}" data-change="1">+</button>
        </div>
      </div>
    `;
  }).join("");

  const orderLines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `${product[lang].name} - ${item.qty} x ${formatPrice(product.price)}`;
  });
  const message = `${t("whatsappHello")}\n${orderLines.join("\n")}\n${t("total")}: ${formatPrice(total)}`;
  checkoutLink.href = `https://wa.me/996550559730?text=${encodeURIComponent(message)}`;
}

function renderAll() {
  applyLanguage();
  buildCategories();
  renderProducts();
  renderCart();
}

langSwitch.addEventListener("click", () => {
  lang = lang === "ky" ? "ru" : "ky";
  localStorage.setItem("kalamLang", lang);
  renderAll();
});

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  buildCategories();
  renderProducts();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(Number(button.dataset.add));
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  updateQty(Number(button.dataset.qty), Number(button.dataset.change));
});

cartOpen.addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

cartClose.addEventListener("click", () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

renderAll();
