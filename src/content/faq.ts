import { demos } from "./demos"
import { site } from "./site"

/**
 * QUESTIONS & ANSWERS
 * Used by the search box and by the "Questions" section on the home page.
 *
 * - `question` and `answer`: what people see. Edit freely.
 * - `keywords`: extra words people might type that should find this answer.
 * - `link`: optional button under the answer.
 * - `onPage: true`: also shown in the Questions section at the bottom of the home page.
 */

export type Faq = {
  id: string
  question: string
  answer: string
  keywords: string[]
  link?: { label: string; to: string }
  onPage?: boolean
  /** Shown as a suggestion before anything is typed */
  popular?: boolean
  /** A sample shop's price list */
  priceList?: boolean
}

const contact = { label: "Get in touch", to: "/#contact" }

const general: Faq[] = [
  {
    id: "what-we-do",
    question: `What does ${site.businessName} do?`,
    answer: `${site.businessName} builds simple, good-looking websites for local businesses: barber shops, laundromats, tailors, corner markets, bakeries, salons, auto shops and more. You see a sample of your own site before you decide.`,
    keywords: ["about", "business", "who are you", "services", "company", "what do you do", "web design", "website"],
    link: { label: "See example sites", to: "/#examples" },
    popular: true,
  },
  {
    id: "website-cost",
    question: "How much does a website cost?",
    answer: `Every shop is different, so there's no one set price. Call or text me at ${site.phone} and tell me about your shop, and I'll give you a straight answer.`,
    keywords: ["price", "pricing", "cost", "how much", "charge", "fee", "rate", "quote", "budget", "expensive", "cheap", "afford", "per hour", "hourly", "monthly"],
    link: contact,
    popular: true,
  },
  {
    id: "how-long",
    question: "How long does it take?",
    answer: "You'll see your sample within a few days. Most sites are finished and online in 1 to 3 weeks, depending on how many pages you need.",
    keywords: ["time", "long", "fast", "quick", "days", "weeks", "turnaround", "when", "ready", "deadline", "timeline"],
    onPage: true,
    popular: true,
  },
  {
    id: "how-it-works",
    question: "How does it work?",
    answer: "1. We talk for 15 minutes, by phone or at your shop. 2. I build a sample of your site with your name, services and hours. 3. You decide. Like it? We finish it and put it online. Don't like it? No pressure.",
    keywords: ["process", "steps", "start", "begin", "get started", "how do i", "next"],
    link: { label: "See how it works", to: "/#how-it-works" },
    popular: true,
  },
  {
    id: "sample-first",
    question: "Can I see my website before I decide?",
    answer: "Yes. After a short chat, I build a real sample of your site and send you the link. You look at it on your own phone and decide from there.",
    keywords: ["sample", "preview", "demo", "try", "before", "mockup", "see first", "trial"],
    link: { label: "Ask for a sample", to: "/#contact" },
  },
  {
    id: "business-types",
    question: "What kinds of businesses do you work with?",
    answer: "Any local business that serves customers in person: barber shops, salons, laundromats, tailors, grocery and corner stores, bakeries, restaurants, auto repair, pet groomers, florists, gyms, cleaning services, daycares and more.",
    keywords: ["type", "kind", "industry", "restaurant", "florist", "gym", "cleaning", "daycare", "store", "shop", "retail", "plumber", "electrician"],
    link: { label: "See example sites", to: "/#examples" },
  },
  {
    id: "included",
    question: "What's included in every website?",
    answer: "A site that looks great on phones, tap-to-call and tap-for-directions buttons, your hours up front, your services, a Google listing hookup, fast loading, and easy changes: just text me.",
    keywords: ["include", "features", "get", "comes with", "what do i get", "package"],
  },
  {
    id: "phones",
    question: "Will my website work on phones?",
    answer: "Yes. Every site is built for phones first, because that's where most of your customers will look you up. It works on tablets and computers too.",
    keywords: ["mobile", "phone", "iphone", "android", "tablet", "responsive", "small screen"],
  },
  {
    id: "google",
    question: "Will my business show up on Google?",
    answer: "I connect your website to your Google listing and set it up properly, so people searching nearby can find your hours, phone number and directions.",
    keywords: ["google", "search", "seo", "found", "maps", "listing", "rank", "near me"],
  },
  {
    id: "facebook",
    question: "I already have a Facebook page and a Google listing. Do I really need a website?",
    answer: "Those are great, and I'll link them all together. But a website is the one place you control: your services, your photos, your hours, no ads from other shops next to yours. It also helps you show up higher on Google.",
    keywords: ["facebook", "instagram", "social", "already have", "need", "why", "yelp"],
    onPage: true,
  },
  {
    id: "not-techy",
    question: "I'm not good with computers. Is that a problem?",
    answer: "Not at all. You don't have to touch anything technical. You tell me what you want, and I do the rest. When something needs changing later, just text me.",
    keywords: ["computer", "technical", "tech", "hard", "difficult", "easy", "know how", "skills"],
    onPage: true,
  },
  {
    id: "dont-like",
    question: "What if I don't like the sample?",
    answer: "Then we stop there, no pressure. I only want to build something you're proud to show customers.",
    keywords: ["dont like", "not happy", "change mind", "cancel", "obligation", "pressure", "refund"],
    onPage: true,
  },
  {
    id: "changes",
    question: "How do I update my hours or services later?",
    answer: "Just send me a text or email with the change, like new hours, holiday closures, a new service or new photos, and I'll update it for you.",
    keywords: ["update", "change", "edit", "hours", "holiday", "closed", "new", "later", "modify"],
  },
  {
    id: "upkeep",
    question: "Who keeps the site running after it goes live?",
    answer: "I do. I keep it online, safe and up to date, and I make small changes like new hours or photos whenever you need them.",
    keywords: ["maintenance", "hosting", "support", "running", "secure", "safe", "after", "down", "broken"],
    onPage: true,
  },
  {
    id: "ownership",
    question: "Who owns the website?",
    answer: "You do. Your web address is registered in your name, and if you ever want to move on, I hand everything over.",
    keywords: ["own", "owner", "domain", "web address", "mine", "leave", "move"],
    onPage: true,
  },
  {
    id: "language",
    question: "Can my website be in Spanish or another language?",
    answer: "Yes. I can build your site in English plus a second language, so more of your customers can read it.",
    keywords: ["spanish", "language", "bilingual", "translate", "espanol", "hindi", "chinese", "arabic"],
    onPage: true,
  },
  {
    id: "need-from-me",
    question: "What do you need from me?",
    answer: "About 15 minutes to talk, your logo if you have one, and a few photos of your shop and your work. No photos? I can take some when I stop by.",
    keywords: ["need", "provide", "send", "logo", "photos", "pictures", "prepare", "information"],
    onPage: true,
  },
  {
    id: "booking",
    question: "Can customers book appointments or order online?",
    answer: "Yes. I can add online booking (great for barbers, salons and groomers) or an order-ahead form (great for bakeries and markets). See the barber, salon and bakery samples for how it looks.",
    keywords: ["book", "booking", "appointment", "schedule", "reserve", "order", "online order", "pickup", "delivery"],
    link: { label: "See the salon sample", to: "/examples/hair-nail-salon" },
  },
  {
    id: "menu-specials",
    question: "Can my site show my menu, price list or weekly specials?",
    answer: "Yes. Your services and prices, a menu, or weekly specials can all go on your site, and I'll update them whenever they change. The market and bakery samples show how.",
    keywords: ["menu", "specials", "deals", "list", "price list", "offers", "sale", "products"],
    link: { label: "See the market sample", to: "/examples/grocery-market" },
  },
  {
    id: "redo",
    question: "I already have a website. Can you redo it?",
    answer: "Yes. Send me the link and I'll show you a sample of what a fresh version could look like.",
    keywords: ["redesign", "redo", "existing", "old", "outdated", "current website", "fix", "improve"],
    link: contact,
  },
  {
    id: "messages",
    question: "Can customers send me messages through my site?",
    answer: "Yes. I can add a simple contact form that sends messages straight to your email, plus tap-to-call and tap-to-text buttons.",
    keywords: ["contact form", "message", "email", "inquiry", "leads", "text"],
  },
  {
    id: "who",
    question: "Who will I be working with?",
    answer: `With me, ${site.ownerName}. Not a call center, not a different person every time. You'll have my cell number, and I answer it.`,
    keywords: ["who", "person", "owner", "team", "agency", "freelancer", site.ownerName.toLowerCase()],
  },
  {
    id: "area",
    question: "Do you work with businesses in my area?",
    answer: `I work with local businesses. Call or text me at ${site.phone} and tell me where your shop is.`,
    keywords: ["area", "location", "near", "city", "town", "where", "local", "nearby", "travel", "visit"],
    link: contact,
  },
  {
    id: "contact",
    question: "How do I get in touch?",
    answer: `Call or text ${site.phone}, email ${site.email}, or use the form at the bottom of the page. I reply ${site.replyTime}.`,
    keywords: ["contact", "call", "phone", "email", "reach", "talk", "number", "text", "message"],
    link: contact,
    popular: true,
  },
  {
    id: "reply-time",
    question: "How fast do you reply?",
    answer: `I reply ${site.replyTime}. If it's urgent, call or text ${site.phone}.`,
    keywords: ["reply", "respond", "response", "answer", "wait", "hear back"],
  },
  {
    id: "samples-real",
    question: "Are the example businesses real?",
    answer: "No. They're made-up shops that show what your site could look like. Each one is built for a different kind of business.",
    keywords: ["real", "fake", "examples", "samples", "portfolio", "made up", "clients"],
    link: { label: "See example sites", to: "/#examples" },
  },
]

