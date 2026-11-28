/**
 * PG SOLUTION - Business Services Website
 * Vanilla JavaScript (Production-Ready)
 * 
 * Central Configuration, Product Detail Page Engine, Shopping Cart,
 * Payment Gateway Redirection, WhatsApp Link Generators, and Form Validation.
 */

// ==========================================================================
// 1. Central Configuration Object (Edit all your details in one place)
// ==========================================================================
const PG_CONFIG = {
  // Brand details
  brandName: "PG SOLUTION",
  tagline: "Start, register and get paid, all in one place",
  
  // Contact numbers and email
  phoneDisplay: "+91 92411 85796",
  phoneTel: "+919241185796",
  whatsappNumber: "919241185796",
  email: "official.pgsolution@gmail.com",
  
  // Office location & operating hours
  officeAddress: "PG SOLUTION, Commercial Business Hub, India (Pan-India Online Consultations)",
  workingHours: "Monday – Saturday: 9:30 AM to 7:30 PM IST",
  
  // Community Links (WhatsApp Channel & YouTube)
  whatsappChannelUrl: "https://whatsapp.com/channel/example-pgsolution",
  youtubeChannelUrl: "https://youtube.com/@example-pgsolution",
  
  // Optional: Add a featured YouTube Video ID (e.g., "dQw4w9WgXcQ") or leave empty ""
  youtubeFeaturedVideoId: "",
  
  // Optional: Add Google Maps embed iframe URL or leave empty ""
  googleMapsEmbedUrl: "",

  // Default Payment Gateway Redirect URL (if a specific product does not define one)
  defaultPaymentGatewayUrl: "https://rzp.io/l/pgsolution-payment"
};

// ==========================================================================
// 2. Shopping Cart State Management
// ==========================================================================
let cart = [];

function loadCart() {
  try {
    const saved = localStorage.getItem("pg_cart");
    if (saved) {
      cart = JSON.parse(saved);
    }
  } catch (err) {
    cart = [];
  }
  updateCartUI();
}

function saveCart() {
  try {
    localStorage.setItem("pg_cart", JSON.stringify(cart));
  } catch (err) {}
  updateCartUI();
}

