import type { LucideIcon } from "lucide-react"
import { Croissant, PawPrint, Scissors, Shirt, ShoppingBasket, Sparkles, WashingMachine, Wrench } from "lucide-react"

/**
 * SAMPLE SITES
 * These are made-up businesses that show what you can build.
 * Every sample page carries a clear "Sample site" banner so nobody
 * mistakes them for real shops. Swap in real client sites as you get them.
 */

export type Demo = {
  slug: string
  type: string // what kind of business, shown on cards
  name: string
  icon: LucideIcon
  layout: "split" | "centered" | "banner"
  /**
   * Fonts and colors come from UI UX Pro Max (`search.py "<business>" --design-system`).
   * `skillSource` records which skill match each sample uses.
   */
  skillSource: string
  /** Heading + body Google Fonts, and the Google Fonts query for each (loaded only when needed) */
  font: string
  fontQuery: string
  headingWeight?: number
  bodyFont: string
  bodyFontQuery: string
  theme: {
    bg: string // skill: background
    surface: string // skill: card
    text: string // skill: foreground
    muted: string // skill: muted_foreground
    primary: string // skill: primary (brand color: icons, hero panel)
    onPrimary: string // skill: on_primary
    cta: string // skill: accent (buttons)
    onCta: string // skill: on_accent
    ink: string // primary if it passes 4.5:1 on white, otherwise skill foreground
    line: string // skill: border
  }
  phone: string
  headline: string
  subline: string
  primaryCta: { label: string; kind: "call" | "book" | "directions" | "order" }
  badge: string
  address: string
  hours: [string, string][]
  servicesTitle: string
  services: { name: string; price: string; note?: string }[]
  feature: { title: string; body: string; items: string[] }
  reviews: { text: string; name: string }[]
  /** Shown to visitors on your main site: why this layout works for this kind of shop */
  whyItWorks: string[]
  /** One-line pitch shown on the example card */
  pitch: string
}

const weekHours = (weekday: string, sat: string, sun: string): [string, string][] => [
  ["Monday", weekday],
  ["Tuesday", weekday],
  ["Wednesday", weekday],
  ["Thursday", weekday],
  ["Friday", weekday],
  ["Saturday", sat],
  ["Sunday", sun],
]

