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

  // How people reach you. Phone is shown as written; the dial link uses digits only.
  phone: "(443) 584-6062",
  email: "info@rsg-enterprise.com",

  // Optional: link to a photo of you in the /public folder, e.g. "/me.jpg".
  // Leave as "" to show your initials instead.
  ownerPhoto: "",

  // How fast you reply — keep it a promise you can keep
  replyTime: "same day",

  // Free trial: how many days a shop owner can use their new website before paying anything
  trialDays: 5,

  // Contact form key from https://web3forms.com. Enter info@rsg-enterprise.com
  // there, copy the "Access Key" they email you, and paste it between the quotes.
  // Until then, the form opens the visitor's email app instead.
  formAccessKey: "4d53d4c5-4882-422b-aee2-24e37b8bf322",
} as const

/** Digits-only phone for tap-to-call / text links. */
export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`
export const smsHref = `sms:${site.phone.replace(/[^\d+]/g, "")}`
