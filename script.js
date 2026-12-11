const WHATSAPP_NUMBER = "201030509246";
const CURRENCY = "ج.م";

const PRODUCTS = [
  {
    id: "system",
    name: "النظام الكامل",
    tag: "النظام الكامل",
    price: "",
    featured: true,
    icon: "system",
    desc: "كل مكونات النظام في باقة واحدة: وحدة التحكم، حساس رطوبة التربة، Relay، ولمبة LED، مع التوصيل والبرمجة.",
    specs: [
      "ESP8266 + حساس رطوبة + Relay + LED",
      "توصيل وبرمجة النظام",
      "متابعة وتحكم من تطبيق Blynk"
    ]
  },
  {
    id: "esp8266",
    name: "وحدة تحكم ESP8266",
    tag: "",
    price: "",
    featured: false,
    icon: "chip",
    desc: "وحدة التحكم الرئيسية في النظام: بتستقبل قراءة الحساس، وبتتحكم في الـRelay، ومتصلة بالواي فاي.",
    specs: [
      "وحدة تحكم متصلة بالواي فاي",
      "بتشغّل الطلمبة وتوقفها عن طريق Relay"
    ]
  },
  {
    id: "sensor",
    name: "حساس رطوبة التربة",
    tag: "",
    price: "",
    featured: false,
    icon: "sensor",
    desc: "بيقرا احتياج التربة للمياه، وبيبعت القراءة لوحدة التحكم عشان تاخد قرار الري.",
    specs: [
      "قياس رطوبة التربة",
      "بيتثبت في منطقة الجذور"
    ]
  },
  {
    id: "relay",
    name: "وحدة Relay",
    tag: "",
    price: "",
    featured: false,
    icon: "relay",
    desc: "مفتاح كهربائي بيتحكم في تشغيل وإيقاف الطلمبة، وبيشتغل بأمر من وحدة التحكم.",
    specs: [
      "تشغيل وإيقاف الطلمبة",
      "بيشتغل بأمر من وحدة التحكم"
    ]
  },
  {
    id: "led",
    name: "لمبة LED",
    tag: "",
    price: "",
    featured: false,
    icon: "led",
    desc: "بتوضح حالة التشغيل في النموذج، فتعرفي النظام شغال ولا واقف من غير ما تفتحي التطبيق.",
    specs: [
      "مؤشر حالة التشغيل",
      "جزء من النموذج التجريبي"
    ]
  }
];

/* ----------------------------------------------------------
   3) الأيقونات (SVG)
   ---------------------------------------------------------- */
const ICONS = {
  system:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 2.8 21 7.4 12 12 3 7.4 12 2.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M3 12.2 12 16.8 21 12.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M3 16.8 12 21.4 21 16.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
    "</svg>",
  chip:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="6.5" y="6.5" width="11" height="11" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/>' +
    '<path d="M10 3v3.5M14 3v3.5M10 17.5V21M14 17.5V21M3 10h3.5M3 14h3.5M17.5 10H21M17.5 14H21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    "</svg>",
  sensor:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M9 2.5h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '<rect x="9.6" y="4.6" width="4.8" height="5.4" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/>' +
    '<path d="M12 10v11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M17.5 4.2c0 0-2.4 3-2.4 4.6a2.4 2.4 0 004.8 0c0-1.6-2.4-4.6-2.4-4.6z" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    "</svg>",
  relay:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="2.6" y="6" width="18.8" height="12" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/>' +
    '<path d="M7 12h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '<circle cx="15.4" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/>' +
    "</svg>",
  led:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M9 15.5a6 6 0 118.4 0c-.9.9-1.4 1.7-1.5 3H9.9c-.1-1.3-.6-2.1-1.5-3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M10 21h4.4M12 2.6V1M4.6 6 3.4 5M19.4 6l1.2-1M3 13H1.6M21 13h1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    "</svg>"
};

const CHECK_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const WA_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 2a8 8 0 016.4 12.8l-.4.5.7 2.5-2.6-.7-.5.3A8 8 0 1112 4zm-3.3 4c-.2 0-.5 0-.7.3-.3.3-.9.9-.9 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.7 2.7.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3.2-.4 0-.2 0-.3-.1-.4l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.6z" fill="currentColor"/></svg>';

