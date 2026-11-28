/**
 * PG SOLUTION - Centralized Products & Business Data
 * 
 * Includes:
 * 1. Partner Gateways (Moving Logo Marquee)
 * 2. Client Video Approvals (YouTube embeds)
 * 3. Instant + T+0 Settlements Reviews (YouTube embeds)
 * 4. Unfiltered Client Conversations (Image gallery)
 * 5. All 8 Services with Pricing, Terms & Conditions, Delivery Time & Recommendations
 * 6. Admin Portal live-sync via localStorage
 */

// ==========================================================================
// 1. Certified Partner Payment Gateways
// ==========================================================================
const DEFAULT_PARTNER_GATEWAYS = [
  { id: "razorpay", name: "Razorpay", badge: "Official Certified Partner", color: "#0C2340", accent: "#3395FF" },
  { id: "payu", name: "PayU", badge: "Preferred Channel Partner", color: "#002B49", accent: "#A6C307" },
  { id: "cashfree", name: "Cashfree Payments", badge: "Verified Onboarding Partner", color: "#1D0C44", accent: "#7D3CFF" },
  { id: "phonepe", name: "PhonePe Payment Gateway", badge: "Enterprise Channel Partner", color: "#5F259F", accent: "#6739B7" },
  { id: "easebuzz", name: "Easebuzz", badge: "Authorised Solution Partner", color: "#102A43", accent: "#00B4D8" },
  { id: "paytm", name: "Paytm for Business", badge: "Channel Partner", color: "#002E6E", accent: "#00BAF2" },
  { id: "bharatpe", name: "BharatPe", badge: "Merchant Partner", color: "#0D1B2A", accent: "#00A896" },
  { id: "instamojo", name: "Instamojo", badge: "Direct Onboarding Partner", color: "#13293D", accent: "#2A9D8F" }
];

// ==========================================================================
// 2. Client Video Approvals (YouTube Embeds)
// ==========================================================================
const DEFAULT_VIDEO_APPROVALS = [
  {
    id: "video-approval-1",
    title: "E-Commerce Payment Gateway KYC Approval in 24 Hours",
    merchant: "Vikram Singhania • Apparel Store, Surat",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    gateway: "Razorpay & PhonePe",
    resultBadge: "✓ Approved in 24 Hours",
    note: "Merchant KYC was getting rejected 3 times due to business category mismatch. PG SOLUTION re-drafted policy pages and got instant live approval."
  },
  {
    id: "video-approval-2",
    title: "D2C Brand Onboarding & Payment Gateway KYC Verification",
    merchant: "Ananya Deshmukh • Beauty Cosmetics, Pune",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    gateway: "Cashfree & PayU",
    resultBadge: "✓ 100% Paperless KYC",
    note: "Smooth current account linking and international multi-currency card activation verified."
  },
  {
    id: "video-approval-3",
    title: "Freelance Agency Gateway Approval without Company Registration",
    merchant: "Rahul Sharma • Digital Agency, Delhi NCR",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    gateway: "Easebuzz & Paytm",
    resultBadge: "✓ Proprietorship Active",
    note: "Approved using Udyam and Sole Proprietorship bank account in less than 48 hours."
  }
];

// ==========================================================================
// 3. Instant + T+0 Settlements Reviews (YouTube Embeds)
// ==========================================================================
const DEFAULT_T0_REVIEWS = [
  {
    id: "t0-review-1",
    title: "How I Activated T+0 Same-Day Settlements with PG SOLUTION",
    merchant: "Manish Agarwal • Electronics Wholesale, Ahmedabad",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    settlementSpeed: "T+0 Same Day Payout",
    resultBadge: "⚡ Funds credited every 3 hours",
    quote: "Cash flow was our biggest pain with T+2 settlements. PG SOLUTION enabled T+0 instant payout, and our supplier payments became 10x smoother."
  },
  {
    id: "t0-review-2",
    title: "Instant Settlement Review: Weekend & Holiday Payouts Live",
    merchant: "Sneha Patel • Fashion Retailer, Bengaluru",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    settlementSpeed: "Instant 15-Minute Settlement",
    resultBadge: "⚡ 24x7 365 Days Live",
    quote: "Even on Sundays and bank holidays, UPI funds get settled directly into our HDFC current account automatically."
  },
  {
    id: "t0-review-3",
    title: "T+0 Settlement Onboarding for High-Volume Online Orders",
    merchant: "Gaurav Malhotra • Quick Commerce, Jaipur",
    youtubeId: "dQw4w9WgXcQ", // Replace with your YouTube Video ID
    settlementSpeed: "T+0 High Volume",
    resultBadge: "⚡ Zero Rolling Reserve",
    quote: "Got premium channel partner terms with lowest gateway MDR charges and T+0 funds clearance."
  }
];