function addToCart(productId, openDrawer = true) {
  const catalog = window.PRODUCTS_DATA || {};
  const product = catalog[productId];
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === productId);
  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      priceDisplay: product.priceDisplay,
      originalPrice: product.originalPrice,
      paymentGatewayUrl: product.paymentGatewayUrl || PG_CONFIG.defaultPaymentGatewayUrl,
      qty: 1
    });
  }

  saveCart();
  showCartToast(product.title);

  if (openDrawer) {
    openCartDrawer();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function getCartTotals() {
  let subtotal = 0;
  let originalTotal = 0;
  cart.forEach(item => {
    subtotal += (item.price * item.qty);
    originalTotal += ((item.originalPrice || item.price) * item.qty);
  });
  const savings = originalTotal - subtotal;
  return { subtotal, originalTotal, savings };
}

function updateCartUI() {
  const badgeEls = document.querySelectorAll(".cart-badge");
  const countPill = document.getElementById("cart-items-count");
  const emptyState = document.getElementById("cart-empty-state");
  const cartList = document.getElementById("cart-items-list");
  const cartFooter = document.getElementById("cart-drawer-footer");
  const totalDisplay = document.getElementById("cart-total-display");
  const subtotalDisplay = document.getElementById("cart-subtotal-display");
  const savingsDisplay = document.getElementById("cart-savings-display");
  const waOrderLink = document.getElementById("cart-wa-order-link");

  const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Update Cart Badges
  badgeEls.forEach(badge => {
    badge.textContent = totalItemsCount;
    if (totalItemsCount > 0) {
      badge.style.display = "inline-block";
    } else {
      badge.style.display = "none";
    }
  });

  if (countPill) {
    countPill.textContent = totalItemsCount === 1 ? "1 item" : `${totalItemsCount} items`;
  }

  if (!cartList) return;

  // Render Items List or Empty State
  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "flex";
    cartList.innerHTML = "";
    if (cartFooter) cartFooter.style.display = "none";
  } else {
    if (emptyState) emptyState.style.display = "none";
    if (cartFooter) cartFooter.style.display = "block";

    cartList.innerHTML = "";
    cart.forEach(item => {
      const card = document.createElement("div");
      card.className = "cart-item-card";
      card.innerHTML = `
        <div class="cart-item-details">
          <span class="cart-item-category">${item.category || "Service"}</span>
          <h4 class="cart-item-title">${item.title}</h4>
          <div class="cart-item-pricing">
            <span class="cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</span>
            ${item.originalPrice ? `<span class="cart-item-original">₹${(item.originalPrice * item.qty).toLocaleString("en-IN")}</span>` : ""}
            ${item.qty > 1 ? `<span class="cart-item-qty">Qty: ${item.qty}</span>` : ""}
          </div>
        </div>
        <button type="button" class="cart-item-remove" data-id="${item.id}" aria-label="Remove ${item.title}">
          &times;
        </button>
      `;

      card.querySelector(".cart-item-remove").addEventListener("click", () => {
        removeFromCart(item.id);
      });

      cartList.appendChild(card);
    });

    const { subtotal, savings } = getCartTotals();
    if (totalDisplay) totalDisplay.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    if (subtotalDisplay) subtotalDisplay.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    if (savingsDisplay) savingsDisplay.textContent = `-₹${Math.max(0, savings).toLocaleString("en-IN")}`;

    // Update WhatsApp fallback order link
    if (waOrderLink) {
      const itemsText = cart.map(i => `${i.title} (₹${i.price})`).join(", ");
      const waMsg = `Hello PG SOLUTION, I want to confirm order for: ${itemsText}. Total: ₹${subtotal.toLocaleString("en-IN")}. Please share payment details.`;
      waOrderLink.href = `https://wa.me/${PG_CONFIG.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
    }
  }
}

// ==========================================================================
// 3. Cart Drawer & Toast Notifications
// ==========================================================================
function openCartDrawer() {
  const drawerBackdrop = document.getElementById("cart-drawer-backdrop");
  if (drawerBackdrop) {
    drawerBackdrop.classList.add("is-open");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeCartDrawer() {
  const drawerBackdrop = document.getElementById("cart-drawer-backdrop");
  if (drawerBackdrop) {
    drawerBackdrop.classList.remove("is-open");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

function showCartToast(productTitle) {
  let toast = document.getElementById("cart-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cart-toast";
    toast.className = "cart-toast";
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span>✓ Added <strong>${productTitle}</strong> to cart</span>
    <button type="button" class="btn btn-sm toast-view-cart" id="toast-view-cart-btn">View Cart</button>
  `;

  toast.classList.add("is-active");

  const viewBtn = document.getElementById("toast-view-cart-btn");
  if (viewBtn) {
    viewBtn.addEventListener("click", () => {
      toast.classList.remove("is-active");
      openCartDrawer();
    });
  }

  setTimeout(() => {
    toast.classList.remove("is-active");
  }, 3500);
}

// ==========================================================================
// 4. Payment Gateway Redirection Engine
// ==========================================================================
function redirectToPaymentGateway(productId = null) {
  const catalog = window.PRODUCTS_DATA || {};
  let targetUrl = PG_CONFIG.defaultPaymentGatewayUrl;
  let orderInfo = "";

  if (productId && catalog[productId]) {
    targetUrl = catalog[productId].paymentGatewayUrl || PG_CONFIG.defaultPaymentGatewayUrl;
    orderInfo = `${catalog[productId].title} (₹${catalog[productId].price})`;
  } else if (cart.length > 0) {
    // If multiple items, use the first item's gateway link or the default gateway
    targetUrl = cart[0].paymentGatewayUrl || PG_CONFIG.defaultPaymentGatewayUrl;
    orderInfo = cart.map(i => `${i.title} (x${i.qty})`).join(", ");
  }

  // Read customer phone if provided
  const phoneInput = document.getElementById("cart-customer-phone") || document.getElementById("checkout-user-phone");
  const customerPhone = phoneInput ? phoneInput.value.trim() : "";

  // Append query tracking parameters if standard web URL
  try {
    const urlObj = new URL(targetUrl);
    if (customerPhone) urlObj.searchParams.set("phone", customerPhone);
    if (orderInfo) urlObj.searchParams.set("notes", encodeURIComponent(orderInfo));
    targetUrl = urlObj.toString();
  } catch (e) {
    // URL was relative or simple string
  }

  // Redirect to the payment gateway
  window.location.href = targetUrl;
}

// ==========================================================================
// 5. Dedicated Product Details Page Engine (product.html)
// ==========================================================================
function initProductPage() {
  if (!document.body.classList.contains("page-product")) return;

  const catalog = window.PRODUCTS_DATA || {};
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "payment-gateway";
  const product = catalog[productId] || catalog["payment-gateway"];

  if (!product) return;

  // 1. Meta & Breadcrumb
  document.title = `${product.title} – ${PG_CONFIG.brandName}`;
  const metaTitle = document.getElementById("meta-title");
  const metaDesc = document.getElementById("meta-desc");
  if (metaTitle) metaTitle.setAttribute("content", `${product.title} – ${PG_CONFIG.brandName}`);
  if (metaDesc) metaDesc.setAttribute("content", product.shortDesc);

  const breadcrumbEl = document.getElementById("breadcrumb-product-name");
  if (breadcrumbEl) breadcrumbEl.textContent = product.title;

  // 2. Header & Main Product Details
  const badgeEl = document.getElementById("product-badge");
  const categoryEl = document.getElementById("product-category");
  const titleEl = document.getElementById("product-title");
  const leadDescEl = document.getElementById("product-lead-desc");
  const fullDescEl = document.getElementById("product-full-desc");
  const ratingEl = document.getElementById("product-rating");
  const reviewsCountEl = document.getElementById("product-reviews-count");

  if (badgeEl) badgeEl.textContent = product.badge;
  if (categoryEl) categoryEl.textContent = product.category;
  if (titleEl) titleEl.textContent = product.title;
  if (leadDescEl) leadDescEl.textContent = product.shortDesc;
  if (fullDescEl) fullDescEl.innerHTML = `<p>${product.fullDesc}</p>`;
  if (ratingEl) ratingEl.textContent = `${product.rating} / 5.0`;
  if (reviewsCountEl) reviewsCountEl.textContent = `(${product.reviewsCount})`;

  // 3. Active Offers & Bonuses List
  const offersListEl = document.getElementById("product-offers-list");
  if (offersListEl && product.offers) {
    offersListEl.innerHTML = "";
    product.offers.forEach(offer => {
      const li = document.createElement("li");
      li.textContent = offer;
      offersListEl.appendChild(li);
    });
  }

  // 4. Deliverables & Features
  const featuresListEl = document.getElementById("product-features-list");
  if (featuresListEl && product.features) {
    featuresListEl.innerHTML = "";
    product.features.forEach(feat => {
      const li = document.createElement("li");
      li.textContent = feat;
      featuresListEl.appendChild(li);
    });
  }

  // 5. Documents Required Checklist
  const docsListEl = document.getElementById("product-docs-list");
  if (docsListEl && product.docs) {
    docsListEl.innerHTML = "";
    product.docs.forEach(docItem => {
      const li = document.createElement("li");
      li.textContent = docItem;
      docsListEl.appendChild(li);
    });
  }

  // 6. Delivery Process & Timelines & Guaranteed Delivery Time
  const timelineEl = document.getElementById("product-timeline");
  if (timelineEl) timelineEl.textContent = product.deliveryTime || product.timeline;

  const deliveryTimeHeadline = document.getElementById("product-delivery-time");
  if (deliveryTimeHeadline) {
    deliveryTimeHeadline.textContent = product.deliveryTime || product.timeline || "24 to 72 Working Hours";
  }

  const processStepsEl = document.getElementById("product-process-steps");
  if (processStepsEl && product.process) {
    processStepsEl.innerHTML = "";
    product.process.forEach(stepItem => {
      const div = document.createElement("div");
      div.className = "process-step-item";
      div.innerHTML = `
        <div class="process-step-num">${stepItem.step}</div>
        <div class="process-step-body">
          <h4>${stepItem.title}</h4>
          <p>${stepItem.desc}</p>
        </div>
      `;
      processStepsEl.appendChild(div);
    });
  }

  // 6.5. Service Specific Terms & Conditions List
  const termsListEl = document.getElementById("product-terms-list");
  if (termsListEl && product.terms) {
    termsListEl.innerHTML = "";
    product.terms.forEach(termText => {
      const li = document.createElement("li");
      li.textContent = termText;
      termsListEl.appendChild(li);
    });
  }

  // 7. Product Specific FAQs
  const faqAccordionEl = document.getElementById("product-faq-accordion");
  if (faqAccordionEl && product.faqs) {
    faqAccordionEl.innerHTML = "";
    product.faqs.forEach((faqItem, idx) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "accordion-item";
      itemDiv.innerHTML = `
        <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="prod-faq-${idx}">
          <span class="accordion-question">${faqItem.q}</span>
          <span class="accordion-icon" aria-hidden="true">+</span>
        </button>
        <div class="accordion-collapse" id="prod-faq-${idx}" hidden>
          <div class="accordion-body">${faqItem.a}</div>
        </div>
      `;

      itemDiv.querySelector(".accordion-trigger").addEventListener("click", function() {
        const isExp = this.getAttribute("aria-expanded") === "true";
        const collapse = itemDiv.querySelector(".accordion-collapse");
        this.setAttribute("aria-expanded", !isExp);
        collapse.hidden = isExp;
        itemDiv.classList.toggle("is-open", !isExp);
      });

      faqAccordionEl.appendChild(itemDiv);
    });
  }

  // 8. Sticky Pricing Card
  const offerTagEl = document.getElementById("product-offer-tag");
  const priceEl = document.getElementById("product-price");
  const originalPriceEl = document.getElementById("product-original-price");
  const discountEl = document.getElementById("product-discount");
  const mobileBarPriceVal = document.getElementById("mobile-bar-price-val");

  if (offerTagEl) offerTagEl.textContent = product.offerTag || "⚡ Limited Period Discount Offer";
  if (priceEl) priceEl.textContent = product.priceDisplay;
  if (originalPriceEl) originalPriceEl.textContent = product.originalPriceDisplay;
  if (discountEl) discountEl.textContent = product.discountPercent;
  if (mobileBarPriceVal) mobileBarPriceVal.textContent = product.priceDisplay;

  // 9. Buttons Setup on Product Page
  const addCartBtn = document.getElementById("btn-page-add-to-cart");
  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      addToCart(product.id, true);
    });
  }

  const buyNowBtn = document.getElementById("btn-page-buy-now");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      redirectToPaymentGateway(product.id);
    });
  }

  const mobileCheckoutBtn = document.getElementById("btn-mobile-checkout");
  if (mobileCheckoutBtn) {
    mobileCheckoutBtn.addEventListener("click", () => {
      redirectToPaymentGateway(product.id);
    });
  }

  const waConsultBtn = document.getElementById("btn-page-whatsapp-chat");
  if (waConsultBtn) {
    const waText = encodeURIComponent(`Hello PG SOLUTION, I have questions about ${product.title} before ordering.`);
    waConsultBtn.href = `https://wa.me/${PG_CONFIG.whatsappNumber}?text=${waText}`;
  }

  // 10. Render Tailored Recommendation Services
  const recGrid = document.getElementById("recommended-services-grid") || document.getElementById("related-services-grid");
  if (recGrid) {
    recGrid.innerHTML = "";
    const recIds = (product.recommendedServices && product.recommendedServices.length > 0) 
      ? product.recommendedServices 
      : Object.keys(catalog).filter(k => k !== product.id).slice(0, 3);

    recIds.forEach(k => {
      const relProd = catalog[k];
      if (!relProd) return;

      const card = document.createElement("article");
      card.className = "service-card";
      card.innerHTML = `
        <div class="service-card-top">
          <span class="price-badge">${relProd.priceDisplay}</span>
        </div>
        <h3 class="service-title">${relProd.title}</h3>
        <p class="service-desc">${relProd.shortDesc}</p>
        <div class="service-meta" style="margin-bottom: 14px;">
          <div class="meta-item">
            <span class="meta-label">Delivery:</span>
            <span class="meta-value">${relProd.deliveryTime || relProd.timeline}</span>
          </div>
        </div>
        <div class="service-actions">
          <a href="product.html?id=${relProd.id}" class="btn btn-outline-primary btn-sm btn-view-product">View Details &rarr;</a>
          <button type="button" class="btn btn-pay-now btn-sm btn-direct-pay" data-service="${relProd.id}" aria-label="Pay online for ${relProd.title}">
            <svg class="icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span>Pay Online</span>
          </button>
        </div>
      `;

      card.querySelector(".btn-direct-pay").addEventListener("click", () => {
        redirectToPaymentGateway(relProd.id);
      });

      recGrid.appendChild(card);
    });
  }
}

