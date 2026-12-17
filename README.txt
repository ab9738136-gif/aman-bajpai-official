AMAN BAJPAI OFFICIAL — UPDATED WEBSITE

Included: responsive homepage, 14 supplied banner images, auto-playing banner carousel with previous/next and dots, scrolling popular-topic headline, three YouTube channel links, Gmail contact link, searchable article cards and mobile navigation.

Gmail shown on the site: ab9738136@gmail.com
YouTube channels:
- https://www.youtube.com/@amanauraplay
- https://www.youtube.com/@aicreatorstudio-a7
- https://youtube.com/@alphatraderaman

Run locally: extract this ZIP and open index.html in Chrome/Edge. Keep the assets folder beside index.html, style.css and script.js.

GitHub Pages: upload all files and the assets folder to the repository (root), then open Settings > Pages and deploy from main / (root).

Note: Email button opens the visitor's email app. There is no backend form or newsletter database. Trading article is educational only and does not promise returns.


PREMIUM UPDATE
- Added a custom AB SVG logo and favicon.
- Added a fast 1-second looping announcement ticker at the top.
- Added Polytechnic foundation and entrance preparation roadmap.
- Added programming, science and creator learning course cards.
- Added a digital resource store catalogue (no checkout/payment enabled).
- Polytechnic roadmap is general; verify the latest official exam syllabus.

WINTER / SNOW THEME UPDATE
- Whole site recoloured from gold/black to icy blue/navy (style.css, logo SVG, theme-color).
- Falling snow animation added (canvas #snow in index.html, code at end of script.js). Disabled automatically for visitors who prefer reduced motion.
- To remove snow only: delete the <canvas id="snow"> line in index.html.

CLASSIC + WINTER + LANGUAGES UPDATE
- Default look is now Classic (ivory paper, ink text, bronze accents). Use the theme menu (top right) to switch: Classic, Winter snow (icy blue with falling snow), Royal dark (original gold/black). The choice is remembered in the visitor's browser.
- Language menu (top right): English, Hindi, Sanskrit. Text lives in i18n.js (menus, sections) and articles.js (articles). Edit those files to change wording.
- Top scrolling strip and welcome bar removed. Menu rebuilt: Home, About, Courses, Store (with icons), Gallery, YouTube, Articles, Contact; collapses into a hamburger on small screens.
- Two ad videos added below the hero: assets/ad-alpha-trader-studio-intro.mp4 and assets/ad-stock-market-education.mp4. They autoplay muted when visible; tap the speaker icon for sound.
- Course and store icons added (menu, section headings, course cards, store cards).
- 12 articles now (6 new: Python, Polytechnic weekly plan, candlesticks, AI prompts, website safety, study methods) with a new Study & Exams filter.
- Fixed: YouTube channel cards had no styling in the earlier version.
- Added full Cyber Security article page (cyber-security.html) and its card, first in the article list.
- Added two Hindi share-market articles (share-market.html, share-market-5-rules.html) with cards.
- Added English article stock-market-basics.html with card.


MULTI-PAGE UPDATE
- Home page is now clean: hero, 6 page tiles, 3 featured store items, 3 latest articles.
- Every topic has its own file: index, about, courses, store, gallery, youtube, articles, contact (+ the 4 article pages).
- One shared menu on every page (hamburger below 1320px). Active page is highlighted.
- Store: 12 Polytechnic books (subject-wise, free NCERT links), 10 digital resources, Polytechnic quick guide, filter chips.
- Book names are study suggestions, not an official list. Verify the latest edition and official brochure.
- New store text is English; menu and older sections still support Hindi and Sanskrit (i18n.js).


MERCH + TOOLS UPDATE
- New pages: merch.html (7 original T-shirt designs, size chart, FAQ, order by email), tools.html (4 calculators), quiz.html (10-question Polytechnic mini quiz), tshirt-design-guide.html (article).
- Menu: Home, Courses, Store, Merch, Tools, Articles + "More" (About, Gallery, YouTube, Quiz, Contact).
- Home has a Merch strip. Store has a T-shirts filter.
- 3 new themes: Emerald, Violet, Rose (theme menu, top right).
- Orders go by email. To add a WhatsApp number, edit the order links in merch.html.
- T-shirt pictures: assets/merch/<design-id>.jpg are generated mockups of the original designs. Replace any of them with your real photo using the same file name.
- Do not publish other sellers' product photos or copy their designs.


SHOP + MEMBERSHIP + SETTINGS UPDATE
- Home: auto-scrolling banner slider (offer, shop, merch + 6 image banners; arrows, dots, swipe), intro, offer countdown, 9 page tiles, shop picks, merch, articles.
- shop.html: 52 products with Amazon.in and Flipkart buttons (they open search results for the product). Search and category filters.
- Amazon affiliate: add &tag=YOURTAG to the Amazon links in shop.html.
- membership.html: Rs 299 (was Rs 1,196, 75% OFF) with live countdown to 1 Jan 2027 00:00 IST. Edit the date in script.js (OFFER_END). After it ends the page shows the regular price automatically.
- Membership has no online payment: requests go by email. Edit the benefits to match what you will really deliver.
- settings.html: theme cards, language, text size, snow, auto-scroll, reduce animations, quick-access icons, reset.
- legal.html: privacy, affiliate disclosure, terms. New footer with 5 columns on every page.


PRIME + UPI UPDATE
- membership.html now has a "Pay with UPI" section: QR code, "Pay with UPI app" button, copy-UPI-ID, UTR email form and an unlock-code box. Amount follows the offer countdown (Rs 299 before OFFER_END, Rs 1,196 after).
- UPI ID is set once in prime.js (const PRIME). If you change the UPI ID or prices, also regenerate assets/upi-qr-299.png and upi-qr-1196.png (tell Claude).
- HOW UNLOCK WORKS: member pays -> emails UTR -> you check your UPI app -> you email one code from PRIME_UNLOCK_CODES_PRIVATE.txt (kept OUTSIDE this website folder) -> member enters it on membership.html -> prime.html opens. 50 codes included; only their hashes are in prime-codes.js. Need more codes? Ask Claude.
- prime.html (Prime Zone): member card, study planner, exam countdown, focus timer, 15-question timed mock test, formula notes, trading journal with CSV export, SIP calculator, AI prompt library. Data stays in the member's browser.
- IMPORTANT LIMIT: this is a static website with no server, so payment is NOT verified automatically and the lock can be bypassed by a technical visitor. It is fine for a small community. For automatic verification use Razorpay / Cashfree / Instamojo with a backend.


ORIGINAL + IMAGES + LIVE UPDATE
- 7 merch mockup images (assets/merch) and 5 page banners (assets/gen) were generated for this site; all are original artwork.
- Added 404.html, robots.txt and .nojekyll for GitHub Pages. Fixed the broken About -> Contact link.
- GO LIVE (free): create a GitHub repository, upload everything inside this folder to the repository root, then Settings > Pages > Deploy from branch > main / (root). Your site opens at https://<username>.github.io/<repository>/ . For a custom domain, add it in the same Pages settings.