// ==========================================================================
// 4. Unfiltered Client Conversations (Screenshots & Chat Proofs)
// ==========================================================================
const DEFAULT_UNFILTERED_CONVERSATIONS = [
  {
    id: "conv-1",
    clientName: "Ramesh K. (D2C Footwear)",
    city: "Agra, UP",
    date: "November 2026",
    topic: "Payment Gateway Approval Confirmation",
    tag: "Razorpay Approved",
    snippet: "Bhaiya payment gateway live ho gaya! Thanks a lot for the quick verification in 24 hours.",
    image: "images/conversations/chat-approval-1.svg"
  },
  {
    id: "conv-2",
    clientName: "Pooja Verma (Organic Foods)",
    city: "Indore, MP",
    date: "November 2026",
    topic: "T+0 Settlement Activated on Dashboard",
    tag: "T+0 Payout Active",
    snippet: "Sir check kiya, aaj ka 1.2 Lakh ka settlement instant bank me aa gaya. Excellent service!",
    image: "images/conversations/chat-approval-2.svg"
  },
  {
    id: "conv-3",
    clientName: "Kunal Mehra (Tech Solutions)",
    city: "Mumbai, MH",
    date: "October 2026",
    topic: "GSTIN Certificate Delivered",
    tag: "GST Approved Zero Clarification",
    snippet: "GST certificate received directly on WhatsApp. Tax officer query bhi aap logo ne 2 ghante me sort kar diya.",
    image: "images/conversations/chat-approval-3.svg"
  },
  {
    id: "conv-4",
    clientName: "Farhan Ali (Export Handicrafts)",
    city: "Moradabad, UP",
    date: "October 2026",
    topic: "IEC Code & Foreign Remittance Setup",
    tag: "DGFT IEC Generated",
    snippet: "IEC code active ho gaya. International payment test kiya PayPal & Stripe pe, sab mast chal raha hai.",
    image: "images/conversations/chat-approval-4.svg"
  }
];

// ==========================================================================
// 5. General Site Terms & Conditions Points (Dedicated Section on index.html)
// ==========================================================================
const DEFAULT_SITE_TERMS = [
  {
    title: "1. 100% Document Confidentiality & Data Safety",
    desc: "All identity proofs (Aadhaar, PAN, Bank Statements, Electricity Bills) shared by clients are strictly utilized for official statutory portal filing and gateway KYC verification. We never store biometric data or share client documents with unauthorized third parties."
  },
  {
    title: "2. Statutory Government Fees vs Consultancy Fees Transparency",
    desc: "Government portal statutory charges (e.g. MCA incorporation fee, stamp duty, DGFT application fees) are separate from our professional facilitation fee. All fee breakdowns are explicitly communicated in advance before starting any work."
  },
  {
    title: "3. Timelines & Departmental Approvals SLA",
    desc: "Stated turnaround times (e.g. 24–48h for Udyam/IEC, 3–7 days for GST, 24–72h for Gateway KYC) represent standard processing speeds under normal portal conditions. Any regulatory query or portal server maintenance is handled proactively by our team within 24 hours."
  },
  {
    title: "4. Payment Gateway & T+0 Settlement Terms",
    desc: "Payment gateway onboarding, MDR transaction charges, and T+0/Instant settlement approvals are subject to partner aggregator underwriting guidelines, merchant business category, and risk compliance. PG SOLUTION guarantees expert documentation, risk classification, and application follow-up."
  },
  {
    title: "5. Cancellation & Re-Filing Policy",
    desc: "Once an application has been processed or submitted to government/aggregator portals, statutory fees are non-refundable. If an application receives an inquiry from a tax or portal officer, PG SOLUTION prepares and submits official clarifications at zero extra cost."
  }
];

