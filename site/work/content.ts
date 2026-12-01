import type { Fact } from "@keystonepzjr/marketing-design-system/facts";
import type { GallerySite } from "@keystonepzjr/marketing-design-system/gallery";
import type { Hue } from "@keystonepzjr/marketing-design-system/hue";
import type { IconName } from "@keystonepzjr/marketing-design-system/icon";
import type { ShapeName } from "@keystonepzjr/marketing-design-system/shape";
import type { Stat } from "@keystonepzjr/marketing-design-system/stats";
import type { Study } from "@keystonepzjr/marketing-design-system/study-card";
import type { ViewerSite } from "@keystonepzjr/marketing-design-system/viewer";

// The work pages' words. Sentence case, short sentences, no dashes. What an owner said is theirs
// as they said it.

export const WORK = {
  title: "Our work",
  h1: "Beautiful websites, ads, social and content that grow your business.",
  lead: "Designed to convert and built to rank, your website is the foundation of five connected engines that run your marketing.",
  build: { label: "Build my website", prompt: "Build a new website for my business." },
  stories: {
    h2: "Stories from businesses on Keystone.",
    lead: "Three owners, what they handed to Keystone and what came back.",
    cta: "Read the story",
  },
  gallery: {
    h2: "Websites Keystone built.",
    lead: "Every one is live. Open one to see it as a visitor would, on a desktop, a tablet or a phone.",
    jump: "See the websites",
    open: "View fullscreen",
    view: (name: string) => `View ${name}`,
    title: "Keystone gallery",
  },
  close: {
    h2: "Your business could be next.",
    placeholder: "Ask Keystone to build my website",
  },
} as const;

/** The websites in the gallery, each a tile placed in the mosaic and the site the viewer opens. */
export const GALLERY: readonly (GallerySite & ViewerSite & { area: string })[] = [
  {
    name: "Izakali body practice",
    url: "https://keystone-site-prod-dulce-luna-massage-wellnes-gfm36wi3.rahul-0b6.workers.dev/",
    image: "/work/gallery/izakali.webp",
    area: "1 / 1 / 13 / 5",
  },
  {
    name: "House of Aesthetics",
    url: "https://keystone-site-prod-house-of-aesthetics-o9vcdsfn.rahul-0b6.workers.dev/",
    image: "/work/gallery/house-of-aesthetics.webp",
    area: "1 / 5 / 7 / 7",
  },
  {
    name: "DreFadez Barber",
    url: "https://keystone-site-prod-drefadez-hvzjaquz.rahul-0b6.workers.dev/",
    image: "/work/gallery/drefadez.webp",
    area: "7 / 5 / 13 / 7",
  },
  {
    name: "Ora Medical Clinic",
    url: "https://keystone-site-prod-ora-medical-clinic-wniko3sf.rahul-0b6.workers.dev/",
    image: "/work/gallery/ora-medical-clinic.webp",
    area: "13 / 1 / 19 / 3",
  },
  {
    name: "Jesse’s Barbershop & Tattoo",
    url: "https://keystone-site-prod-jesse-s-barbershop-2-b2zum1m8.rahul-0b6.workers.dev/",
    image: "/work/gallery/jesses-barbershop.webp",
    area: "13 / 3 / 19 / 5",
  },
  {
    name: "X2Talent Recruiting",
    url: "https://keystone-site-prod-x2talent-t7540oy7.rahul-0b6.workers.dev/",
    image: "/work/gallery/x2talent.webp",
    area: "13 / 5 / 19 / 7",
  },
  {
    name: "Davin Security",
    url: "https://keystone-site-prod-davin-security-wqpbsfjs.rahul-0b6.workers.dev/",
    image: "/work/gallery/davin-security.webp",
    area: "19 / 1 / 25 / 3",
  },
  {
    name: "EntheaCare",
    url: "https://keystone-site-prod-enthea-care-mwv8s7a3.rahul-0b6.workers.dev/",
    image: "/work/gallery/entheacare.webp",
    area: "25 / 1 / 31 / 3",
  },
  {
    name: "Lune Bodywork",
    url: "https://keystone-site-prod-rebeccaeberhardtcmt-7igkyq6p.rahul-0b6.workers.dev/",
    image: "/work/gallery/lune-bodywork.webp",
    area: "19 / 3 / 31 / 7",
  },
];