/** Extra words people might type for each sample shop */
const shopWords: Record<string, string[]> = {
  "barber-shop": ["haircut", "hair cut", "cut", "fade", "beard", "shave", "trim", "barber", "kids cut", "men"],
  laundromat: ["laundry", "wash", "washer", "dryer", "dry", "fold", "wash and fold", "comforter", "clothes", "lb", "pound"],
  "tailor-alterations": ["tailor", "alteration", "hem", "pants", "jeans", "zipper", "suit", "sleeves", "wedding dress", "prom", "sewing", "clothes"],
  "grocery-market": ["grocery", "market", "store", "food", "specials", "mango", "chicken", "rice", "bread", "deli", "sandwich", "delivery", "ebt", "snap", "halal"],
  bakery: ["bakery", "cake", "birthday cake", "bread", "croissant", "cookies", "cinnamon roll", "sourdough", "pastry", "gluten free"],
  "auto-repair": ["auto", "car", "mechanic", "oil change", "oil", "brakes", "brake pads", "check engine", "ac", "inspection", "repair"],
  "hair-nail-salon": ["salon", "hair", "nails", "manicure", "pedicure", "gel", "color", "blowout", "lashes", "women", "beauty"],
  "pet-grooming": ["pet", "dog", "cat", "grooming", "groomer", "bath", "nail trim", "puppy"],
}

/** One "price list" answer per sample shop, built from the sample sites themselves. */
const priceLists: Faq[] = demos.map((d) => ({
  id: `prices-${d.slug}`,
  question: `${d.type} prices (sample: ${d.name})`,
  answer: d.services.map((s) => `${s.name}${s.note ? ` (${s.note})` : ""}: ${s.price}`).join(" · "),
  // Price words ("price", "how much"...) are handled by the search itself.
  keywords: [
    d.type.toLowerCase(),
    ...(shopWords[d.slug] ?? []),
    ...d.services.map((s) => s.name.toLowerCase()),
  ],
  link: { label: `See the ${d.type.toLowerCase()} sample`, to: `/examples/${d.slug}#d-services` },
  priceList: true,
}))

export const faqs: Faq[] = [...general, ...priceLists]
export const pageFaqs = faqs.filter((f) => f.onPage)
export const popularFaqs = faqs.filter((f) => f.popular)
