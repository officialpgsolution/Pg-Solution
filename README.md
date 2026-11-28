# PG SOLUTION – Business Services Website

A complete, production-ready, mobile-first website built for **PG SOLUTION**, a premier business services agency in India specializing in GST registration, Udyam (MSME), IEC (Import Export Code), Sole Proprietorship, Private Limited Company incorporation, Payment Gateway setup, and Website Designing.

---

## 🚀 Key Highlights & What's New

1. **Certified Channel Partner Moving Logos Marquee**:
   - Continuously moving dynamic marquee showcasing: **Razorpay, PayU, Cashfree, PhonePe, Easebuzz, Paytm, BharatPe, and Instamojo**.
   - Verified partner badges, pause-on-hover effect, and smooth 100% loop.
2. **Direct Payment Integration ("Pay Online")**:
   - Service cards feature a direct **"Pay Online"** button with SSL lock badge, immediately redirecting users to your configured payment gateway link.
   - **"View Details &rarr;"** opens a dedicated, rich product page for in-depth information.
3. **Client Video Approvals Section**:
   - Responsive 16:9 YouTube video embeds featuring real clients sharing their KYC and onboarding approval success.
4. **Instant + T+0 Settlements Reviews Section**:
   - Dedicated video review section showcasing same-day T+0 and real-time 15-minute payout confirmations.
5. **High-Converting T+0 Callout CTA Banner**:
   - Distinctive section featuring: *"If you want to activate your payment gateway with instant or T+0 settlements."* with an adjacent prominent **"Chat on WhatsApp"** button.
6. **Unfiltered Client Conversation Section**:
   - Image gallery featuring unedited WhatsApp chat proofs and approval confirmations.
   - Built-in **Click-to-Zoom Lightbox Modal** for high-resolution inspection.
7. **Comprehensive Product Pages (`product.html?id=...`)**:
   - **Prominent Delivery Time Badge**: Displays guaranteed delivery turnaround (e.g. 24 to 72 Working Hours).
   - **Service Specific Terms & Conditions**: Detailed terms list for each service.
   - **Tailored "Recommended Services" Grid**: Recommends complementary business services for each offering.
   - Direct payment button (`Pay Online via Gateway`).
8. **Admin Customization Portal (`admin.html`)**:
   - A dedicated backend portal to easily customize pricing, delivery timelines, YouTube video embeds, partner gateways, and terms.
   - Live browser storage with 1-click apply and downloadable code export!

---

## 📁 File Structure

```
PG Solution Website/
├── index.html            # Main website (Hero, Partner Marquee, Services, T+0 CTA, Video Proofs, Chat Proofs, Terms, FAQ, Contact)
├── product.html          # Dedicated Product Details Page (Delivery SLA, Terms, Offers, Docs, Recommendations, Gateway Checkout)
├── admin.html            # Backend Customization Portal (Services, Videos, T+0, Gateways, 1-Click Save & Export)
├── products-data.js      # Central database for all services, partners, videos, reviews, proofs & terms
├── styles.css            # Mobile-first responsive stylesheet (360px to 4K, dark navy & corporate blue palette)
├── script.js             # Cart logic, marquee animation, lightbox, payment gateway redirect, form validation
├── privacy.html          # Professional Privacy Policy page (IT Act & DPDP Act aligned)
├── terms.html            # Transparent Terms of Service with statutory disclaimer
├── robots.txt            # Search engine crawler instructions
├── sitemap.xml           # XML sitemap for Google Search Console
├── README.md             # Complete user and admin guide
└── images/
    ├── favicon.svg       # Sharp 64x64 vector favicon
    ├── logo.svg          # Primary vector logo for light backgrounds
    ├── logo-white.svg    # White vector logo for dark backgrounds
    └── conversations/    # WhatsApp chat proof screenshots (chat-approval-1.svg, etc.)
```

---

## 🎛️ How to Use the Backend Admin Portal (`admin.html`)

You do not need any database or server setup to customize your website.

1. Open `admin.html` in your browser (or click **"⚙️ Admin Customization Portal"** in the footer of any page).
2. Use the tabs:
   - **Services & Pricing**: Select any of the 8 services and edit its title, price, MRP, delivery timeline, payment gateway URL, offers, documents, and terms.
   - **Client Video Approvals**: Paste YouTube video IDs (the 11 characters after `v=` or `youtu.be/`) for your client approvals.
   - **T+0 Settlement Reviews**: Add merchant quotes, settlement speeds, and YouTube video IDs.
   - **Partner Gateways**: Edit partner names and badges.
   - **Export / Download Code**: Download an updated `products-data.js` file anytime to make changes permanent in your repository.
3. Click **"Save & Apply Live"** &rarr; Changes are instantly live in your browser!

---

## 💳 Integrating Your Real Payment Gateway Link

1. Get your payment link from **Razorpay** (e.g., `https://rzp.io/l/your-link`), **Cashfree**, **PhonePe**, or **PayU**.
2. Either:
   - Open `admin.html`, go to **Services & Pricing**, paste your URL into the **Integrated Payment Gateway URL** field, and click **Save & Apply Live**.
   - OR open [`products-data.js`](file:///c:/Users/Pragyan/Desktop/PG%20Solution%20Website/products-data.js), find `paymentGatewayUrl` for that service, and paste your URL:
     ```javascript
     paymentGatewayUrl: "https://rzp.io/l/your-actual-payment-link"
     ```
3. Whenever a visitor clicks **"Pay Online"** on any card or **"Pay Online via Gateway"** on the product page, they are taken directly to your official checkout page.

---

## 🖼️ How to Upload Client Conversation Screenshots

1. Place your client chat screenshots in the `images/conversations/` directory (e.g. `images/conversations/my-proof-1.jpg`).
2. Open [`products-data.js`](file:///c:/Users/Pragyan/Desktop/PG%20Solution%20Website/products-data.js#L96) and update the `DEFAULT_UNFILTERED_CONVERSATIONS` array:
   ```javascript
   {
     id: "conv-1",
     clientName: "Rahul Sharma",
     city: "Mumbai, MH",
     date: "November 2026",
     topic: "Razorpay Approval Proof",
     tag: "Razorpay Approved",
     snippet: "Payment gateway live ho gaya 24 hours me!",
     image: "images/conversations/my-proof-1.jpg"
   }
   ```
3. Visitors can click on any proof in the gallery to zoom and inspect it in the full-screen lightbox modal.

---

## 🌐 Deploying to Netlify, Vercel, or GitHub Pages (100% Free)

Since the website is built with pure HTML, CSS, and Vanilla JavaScript, it can be hosted for free with 0 configuration.

### Option A: Netlify Drop (Easiest - 1 Minute)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `PG Solution Website` folder into the browser.
3. Your site is instantly live with free HTTPS SSL and global CDN!

### Option B: Vercel
1. Install Vercel CLI: `npm i -g vercel` or push to GitHub.
2. Run `vercel` in this folder and press Enter.

### Option C: GitHub Pages
1. Push this folder to a GitHub repository.
2. In Repository **Settings &rarr; Pages**, set branch to `main` and folder to `/ (root)`.
3. Save, and your website will be live at `https://yourusername.github.io/repo-name`.

---

## 📞 Support & Business Inquiries

- **Brand**: PG SOLUTION
- **Phone / WhatsApp**: +91 92411 85796
- **Email**: official.pgsolution@gmail.com
- **Hours**: Monday – Saturday, 9:30 AM to 7:30 PM IST
- **Copyright**: &copy; 2026 PG SOLUTION. All rights reserved.
