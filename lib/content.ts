/**
 * CCGG content layer.
 *
 * Seed data below is taken from the 2026 Master Project & Implementation
 * Workbook. When the Sanity project exists, `lib/sanity/queries.ts` takes
 * over and these exports become the fallback. The shapes are identical,
 * so no page component changes.
 *
 * Anything marked PLACEHOLDER needs a real value before launch.
 */

export const org = {
  name: "CCGG",
  fullName: "The Church for Community Care & Good Governance",
  tagline: "Faith that cares, leadership that serves",
  rhythm: "Pray • Serve • Empower • Transform",
  geography: "Enugu State, Nigeria",
  principle:
    "Facts before opinions; evidence before claims; service before publicity; common good before personal interest.",
  nature:
    "A Church-inspired, non-partisan civic education and community-care initiative.",
  email: "hello@ccgg.ng",
  civicEmail: "civics@ccgg.ng",
  phone: "+234 000 000 0000",
  address: "Enugu State, Nigeria",
  /**
   * Official channels. Tracking parameters from the shared links are
   * stripped; the Facebook page uses a numeric profile id, which is its
   * canonical form until a vanity URL is claimed.
   */
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61594885714835",
    instagram: "https://www.instagram.com/church4ccgg",
    tiktok: "https://www.tiktok.com/@church4ccgg1",
    youtube: "https://www.youtube.com/@church4ccgg-i4e",
    x: "",
    whatsapp: "",
  },
} as const;

export const vision =
  "To build informed, responsible and engaged citizens who contribute to a just, peaceful and prosperous Enugu State, while promoting a culture of servant leadership, accountability and care for the common good.";

export const mission =
  "To provide continuous civic education, promote responsible citizenship, facilitate constructive engagement between citizens and government, support community development, and advance the principles of good governance inspired by faith, human dignity, justice and the common good.";

export const values = [
  "Truth", "Integrity", "Service", "Justice", "Accountability",
  "Human Dignity", "Participation", "Peace", "Transparency", "Community",
] as const;

export type Pillar = {
  slug: string;
  title: string;
  purpose: string;
  activities: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "civic-education",
    title: "Civic Education",
    purpose: "Equip citizens with knowledge and practical civic skills.",
    activities: [
      "Voter education",
      "Rights and responsibilities",
      "Taxation literacy",
      "Misinformation awareness",
      "Democratic participation",
    ],
  },
  {
    slug: "good-governance",
    title: "Good Governance",
    purpose:
      "Help citizens understand and assess public administration using evidence.",
    activities: [
      "Governance conversations",
      "Public-data explainers",
      "Project monitoring",
      "Scorecard methodology",
      "Citizen feedback",
    ],
  },
  {
    slug: "community-care",
    title: "Community Care",
    purpose:
      "Turn the Church's concern for the common good into practical service.",
    activities: [
      "Scholarships",
      "Health outreach",
      "Youth empowerment",
      "Skills training",
      "Elderly and vulnerable-person support",
      "Community grants",
    ],
  },
  {
    slug: "digital-evangelisation",
    title: "Digital Evangelisation",
    purpose:
      "Use professional media to make civic education accessible, engaging and continuous.",
    activities: [
      "Podcasts",
      "Short videos",
      "Documentaries",
      "Parish content",
      "Live conversations",
      "WhatsApp distribution",
    ],
  },
];


export type Campaign = {
  src: string;
  title: string;
  /** Rendered as a caption. Omit for a gallery that shows images alone. */
  blurb?: string;
  /** Image alt text. Falls back to the title when not given. */
  alt?: string;
};

/** Published campaign graphics, as distributed on social and via parishes. */
export const campaigns: Campaign[] = [
  {
    src: "/posters/how-to-think.jpg",
    title: "We don't tell people what to think",
    blurb:
      "We help citizens learn how to think, ask the right questions, and make informed decisions.",
  },
  {
    src: "/posters/good-governance.jpg",
    title: "What is good governance, in simple terms?",
    blurb:
      "Good governance is evident when public power is exercised fairly, transparently and effectively to deliver human development and respect rights.",
  },
  {
    src: "/posters/beyond-the-vote.jpg",
    title: "Beyond the vote: seek accountability",
    blurb:
      "It is not enough only to vote. The real task is holding leaders accountable to their promises.",
  },
  {
    src: "/posters/true-nationhood.jpg",
    title: "True nationhood is built by care for the community",
    blurb:
      "Any strong nation begins with citizens who take responsibility for one another and the places they call home.",
  },
];

export type Programme = {
  title: string;
  format: string;
  purpose: string;
};