// ==========================================================================
// 6. Comprehensive 8 Services Database
// ==========================================================================
const DEFAULT_PRODUCTS_DATA = {
  "payment-gateway": {
    id: "payment-gateway",
    title: "Payment Gateway Setup & Merchant Onboarding",
    category: "Digital Payments",
    badge: "Instant Activation • UPI & Cards",
    shortDesc: "Fast onboarding, KYC compliance support, and seamless website integration for UPI, Credit/Debit Cards, Net Banking, and digital wallets.",
    fullDesc: "Get your website or app ready to accept online payments seamlessly. As certified channel partners with India's leading payment aggregators (Razorpay, PayU, Cashfree, PhonePe, Easebuzz, Paytm, Instamojo), PG SOLUTION handles complete merchant onboarding, business category risk assessment, KYC compliance, and technical checkout integration.",
    price: 1999,
    originalPrice: 3499,
    priceDisplay: "₹1,999",
    originalPriceDisplay: "₹3,499",
    discountPercent: "43% OFF",
    offerTag: "⚡ Certified Partner Offer – Instant / T+0 Settlement Eligible",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "24 to 72 Working Hours",
    offers: [
      "Eligible for Instant & T+0 Same-Day Settlement Activation",
      "Free Website Legal Policies Drafting (Privacy, Terms & Refund)",
      "Express 24-48 Hours Fast-Track KYC Verification",
      "Zero Aggregator Integration Fee on Standard Merchant Accounts",
      "Dedicated Gateway Account Specialist on WhatsApp"
    ],
    audience: "E-commerce stores, D2C brands, freelancers, coaching centers, agencies, and SaaS founders.",
    timeline: "24 to 72 working hours (subject to aggregator verification)",
    features: [
      "Onboarding with leading Indian aggregators (Razorpay, Cashfree, PayU, PhonePe, Easebuzz)",
      "Multi-mode checkout support: UPI (GPay, PhonePe, Paytm), Debit/Credit Cards & Net Banking",
      "Assistance with T+0 same-day and instant 15-minute settlement activation",
      "API key generation and seamless website checkout integration",
      "Testing sandbox and live end-to-end payment verification",
      "Guidance on high-risk vs standard category compliance to avoid rejections"
    ],
    docs: [
      "PAN Card & Aadhaar Card of Business Owner / Authorized Signatory",
      "Business Proof (GST Registration or Udyam MSME Certificate)",
      "Bank Account Statement or Cancelled Cheque (with account name printed)",
      "Active Website or Mobile App URL with live product/service pricing",
      "Mandatory Website Policy URLs (Privacy Policy, Terms of Service, Refund Policy)"
    ],
    process: [
      { step: "1", title: "Order Placement & Website Audit", desc: "Select service and submit your website link. Our team reviews your policies and pricing pages for compliance." },
      { step: "2", title: "KYC & Merchant Portal Filing", desc: "We prepare and submit your merchant application with accurate business classification to prevent rejections." },
      { step: "3", title: "Integration & Live Testing", desc: "We help integrate payment buttons or APIs, test live UPI/card transactions, and hand over your active account." }
    ],
    terms: [
      "Merchant approval is governed by RBI-authorized aggregator compliance policies.",
      "The client's website must display clear Terms & Conditions, Privacy Policy, and Refund Policy.",
      "Instant/T+0 settlement is subject to business category verification and transaction history.",
      "Our consultancy fee covers documentation review, aggregator filing, policy drafting, and integration assistance."
    ],
    recommendedServices: ["website-designing", "gst-registration", "udyam-registration"],
    faqs: [
      { q: "Which payment gateways do you support?", a: "We support onboarding and integration across Razorpay, PayU, Cashfree, PhonePe, Easebuzz, Paytm, and Instamojo." },
      { q: "Can I get T+0 same day settlements?", a: "Yes! As certified channel partners, we help eligible merchants apply for and activate T+0 same-day settlement and instant payouts." },
      { q: "Do I need a registered company or GST to get a payment gateway?", a: "Not necessarily. Individual freelancers and sole proprietors can also get payment gateways with an Udyam registration or individual PAN and bank account." }
    ],
    rating: "4.9",
    reviewsCount: "180+ verified merchants"
  },

  "website-designing": {
    id: "website-designing",
    title: "Modern Website Designing & Development",
    category: "Web Presence",
    badge: "Mobile-First • High Speed SEO",
    shortDesc: "Modern, mobile-first business websites, landing pages, e-commerce stores, and portfolios built for lightning speed, SEO, and WhatsApp conversion.",
    fullDesc: "Build an impressive digital presence that converts visitors into paying customers. PG SOLUTION crafts custom, mobile-first business websites, landing pages, and web stores with built-in WhatsApp lead capture, instant payment buttons, SSL security, and top-tier Google SEO performance.",
    price: 4999,
    originalPrice: 8999,
    priceDisplay: "₹4,999",
    originalPriceDisplay: "₹8,999",
    discountPercent: "44% OFF",
    offerTag: "🚀 Best Seller – Free Domain & SSL Setup Included",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "3 to 7 Working Days",
    offers: [
      "Free 1-Year Cloud Hosting & SSL Certificate Setup",
      "Free Custom Vector Logo Design for your business",
      "Direct WhatsApp Lead Capture Integration",
      "Pre-integrated Payment Gateway Checkout Buttons",
      "Mobile-First Optimization (Loads under 2 seconds)"
    ],
    audience: "Retail business owners, service professionals, local shops, agencies, and startups.",
    timeline: "3 to 7 working days",
    features: [
      "Custom responsive design (optimized for 360px phones up to 4K desktops)",
      "Fast-loading vanilla HTML/CSS/JS or modern static framework",
      "WhatsApp floating chat, click-to-call, and interactive contact forms",
      "Product/Service showcase grid with payment buttons",
      "Google Search Console & LocalBusiness Schema SEO setup",
      "Easy-to-edit configuration file for prices, phone, and text"
    ],
    docs: [
      "Business name, brief overview, and primary service/product list",
      "Company logo (or our design team will create a modern logo for you)",
      "Contact phone, WhatsApp number, email, and office address",
      "Photos of products, shop, or projects (optional)",
      "Domain name preference (e.g. yourbrand.in)"
    ],
    process: [
      { step: "1", title: "Design Concept & Requirement Gathering", desc: "We review your brand requirements, color preferences, and key product list." },
      { step: "2", title: "Development & Mobile Optimization", desc: "We code your site with responsive layouts, contact triggers, and fast assets." },
      { step: "3", title: "Review & Go-Live", desc: "You preview the test site, request any edits, and we deploy it live to your domain with SSL." }
    ],
    terms: [
      "Includes up to 2 rounds of design revisions prior to final domain deployment.",
      "Client is responsible for providing high-resolution product imagery and authentic textual descriptions.",
      "Third-party domain/hosting renewals after Year 1 are payable to respective service providers.",
      "Full ownership of all custom source code is handed over to the client upon project delivery."
    ],
    recommendedServices: ["payment-gateway", "gst-registration", "business-consultancy"],
    faqs: [
      { q: "Can I update the prices and phone numbers later myself?", a: "Yes! All contact info, products, and prices are managed in one simple configuration file or the included Admin Portal." },
      { q: "Will the website work well on mobile phones?", a: "Absolutely. Over 85% of traffic comes from phones, so our designs are 100% mobile-first and load in under 2 seconds." }
    ],
    rating: "5.0",
    reviewsCount: "220+ launched websites"
  },

  "gst-registration": {
    id: "gst-registration",
    title: "GST Registration & Return Filing Guidance",
    category: "Taxation & Compliance",
    badge: "100% Verified • Zero Error",
    shortDesc: "New GSTIN application, document verification, address amendments, and monthly/quarterly return filing guidance with zero error guarantee.",
    fullDesc: "Obtain your official Goods and Services Tax Identification Number (GSTIN) hassle-free. Our tax experts review your address proofs, map your HSN/SAC codes accurately, complete Aadhaar biometric e-verification, and handle any officer clarification notices at no extra charge.",
    price: 1499,
    originalPrice: 2999,
    priceDisplay: "₹1,499",
    originalPriceDisplay: "₹2,999",
    discountPercent: "50% OFF",
    offerTag: "⭐ Flat 50% Off – Free HSN Code Classification",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "3 to 7 Working Days",
    offers: [
      "Free HSN/SAC Goods & Services Classification",
      "100% Free Response to Officer Clarification Notices",
      "First Month GST Return Filing Guidance Included",
      "Digital Certificate Delivered on WhatsApp"
    ],
    audience: "Traders, manufacturers, service providers, Amazon/Flipkart sellers, and expanding companies.",
    timeline: "3 to 7 working days (subject to tax officer approval)",
    features: [
      "New GSTIN registration across all Indian States and UTs",
      "Aadhaar authentication assistance for speedy approval",
      "Preparation of consent letters, rent NOCs, and address proofs",
      "HSN/SAC code mapping to minimize future tax liabilities",
      "Regular updates via WhatsApp on every portal status change"
    ],
    docs: [
      "PAN Card and Aadhaar Card of the applicant/proprietor/directors",
      "Passport size photograph of the applicant",
      "Proof of Business Place (Electricity bill, Property Tax receipt)",
      "Rent Agreement and No Objection Certificate (NOC) if rented",
      "Bank Account details (Cancelled Cheque or Bank Passbook copy)"
    ],
    process: [
      { step: "1", title: "Document Review & HSN Mapping", desc: "Our specialists examine your address records and select the proper business codes." },
      { step: "2", title: "Portal Submission & Aadhaar e-Sign", desc: "We file Form GST REG-01 on the government portal and guide you through OTP verification." },
      { step: "3", title: "GSTIN Certificate Issuance", desc: "Once approved by the tax officer, we deliver your official GST certificate and login credentials." }
    ],
    terms: [
      "Government approval timelines are subject to jurisdictional tax officer verification.",
      "Client must provide Aadhaar linked to an active mobile number for OTP authentication.",
      "If a clarification notice is issued by the department, we respond within 24 hours at no extra charge.",
      "Late filing of monthly GST returns after registration attracts statutory government penalties."
    ],
    recommendedServices: ["payment-gateway", "sole-proprietorship", "udyam-registration"],
    faqs: [
      { q: "Can I register GST with my residential address?", a: "Yes. An electricity bill of your house and a simple NOC from the property owner is all that's required." },
      { q: "What if the tax officer raises an inquiry or notice?", a: "We prepare and submit the official legal reply within 24 hours at zero additional cost." }
    ],
    rating: "4.9",
    reviewsCount: "340+ GSTINs issued"
  },

  "udyam-registration": {
    id: "udyam-registration",
    title: "Udyam (MSME) Government Registration",
    category: "MSME Benefits",
    badge: "Lifetime Validity • QR Verified",
    shortDesc: "Official MSME registration under Udyam portal to claim government subsidies, collateral-free credit schemes, and delayed payment protections.",
    fullDesc: "Get recognized by the Ministry of Micro, Small and Medium Enterprises (MSME). An official Udyam Registration Certificate unlocks collateral-free bank loans (CGTMSE), lower patent and trademark filing fees, delayed payment protections under Samadhaan, and government tender exemptions.",
    price: 799,
    originalPrice: 1499,
    priceDisplay: "₹799",
    originalPriceDisplay: "₹1,499",
    discountPercent: "47% OFF",
    offerTag: "⚡ Express 24-Hour Processing Guarantee",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "24 to 48 Hours",
    offers: [
      "Instant 24-Hour Express Certificate Delivery",
      "Accurate 5-Digit NIC Code Mapping",
      "Lifetime Validity with Zero Renewal Charges",
      "Bank Current Account Opening Support"
    ],
    audience: "Micro, Small, and Medium Enterprises, solo proprietors, artisans, service shops, and freelancers.",
    timeline: "24 to 48 hours",
    features: [
      "Official government Udyam Certificate with verifiable QR Code",
      "Eligible for priority bank lending and lower loan interest rates",
      "Protection against delayed payments under MSME Samadhaan",
      "Subsidy benefits on ISO certifications, barcodes, and trademarks",
      "Lifetime validity — no renewal fees ever required"
    ],
    docs: [
      "Aadhaar Card of the entrepreneur (must be linked to an active mobile for OTP)",
      "PAN Card of the individual or enterprise",
      "Bank Account Number and IFSC Code",
      "Business commencement date and major business activities",
      "Number of employees and approximate plant & machinery / equipment investment"
    ],
    process: [
      { step: "1", title: "Data Collection & NIC Code Selection", desc: "We gather your details and identify the optimal NIC activity codes." },
      { step: "2", title: "Government Portal Filing", desc: "We complete filing on the official national portal and verify via Aadhaar OTP." },
      { step: "3", title: "Certificate Delivery", desc: "Your official Udyam Registration Certificate is delivered in PDF format on WhatsApp." }
    ],
    terms: [
      "Aadhaar OTP is mandatory for submission on the government Udyam portal.",
      "Only one Udyam registration is permissible per Aadhaar number (multiple activities can be added under one certificate).",
      "The certificate is valid for a lifetime with zero renewal fees."
    ],
    recommendedServices: ["payment-gateway", "gst-registration", "sole-proprietorship"],
    faqs: [
      { q: "Is Udyam registration valid all across India?", a: "Yes, it is a Central Government certificate valid nationwide for a lifetime." },
      { q: "Does Udyam have an expiry date?", a: "No, Udyam registration is lifetime valid with zero renewal fees." }
    ],
    rating: "5.0",
    reviewsCount: "510+ MSME certificates"
  },

  "iec-registration": {
    id: "iec-registration",
    title: "IEC (Import Export Code) DGFT Registration",
    category: "Global Trade",
    badge: "DGFT Approved • Lifetime Trade",
    shortDesc: "Lifetime-valid 10-digit Import Export Code issued by the DGFT to legally ship products abroad and receive international client payments.",
    fullDesc: "Take your business global. The 10-digit Import Export Code (IEC) issued by the Directorate General of Foreign Trade (DGFT) is legally mandatory for anyone importing goods into India or exporting products and commercial services worldwide to receive foreign inward payments.",
    price: 1999,
    originalPrice: 3999,
    priceDisplay: "₹1,999",
    originalPriceDisplay: "₹3,999",
    discountPercent: "50% OFF",
    offerTag: "🌍 Export Ready – Free International Banking Checklist",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "24 to 48 Hours",
    offers: [
      "Official DGFT 10-Digit Electronic IEC Certificate",
      "Lifetime Validity with Zero Annual Maintenance Fees",
      "Foreign Remittance (FIRC / e-BRC) Guidance",
      "Fast 24-48 Hours Express Issuance"
    ],
    audience: "Manufacturers, merchant exporters, handicraft sellers, international service agencies, and software freelancers.",
    timeline: "24 to 48 hours",
    features: [
      "DGFT portal electronic application filing and statutory processing",
      "Lifetime validity — no renewal fee required",
      "Enables opening an EEFC (Exchange Earners' Foreign Currency) account",
      "Mandatory for international courier customs clearance (DHL, FedEx, India Post)",
      "Assistance with annual online validation on the DGFT portal"
    ],
    docs: [
      "PAN Card of the individual, firm, or company",
      "Aadhaar Card or Passport of the applicant",
      "Cancelled Cheque or Bank Certificate with entity name printed clearly",
      "Address proof of registered office (Electricity bill or Rent Agreement)"
    ],
    process: [
      { step: "1", title: "Application Drafting", desc: "We prepare your DGFT profile and verify bank pre-printed details." },
      { step: "2", title: "Filing & Digital Authentication", desc: "We submit the electronic form on the DGFT portal with required attachments." },
      { step: "3", title: "IEC Code Issuance", desc: "DGFT generates your 10-digit IEC code; we send you the official e-certificate immediately." }
    ],
    terms: [
      "Bank account details must have pre-printed name matching the PAN card.",
      "DGFT requires an annual free electronic confirmation between April and June.",
      "Statutory government portal application fee is paid directly on the DGFT portal."
    ],
    recommendedServices: ["payment-gateway", "gst-registration", "private-limited"],
    faqs: [
      { q: "Is IEC required for software or service exports?", a: "Yes, if you provide commercial cross-border services and receive foreign inward remittances through banks, IEC is required." },
      { q: "Do I need to renew the IEC every year?", a: "The IEC has lifetime validity, though DGFT requires a quick free annual electronic update." }
    ],
    rating: "4.9",
    reviewsCount: "160+ exporters onboarded"
  },

  "sole-proprietorship": {
    id: "sole-proprietorship",
    title: "Sole Proprietorship Business Setup",
    category: "Solo Business",
    badge: "Low Cost • Current Account Ready",
    shortDesc: "Fast, budget-friendly legal establishment for solo entrepreneurs, freelancers, and store owners to open a current bank account and trade smoothly.",
    fullDesc: "Start trading legally under your chosen business name. A Sole Proprietorship is the simplest, most popular business form in India for single owners. We provide the mandatory legal registration certificates (Udyam MSME, GST, or Shop Act) required by banks to open a current account in your business brand name.",
    price: 1299,
    originalPrice: 2499,
    priceDisplay: "₹1,299",
    originalPriceDisplay: "₹2,499",
    discountPercent: "48% OFF",
    offerTag: "💼 Bank Current Account Documentation Package",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "2 to 4 Working Days",
    offers: [
      "Complete Legal Proof Package for Bank Current Account",
      "Free Udyam MSME Certificate Included",
      "Bank Resolution & Business Verification Letter",
      "2 to 4 Working Days Rapid Turnaround"
    ],
    audience: "Single founders, shopkeepers, independent contractors, consultants, and home-based ventures.",
    timeline: "2 to 4 working days",
    features: [
      "Full ownership and control of your business under your custom trade name",
      "Minimal compliance burden and zero complex mandatory corporate audits",
      "All necessary documentation ready for ICICI, HDFC, SBI, or Axis current accounts",
      "Eligible to add GST, Payment Gateways, and brand trademarks anytime",
      "Direct consultation on tax savings under presumptive taxation (Section 44AD/ADA)"
    ],
    docs: [
      "PAN Card and Aadhaar Card of the proprietor",
      "Proposed business name and nature of trade",
      "Electricity Bill or municipal receipt for business premises (home or office)",
      "NOC from landlord or property owner if rented",
      "Passport size photograph"
    ],
    process: [
      { step: "1", title: "Trade Name & Entity Review", desc: "We review your desired firm name and recommend the fastest registration path for your bank." },
      { step: "2", title: "Statutory Registrations", desc: "We file your registrations (Udyam / Shop Act / GST) to establish the firm's legal existence." },
      { step: "3", title: "Bank Current Account Kit Delivery", desc: "We deliver your registration certificates and assist you in opening your bank current account." }
    ],
    terms: [
      "A sole proprietorship is not a separate legal entity from the owner.",
      "The business trade name must not infringe on existing registered trademarks.",
      "Banking requirements may vary slightly across private and public sector banks."
    ],
    recommendedServices: ["payment-gateway", "website-designing", "gst-registration"],
    faqs: [
      { q: "Can I run a sole proprietorship from my home?", a: "Yes! Most solo founders and freelancers use their residential address as the registered business address." },
      { q: "Can a proprietorship be converted into a Private Limited company later?", a: "Yes, once your revenue scales and you want to raise funding, you can easily convert into a Pvt Ltd." }
    ],
    rating: "4.9",
    reviewsCount: "290+ proprietors started"
  },

  "private-limited": {
    id: "private-limited",
    title: "Private Limited Company Incorporation",
    category: "Corporate Incorporation",
    badge: "MCA Approved • Limited Liability",
    shortDesc: "Complete MCA incorporation package: DIN, DSC, Name Reservation, MOA & AOA drafting, Certificate of Incorporation, and company PAN/TAN.",
    fullDesc: "Form a recognized corporate entity with limited liability. A Private Limited (Pvt Ltd) company is the gold standard for Indian startups, high-growth businesses, and teams planning to raise angel or venture capital. PG SOLUTION provides a complete, 100% paperless MCA incorporation package from name reservation to PAN, TAN, and bank account setup.",
    price: 6999,
    originalPrice: 12999,
    priceDisplay: "₹6,999",
    originalPriceDisplay: "₹12,999",
    discountPercent: "46% OFF",
    offerTag: "🏆 All-Inclusive MCA Package – DIN, DSC, MOA/AOA, PAN/TAN",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "7 to 12 Working Days",
    offers: [
      "2 Digital Signature Certificates (Class-3 DSC) Included",
      "Director Identification Numbers (DIN) for 2 Directors",
      "Name Approval under SPICe+ Part A",
      "MOA & AOA Drafting + Company PAN & TAN Generation"
    ],
    audience: "Startups aiming to raise funding, multi-founder businesses, tech companies, and scaling brands.",
    timeline: "7 to 12 working days",
    features: [
      "Limited liability protection: personal assets of founders are fully protected",
      "Separate legal identity capable of owning assets and signing contracts",
      "Eligible for Startup India DPIIT recognition and tax holidays (Section 80-IAC)",
      "Easy equity share transfer and seamless investor onboarding",
      "Free current account opening assistance with premier Indian banks"
    ],
    docs: [
      "PAN Card and Aadhaar Card / Passport of minimum 2 Directors",
      "Bank Statement / Electricity Bill for all Directors (not older than 2 months)",
      "Passport size photographs of Directors",
      "Registered Office Proof: Electricity Bill + Rent Agreement with NOC from owner",
      "Proposed unique company names (in order of preference)"
    ],
    process: [
      { step: "1", title: "Digital Signatures & Name Approval", desc: "We obtain Class-3 DSCs for directors and submit name reservation on the MCA portal." },
      { step: "2", title: "MOA, AOA & SPICe+ Incorporation Filing", desc: "We draft legal charter documents and submit statutory incorporation forms to the ROC." },
      { step: "3", title: "Certificate of Incorporation (COI)", desc: "ROC issues the COI with CIN, PAN, and TAN. You receive complete certified digital copies." }
    ],
    terms: [
      "Minimum 2 directors and 2 shareholders required (directors can also be shareholders).",
      "Name approval is subject to MCA ROC availability and trademark clearance.",
      "Government stamp duty varies by state and authorized capital tier."
    ],
    recommendedServices: ["payment-gateway", "website-designing", "gst-registration"],
    faqs: [
      { q: "What is the minimum number of directors needed?", a: "A minimum of 2 directors and 2 shareholders are required." },
      { q: "Is there any minimum capital requirement?", a: "No minimum paid-up capital is required by law. You can start with as low as ₹10,000 authorized capital." }
    ],
    rating: "5.0",
    reviewsCount: "110+ companies incorporated"
  },

  "business-consultancy": {
    id: "business-consultancy",
    title: "Business Consultancy & Strategic Advisory",
    category: "Advisory & Growth",
    badge: "1-on-1 Expert • Tailored Roadmap",
    shortDesc: "Strategic advisory on business structure selection, licensing requirements, taxation planning, statutory compliance, and digital revenue expansion.",
    fullDesc: "Get clear, actionable guidance from experienced Indian business consultants. Whether you are choosing between a Sole Proprietorship, LLP, or Private Limited entity, navigating complex tax slabs, needing custom licensing, or looking to scale digital payments, our senior advisors provide a tailor-made compliance and revenue roadmap.",
    price: 999,
    originalPrice: 2499,
    priceDisplay: "₹999",
    originalPriceDisplay: "₹2,499",
    discountPercent: "60% OFF",
    offerTag: "💡 1-on-1 Strategy Session with Senior Consultant",
    paymentGatewayUrl: "https://rzp.io/l/pgsolution-payment",
    deliveryTime: "Session Within 24 Hours",
    offers: [
      "45-Minute Dedicated 1-on-1 Video/Audio Strategy Call",
      "Comprehensive Business Structure & Tax Optimization Report",
      "Statutory Compliance Calendar for your Industry",
      "Direct Priority WhatsApp Access to Advisor for 30 Days"
    ],
    audience: "First-time founders, growing family businesses, and companies restructuring operations.",
    timeline: "Session scheduled within 24 hours",
    features: [
      "Personalized analysis of your business model, margin structure, and growth plans",
      "Clear comparison: Sole Proprietorship vs LLP vs Private Limited company",
      "Tax efficiency strategies (presumptive taxation, GST input credit maximization)",
      "Licensing roadmap (FSSAI, Trade License, MSME, IEC, Trademark)",
      "Digital payment infrastructure recommendations and vendor fee negotiations"
    ],
    docs: [
      "Summary of your business model, products, and target market",
      "Existing registrations or tax returns (if any)",
      "Specific questions or challenges you need resolved"
    ],
    process: [
      { step: "1", title: "Booking & Intake Questionnaire", desc: "Select your preferred consultation time slot and share your business summary." },
      { step: "2", title: "1-on-1 Strategic Consultation", desc: "Deep-dive session with our senior consultant to dissect your requirements." },
      { step: "3", title: "Written Roadmap Delivery", desc: "You receive a clear compliance summary, action steps, and recommended timeline." }
    ],
    terms: [
      "Consultation slots can be rescheduled up to 4 hours prior to appointment.",
      "100% of the consultation fee is credited against any subsequent business registration package ordered within 30 days."
    ],
    recommendedServices: ["payment-gateway", "private-limited", "website-designing"],
    faqs: [
      { q: "How will the consultation take place?", a: "Calls are conducted via Google Meet, Zoom, or direct phone call based on your preference." },
      { q: "If I choose a registration service later, does the consultation fee get adjusted?", a: "Yes! 100% of your consultancy fee is credited against any registration package you order with us." }
    ],
    rating: "4.9",
    reviewsCount: "240+ founders advised"
  }
};