// ==========================================================================
// 6. Application Initialization
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initCentralConfig();
  initStickyHeader();
  initMobileDrawer();
  initPartnerMarquee();
  initVideoApprovals();
  initT0Reviews();
  initUnfilteredConversations();
  initSiteTerms();
  initDirectPayButtons();
  initServiceModals();
  initFaqAccordion();
  initEnquiryForm();
  initSmoothScroll();
  initCartListeners();
  initProductPage();
  loadCart();
});

// ==========================================================================
// 15. Constantly Moving Certified Partner Payment Gateways (Infinite Marquee)
// ==========================================================================
function initPartnerMarquee() {
  const track = document.getElementById("partner-marquee-track");
  if (!track) return;

  const gateways = window.PARTNER_GATEWAYS || [
    { id: "razorpay", name: "Razorpay", badge: "Official Certified Partner", color: "#0C2340", accent: "#3395FF" },
    { id: "payu", name: "PayU", badge: "Preferred Channel Partner", color: "#002B49", accent: "#A6C307" },
    { id: "cashfree", name: "Cashfree Payments", badge: "Verified Onboarding Partner", color: "#1D0C44", accent: "#7D3CFF" },
    { id: "phonepe", name: "PhonePe Payment Gateway", badge: "Enterprise Channel Partner", color: "#5F259F", accent: "#6739B7" },
    { id: "easebuzz", name: "Easebuzz", badge: "Authorised Solution Partner", color: "#102A43", accent: "#00B4D8" },
    { id: "paytm", name: "Paytm for Business", badge: "Channel Partner", color: "#002E6E", accent: "#00BAF2" },
    { id: "bharatpe", name: "BharatPe", badge: "Merchant Partner", color: "#0D1B2A", accent: "#00A896" },
    { id: "instamojo", name: "Instamojo", badge: "Direct Onboarding Partner", color: "#13293D", accent: "#2A9D8F" }
  ];

  const buildCard = (item) => {
    const initials = item.name.split(" ").map(w => w[0]).slice(0, 2).join("");
    return `
      <div class="partner-card">
        <div class="partner-logo-mark" style="background: linear-gradient(135deg, ${item.color} 0%, ${item.accent} 100%);">
          ${initials}
        </div>
        <div class="partner-info">
          <span class="partner-name">${item.name}</span>
          <span class="partner-badge-text">
            <svg viewBox="0 0 20 20" width="12" height="12" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            ${item.badge}
          </span>
        </div>
      </div>
    `;
  };

  const cardsHtml = gateways.map(buildCard).join("");
  track.innerHTML = cardsHtml + cardsHtml;
}

