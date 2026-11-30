/* ==========================================================================
   HILL MAX EMPIRE LTD — Central Site Configuration
   Single source of truth for frequently-updated information.
   "BUILDING TO THE TOP."
   ========================================================================== */

window.HME_CONFIG = {
  company: {
    name: "Hill Max Empire Ltd",
    shortName: "Hill Max",
    slogan: "BUILDING TO THE TOP.",
    description:
      "Hill Max Empire Ltd is a diversified Ugandan enterprise committed to delivering reliable financial services, quality construction, innovative design and comprehensive business solutions.",
    country: "Uganda",
  },

  // Telephone numbers (Uganda). intl form for tel: links.
  phones: [
    { display: "0779 121 183", tel: "+256779121183", wa: "+256779121183" },
    { display: "0703 363 037", tel: "+256703363037", wa: "+256703363037" },
  ],
  // Primary WhatsApp number (use the first number that supports WhatsApp).
  whatsapp: "256779121183",

  email: "info@hillmaxempire.com", // placeholder — replace when confirmed

  offices: [
    {
      tag: "Head Office",
      title: "Kyengera Mall, Kyengera",
      address: "Kyengera Mall, Kyengera, Kampala, Uganda",
      mapQuery: "Kyengera Mall, Kyengera, Kampala, Uganda",
    },
    {
      tag: "Western Regional Office",
      title: "Mechanising Street, Mbarara",
      address: "Mechanising Street, Mbarara, Uganda",
      mapQuery: "Mechanising Street, Mbarara, Uganda",
    },
  ],

  // External form submission endpoint.
  // Leave empty ("") to use the WhatsApp / mailto fallback instead.
  // Configure with a real Formspree / Basin / Getform endpoint URL when ready.
  formEndpoint: "",

  // Social links — only set when verified. Empty = link is hidden.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    x: "",
  },

  // Seven service lines (also drives footer + services page data).
  services: [
    {
      num: "01",
      id: "construction",
      title: "Construction Services",
      short: "Residential and commercial construction, building materials, metal fabrication and machinery manufacturing.",
      tags: ["Construction", "Materials supply", "Metal fabrication", "Machinery"],
      icon: "hard-hat",
    },
    {
      num: "02",
      id: "compound-paving",
      title: "Compound Design & Paving",
      short: "Compound planning, interlocking paving, parking yards, landscaping and outdoor improvements.",
      tags: ["Interlocking paving", "Parking yards", "Landscaping"],
      icon: "grid-2x2",
    },
    {
      num: "03",
      id: "interior-design",
      title: "Interior Design",
      short: "Residential and office interiors, space planning, finishing and decoration.",
      tags: ["Residential interiors", "Office interiors", "Space planning"],
      icon: "armchair",
    },
    {
      num: "04",
      id: "general-trading",
      title: "General Trading & Supplies",
      short: "General merchandise, procurement, building materials and business supplies.",
      tags: ["Merchandise", "Building materials", "Procurement"],
      icon: "package",
    },
    {
      num: "05",
      id: "money-lending",
      title: "Financial Services",
      short: "Personal & business financing, small business loans and financing inquiries.",
      tags: ["Personal financing", "Business financing", "Small business loans"],
      icon: "banknote",
    },
    {
      num: "06",
      id: "banking-agency",
      title: "Banking Agency Services",
      short: "Banking agency services, cash deposits, withdrawals and financial transaction support.",
      tags: ["Cash deposits", "Withdrawals", "Transaction support"],
      icon: "landmark",
    },
    {
      num: "07",
      id: "mobile-money",
      title: "Mobile Money Services",
      short: "Money transfers, deposits, withdrawals, airtime and bill payment assistance.",
      tags: ["Transfers", "Deposits & withdrawals", "Airtime & bills"],
      icon: "smartphone",
    },
  ],

  // Local business and service photos shown on the projects page.
  portfolio: [
    { cat: "local-setting", title: "Commercial District, Uganda", image: "assets/img/home.jpg", size: "size-big" },
    { cat: "money-services", title: "Cash Handling", image: "assets/img/images.jpg", size: "" },
    { cat: "mobile-money", title: "Mobile Money Agents", image: "assets/img/momo.jpg", size: "size-tall" },
    { cat: "general-trading", title: "General Trading Shop", image: "assets/img/general.jpg", size: "" },
  ],

  // Project page photo filter categories
  portfolioCats: [
    { id: "all", label: "All Photos" },
    { id: "local-setting", label: "Local Setting" },
    { id: "money-services", label: "Money Services" },
    { id: "mobile-money", label: "Mobile Money" },
    { id: "general-trading", label: "General Trading" },
  ],

  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Contact", href: "contact.html" },
  ],
};

// Helper: build a WhatsApp link with a pre-filled message.
window.hmeWhatsApp = function (message) {
  var msg = encodeURIComponent(message || "Hello Hill Max Empire Ltd, I would like to make an enquiry.");
  return "https://wa.me/" + window.HME_CONFIG.whatsapp + "?text=" + msg;
};

// Helper: resolve an image URL from the images manifest by key + index.
window.hmeImg = function (key, idx) {
  var imgs = (window.HME_IMAGES && window.HME_IMAGES[key]) || [];
  var i = idx || 0;
  return imgs[i] || (imgs[0] || "");
};
