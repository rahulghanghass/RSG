# Your business website

A home page that sells your web design service, plus 8 sample sites for different kinds of local shops.

- **Home page:** `/`
- **Samples:** `/examples/barber-shop`, `/examples/laundromat`, `/examples/tailor-alterations`, `/examples/grocery-market`, `/examples/bakery`, `/examples/auto-repair`, `/examples/hair-nail-salon`, `/examples/pet-grooming`

---

## 1. Your details

Open these files in VS Code. Only change the words **inside the quotes**.

### Already filled in

| What | Current value | Where to change it |
|---|---|---|
| Business name | RSG Enterprise | `src/content/site.ts` → `businessName` (and the `<title>` line in `index.html`) |
| Phone number | (443) 584-6062 | `src/content/site.ts` → `phone` |
| Email | info@rsg-enterprise.com | `src/content/site.ts` → `email` |
| Contact form key | Web3Forms key | `src/content/site.ts` → `formAccessKey` |

The site doesn't name a city or area anywhere.

### Should do

| What | Where |
|---|---|
| Your photo | Put a square photo named `me.jpg` in the `public` folder, then set `ownerPhoto: "/me.jpg"` in `site.ts`. Until then, your first initial shows. |
| How fast you reply | `site.ts` → `replyTime` |

### Optional
- **Search box questions & answers ("Ask me about the business…"):** `src/content/faq.ts`. Add a question by copying one block and changing the words. `keywords` are other words people might type. Sample shop prices come from `src/content/demos.ts` automatically. A link like `rsg-enterprise.com/?ask=haircut` opens the search already filled in.
- Any other wording on the home page: `src/pages/HomePage.tsx`. Every section is labeled.
- The sample shops (names, prices, text): `src/content/demos.ts`.
- When you land a real client, add their site to the examples. A real one beats any sample.

---

## 2. See it on your computer

Open a terminal in VS Code (**Terminal → New Terminal**) and run:

```
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173). Changes show up as soon as you save a file.

---

## 3. Put it online (Cloudflare Pages + GitHub, free)

The code lives at https://github.com/rahulghanghass/RSG.

1. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git**, and pick the **RSG** repo.
2. Use these build settings:
   - **Framework preset:** Vite (or "None")
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Click **Save and Deploy**. Your site is live at an address like `rsg.pages.dev`.
4. **Your own web address:** open the project → **Custom domains → Set up a custom domain** → type `rsg-enterprise.com`, then repeat for `www.rsg-enterprise.com`. If the domain is already in your Cloudflare account, it's set up for you. Don't touch your email ("MX") records, so `info@rsg-enterprise.com` keeps working.

**Updating later:** every change pushed to GitHub goes live by itself in about a minute.

### Turn on the contact form (5 minutes)
1. Go to **https://web3forms.com**, enter `info@rsg-enterprise.com`, and get your free **Access Key** by email.
2. Paste it into `src/content/site.ts` → `formAccessKey: "paste-key-here"`, then push to GitHub.
3. Send yourself a test message from the live site.

Until you add the key, the form still works: it opens the visitor's email app with their message ready to send to you.

Links like `/examples/barber-shop` work on Cloudflare without extra settings, because the site has no `404.html` file. Don't add one.

---

## 4. How the design was made

The design comes from the **UI UX Pro Max** skill. You don't need to touch this; it's here for reference.

- `design-system/local-web-studio/MASTER.md`: colors, fonts and spacing for your main site
- `design-system/local-web-studio/pages/examples.md`: which skill match each sample site uses
- `SITE-COPY.md`: all the words on the site in one document, in case you move to a website builder