// Helper to extract embeddable YouTube URL
function extractYouTubeEmbedUrl(input) {
  if (!input) return "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ";
  if (input.includes("embed/")) return input;
  const match = input.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  if (match && match[1]) {
    return `https://www.youtube-nocookie.com/embed/${match[1]}`;
  }
  if (input.length === 11) {
    return `https://www.youtube-nocookie.com/embed/${input}`;
  }
  return "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ";
}

// ==========================================================================
// 16. Client Video Approvals (YouTube Embeds)
// ==========================================================================
function initVideoApprovals() {
  const grid = document.getElementById("video-approvals-grid");
  if (!grid) return;

  const list = window.VIDEO_APPROVALS || [];
  grid.innerHTML = "";

  list.forEach(item => {
    const embedUrl = extractYouTubeEmbedUrl(item.youtubeId);
    const card = document.createElement("article");
    card.className = "video-card";
    card.innerHTML = `
      <div class="video-embed-wrapper">
        <iframe src="${embedUrl}" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="video-meta-body">
        <span class="video-result-badge">${item.resultBadge || "✓ Approved"}</span>
        <h3 class="video-card-title">${item.title}</h3>
        <p class="video-merchant-line">${item.merchant} • <span style="color: var(--color-primary); font-weight: 600;">${item.gateway}</span></p>
        <p class="video-card-note">${item.note}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==========================================================================
// 17. Instant + T+0 Settlements Reviews (YouTube Embeds)
// ==========================================================================
function initT0Reviews() {
  const grid = document.getElementById("t0-reviews-grid");
  if (!grid) return;

  const list = window.T0_SETTLEMENT_REVIEWS || [];
  grid.innerHTML = "";

  list.forEach(item => {
    const embedUrl = extractYouTubeEmbedUrl(item.youtubeId);
    const card = document.createElement("article");
    card.className = "video-card";
    card.innerHTML = `
      <div class="video-embed-wrapper">
        <iframe src="${embedUrl}" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="video-meta-body">
        <span class="video-result-badge" style="background-color: #FEF3C7; color: #92400E;">${item.resultBadge || "⚡ Instant Payout"}</span>
        <h3 class="video-card-title">${item.title}</h3>
        <p class="video-merchant-line">${item.merchant} • <span style="color: #0E6B34; font-weight: 700;">${item.settlementSpeed}</span></p>
        <p class="video-card-note"><em>"${item.quote}"</em></p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==========================================================================
// 18. Unfiltered Client Conversations (Proofs & Lightbox Modal)
// ==========================================================================
function initUnfilteredConversations() {
  const grid = document.getElementById("conversations-grid");
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close-btn");

  if (!grid) return;

  const list = window.UNFILTERED_CONVERSATIONS || [];
  grid.innerHTML = "";

  list.forEach(item => {
    const card = document.createElement("article");
    card.className = "conversation-card";
    card.innerHTML = `
      <div class="conversation-img-frame" role="button" tabindex="0" aria-label="View screenshot proof for ${item.clientName}">
        <img src="${item.image}" alt="Chat conversation screenshot with ${item.clientName}" loading="lazy">
        <span class="zoom-overlay-hint">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
          Zoom Proof
        </span>
      </div>
      <div class="conversation-card-body">
        <span class="conversation-tag">${item.tag}</span>
        <h4 class="conversation-client-name">${item.clientName}</h4>
        <span class="conversation-meta-line">${item.city} • ${item.date}</span>
        <p class="conversation-snippet">"${item.snippet}"</p>
      </div>
    `;

    const openLightbox = () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = item.image;
      if (lightboxCaption) {
        lightboxCaption.textContent = `${item.clientName} (${item.city}) • ${item.topic}`;
      }
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    const frame = card.querySelector(".conversation-img-frame");
    frame.addEventListener("click", openLightbox);
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });

    grid.appendChild(card);
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

// ==========================================================================
// 19. Site Terms & Conditions Section (on index.html)
// ==========================================================================
function initSiteTerms() {
  const grid = document.getElementById("site-terms-grid");
  if (!grid) return;

  const terms = window.SITE_TERMS_CONDITIONS || [];
  grid.innerHTML = "";

  terms.forEach(term => {
    const card = document.createElement("div");
    card.className = "term-card";
    card.innerHTML = `
      <h3 class="term-card-title">${term.title}</h3>
      <p class="term-card-desc">${term.desc}</p>
    `;
    grid.appendChild(card);
  });
}

// ==========================================================================
// 20. Direct Payment Buttons Wire-up
// ==========================================================================
function initDirectPayButtons() {
  document.querySelectorAll(".btn-direct-pay").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const serviceId = this.getAttribute("data-service");
      if (serviceId) {
        redirectToPaymentGateway(serviceId);
      }
    });
  });
}

