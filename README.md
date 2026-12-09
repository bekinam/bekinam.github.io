# Coach Bakinam Adel — Website Handbook

A bilingual (العربية / English) website where clients can see session prices, book, and follow Coach Bakinam.
It costs nothing to run. Prices and offers are changed from a simple admin panel. No coding needed.

**Total setup time: about 1 hour, once.** After that, day-to-day changes take about 2 minutes.

---

## What's in this folder

```
index.html             the page layout              (rarely touched)
texts.js               all the wording, Arabic + English
content/prices.json    sessions, prices, offers     ← edited from the admin panel
content/contact.json   WhatsApp, payment, links     ← edited from the admin panel
content/reviews.json   client reviews               ← edited from the admin panel
assets/                photo, styles, logo
.pages.yml             tells the admin panel which forms to show (hidden file)
```

**What happens automatically:**
- The site is republished within about a minute of any change in the admin panel.
- A discount appears on every price with a banner, and **switches itself off after its end date**.
- Every "Book now" button opens WhatsApp with the session name already typed. Once Cal.com is connected (Step 4), the buttons open a booking calendar instead.
- Arabic is the default language. The **English** button (or a link ending `?lang=en`) switches it, and the site remembers the choice.
- When a link to the site is shared on WhatsApp or Facebook, it shows a preview card.

---

## Step 1 — Create a GitHub account (5 min)

GitHub stores the website files and publishes the site for free.

1. Go to **github.com** → **Sign up**. Use Bakinam's email and a username such as `coachbakinam`.
2. Verify the email address.

## Step 2 — Upload the website (10 min)

1. Click **+** (top right) → **New repository**.
2. **Repository name:** `coachbakinam.github.io` (your username + `.github.io`). This gives the site the short address **https://coachbakinam.github.io**.
3. Choose **Public** → **Create repository**.
4. Click **"uploading an existing file"**. Unzip the website, open the folder, select **everything inside it** and drag it into the page. Wait for all files to upload, then click **Commit changes**.
5. **Check the hidden file:** in the list of files you should see `.pages.yml`. Computers often hide files that start with a dot, so if it's missing: **Add file → Create new file**, name it `.pages.yml`, paste in the contents of `.pages.yml` from the zip (open it with Notepad / TextEdit), then **Commit changes**.
6. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
7. Wait 1–2 minutes and open **https://coachbakinam.github.io**. 🎉

## Step 3 — Set up the admin panel (5 min)

This is where Bakinam (or her son) changes prices, offers, payment details, reviews and the photo, from a phone or a computer.

1. Go to **app.pagescms.org** → **Sign in with GitHub** (the same account).
2. When asked, **install the GitHub App** and allow access to the `coachbakinam.github.io` repository.
3. Open the repository. The left menu shows:
   - **💰 Prices & offers** — change a price, hide a session, add a new session, run a discount
   - **📞 Contact, booking & payment** — WhatsApp, InstaPay, wallet number, Cal.com link, photo, social links
   - **⭐ Client reviews** — add or remove reviews
   - **✏️ All website wording (advanced)** — every sentence on the site, in both languages
4. Change something and click **Save**. The live site updates within about a minute. Refresh it to see the change.

Save the admin address on the phone's home screen: open app.pagescms.org in the browser → Share → **Add to Home Screen**.

### Everyday tasks

| I want to… | Where | What to do |
|---|---|---|
| Change a price | 💰 Prices & offers → Sessions | Edit **Price** → Save |
| Run a discount (e.g. 20% for Ramadan) | 💰 Prices & offers → Offer | Turn **Offer is ON** on, set **Discount %**, name in both languages and **Ends on** → Save. It turns off by itself after that date. |
| Stop a discount early | 💰 Prices & offers → Offer | Turn **Offer is ON** off → Save |
| Hide a session | 💰 Prices & offers → Sessions | Turn **Show on website** off → Save |
| Add a new session | 💰 Prices & offers → Sessions | **Add an entry** → fill in name, price, description in both languages → Save |
| Add payment details | 📞 Contact… | Fill **InstaPay address** and/or **Mobile wallet number** → Save |
| Change the photo | 📞 Contact… → Main photo | Upload a new picture → Save |
| Add a client review | ⭐ Client reviews | **Add an entry** → Save |