export const programmes: Programme[] = [
  { title: "CCGG Civic Conversations", format: "30–45 min podcast", purpose: "Deep conversations on citizenship, governance and society." },
  { title: "Good Governance 101", format: "3–8 min", purpose: "Simple explanations of governance concepts." },
  { title: "Ask the Citizen", format: "Short field interviews", purpose: "Capture authentic community experiences and concerns." },
  { title: "The People's Question", format: "Weekly", purpose: "Answer questions submitted by citizens." },
  { title: "Follow the Money", format: "10–20 min", purpose: "Explain revenue, budgets, spending and project delivery." },
  { title: "Tax & Citizen", format: "15–30 min", purpose: "Tax education and taxpayer–government dialogue." },
  { title: "Before You Vote", format: "10–20 min", purpose: "Non-partisan electoral and voter education." },
  { title: "The Young Citizen", format: "15–30 min", purpose: "Youth leadership, participation and opportunity." },
  { title: "My Parish, My Community", format: "3–5 min documentary", purpose: "Show community strengths, challenges and proposed solutions." },
  { title: "60 Seconds of Citizenship", format: "60 sec video", purpose: "Fast, shareable civic lessons." },
  { title: "Fact or Fiction?", format: "Short explainer", purpose: "Teach citizens to identify misinformation and verify claims." },
  { title: "Church & Society", format: "20–40 min", purpose: "Catholic social teaching, public ethics and the common good." },
];

export const careProgrammes = [
  { title: "CCGG Scholarship Fund", purpose: "Support deserving students using transparent criteria." },
  { title: "CCGG Health Outreach", purpose: "Basic health education and screening through qualified partners." },
  { title: "CCGG Skills Academy", purpose: "Digital, vocational, agricultural and entrepreneurial skills." },
  { title: "CCGG Community Support", purpose: "Targeted assistance to vulnerable persons and families." },
  { title: "CCGG Elderly Care", purpose: "Visits, companionship and practical support." },
  { title: "CCGG Disability Inclusion", purpose: "Advocacy, access and support for persons with disabilities." },
  { title: "CCGG Youth Service", purpose: "Structured youth volunteering in community projects." },
  { title: "CCGG Community Impact Grant", purpose: "Fund selected parish and community solutions." },
];

export const governanceIndicators = [
  "Education", "Healthcare", "Infrastructure", "Water & Sanitation",
  "Security", "Economy & Jobs", "Agriculture", "Youth",
  "Social Protection", "Taxation", "Transparency", "Accountability",
  "Participation", "Environment", "Institutions",
];

/** Published so citizens can see how CCGG assesses any administration. */
export const assessmentSequence = [
  "What was promised?",
  "What was budgeted?",
  "What was done?",
  "What was the outcome?",
  "What do citizens say?",
  "What remains to be done?",
  "What should happen next?",
];

export const festival = {
  name: "CCGG Community & Civic Festival",
  theme: "Our Faith • Our Community • Our Future",
  prize: "Over \u20a610,000,000 in prizes",
  enquiryPhone: "09037576995",
  /** The enquiry line on the flyers carries a WhatsApp mark, so it is reachable there. */
  enquiryWhatsApp: "https://wa.me/2349037576995",
  /**
   * The closing event of the 2026 festival: prizes handed to the competition
   * winners, followed by a carol night. This is the live event now, so it
   * leads the banner, the homepage and the festival page.
   */
  finale: {
    name: "Grand Finale and Christmas Carol",
    tagline: "Faith that Cares \u00b7 Leadership that Serves",
    blurb:
      "A night of praise, and a celebration of culture, talent and unity.",
    date: "Sunday, 20 December 2026",
    dateShort: "Sunday 20 December",
    dateISO: "2026-12-20",
    time: "2:00 p.m. prompt",
    timeShort: "2 p.m.",
    venue: "Main Bowl, International Conference Centre (ICC), Enugu",
    venueShort: "ICC Enugu",
    poster: "/posters/grand-finale.jpg",
    /**
     * The three flyers the organisers circulated. They carry the same
     * details in three designs, so they run as a gallery rather than
     * one being picked as canonical.
     */
    flyers: [
      {
        src: "/posters/grand-finale.jpg",
        title: "Grand Finale and Christmas Carol",
        alt: "CCGG Community Festival Grand Finale and Christmas Carol. Sunday 20 December 2026, 2:00 p.m., Main Bowl, International Conference Centre, Enugu. Faith that cares, leadership that serves.",
      },
      {
        src: "/posters/grand-finale-choir.jpg",
        title: "Grand Finale and Christmas Carol",
        alt: "Grand Finale and Christmas Carol flyer showing the CCGG choir. A night of praise and a celebration of culture, talent and unity, featuring an award presentation and praise night. Sunday 20 December, 2 p.m., Main Bowl, International Conference Centre.",
      },
      {
        src: "/posters/grand-finale-classic.jpg",
        title: "Grand Finale and Christmas Carol",
        alt: "Grand Finale and Christmas Carol flyer. A night of praise and a celebration of culture, talent and unity, featuring an award presentation and praise night. Sunday 20 December, 2 p.m., Main Bowl, International Conference Centre.",
      },
    ],
    featuring: [
      "Award presentation to the winners of the Community Festival competition",
      "Praise night",
    ],
  },
  categories: [
    { name: "Music", items: "Choir · solo singing · original song · civic song · hymn arrangement" },
    { name: "Culture", items: "Igbo proverbs · cultural dance · storytelling · drama · cultural presentation" },
    { name: "Civic Intelligence", items: "Public speaking · debate · civic quiz · essay · My Vision for Enugu · Youth Parliament" },
    { name: "Digital", items: "60-second civic video · parish documentary · civic interview · podcast" },
    { name: "Sports", items: "Football · volleyball · tennis · table tennis · basketball · athletics · chess · scrabble" },
    { name: "Community Impact", items: "Community Solution Challenge · service project · environmental action" },
  ],
};