/** What a business has from Keystone. One of the platform's five parts takes its hue and shape
    from the homepage; anything else is slate. */
type Service = { label: string; hue: Hue; shape?: ShapeName };

const ADS: Service = { label: "Ads", hue: "tangerine", shape: "diamond" };
const WEBSITE: Service = { label: "Website", hue: "blue", shape: "circle" };
const SOCIAL: Service = { label: "Social", hue: "purple", shape: "hexagon" };
const FRONT_DESK: Service = { label: "AI front desk", hue: "pink", shape: "wedge" };
const other = (label: string): Service => ({ label, hue: "slate" });

/** One of the six things Keystone runs for a business, on a study's stack. */
type StackCell = { title: string; body: string };
export type StackId = "website" | "ads" | "front-desk" | "content" | "reviews" | "reporting";

export const STACK_LOOK: Record<StackId, { icon: IconName; hue: Hue; shape: ShapeName }> = {
  website: { icon: "globe", hue: "blue", shape: "circle" },
  ads: { icon: "megaphone", hue: "tangerine", shape: "diamond" },
  "front-desk": { icon: "chat", hue: "pink", shape: "wedge" },
  content: { icon: "newspaper", hue: "sky", shape: "quarter" },
  reviews: { icon: "star", hue: "amber", shape: "triangle" },
  reporting: { icon: "chart", hue: "pear", shape: "square" },
};

const REPORTING: StackCell = {
  title: "Reporting",
  body: "Ads, leads, bookings and reviews tracked in one place.",
};

/** The sections of a study, in the order they are read. */
export const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "business", label: "The business" },
  { id: "shift", label: "The shift" },
  { id: "funnel", label: "The funnel" },
  { id: "stack", label: "The stack" },
  { id: "result", label: "The result" },
] as const;

/** A business's story, at /case-studies/<slug>. */
export type CaseStudy = {
  slug: string;
  name: string;
  hue: Hue;
  /** The card on Our work. */
  card: Study;
  h1: string;
  /** What the page is, for a search result. */
  description: string;
  /** What kind of business, over the headline. */
  category: string;
  facts: readonly Fact[];
  services: readonly Service[];
  photos: Record<"header" | "studio" | "result", { src: string; alt: string }>;
  intro: { period: string; stats: readonly Stat[]; note: string };
  overview: { body: string; items: readonly string[]; stats: readonly Stat[] };
  business: { h2: string; body: readonly string[]; quote: string; by: string };
  shift: {
    before: { label: string; stats: readonly Stat[]; lines: readonly string[] };
    after: { label: string; stats: readonly Stat[]; lines: readonly string[] };
    /** What the owner might say looking at the after. */
    tag: string;
  };
  funnel: {
    h2: string;
    lead: string;
    rows: readonly { label: string; value: string; share: number }[];
    note: string;
  };
  stack: { h2: string; lead: string; cells: Record<StackId, StackCell> };
  result: { quote: string; by: string; h2: string; body: readonly string[] };
  /** Their website, live. */
  url: string;
};