// ==========================================================================
// 7. Cart & Payment Gateway Event Listeners
// ==========================================================================
function initCartListeners() {
  // Bind all "Add to Cart" buttons on cards
  document.querySelectorAll(".btn-add-to-cart").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const serviceId = this.getAttribute("data-service");
      if (serviceId) {
        addToCart(serviceId, true);
      }
    });
  });

  // Header Cart Toggle
  const headerCartBtn = document.getElementById("header-cart-btn");
  if (headerCartBtn) {
    headerCartBtn.addEventListener("click", () => {
      openCartDrawer();
    });
  }

  // Cart Drawer Close
  const closeBtn = document.getElementById("cart-drawer-close");
  if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);

  const backdrop = document.getElementById("cart-drawer-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCartDrawer();
    });
  }

  // Browse Services button in empty cart
  const browseBtn = document.getElementById("btn-browse-services");
  if (browseBtn) {
    browseBtn.addEventListener("click", () => {
      closeCartDrawer();
    });
  }

  // Proceed to Payment Gateway Button
  const proceedBtn = document.getElementById("btn-proceed-payment");
  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      redirectToPaymentGateway();
    });
  }

  // Escape key closes cart drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCartDrawer();
    }
  });
}

// ==========================================================================
// 8. Populate Central Config in UI
// ==========================================================================
function initCentralConfig() {
  const officeEl = document.getElementById("config-office-address");
  if (officeEl) {
    officeEl.innerHTML = `${PG_CONFIG.officeAddress}`;
  }

  const hoursEl = document.getElementById("config-working-hours");
  if (hoursEl) {
    hoursEl.textContent = PG_CONFIG.workingHours;
  }

  const waChannelBtn = document.getElementById("btn-whatsapp-channel");
  if (waChannelBtn && PG_CONFIG.whatsappChannelUrl) {
    waChannelBtn.href = PG_CONFIG.whatsappChannelUrl;
  }

  const ytChannelBtn = document.getElementById("btn-youtube-channel");
  if (ytChannelBtn && PG_CONFIG.youtubeChannelUrl) {
    ytChannelBtn.href = PG_CONFIG.youtubeChannelUrl;
  }

  if (PG_CONFIG.youtubeFeaturedVideoId) {
    const videoContainer = document.getElementById("video-container");
    const videoIframe = document.getElementById("featured-youtube-iframe");
    if (videoContainer && videoIframe) {
      videoIframe.src = `https://www.youtube-nocookie.com/embed/${PG_CONFIG.youtubeFeaturedVideoId}`;
      videoContainer.style.display = "block";
    }
  }

  if (PG_CONFIG.googleMapsEmbedUrl) {
    const mapWrapper = document.getElementById("map-wrapper");
    if (mapWrapper) {
      mapWrapper.innerHTML = `
        <iframe src="${PG_CONFIG.googleMapsEmbedUrl}" 
          width="100%" height="220" style="border:0;" 
          allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" 
          title="PG SOLUTION Office Location">
        </iframe>
      `;
    }
  }
}