/* ----------------------------------------------------------
   4) بناء كروت المنتجات
   ---------------------------------------------------------- */
function priceText(price) {
  if (!price) return "السعر عند الطلب";
  return price + ' <span class="price-cur">' + CURRENCY + "</span>";
}

function productCard(p) {
  const specs = p.specs
    .map(function (s) { return "<li>" + CHECK_ICON + "<span>" + s + "</span></li>"; })
    .join("");

  return (
    '<article class="product' + (p.featured ? " product--featured" : "") + '">' +
      '<div class="product-top">' +
        '<div class="product-icon">' + (ICONS[p.icon] || ICONS.chip) + "</div>" +
        '<div class="product-titles">' +
          (p.tag ? '<span class="product-tag">' + p.tag + "</span>" : "") +
          "<h3>" + p.name + "</h3>" +
        "</div>" +
      "</div>" +
      '<p class="product-desc">' + p.desc + "</p>" +
      '<ul class="product-specs">' + specs + "</ul>" +
      '<div class="product-foot">' +
        '<p class="product-price">' + priceText(p.price) + "</p>" +
        '<a class="btn btn--wa btn--block" data-wa-product="' + p.name + '" href="#order">' +
          WA_ICON + "اطلب عبر واتساب" +
        "</a>" +
      "</div>" +
    "</article>"
  );
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(productCard).join("");
}

/* ----------------------------------------------------------
   5) روابط الواتساب
   ---------------------------------------------------------- */
function waDigits() {
  return String(WHATSAPP_NUMBER).replace(/[^\d]/g, "");
}

function waMessage(productName) {
  return "مرحبًا، عايزة أطلب: " + productName + " — من نظام الري الذكي (وادي تيك).";
}

function waLink(productName) {
  const digits = waDigits();
  if (!digits) return "";
  return "https://wa.me/" + digits + "?text=" + encodeURIComponent(waMessage(productName));
}

function waSupportMessage(topic) {
  const clean = String(topic || "").trim();
  const suffix = clean && clean !== "general" ? " — " + clean : "";
  return "مرحبًا، محتاجة دعم فني في نظام الري الذكي (وادي تيك)" + suffix + ".";
}

function applyWhatsAppSupportLinks() {
  const nodes = document.querySelectorAll("[data-wa-support]");

  Array.prototype.forEach.call(nodes, function (node) {
    const topic = node.getAttribute("data-wa-support");
    const digits = waDigits();
    const link = digits
      ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(waSupportMessage(topic))
      : "";

    if (link) {
      node.setAttribute("href", link);
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    } else {
      node.addEventListener("click", function (event) {
        event.preventDefault();
        showToast("رقم واتساب الدعم لسه مش متسجل. اكتبيه في ملف script.js.");
      });
    }
  });
}

function applyWhatsAppLinks() {
  const nodes = document.querySelectorAll("[data-wa-product]");

  Array.prototype.forEach.call(nodes, function (node) {
    const productName = node.getAttribute("data-wa-product");
    const link = waLink(productName);

    if (link) {
      node.setAttribute("href", link);
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    } else {
      node.addEventListener("click", function (event) {
        event.preventDefault();
        showToast("رقم واتساب المتجر لسه مش متسجل. اكتبيه في ملف script.js.");
      });
    }
  });
}

/* ----------------------------------------------------------
   6) التنبيه
   ---------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 4000);
}

/* ----------------------------------------------------------
   7) قائمة الموبايل
   ---------------------------------------------------------- */
function initNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  });

  Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "فتح القائمة");
    });
  });
}

/* ----------------------------------------------------------
   8) تمييز القسم الحالي في القائمة
   ---------------------------------------------------------- */
function initActiveSection() {
  const links = document.querySelectorAll('.nav a[href^="#"]');
  const sections = [];

  Array.prototype.forEach.call(links, function (link) {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) sections.push({ link: link, section: section });
  });

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (item) {
          item.link.classList.toggle("is-active", item.section === entry.target);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach(function (item) { observer.observe(item.section); });
}

/* ----------------------------------------------------------
   9) التشغيل
   ---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  applyWhatsAppLinks();
  applyWhatsAppSupportLinks();
  initNav();
  initActiveSection();
});