const photos = (slug: string, alts: Record<"header" | "studio" | "result", string>) => ({
  header: { src: `/work/${slug}/header.webp`, alt: alts.header },
  studio: { src: `/work/${slug}/studio.webp`, alt: alts.studio },
  result: { src: `/work/${slug}/result.webp`, alt: alts.result },
});

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "palm-coast-zivel",
    name: "Palm Coast Zivel",
    hue: "teal",
    card: {
      name: "Palm Coast Zivel",
      category: "Recovery and wellness",
      summary:
        "Kelly Lang had a beautiful wellness studio and real demand, but follow-up was manual and leads were slipping through the cracks. Then Keystone gave him one system to run it all.",
      period: "In the first four months",
      stats: [
        { value: "257", label: "Leads tracked" },
        { value: "14", label: "New members" },
        { value: "1", label: "New sales hire" },
      ],
      image: { src: "/work/palm-coast-zivel/site.webp", alt: "The Palm Coast Zivel website" },
    },
    h1: "How Keystone helped Palm Coast Zivel turn lead gen into a new hire.",
    description:
      "How a recovery studio in Palm Coast, FL went from manual follow-up to 257 tracked leads, 14 new members and a new sales hire on Keystone.",
    category: "Wellness and recovery",
    facts: [
      { label: "Location", value: "Palm Coast, FL" },
      { label: "Owners", value: "Nikki Lang and Kelly Lang" },
      { label: "On Keystone since", value: "February 2026" },
    ],
    services: [
      ADS,
      other("Sales calls"),
      SOCIAL,
      { ...FRONT_DESK, label: "Phone answering" },
      other("High-volume messaging"),
      other("Multi-location campaigns"),
    ],
    photos: photos("palm-coast-zivel", {
      header: "Owners Nikki and Kelly Lang outside the Palm Coast Zivel storefront",
      studio: "The infrared sauna inside the Zivel studio",
      result: "The Zivel reception desk",
    }),
    intro: {
      period: "In the first four months",
      stats: [
        { value: "257", label: "Leads tracked" },
        { value: "22", label: "Consults booked" },
        { value: "14", label: "New members" },
        { value: "5", star: true, label: "Average rating" },
      ],
      note: "Real figures pulled from Keystone as of June 2026.",
    },
    overview: {
      body: "Palm Coast Zivel is a performance and recovery studio in Palm Coast, FL: sauna, cryotherapy, red light, float, compression and body contouring. Keystone replaced a patchwork of manual follow-up with one connected system. Managed Meta ads, a website built to convert and an AI front desk that texts every new lead back in under a minute.",
      items: [
        "257 leads captured and tracked in the Keystone CRM since going live.",
        "22 consults booked and 14 leads converted to paying members.",
        "A wall of 5-star reviews and weekly blog posts, all run from one platform.",
        "An AI front desk sent 12,515 follow-up texts, reaching 243 distinct leads.",
        "Over 71k impressions and 8k clicks at about 12¢ a click.",
      ],
      stats: [
        { value: "8,000", label: "Ad clicks" },
        { value: "47", label: "Hot leads flagged" },
        { value: "14", label: "New members" },
      ],
    },
    business: {
      h2: "A recovery studio built on great in-person experiences.",
      body: [
        "Walk into Zivel in Palm Coast and you exhale. It’s a modern wellness and recovery studio, with infrared sauna, cryotherapy, red light therapy, float, compression, body contouring and cryofacials. It’s built around helping people heal faster, move better and feel like themselves again. Regulars describe it as immaculate, zen and beautifully curated.",
        "Owner Kelly Lang had the hard part nailed: a space and a team people rave about. What he didn’t have was a way to keep up with the interest it brought in. Inquiries came from Facebook, Instagram and the website, but answering them was manual and slow. The busier the studio got, the more leads went cold while Kelly was on the floor with clients.",
      ],
      quote:
        "“I can’t imagine what we would be like if we actually had a website, a brand presence, and AI-driven processes in place.”",
      by: "Kelly Lang, before going all in with Keystone",
    },
    shift: {
      before: {
        label: "Before Keystone",
        stats: [
          { value: "Manual", label: "Lead follow-up" },
          { value: "1 to 2 hrs", label: "Response time" },
        ],
        lines: [
          "Several disconnected tools to juggle",
          "Leads from ads and the site landed in different places",
          "Follow-up waited until someone got off the floor",
          "No single view of what was actually working",
        ],
      },
      after: {
        label: "After Keystone",
        stats: [
          { value: "Automatic", label: "Lead follow-up" },
          { value: "Under 1 min", label: "Response time" },
        ],
        lines: [
          "One platform to run everything",
          "Ads, site, leads and reviews live in one dashboard",
          "Every lead gets an instant, on-brand text back",
          "The dashboard shows what’s working",
        ],
      },
      tag: "Wow!",
    },
    funnel: {
      h2: "From first click to paying member.",
      lead: "How tracked leads moved through the pipeline once the AI front desk started replying instantly.",
      rows: [
        { label: "Leads captured", value: "257", share: 1 },
        { label: "Flagged as hot by the AI", value: "47", share: 0.46 },
        { label: "Consults booked", value: "22", share: 0.21 },
        { label: "Converted to members", value: "14", share: 0.14 },
      ],
      note: "Hot leads are the leads the AI front desk flagged as high intent. Members are leads marked purchased in the CRM.",
    },
    stack: {
      h2: "Everything Keystone runs for Zivel.",
      lead: "How Zivel looks, who answers and what people are saying, all handled from one platform.",
      cells: {
        website: {
          title: "Website",
          body: "A custom website, built for the business and hosted with no traffic limits.",
        },
        ads: { title: "Meta ads", body: "Campaigns managed end to end and tuned for spend." },
        "front-desk": {
          title: "AI front desk",
          body: "Instant text follow-up that answers questions, qualifies and books, day and night.",
        },
        content: {
          title: "Content engine",
          body: "14 published blog posts that build local search visibility over time.",
        },
        reviews: {
          title: "Reviews",
          body: "Review capture that turned happy clients into a 5-star public reputation.",
        },
        reporting: REPORTING,
      },
    },
    result: {
      quote:
        "“Too many leads! Had a great conversation with a new lead that came in through the website. She’d seen the Facebook ad... filled out the form, and I booked her for a Day Pass today.”",
      by: "Kelly Lang, owner of Palm Coast Zivel",
      h2: "A front office that runs itself.",
      body: [
        "Zivel is closing memberships at a pace Kelly describes as “a new member close per day.” The lead engine has gone from a trickle he chased to a flow he has to keep up with. The reviews back it up: a perfect 5-star average across the studio’s public profile.",
        "The deeper win is leverage. The same small team now reaches hundreds of prospects, answers every one instantly and never loses a lead to a slow reply. Nobody works nights to make it happen. That’s the difference between a great studio and a great studio that’s also a growing business.",
      ],
    },
    url: "https://palm-coast-zivel-35621640.rahul-0b6.workers.dev/",
  },
  {
    slug: "your-health-solutions",
    name: "Your Health Solutions",
    hue: "orchid",
    card: {
      name: "Your Health Solutions",
      category: "Medical spa",
      summary:
        "Jessica Roche opened Your Health Solutions and switched on every Keystone tool at once. Within a few months the calendar was filling on a $10-a-day ad budget.",
      period: "In the first seven months",
      stats: [
        { value: "$25k", label: "Monthly revenue" },
        { value: "320", label: "Leads tracked" },
        { value: "$3.50", label: "Cost per lead" },
      ],
      image: {
        src: "/work/your-health-solutions/site.webp",
        alt: "The Your Health Solutions website",
      },
    },
    h1: "How Keystone helped Your Health Solutions reach $25k a month.",
    description:
      "How a new med spa in Portland, CT opened on Keystone and reached $25k in monthly revenue in seven months, at about $3.50 a lead.",
    category: "Wellness and aesthetics",
    facts: [
      { label: "Location", value: "Portland, CT" },
      { label: "Owner", value: "Jessica Blancato Roche" },
      { label: "On Keystone since", value: "January 2026" },
    ],
    services: [
      ADS,
      WEBSITE,
      SOCIAL,
      FRONT_DESK,
      other("Spanish-language follow-up"),
      other("Content engine"),
    ],
    photos: photos("your-health-solutions", {
      header: "Owner Jessica Blancato Roche and a team member inside Your Health Solutions",
      studio: "The Your Health Solutions reception desk",
      result: "The Your Health Solutions team in the Portland, CT spa",
    }),
    intro: {
      period: "In the first seven months",
      stats: [
        { value: "$25k", label: "Monthly revenue" },
        { value: "320", label: "Leads tracked" },
        { value: "$3.50", label: "Cost per lead" },
        { value: "5", star: true, label: "Average rating" },
      ],
      note: "Real figures pulled from Keystone as of June 2026. Monthly revenue as of August 2026.",
    },
    overview: {
      body: "Your Health Solutions is a wellness and aesthetics med spa in Portland, CT: injectables, body contouring, facials and IV therapy. It opened in January 2026 and went live on the full Keystone stack the same week. Managed Meta ads, a website built to convert, social, content, reviews and an AI front desk that texts every new lead back in under a minute.",
      items: [
        "320 leads captured and tracked in the Keystone CRM since opening week.",
        "Meta ads tuned to about $3.50 per lead on a $10-a-day budget.",
        "An AI front desk sent 34,356 follow-up texts, reaching 301 distinct leads.",
        "389 social posts and 53 blog posts published from one platform.",
        "25 Google reviews at a perfect 5-star average.",
      ],
      stats: [
        { value: "6,588", label: "Ad clicks" },
        { value: "301", label: "Leads reached" },
        { value: "$1,814", label: "Total ad spend" },
      ],
    },
    business: {
      h2: "A brand new med spa with an empty calendar to fill.",
      body: [
        "Your Health Solutions opened in Portland, CT with a clear promise: “Wellness & Aesthetics for Everyone.” Injectables, body contouring, facials and IV therapy, in a clean and welcoming space early clients describe as calming and professional, with staff who explain every step.",
        "But a brand new med spa has no calendar to coast on. Jessica Blancato Roche needed bookings from the moment the doors opened, faster than a small team could chase them by hand. So instead of bolting on one tool at a time, she switched on the whole Keystone stack at once and let it run the front office from day one.",
      ],
      quote:
        "“Good morning — we had our grand opening yesterday. I’d like to run the deals today so people can start booking.”",
      by: "Jessica Blancato Roche, the day after opening",
    },
    shift: {
      before: {
        label: "Opening without Keystone",
        stats: [
          { value: "$0", label: "Monthly revenue" },
          { value: "By hand", label: "Lead follow-up" },
        ],
        lines: [
          "An empty calendar and no local name to lean on",
          "Ad leads arriving faster than a small team can answer",
          "No social or blog rhythm building local trust",
          "Every slow reply a booking lost on day one",
        ],
      },
      after: {
        label: "Opening on Keystone",
        stats: [
          { value: "$25k", label: "Monthly revenue" },
          { value: "Automatic", label: "Lead follow-up" },
        ],
        lines: [
          "Every Keystone tool live from opening week",
          "Ads feed a CRM that texts every lead back instantly",
          "A steady drumbeat of social and blog content",
          "A growing wall of 5-star Google reviews",
        ],
      },
      tag: "$25k!",
    },
    funnel: {
      h2: "From every channel into one pipeline.",
      lead: "Where the 320 tracked leads came from once ads, the website and social were all live.",
      rows: [
        { label: "Leads captured", value: "320", share: 1 },
        { label: "From Meta ads", value: "147", share: 0.49 },
        { label: "From other sources", value: "96", share: 0.32 },
        { label: "From website forms", value: "77", share: 0.26 },
      ],
      note: "Sources as recorded in the Keystone CRM. Other sources include social, referrals and direct inquiries.",
    },
    stack: {
      h2: "Everything Keystone runs for Your Health Solutions.",
      lead: "How the spa looks, who answers and what people are saying, all handled from one platform.",
      cells: {
        website: {
          title: "Website",
          body: "A site built to convert, whose forms brought in 77 of the tracked leads.",
        },
        ads: {
          title: "Meta ads",
          body: "Campaigns tuned to about $3.50 per lead on a $10-a-day budget.",
        },
        "front-desk": {
          title: "AI front desk",
          body: "Instant text follow-up that answers, qualifies and books day and night, even in Spanish.",
        },
        content: {
          title: "Content engine",
          body: "53 published blog posts building search authority for a brand new domain.",
        },
        reviews: {
          title: "Reviews",
          body: "Review capture that built a 5-star public reputation, 25 reviews strong.",
        },
        reporting: REPORTING,
      },
    },
    result: {
      quote:
        "“I saw the ads are running, they look great, thank you! Wow, that’s so awesome — and we’re only spending $10 a day right now. You’re the best, honestly!”",
      by: "Jessica Blancato Roche, owner of Your Health Solutions",
      h2: "From opening day to $25k a month.",
      body: [
        "Most new med spas spend their first year fighting to be seen. Your Health Solutions skipped that part. Seven months after opening, the spa reached $25,000 in monthly revenue. It was built on 320 tracked leads at about $3.50 each, a content engine running at hundreds of posts and a 5-star reputation across 25 Google reviews.",
        "The deeper win is what it didn’t cost. The ads, the replies (including the Spanish-language consults the AI books end to end), the content and the reviews all run from one login on about $10 a day in ad spend. No marketing department and no second front desk. Just a new business that opened at full speed and kept it.",
      ],
    },
    url: "https://your-health-solutions-66700434.rahul-0b6.workers.dev/",
  },
  {
    slug: "bare-lux-studio",
    name: "Bare Lúx Studio",
    hue: "amber",
    card: {
      name: "Bare Lúx Studio",
      category: "Medical spa",
      summary:
        "Estefany Crook wanted reach and a way to catch the demand it brought. Keystone delivered both on a lean budget, with a front desk that answers every lead, even in Spanish.",
      period: "In the first five months",
      stats: [
        { value: "100k+", label: "Ad impressions" },
        { value: "109", label: "Leads tracked" },
        { value: "5", label: "Average rating", star: true },
      ],
      image: { src: "/work/bare-lux-studio/site.webp", alt: "The Bare Lúx Studio website" },
    },
    h1: "How Keystone became the front desk Bare Lúx couldn’t afford to hire.",
    description:
      "How a med spa in Bordentown, NJ reached over 100,000 people and caught every lead, even in Spanish, without hiring a front desk.",
    category: "Med spa and aesthetics",
    facts: [
      { label: "Location", value: "Bordentown, NJ" },
      { label: "Owner", value: "Estefany Crook" },
      { label: "On Keystone since", value: "February 2026" },
    ],
    services: [
      ADS,
      WEBSITE,
      SOCIAL,
      FRONT_DESK,
      other("Spanish-language follow-up"),
      other("Review capture"),
    ],
    photos: photos("bare-lux-studio", {
      header: "Owner Estefany Crook at a desk inside Bare Lúx Studio",
      studio: "The Bare Lúx Studio team in their scrubs",
      result: "The Bare Lúx Studio team at the reception desk under the studio’s logo",
    }),
    intro: {
      period: "In the first five months",
      stats: [
        { value: "100k+", label: "Ad impressions" },
        { value: "109", label: "Leads tracked" },
        { value: "17", label: "Hot leads flagged" },
        { value: "5", star: true, label: "Average rating" },
      ],
      note: "Real figures pulled from Keystone as of June 2026.",
    },
    overview: {
      body: "Bare Lúx Studio is a medical spa in Bordentown, NJ, serving all of Central Jersey with laser treatments, skin care and injectables. Keystone gives a newer studio the reach of a much larger one. Managed Meta ads built for reach, an on-brand website and an AI front desk that texts every new lead back in under a minute, even in Spanish.",
      items: [
        "94,493 ad impressions on about $1,785 in spend, the most reach of any studio we run.",
        "109 leads captured and tracked in the Keystone CRM, 17 flagged hot by the AI.",
        "An AI front desk sent 9,383 follow-up texts, reaching 100 distinct leads.",
        "400 social posts and 52 blog posts kept the studio visible across Central Jersey.",
        "A perfect 5-star average across the studio’s public reviews.",
      ],
      stats: [
        { value: "4,736", label: "Ad clicks" },
        { value: "17", label: "Hot leads flagged" },
        { value: "452", label: "Content pieces" },
      ],
    },
    business: {
      h2: "Great treatments that not enough people were seeing.",
      body: [
        "Bare Lúx Studio serves Central Jersey out of Bordentown, NJ. Laser treatments, skin care and injectables, in a space clients come back to for years and rave about. The treatments and the results were never the question.",
        "The question was reach: getting in front of enough of the right people, then catching that demand before it cooled. Estefany Crook didn’t have a full-time front desk or a marketing team, and hiring both is exactly the overhead a newer studio can’t carry. She needed the reach of a bigger operation without the payroll that usually comes with it.",
      ],
      quote: "“It looks good!! You’re the best — thank you.”",
      by: "Estefany Crook, on seeing her new Keystone website",
    },
    shift: {
      before: {
        label: "Before Keystone",
        stats: [
          { value: "Limited", label: "Local reach" },
          { value: "Manual", label: "Lead capture" },
        ],
        lines: [
          "Great treatments that too few people were seeing",
          "No full-time front desk to catch every inquiry",
          "No steady social or blog presence building trust",
          "Growth seemed to mean payroll the studio wasn’t ready for",
        ],
      },
      after: {
        label: "After Keystone",
        stats: [
          { value: "94k+", label: "Ad impressions" },
          { value: "Under 1 min", label: "First reply" },
        ],
        lines: [
          "The most ad reach of any studio Keystone runs",
          "Every lead texted back instantly, even in Spanish",
          "An always-on engine of 400 social posts and 52 blogs",
          "Back-to-back patients without a new hire",
        ],
      },
      tag: "Busy!",
    },
    funnel: {
      h2: "From impressions to hot leads.",
      lead: "How the most ad reach of any studio we run turned into a qualified pipeline.",
      rows: [
        { label: "Ad impressions", value: "94,493", share: 1 },
        { label: "Ad clicks", value: "4,736", share: 0.54 },
        { label: "Leads captured", value: "109", share: 0.27 },
        { label: "Flagged as hot by the AI", value: "17", share: 0.16 },
      ],
      note: "Impressions and clicks from the ad platform over the active campaign window. Hot leads are the leads the AI front desk flagged as high intent.",
    },
    stack: {
      h2: "Everything Keystone runs for Bare Lúx.",
      lead: "How Bare Lúx looks, who answers and what people are saying, all handled from one platform.",
      cells: {
        website: {
          title: "Website",
          body: "A clean, on-brand site clients land on from ads and search.",
        },
        ads: {
          title: "Meta ads",
          body: "Campaigns built for reach: 94,493 impressions on a lean budget.",
        },
        "front-desk": {
          title: "AI front desk",
          body: "Instant text follow-up that qualifies and books leads, even in Spanish.",
        },
        content: {
          title: "Content engine",
          body: "52 published blog posts building organic search visibility over time.",
        },
        reviews: {
          title: "Reviews",
          body: "Review capture backing the studio with a public 5-star rating.",
        },
        reporting: REPORTING,
      },
    },
    result: {
      quote: "“Sorry, busy afternoon with back-to-back patients.”",
      by: "Estefany Crook, owner of Bare Lúx Studio",
      h2: "At capacity, without the payroll.",
      body: [
        "Bare Lúx now competes for attention like a much larger business: the most ad impressions of any studio we run, a constant content presence and an AI front desk that catches every lead, even across languages. Estefany’s afternoons fill back to back. When the Keystone team told her “too busy with patients is the best problem,” she loved it.",
        "The deeper win is what the studio never had to build. Reaching this many people usually means a marketing hire. Catching every inquiry usually means a front desk. Keystone plays both roles from one subscription, so the head count stayed the same while the calendar filled, and Estefany’s focus stays on the patients walking through the door.",
      ],
    },
    url: "https://bare-lux-studio-93591379.rahul-0b6.workers.dev/",
  },
];

export function caseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

/** The words every study shares. The line it closes on marks its services as the homepage
    marks them. */
export const STUDY = {
  services: "What Keystone runs for them",
  /** Read as one sentence; a service is a badge in it. */
  line: [
    "Keystone powers your",
    { ...WEBSITE, label: "website" },
    "and everything that runs through it:",
    { ...ADS, label: "ads" },
    { ...SOCIAL, label: "social" },
    { label: "reviews", hue: STACK_LOOK.reviews.hue, shape: STACK_LOOK.reviews.shape },
    { label: "content", hue: STACK_LOOK.content.hue, shape: STACK_LOOK.content.shape },
    "and",
    { ...FRONT_DESK, label: "follow-ups" },
    "that convert.",
  ] satisfies (string | Service)[],
  placeholder: "Ask Keystone what it would do for my business",
  back: "Our work",
  more: "Another story",
  live: "See it live",
  out: "Open their website",
} as const;