export const demos: Demo[] = [
  {
    slug: "barber-shop",
    type: "Barber shop",
    name: "Sharp Corner Barbers",
    icon: Scissors,
    layout: "banner",
    // Skill had no barber palette (closest matches were off-topic), so colors are a dark/gold fallback.
    skillSource: "Typography: Retro Vintage. Colors: fallback (no barber match in skill data)",
    font: "Abril Fatface",
    fontQuery: "Abril+Fatface",
    headingWeight: 400,
    bodyFont: "Merriweather",
    bodyFontQuery: "Merriweather:wght@400;700",
    theme: { bg: "#121212", surface: "#1E1E1E", text: "#F5F5F4", muted: "#B8B2AD", primary: "#E7B65C", onPrimary: "#121212", cta: "#E7B65C", onCta: "#121212", ink: "#E7B65C", line: "#3A3A3A" },
    phone: "(555) 010-0101",
    headline: "Clean cuts. No long waits.",
    subline: "Walk in or grab a chair online. Fades, beard trims, and hot towel shaves since 2009.",
    primaryCta: { label: "Book a chair", kind: "book" },
    badge: "Walk-ins welcome",
    address: "214 Main St",
    hours: weekHours("9am – 7pm", "8am – 6pm", "Closed"),
    servicesTitle: "Cuts & prices",
    services: [
      { name: "Classic cut", price: "$25" },
      { name: "Skin fade", price: "$30" },
      { name: "Beard trim & line-up", price: "$15" },
      { name: "Cut + beard", price: "$38" },
      { name: "Hot towel shave", price: "$30" },
      { name: "Kids (12 & under)", price: "$18" },
    ],
    feature: {
      title: "See the wait before you come in",
      body: "Check how many people are ahead of you, or book a time and skip the line.",
      items: ["Online booking 24/7", "Text reminder before your cut", "Pick your favorite barber"],
    },
    reviews: [
      { text: "Best fade in town and they actually stick to the booking time.", name: "Marcus T." },
      { text: "Brought my son in for his first cut. Patient and friendly.", name: "Dana R." },
    ],
    whyItWorks: [
      "Prices are right on the page, so nobody calls just to ask",
      "Book button sits at the top, where thumbs reach first",
      "Walk-ins badge tells passers-by they can come right in",
    ],
    pitch: "Bookings and walk-ins, with prices people can see before they call.",
  },
  {
    slug: "laundromat",
    type: "Laundromat",
    name: "Bubbles & Spin Laundromat",
    icon: WashingMachine,
    layout: "centered",
    skillSource: "Home Services (local service business): Flat Design, Poppins / Open Sans",
    font: "Poppins",
    fontQuery: "Poppins:wght@600;700",
    bodyFont: "Open Sans",
    bodyFontQuery: "Open+Sans:wght@400;600;700",
    theme: { bg: "#EFF6FF", surface: "#FFFFFF", text: "#1E3A8A", muted: "#475569", primary: "#1E40AF", onPrimary: "#FFFFFF", cta: "#EA580C", onCta: "#000000", ink: "#1E40AF", line: "#BFDBFE" },
    phone: "(555) 010-0102",
    headline: "Clean laundry, done fast.",
    subline: "Big machines, card readers on every washer, free Wi-Fi, and drop-off wash & fold.",
    primaryCta: { label: "Get directions", kind: "directions" },
    badge: "Open 7 days · 6am – 11pm",
    address: "88 Oak Ave, next to the pharmacy",
    hours: weekHours("6am – 11pm", "6am – 11pm", "7am – 10pm"),
    servicesTitle: "Machines & prices",
    services: [
      { name: "Regular washer (20 lb)", price: "$3.50" },
      { name: "Large washer (40 lb)", price: "$6.75", note: "Fits a queen comforter" },
      { name: "Giant washer (60 lb)", price: "$9.00" },
      { name: "Dryers", price: "25¢ / 6 min" },
      { name: "Wash & fold drop-off", price: "$1.75 / lb", note: "Ready next day" },
    ],
    feature: {
      title: "Drop it off. Pick it up folded.",
      body: "Leave your laundry with us in the morning and pick it up clean and folded the next day.",
      items: ["15 lb minimum", "Free detergent & softener", "Text when it's ready"],
    },
    reviews: [
      { text: "Always clean, machines actually work, and the attendant is super helpful.", name: "Linda P." },
      { text: "Wash & fold saves me my whole Sunday.", name: "Jorge M." },
    ],
    whyItWorks: [
      "Machine sizes and prices answer the #1 question before it's asked",
      "Last-wash time shown so nobody shows up too late",
      "Wash & fold gets its own spot — that's where the extra money is",
    ],
    pitch: "Machine prices, hours, and a wash & fold service that sells itself.",
  },
  {
    slug: "tailor-alterations",
    type: "Alterations & tailoring",
    name: "Needle & Thread Alterations",
    icon: Shirt,
    layout: "split",
    skillSource: "Luxury/Premium Brand (fashion): premium black + gold, Cormorant / Montserrat",
    font: "Cormorant",
    fontQuery: "Cormorant:wght@600;700",
    bodyFont: "Montserrat",
    bodyFontQuery: "Montserrat:wght@400;600;700",
    theme: { bg: "#FAFAF9", surface: "#FFFFFF", text: "#0C0A09", muted: "#475569", primary: "#1C1917", onPrimary: "#FFFFFF", cta: "#A16207", onCta: "#FFFFFF", ink: "#1C1917", line: "#D6D3D1" },
    phone: "(555) 010-0103",
    headline: "Clothes that fit like they were made for you.",
    subline: "Hems, take-ins, zippers, and wedding dresses. Family-run, 25 years on the same block.",
    primaryCta: { label: "Call for a fitting", kind: "call" },
    badge: "Most jobs ready in 3–5 days",
    address: "41 Elm St, Suite B",
    hours: weekHours("10am – 6pm", "10am – 4pm", "Closed"),
    servicesTitle: "Common jobs",
    services: [
      { name: "Hem pants or jeans", price: "$15" },
      { name: "Take in waist", price: "$20" },
      { name: "Shorten sleeves", price: "$25" },
      { name: "Replace zipper", price: "$18" },
      { name: "Suit tailoring", price: "from $45" },
      { name: "Wedding & prom dresses", price: "from $150", note: "Free first fitting" },
    ],
    feature: {
      title: "Need it by Friday?",
      body: "Rush service is available for most jobs. Just ask when you drop off.",
      items: ["24-hour rush: +$10", "Free fitting for wedding parties", "Se habla español"],
    },
    reviews: [
      { text: "Fixed my wedding dress in a week and it fit perfectly.", name: "Priya S." },
      { text: "Fair prices and they remember your name.", name: "Tom W." },
    ],
    whyItWorks: [
      "Starting prices show it's affordable, before anyone walks in",
      "Turnaround time front and center — the first thing people ask",
      "Wedding work gets its own line: the biggest jobs of the year",
    ],
    pitch: "Clear starting prices and turnaround times that bring in big wedding jobs.",
  },
  {
    slug: "grocery-market",
    type: "Grocery & corner market",
    name: "Fresh Corner Market",
    icon: ShoppingBasket,
    layout: "banner",
    skillSource: "Grocery & Shopping List: Flat Design, fresh green + food amber, Rubik / Nunito Sans",
    font: "Rubik",
    fontQuery: "Rubik:wght@600;700",
    bodyFont: "Nunito Sans",
    bodyFontQuery: "Nunito+Sans:wght@400;600;700",
    theme: { bg: "#ECFDF5", surface: "#FFFFFF", text: "#0F172A", muted: "#475569", primary: "#059669", onPrimary: "#000000", cta: "#D97706", onCta: "#000000", ink: "#0F172A", line: "#E1F2ED" },
    phone: "(555) 010-0104",
    headline: "Your neighborhood market.",
    subline: "Fresh produce every morning, a full deli, and the hard-to-find foods from back home.",
    primaryCta: { label: "Call in an order", kind: "order" },
    badge: "Free delivery over $40",
    address: "500 Pine St",
    hours: weekHours("7am – 10pm", "7am – 10pm", "8am – 9pm"),
    servicesTitle: "This week's specials",
    services: [
      { name: "Mangoes", price: "3 for $2" },
      { name: "Chicken thighs", price: "$1.99 / lb" },
      { name: "Basmati rice, 10 lb", price: "$12.99" },
      { name: "Fresh bread (baked daily)", price: "$2.50" },
      { name: "Deli sandwich + drink", price: "$7.99" },
    ],
    feature: {
      title: "Order by phone, we'll bring it over",
      body: "Call or text your list and we'll deliver within 2 hours anywhere within 3 miles.",
      items: ["Free delivery over $40", "EBT/SNAP accepted", "Halal meat counter"],
    },
    reviews: [
      { text: "They carry the spices I can't find anywhere else.", name: "Fatima A." },
      { text: "Delivery is quick and the owner always throws in something extra.", name: "Kevin L." },
    ],
    whyItWorks: [
      "Weekly specials give regulars a reason to check back",
      "Delivery and EBT are easy to spot — they decide where people shop",
      "Owner can update specials from a phone in two minutes",
    ],
    pitch: "Weekly specials and phone delivery that keep regulars coming back.",
  },
  {
    slug: "bakery",
    type: "Bakery",
    name: "Sunrise Bakery",
    icon: Croissant,
    layout: "centered",
    skillSource: "Bakery/Cafe: Vibrant & Block-based, warm brown + cream, Playfair Display SC / Karla",
    font: "Playfair Display SC",
    fontQuery: "Playfair+Display+SC:wght@700",
    bodyFont: "Karla",
    bodyFontQuery: "Karla:wght@400;600;700",
    theme: { bg: "#FEF3C7", surface: "#FFFFFF", text: "#78350F", muted: "#475569", primary: "#92400E", onPrimary: "#FFFFFF", cta: "#92400E", onCta: "#FFFFFF", ink: "#92400E", line: "#FDE68A" },
    phone: "(555) 010-0105",
    headline: "Baked fresh every morning.",
    subline: "Breads, pastries, and custom cakes made from scratch, right here on Market St.",
    primaryCta: { label: "Order a cake", kind: "order" },
    badge: "Fresh bread out by 7am",
    address: "19 Market St",
    hours: weekHours("6am – 3pm", "6am – 4pm", "7am – 1pm"),
    servicesTitle: "Favorites",
    services: [
      { name: "Butter croissant", price: "$3.25" },
      { name: "Sourdough loaf", price: "$7" },
      { name: "Cinnamon roll", price: "$4" },
      { name: "Dozen cookies", price: "$14" },
      { name: "Custom birthday cake", price: "from $45", note: "Order 3 days ahead" },
    ],
    feature: {
      title: "Custom cakes for any party",
      body: "Tell us the date, the size, and the flavor. We'll call you to confirm the details.",
      items: ["Order 3 days ahead", "Gluten-free options", "Pick up or local delivery"],
    },
    reviews: [
      { text: "The croissants sell out by 10 for a reason.", name: "Elena G." },
      { text: "Our daughter's birthday cake was exactly what she wanted.", name: "Chris B." },
    ],
    whyItWorks: [
      "Cake orders come in through the site instead of a busy phone line",
      "\"Order 3 days ahead\" sets expectations before anyone is disappointed",
      "Early-morning hours shown up top for the commuter crowd",
    ],
    pitch: "Cake orders come in online, so the phone stops ringing during the rush.",
  },
  {
    slug: "auto-repair",
    type: "Auto repair",
    name: "Steady Wrench Auto Repair",
    icon: Wrench,
    layout: "split",
    skillSource: "Automotive: premium dark + action red. Typography: Bold Statement (Bebas Neue / Source Sans 3)",
    font: "Bebas Neue",
    fontQuery: "Bebas+Neue",
    headingWeight: 400,
    bodyFont: "Source Sans 3",
    bodyFontQuery: "Source+Sans+3:wght@400;600;700",
    theme: { bg: "#F8FAFC", surface: "#FFFFFF", text: "#0F172A", muted: "#475569", primary: "#1E293B", onPrimary: "#FFFFFF", cta: "#DC2626", onCta: "#FFFFFF", ink: "#1E293B", line: "#E2E8F0" },
    phone: "(555) 010-0106",
    headline: "Honest repairs. Fair prices.",
    subline: "Brakes, oil changes, check-engine lights, and AC. We call you before doing any work.",
    primaryCta: { label: "Get a free estimate", kind: "call" },
    badge: "12-month / 12,000-mile warranty",
    address: "1200 Industrial Blvd",
    hours: weekHours("7:30am – 6pm", "8am – 2pm", "Closed"),
    servicesTitle: "Popular services",
    services: [
      { name: "Oil change (synthetic blend)", price: "$49" },
      { name: "Brake pads (per axle)", price: "from $149" },
      { name: "Check-engine diagnosis", price: "$89", note: "Free if we do the repair" },
      { name: "AC recharge", price: "from $129" },
      { name: "State inspection", price: "$35" },
    ],
    feature: {
      title: "No surprises on your bill",
      body: "We send you a photo of the problem and a price by text. Nothing gets fixed until you say yes.",
      items: ["Free estimates", "Photo updates by text", "Ride to work available"],
    },
    reviews: [
      { text: "Told me I didn't need the repair the dealer quoted. Saved me $600.", name: "Anthony K." },
      { text: "Fast, honest, and they text you pictures of everything.", name: "Sarah N." },
    ],
    whyItWorks: [
      "Trust comes first: warranty and \"we call before any work\" up top",
      "Starting prices take away the fear of the unknown bill",
      "Free-estimate button turns a nervous visitor into a phone call",
    ],
    pitch: "Builds trust with warranties and upfront prices, the things people worry about most.",
  },
  {
    slug: "hair-nail-salon",
    type: "Hair & nail salon",
    name: "Glow Hair & Nails",
    icon: Sparkles,
    layout: "centered",
    skillSource: "Beauty/Spa/Wellness Service: Soft UI Evolution, soft pink + lavender, Playfair Display / Inter",
    font: "Playfair Display",
    fontQuery: "Playfair+Display:wght@600;700",
    bodyFont: "Inter",
    bodyFontQuery: "Inter:wght@400;600;700",
    theme: { bg: "#FDF2F8", surface: "#FFFFFF", text: "#831843", muted: "#475569", primary: "#EC4899", onPrimary: "#000000", cta: "#8B5CF6", onCta: "#000000", ink: "#831843", line: "#FBCFE8" },
    phone: "(555) 010-0107",
    headline: "Feel like yourself again.",
    subline: "Color, cuts, blowouts, gel nails, and lashes. Book online in under a minute.",
    primaryCta: { label: "Book an appointment", kind: "book" },
    badge: "New clients: 15% off first visit",
    address: "77 Lake Rd, Plaza Center",
    hours: weekHours("10am – 8pm", "9am – 6pm", "11am – 5pm"),
    servicesTitle: "Services",
    services: [
      { name: "Women's cut & style", price: "$55" },
      { name: "Full color", price: "from $90" },
      { name: "Blowout", price: "$40" },
      { name: "Gel manicure", price: "$38" },
      { name: "Pedicure", price: "$45" },
      { name: "Lash extensions", price: "from $120" },
    ],
    feature: {
      title: "Book any time, even at midnight",
      body: "Pick your service, your stylist, and your time. You'll get a reminder the day before.",
      items: ["Online booking 24/7", "Gift cards available", "Bridal parties welcome"],
    },
    reviews: [
      { text: "Booked at 11pm, got in the next morning. Love my color.", name: "Ashley M." },
      { text: "My nails lasted three weeks. Finally found my salon.", name: "Nicole D." },
    ],
    whyItWorks: [
      "Online booking catches customers when the salon is closed",
      "New-client offer turns a first look into a first visit",
      "Elegant look matches what customers expect to pay",
    ],
    pitch: "Takes bookings around the clock, even while the salon is closed.",
  },
  {
    slug: "pet-grooming",
    type: "Pet grooming",
    name: "Happy Paws Grooming",
    icon: PawPrint,
    layout: "split",
    skillSource: "Pet Tech: Claymorphism, playful orange + trust blue, Varela Round / Nunito Sans",
    font: "Varela Round",
    fontQuery: "Varela+Round",
    headingWeight: 400,
    bodyFont: "Nunito Sans",
    bodyFontQuery: "Nunito+Sans:wght@400;600;700",
    theme: { bg: "#FFF7ED", surface: "#FFFFFF", text: "#9A3412", muted: "#475569", primary: "#F97316", onPrimary: "#0F172A", cta: "#2563EB", onCta: "#FFFFFF", ink: "#9A3412", line: "#FED7AA" },
    phone: "(555) 010-0108",
    headline: "Gentle grooming for happy pets.",
    subline: "Baths, haircuts, and nail trims for dogs and cats of every size. No cages, ever.",
    primaryCta: { label: "Book a groom", kind: "book" },
    badge: "Cage-free & calm",
    address: "302 Maple Dr",
    hours: weekHours("8am – 5pm", "8am – 3pm", "Closed"),
    servicesTitle: "Grooming prices",
    services: [
      { name: "Bath & brush (small dog)", price: "$40" },
      { name: "Bath & brush (large dog)", price: "$60" },
      { name: "Full groom & haircut", price: "from $65" },
      { name: "Nail trim", price: "$15", note: "Walk-ins OK" },
      { name: "Cat grooming", price: "from $70" },
    ],
    feature: {
      title: "We'll text you when they're ready",
      body: "Drop off in the morning. We send a photo when your pet is clean and happy.",
      items: ["Cage-free grooming", "Photo update by text", "Senior & anxious pets welcome"],
    },
    reviews: [
      { text: "My nervous rescue actually wagged his tail on the way in.", name: "Rachel F." },
      { text: "Love the photo they text me. Looks like a new dog every time.", name: "Ben O." },
    ],
    whyItWorks: [
      "Calms the worry: \"cage-free\" and photo updates up top",
      "Prices by dog size answer the first question pet owners have",
      "Friendly look matches how people feel about their pets",
    ],
    pitch: "Calms nervous pet owners with clear prices and photo updates.",
  },
]

export const findDemo = (slug: string | undefined) => demos.find((d) => d.slug === slug)

/** Other kinds of shops you serve — shown as a list on the home page */
export const moreBusinessTypes = [
  "Restaurants & cafés",
  "Florists",
  "Gyms & studios",
  "Cleaning services",
  "Dry cleaners",
  "Phone repair",
  "Daycares",
  "Plumbers & electricians",
  "Retail & gift shops",
  "Shoe repair",
  "Tutoring centers",
  "Food trucks",
]
