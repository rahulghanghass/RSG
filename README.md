# Your business website

A home page that sells your web design service, plus 8 sample sites for different kinds of local shops.

- **Home page:** `/`
- **Samples:** `/examples/barber-shop`, `/examples/laundromat`, `/examples/tailor-alterations`, `/examples/grocery-market`, `/examples/bakery`, `/examples/auto-repair`, `/examples/hair-nail-salon`, `/examples/pet-grooming`

---

## 1. What to swap in (about 15 minutes)

Open these files in VS Code. Only change the words **inside the quotes**.

### Must do before going live

| What | Where |
|---|---|
| Business name | `src/content/site.ts` → `businessName` |
| Your town or area | `src/content/site.ts` → `city` (right now it says "Your City") |
| Phone number | `src/content/site.ts` → `phone` |
| Email | `src/content/site.ts` → `email` |
| Browser tab title for Google | `index.html` → the `<title>` line (put your name and city in it) |

### Should do

| What | Where |
|---|---|
| Your photo | Put a square photo named `me.jpg` in the `public` folder, then set `ownerPhoto: "/me.jpg"` in `site.ts`. Until then, your first initial shows. |
| Prices | `src/content/site.ts` → `pricing` |
| Founding client offer | `src/pages/HomePage.tsx`: search for "Founding client offer". Change it or delete that box. |
| How fast you reply | `site.ts` → `replyTime` |

### Optional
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

## 3. Put it online for free (Netlify, about 10 minutes)

1. In the terminal, run `npm run build`. This creates a folder called `dist`.
2. Go to **https://app.netlify.com/drop** and sign up for free. Use your business email so form messages go there.
3. Drag the **`dist`** folder onto the page. Your site is live in seconds at an address like `something.netlify.app`.
4. Turn on the contact form: in Netlify, open your site → **Forms** → **Enable form detection**. Then drag the `dist` folder in again: **Deploys** → drag it onto the deploy area. Messages people send will appear under **Forms**, and Netlify can email them to you (**Forms → Form notifications**).
5. Fill in the form on your live site once to test it.

**Your own web address** (`rsg-enterprise.com`): in Netlify, go to **Domain management → Add a domain**, type `rsg-enterprise.com`, and follow the steps. Netlify shows you the settings to copy into the account where you bought the domain (GoDaddy, Namecheap, etc.). Leave your email settings (the "MX" records) alone so `info@rsg-enterprise.com` keeps working.

**Updating later:** edit the file, run `npm run build`, and drag `dist` in again.

---

## 4. How the design was made

The design comes from the **UI UX Pro Max** skill. You don't need to touch this; it's here for reference.

- `design-system/local-web-studio/MASTER.md`: colors, fonts and spacing for your main site
- `design-system/local-web-studio/pages/examples.md`: which skill match each sample site uses
- `SITE-COPY.md`: all the words on the site in one document, in case you move to a website builder
