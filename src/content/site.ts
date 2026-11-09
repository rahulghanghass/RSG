/**
 * ============================================================
 *  YOUR BUSINESS DETAILS — edit this file first.
 *  Everything in quotes "like this" shows up on your website.
 *  Change the words inside the quotes, keep the quotes.
 * ============================================================
 */

export const site = {
  // Your business name (shows in the top bar, footer, and browser tab)
  businessName: "RSG Enterprise",

  // Your first name — people hire a person, not a logo
  ownerName: "Rahul",

  // The town or area you serve, e.g. "Boca Raton" or "South Florida"
  city: "Your City",

  // How people reach you. Phone is shown as written; the dial link uses digits only.
  phone: "(443) 584-6062",
  email: "info@rsg-enterprise.com",

  // Optional: link to a photo of you in the /public folder, e.g. "/me.jpg".
  // Leave as "" to show your initials instead.
  ownerPhoto: "",

  // How fast you reply — keep it a promise you can keep
  replyTime: "same day",

  // Contact form key from https://web3forms.com (free). Enter info@rsg-enterprise.com
  // there, copy the "Access Key" they email you, and paste it between the quotes.
  // Until then, the form opens the visitor's email app instead.
  formAccessKey: "4d53d4c5-4882-422b-aee2-24e37b8bf322",
} as const

/** Your packages. Change the prices any time. */
export const pricing = {
  // Monthly care plan: hosting, small edits, keeping things running
  carePlan: { price: 40, label: "per month" },

  packages: [
    {
      name: "Starter",
      price: 500,
      bestFor: "Shops that just need to be found",
      features: [
        "One-page site that looks great on phones",
        "Tap-to-call, directions, and your hours up top",
        "Your services and prices listed clearly",
        "Linked to your Google listing",
        "Ready in about 1 week",
      ],
      highlight: false,
    },
    {
      name: "Main Street",
      price: 1000,
      bestFor: "Most local businesses",
      features: [
        "Everything in Starter",
        "Up to 5 pages (services, about, gallery, contact…)",
        "Photo gallery of your shop and work",
        "Contact form that sends straight to your email",
        "Help setting up your Google listing",
        "Ready in about 2 weeks",
      ],
      highlight: true,
    },
    {
      name: "Busy Shop",
      price: 1800,
      bestFor: "Shops that take bookings or orders",
      features: [
        "Everything in Main Street",
        "Online booking or order-ahead form",
        "Specials or menu you can update yourself",
        "English + one more language if you need it",
        "Ready in about 3 weeks",
      ],
      highlight: false,
    },
  ],
} as const

/** Digits-only phone for tap-to-call / text links. */
export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`
export const smsHref = `sms:${site.phone.replace(/[^\d+]/g, "")}`