// ==========================================================================
// 9. Sticky Header Scroll Effect
// ==========================================================================
function initStickyHeader() {
  const header = document.getElementById("header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

// ==========================================================================
// 10. Mobile Drawer Navigation
// ==========================================================================
function initMobileDrawer() {
  const toggleBtn = document.getElementById("mobile-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const closeBtn = document.getElementById("drawer-close");
  const overlay = document.getElementById("drawer-overlay");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });
}

// ==========================================================================
// 11. Service Detail Modal (Preserved as fallback if modal trigger is used)
// ==========================================================================
function initServiceModals() {
  const modalBackdrop = document.getElementById("service-modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");
  const openButtons = document.querySelectorAll(".btn-open-modal");

  if (!modalBackdrop) return;

  const catalog = window.PRODUCTS_DATA || {};
  const titleEl = document.getElementById("modal-service-title");
  const badgeEl = document.getElementById("modal-service-badge");
  const subtitleEl = document.getElementById("modal-service-subtitle");
  const audienceEl = document.getElementById("modal-service-audience");
  const timelineEl = document.getElementById("modal-service-timeline");
  const priceEl = document.getElementById("modal-service-price");
  const docsListEl = document.getElementById("modal-service-docs");
  const processEl = document.getElementById("modal-service-process");
  const whatsappCtaEl = document.getElementById("modal-whatsapp-btn");

  const openModal = (serviceId) => {
    const data = catalog[serviceId];
    if (!data) return;

    if (titleEl) titleEl.textContent = data.title;
    if (badgeEl) badgeEl.textContent = data.badge;
    if (subtitleEl) subtitleEl.textContent = data.shortDesc;
    if (audienceEl) audienceEl.textContent = data.audience;
    if (timelineEl) timelineEl.textContent = data.timeline;
    if (priceEl) priceEl.textContent = data.priceDisplay;
    if (processEl) processEl.textContent = data.fullDesc;

    if (docsListEl && data.docs) {
      docsListEl.innerHTML = "";
      data.docs.forEach(docText => {
        const li = document.createElement("li");
        li.textContent = docText;
        docsListEl.appendChild(li);
      });
    }

    if (whatsappCtaEl) {
      const msg = `Hello PG SOLUTION, I need help with ${data.title}.`;
      whatsappCtaEl.href = `https://wa.me/${PG_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    }

    modalBackdrop.classList.add("is-active");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("is-active");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const serviceId = btn.getAttribute("data-service");
      if (serviceId) openModal(serviceId);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-active")) {
      closeModal();
    }
  });
}

// ==========================================================================
// 12. FAQ Accordion
// ==========================================================================
function initFaqAccordion() {
  const triggers = document.querySelectorAll("#faq-accordion .accordion-trigger");

  triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const collapse = item.querySelector(".accordion-collapse");
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      document.querySelectorAll("#faq-accordion .accordion-item").forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("is-open");
          const otherTrigger = otherItem.querySelector(".accordion-trigger");
          const otherCollapse = otherItem.querySelector(".accordion-collapse");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          if (otherCollapse) otherCollapse.hidden = true;
        }
      });

      if (isExpanded) {
        trigger.setAttribute("aria-expanded", "false");
        collapse.hidden = true;
        item.classList.remove("is-open");
      } else {
        trigger.setAttribute("aria-expanded", "true");
        collapse.hidden = false;
        item.classList.add("is-open");
      }
    });
  });
}

// ==========================================================================
// 13. Enquiry Form Validation & WhatsApp Submission
// ==========================================================================
function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const nameInput = document.getElementById("form-name");
  const phoneInput = document.getElementById("form-phone");
  const emailInput = document.getElementById("form-email");
  const serviceSelect = document.getElementById("form-service");
  const messageInput = document.getElementById("form-message");
  const successBanner = document.getElementById("form-success-banner");

  const feedbackName = document.getElementById("feedback-name");
  const feedbackPhone = document.getElementById("feedback-phone");
  const feedbackEmail = document.getElementById("feedback-email");
  const feedbackService = document.getElementById("feedback-service");

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    const nameVal = nameInput ? nameInput.value.trim() : "";
    if (!nameVal || nameVal.length < 2) {
      if (nameInput) nameInput.classList.add("is-invalid");
      if (feedbackName) feedbackName.style.display = "block";
      isValid = false;
    } else {
      if (nameInput) nameInput.classList.remove("is-invalid");
      if (feedbackName) feedbackName.style.display = "none";
    }

    const phoneVal = phoneInput ? phoneInput.value.trim() : "";
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(phoneVal)) {
      if (phoneInput) phoneInput.classList.add("is-invalid");
      if (feedbackPhone) feedbackPhone.classList.add("is-visible");
      isValid = false;
    } else {
      if (phoneInput) phoneInput.classList.remove("is-invalid");
      if (feedbackPhone) feedbackPhone.classList.remove("is-visible");
    }

    const emailVal = emailInput ? emailInput.value.trim() : "";
    if (emailVal) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        if (emailInput) emailInput.classList.add("is-invalid");
        if (feedbackEmail) feedbackEmail.style.display = "block";
        isValid = false;
      } else {
        if (emailInput) emailInput.classList.remove("is-invalid");
        if (feedbackEmail) feedbackEmail.style.display = "none";
      }
    } else {
      if (emailInput) emailInput.classList.remove("is-invalid");
      if (feedbackEmail) feedbackEmail.style.display = "none";
    }

    const serviceVal = serviceSelect ? serviceSelect.value : "";
    if (!serviceVal) {
      if (serviceSelect) serviceSelect.classList.add("is-invalid");
      if (feedbackService) feedbackService.style.display = "block";
      isValid = false;
    } else {
      if (serviceSelect) serviceSelect.classList.remove("is-invalid");
      if (feedbackService) feedbackService.style.display = "none";
    }

    if (isValid) {
      const msgVal = messageInput ? messageInput.value.trim() : "None";

      let waMessage = `*NEW WEBSITE ENQUIRY - ${PG_CONFIG.brandName}*\n\n`;
      waMessage += `👤 *Name:* ${nameVal}\n`;
      waMessage += `📱 *Phone:* +91 ${phoneVal}\n`;
      if (emailVal) waMessage += `✉️ *Email:* ${emailVal}\n`;
      waMessage += `💼 *Service Needed:* ${serviceVal}\n`;
      if (msgVal && msgVal !== "None") waMessage += `📝 *Requirement:* ${msgVal}\n`;
      waMessage += `\n_Sent via PG SOLUTION Website_`;

      const encodedMessage = encodeURIComponent(waMessage);
      const waUrl = `https://wa.me/${PG_CONFIG.whatsappNumber}?text=${encodedMessage}`;

      if (successBanner) successBanner.style.display = "block";

      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }, 300);
    }
  });
}

// ==========================================================================
// 14. Smooth Scrolling Helpers for Anchor Links
// ==========================================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId.length <= 1) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
}