## Step 4 — Online booking calendar with Cal.com (optional, 20 min)

Without this step, the site already works: "Book now" opens WhatsApp. Cal.com adds a calendar where clients choose a free time slot themselves. It sends confirmations and reminders by email and can create the video meeting link.

1. Sign up free at **cal.com** (username e.g. `coach-bakinam`). Connect her **Google Calendar** so busy times are blocked automatically.
2. **Apps → Google Meet or Zoom** → set it as the default meeting location.
3. Create three **Event types** (60 min each). The part after the `/` in each link must match the **Cal.com event name** field in the admin panel:
   - `coaching` — Life Coaching Session
   - `consultation` — Family & Marriage Consultation
   - `change-journey` — Change Journey
4. In each event → **Advanced** → turn on **Requires confirmation**. Add to the description: *"To confirm, please pay via InstaPay to … and send the receipt on WhatsApp 01011652174."*
   (Stripe, Cal.com's built-in card payment, isn't available in Egypt, so payment is confirmed manually.)
5. **Workflows** → add a reminder email 24 hours and 1 hour before each session.
6. In the admin panel → 📞 Contact → **Cal.com page** → `https://cal.com/coach-bakinam` → Save.
   Every "Book now" button now opens the calendar.

## Step 5 — Get form messages by email (optional, 2 min)

Without this, the "call me back" and contact forms open WhatsApp with the visitor's details already written.
To receive them by email instead:
1. Go to **web3forms.com**, enter Bakinam's email and copy the **Access Key** they send.
2. Admin panel → 📞 Contact → **Web3Forms access key** → paste → Save.

## Step 6 — Grow followers (ongoing)

The site has follow buttons, share buttons, a floating WhatsApp button, a "call me back" form and real reviews. Next, bring people to it:

1. **Facebook page** → Edit details → **Website** = the new address. Set the page's main button to **Book now** and point it at the site.
2. Add the link at the end of every post, next to the WhatsApp number she already uses: *للحجز: coachbakinam.github.io*
3. **Google Search Console** (search.google.com/search-console) → add the site so it appears on Google. In `sitemap.xml` and `robots.txt`, replace `YOUR-GITHUB-USERNAME.github.io/coach-bakinam` with the real address, then submit `sitemap.xml`.
4. **Google Business Profile** (business.google.com) → free listing as a *Life coach* in Nasr City, linked to the site.
5. **Meta Business Suite** (free) → schedule a week of posts in one sitting.
6. Ask happy clients to leave a Facebook recommendation, then add it in ⭐ Client reviews.

## Optional: your own domain

A name like `coachbakinam.com` costs about $10–15 per year from Namecheap, Cloudflare or GoDaddy. In GitHub → Settings → Pages → **Custom domain**, follow the instructions. HTTPS is free.

## If something looks wrong

- **The page is blank or prices are missing after an edit** → in GitHub, open the repository → **Commits** and look at the last change. Most often a quote `"` or comma was deleted in `texts.js`. Click the file → ✏️ → fix it, or undo the edit.
- **Double-clicking `index.html` on the computer shows an error** → that's normal. The site reads its prices from files, which only works online. Always check the live address.
- **The colours** are at the top of `assets/css/style.css` (`--plum`, `--gold`, `--cream`).

---

## دليل سريع لكوتش باكينام — تغيير الأسعار والعروض

1. افتحي **app.pagescms.org** وسجّلي الدخول بحساب GitHub.
2. اختاري **💰 Prices & offers / الأسعار والعروض**.
3. **لتغيير السعر:** غيّري الرقم في خانة **السعر** ثم اضغطي **Save**.
4. **لعمل خصم:** فعّلي **العرض مفعّل**، واكتبي **نسبة الخصم** واسم العرض وتاريخ انتهائه، ثم **Save**. الخصم سيختفي تلقائيًا بعد التاريخ.
5. انتظري دقيقة وافتحي الموقع لتري التغيير.