export const calendar2026 = [
  { period: "September", label: "Preparation", detail: "Governance, editorial code, research protocols, parish registration, presenter training, competition rules, pilot recordings." },
  { period: "October", label: "Grand Launch", detail: "Official CCGG launch, studio and podcast launch, parish competitions, civic education series." },
  { period: "November", label: "Community Month", detail: "Parish activities, field interviews, documentaries, youth programmes, community-care interventions." },
  { period: "December", label: "Grand Finale", detail: "Competition finals, awards, scholarships, community-impact grants, annual impact presentation." },
];

export const weeklyRhythm = [
  { day: "Monday", item: "Good Governance Monday" },
  { day: "Tuesday", item: "Citizen Question" },
  { day: "Wednesday", item: "Parish Spotlight" },
  { day: "Thursday", item: "60 Seconds of Civic Education" },
  { day: "Friday", item: "CCGG Civic Conversation" },
  { day: "Saturday", item: "Competition Saturday" },
  { day: "Sunday", item: "Faith & the Common Good" },
];

/** §4 of the workbook. Names are PLACEHOLDER until supplied. */
export const leadership = [
  { role: "Governing Board", responsibility: "Institutional oversight, strategic direction, integrity and policy approval." },
  { role: "Executive Coordinator", responsibility: "Overall implementation, coordination and reporting." },
  { role: "Director, Civic Education", responsibility: "Curriculum, civic programmes, training and educational materials." },
  { role: "Director, Media & Digital Evangelisation", responsibility: "Studio, podcasting, video, social media and brand consistency." },
  { role: "Director, Community Care", responsibility: "Scholarship, health, welfare, skills and community-impact programmes." },
  { role: "Director, Youth & Parish Engagement", responsibility: "Parish mobilisation, youth activities and competitions." },
  { role: "Research & Governance Unit", responsibility: "Evidence, public documents, project information, research briefs and scorecards." },
  { role: "Legal & Compliance Adviser", responsibility: "Electoral and media compliance, safeguarding, permissions and risk advice." },
  { role: "Finance & Administration", responsibility: "Budgeting, procurement, records, payments and financial reporting." },
  { role: "Monitoring & Evaluation Unit", responsibility: "Targets, data, surveys, dashboards, impact measurement and annual reporting." },
];

/** The introductory film on CCGG TV. Overridable from Site Settings. */
export const featuredVideoId = "mEZ59hVea5w";

export const youtubeChannelId = "UC3GO-el-hMPx1B9b46HIpCQ";

/**
 * Published videos, used when no episodes exist in the CMS yet. Once the
 * team starts adding Media Episodes in the studio, those take over.
 */
export const channelVideos = [
  { youtubeId: "mEZ59hVea5w", title: "Introductory video for CCGG" },
  { youtubeId: "zNSE2dAmvx0", title: "Good governance begins with caring for people" },
  { youtubeId: "oLm5NGXcykw", title: "Honest street opinions" },
  { youtubeId: "_G1KdMgq5R0", title: "Was the 180-day water supply promise realistic?" },
  { youtubeId: "y7M7KnOVOGQ", title: "When government, business and ideas meet" },
];

/** Quote themes. Kept in step with sanity/schemaTypes/quote.ts. */
export const quoteThemes = [
  { title: "Civic Wisdom", value: "civic-wisdom" },
  { title: "Governance & Leadership", value: "governance-leadership" },
  { title: "Values for Living", value: "values-for-living" },
] as const;