// ==========================================================================
// 7. Dynamic LocalStorage Sync for Admin Portal Live Edits
// ==========================================================================
function getLiveProductsData() {
  try {
    const custom = localStorage.getItem("pg_custom_products_data");
    if (custom) {
      const parsed = JSON.parse(custom);
      return Object.assign({}, DEFAULT_PRODUCTS_DATA, parsed);
    }
  } catch (e) {}
  return DEFAULT_PRODUCTS_DATA;
}

function getLivePartnerGateways() {
  try {
    const custom = localStorage.getItem("pg_custom_partner_gateways");
    if (custom) return JSON.parse(custom);
  } catch (e) {}
  return DEFAULT_PARTNER_GATEWAYS;
}

function getLiveVideoApprovals() {
  try {
    const custom = localStorage.getItem("pg_custom_video_approvals");
    if (custom) return JSON.parse(custom);
  } catch (e) {}
  return DEFAULT_VIDEO_APPROVALS;
}

function getLiveT0Reviews() {
  try {
    const custom = localStorage.getItem("pg_custom_t0_reviews");
    if (custom) return JSON.parse(custom);
  } catch (e) {}
  return DEFAULT_T0_REVIEWS;
}

function getLiveConversations() {
  try {
    const custom = localStorage.getItem("pg_custom_conversations");
    if (custom) return JSON.parse(custom);
  } catch (e) {}
  return DEFAULT_UNFILTERED_CONVERSATIONS;
}

// Global exposure
window.PRODUCTS_DATA = getLiveProductsData();
window.PARTNER_GATEWAYS = getLivePartnerGateways();
window.VIDEO_APPROVALS = getLiveVideoApprovals();
window.T0_SETTLEMENT_REVIEWS = getLiveT0Reviews();
window.UNFILTERED_CONVERSATIONS = getLiveConversations();
window.SITE_TERMS_CONDITIONS = DEFAULT_SITE_TERMS;

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PRODUCTS_DATA: window.PRODUCTS_DATA,
    PARTNER_GATEWAYS: window.PARTNER_GATEWAYS,
    VIDEO_APPROVALS: window.VIDEO_APPROVALS,
    T0_SETTLEMENT_REVIEWS: window.T0_SETTLEMENT_REVIEWS,
    UNFILTERED_CONVERSATIONS: window.UNFILTERED_CONVERSATIONS,
    SITE_TERMS_CONDITIONS: window.SITE_TERMS_CONDITIONS
  };
}
