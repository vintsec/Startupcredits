export interface Program {
  id: string;
  name: string;
  provider: string;
  category: "Cloud" | "AI / LLM" | "DevTools" | "Analytics" | "Finance & Ops" | "Regional / Worldwide Grants";
  max_value_usd: number;
  direct_value_usd: number;
  benefit_summary: string;
  access_type: "direct" | "partner_only" | "hybrid";
  eligibility: {
    regions: string[];
    requires_incorporation: boolean;
    max_funding_usd: number;
    max_age_months: number;
    max_team_size?: number;
    ai_only: boolean;
    india_dpiit_required?: boolean;
  };
  expiry_window: string;
  rejection_traps: string[];
  apply_url: string;
  source_domain: "startupcredits.fyi" | "creditforstartups.com" | "firstday.dev" | "startup-perks.com" | "startupsmap.co.in" | "guptadeepak.com" | "startupindia.gov.in" | "indiaai.gov.in" | "github.com" | "X / Twitter" | "Startup India";
  source_url: string;
  verified_date: string;
}

export interface ClosedProgram {
  id: string;
  name: string;
  provider: string;
  closed_date: string;
  reason: string;
  recommended_alternative: string;
}

export const PROGRAMS_DATA: Program[] = [
  {
    id: "cloudflare-startups",
    name: "Cloudflare for Startups",
    provider: "Cloudflare",
    category: "Cloud",
    max_value_usd: 350000,
    direct_value_usd: 10000,
    benefit_summary: "Up to $350,000 in Workers, Pages, Zero Trust & Security credits ($10K self-serve tier for startups under $1M raised).",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 1000000,
      max_age_months: 36,
      max_team_size: 50,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Workers AI and AI Gateway are excluded for new startups joining from Dec 1, 2026.",
      "R2 storage has strict tier caps and egress overages apply.",
      "Must apply with official corporate domain email."
    ],
    apply_url: "https://www.cloudflare.com/startups/",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/cloudflare",
    verified_date: "Dec 2026"
  },
  {
    id: "google-cloud-startups",
    name: "Google for Startups Cloud Program",
    provider: "Google Cloud",
    category: "Cloud",
    max_value_usd: 350000,
    direct_value_usd: 2000,
    benefit_summary: "Up to $350,000 on AI Track (up to $250K Yr 1 when Gemini is core); $2,000 Start tier for boot-strapped startups.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 24,
      ai_only: false
    },
    expiry_window: "24 months",
    rejection_traps: [
      "Scale track requires institutional VC equity, not angel or grant funding.",
      "Must use GCP active billing account with valid credit card.",
      "AI track requires Gemini or Vertex AI integration proof within 90 days."
    ],
    apply_url: "https://cloud.google.com/startup",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/google-cloud",
    verified_date: "Dec 2026"
  },
  {
    id: "aws-activate",
    name: "AWS Activate Founders",
    provider: "Amazon Web Services",
    category: "Cloud",
    max_value_usd: 200000,
    direct_value_usd: 1000,
    benefit_summary: "$1,000 to $5,000 Founders tier with no investor needed; up to $200,000+ ($300K GenAI) via partner/VC Org ID.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 2000000,
      max_age_months: 60,
      ai_only: false
    },
    expiry_window: "12 - 24 months",
    rejection_traps: [
      "Requires a Paid AWS account (6-month Free plan accounts cannot receive Activate credits).",
      "Cannot combine multiple AWS Activate tiers concurrently.",
      "Must have active company website matching incorporation."
    ],
    apply_url: "https://aws.amazon.com/activate/",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/aws",
    verified_date: "Dec 2026"
  },
  {
    id: "microsoft-founders-hub",
    name: "Microsoft for Startups Founders Hub",
    provider: "Microsoft",
    category: "Cloud",
    max_value_usd: 150000,
    direct_value_usd: 200,
    benefit_summary: "Up to $150,000 in Azure credits, OpenAI API access, GitHub Enterprise, and M365 unlocked progressively.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 10000000,
      max_age_months: 84,
      ai_only: false
    },
    expiry_window: "12 months (renewable)",
    rejection_traps: [
      "Initial signup only grants $200; business verification is required to unlock $5,000+ tier.",
      "Cryptocurrency and mining projects are strictly ineligible.",
      "Must maintain active Azure resource utilization."
    ],
    apply_url: "https://founders.microsoft.com/",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/microsoft",
    verified_date: "Dec 2026"
  },
  {
    id: "anthropic-claude-startups",
    name: "Anthropic Claude Startups",
    provider: "Anthropic",
    category: "AI / LLM",
    max_value_usd: 100000,
    direct_value_usd: 0,
    benefit_summary: "Up to $100,000+ in Claude API credits via partner VC and accelerator referral network.",
    access_type: "partner_only",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 24,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Public self-serve Claude Startups cohort is paused in Dec 2026; VC partner API track remains active.",
      "Requires referral code from approved VC partner or accelerator.",
      "Must be building native AI applications or agents."
    ],
    apply_url: "https://anthropic.com/startups",
    source_domain: "firstday.dev",
    source_url: "https://firstday.dev/anthropic",
    verified_date: "Dec 2026"
  },
  {
    id: "nvidia-inception",
    name: "NVIDIA Inception Program",
    provider: "NVIDIA",
    category: "AI / LLM",
    max_value_usd: 50000,
    direct_value_usd: 10000,
    benefit_summary: "Free membership unlocking preferential GPU pricing (H100/L40S), hardware discounts, and cloud provider boosts without VC funding.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 20000000,
      max_age_months: 120,
      ai_only: true
    },
    expiry_window: "Ongoing membership",
    rejection_traps: [
      "Must demonstrate active use of AI, deep learning, or accelerated computing in product roadmap.",
      "Consulting agencies and non-product software shops are rejected.",
      "Profile must include technical architecture summary."
    ],
    apply_url: "https://www.nvidia.com/en-us/deep-learning-ai/startups/",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/nvidia",
    verified_date: "Dec 2026"
  },
  {
    id: "posthog-startups",
    name: "PostHog for Startups",
    provider: "PostHog",
    category: "Analytics",
    max_value_usd: 50000,
    direct_value_usd: 50000,
    benefit_summary: "1 year free Growth plan (up to $50,000 value) covering product analytics, session replay, feature flags, and surveys.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 24,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Must have custom domain email on paid plan or active startup status.",
      "Excludes PostHog AI, Desktop, Slack app, Replay Vision, and Inbox add-ons.",
      "Must be under 2 years since incorporation."
    ],
    apply_url: "https://posthog.com/startups",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/posthog",
    verified_date: "Dec 2026"
  },
  {
    id: "statsig-startups",
    name: "Statsig for Startups",
    provider: "Statsig",
    category: "Analytics",
    max_value_usd: 50000,
    direct_value_usd: 10000,
    benefit_summary: "$50,000+ in feature flagging, experimentation, and product analytics credits.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 10000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Partner-referred applications receive expedited 48-hour approval.",
      "Must integrate Statsig SDK within 30 days of credit issuance."
    ],
    apply_url: "https://www.statsig.com/startups",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/statsig",
    verified_date: "Dec 2026"
  },
  {
    id: "guptadeepak-startup-bundle",
    name: "Deepak Gupta Curated Startup Offer Bundle",
    provider: "Various SaaS Partners",
    category: "Finance & Ops",
    max_value_usd: 25000,
    direct_value_usd: 15000,
    benefit_summary: "Curated collection of verified software credits and deals for bootstrapped startups hand-picked from Deepak Gupta's startup offers directory.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "India", "EU / UK", "APAC"],
      requires_incorporation: false,
      max_funding_usd: 2000000,
      max_age_months: 24,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Must apply through official partner links provided on Deepak Gupta's startup directory.",
      "Valid for new accounts only."
    ],
    apply_url: "https://guptadeepak.com/startup-offers/programs",
    source_domain: "guptadeepak.com",
    source_url: "https://guptadeepak.com/startup-offers/programs",
    verified_date: "Dec 2026"
  },
  {
    id: "github-startups",
    name: "GitHub for Startups",
    provider: "GitHub",
    category: "DevTools",
    max_value_usd: 15000,
    direct_value_usd: 5000,
    benefit_summary: "Up to 20 Enterprise seats free for 12 months + $10,000 in GitHub Copilot and advanced security credits.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: [
      "Must be a new GitHub Enterprise organization.",
      "Cannot have existing paid Enterprise contracts."
    ],
    apply_url: "https://github.com/enterprise/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/github",
    verified_date: "Dec 2026"
  },
  {
    id: "render-startups",
    name: "Render for Startups",
    provider: "Render",
    category: "Cloud",
    max_value_usd: 10000,
    direct_value_usd: 2500,
    benefit_summary: "Free cloud hosting credits for web services, databases, and static sites.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 2000000,
      max_age_months: 24,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must deploy application live on Render within 14 days."],
    apply_url: "https://render.com/startups",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/render",
    verified_date: "Dec 2026"
  },
  {
    id: "mongodb-startups",
    name: "MongoDB for Startups",
    provider: "MongoDB",
    category: "Cloud",
    max_value_usd: 10000,
    direct_value_usd: 5000,
    benefit_summary: "Atlas credits, dedicated technical advisory, and vector database access.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must use MongoDB Atlas hosted cluster."],
    apply_url: "https://www.mongodb.com/startups",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/mongodb",
    verified_date: "Dec 2026"
  },
  {
    id: "firecrawl-startups",
    name: "Firecrawl Startups Program",
    provider: "Firecrawl",
    category: "AI / LLM",
    max_value_usd: 30000,
    direct_value_usd: 30000,
    benefit_summary: "$30,000 in web scraping & LLM markdown extraction API credits.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 3000000,
      max_age_months: 24,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must be building AI agents or RAG pipelines requiring clean markdown."],
    apply_url: "https://firecrawl.dev/startups",
    source_domain: "firstday.dev",
    source_url: "https://firstday.dev/firecrawl",
    verified_date: "Dec 2026"
  },
  {
    id: "rabata-startups",
    name: "Rabata Cloud Startups",
    provider: "Rabata",
    category: "Cloud",
    max_value_usd: 100000,
    direct_value_usd: 20000,
    benefit_summary: "Zero-egress cloud storage and compute credits up to $100,000.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must migrate workloads from AWS/GCP S3 storage."],
    apply_url: "https://rabata.io/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/rabata",
    verified_date: "Dec 2026"
  },
  {
    id: "e2b-startups",
    name: "E2B Code Interpreter Startups",
    provider: "E2B",
    category: "AI / LLM",
    max_value_usd: 20000,
    direct_value_usd: 20000,
    benefit_summary: "Secure cloud sandbox and AI code interpreter execution environment credits.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 4000000,
      max_age_months: 24,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must build AI agents executing dynamic code."],
    apply_url: "https://e2b.dev/startups",
    source_domain: "firstday.dev",
    source_url: "https://firstday.dev/e2b",
    verified_date: "Dec 2026"
  },
  {
    id: "deepgram-startups",
    name: "Deepgram Speech AI Startups",
    provider: "Deepgram",
    category: "AI / LLM",
    max_value_usd: 20000,
    direct_value_usd: 20000,
    benefit_summary: "$20,000 in Nova-2 speech-to-text and voice transcription API credits.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must integrate Deepgram streaming audio."],
    apply_url: "https://deepgram.com/startups",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/deepgram",
    verified_date: "Dec 2026"
  },
  {
    id: "livekit-startups",
    name: "LiveKit Real-Time Startups",
    provider: "LiveKit",
    category: "DevTools",
    max_value_usd: 23000,
    direct_value_usd: 5000,
    benefit_summary: "Cloud infrastructure credits for WebRTC video, audio, and real-time AI agents.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must use LiveKit Cloud or open source server."],
    apply_url: "https://livekit.io/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/livekit",
    verified_date: "Dec 2026"
  },
  {
    id: "ramp-startups",
    name: "Ramp Startup Program",
    provider: "Ramp",
    category: "Finance & Ops",
    max_value_usd: 350500,
    direct_value_usd: 500,
    benefit_summary: "$500 cash bonus + $350,000 in software discounts (AWS, OpenAI, Notion, Slack, Zendesk).",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "India", "EU / UK"],
      requires_incorporation: true,
      max_funding_usd: 20000000,
      max_age_months: 60,
      ai_only: false
    },
    expiry_window: "Lifetime perks",
    rejection_traps: ["Must open Ramp corporate card account with eligible bank deposit."],
    apply_url: "https://ramp.com/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/ramp",
    verified_date: "Dec 2026"
  },
  {
    id: "mercury-perks",
    name: "Mercury Raise & Perks",
    provider: "Mercury",
    category: "Finance & Ops",
    max_value_usd: 100000,
    direct_value_usd: 10000,
    benefit_summary: "Banking perks, investor matching, and over $100K in partner software discounts.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "India", "EU / UK"],
      requires_incorporation: true,
      max_funding_usd: 15000000,
      max_age_months: 60,
      ai_only: false
    },
    expiry_window: "Lifetime perks",
    rejection_traps: ["Must maintain active Mercury business checking account."],
    apply_url: "https://mercury.com/perks",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/mercury",
    verified_date: "Dec 2026"
  },
  {
    id: "stripe-atlas",
    name: "Stripe Atlas Startup Perks",
    provider: "Stripe",
    category: "Finance & Ops",
    max_value_usd: 20000,
    direct_value_usd: 5000,
    benefit_summary: "Fee-free payment processing on first $20,000 and partner software bundle.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 12,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must incorporate through Stripe Atlas or use Stripe for payments."],
    apply_url: "https://stripe.com/atlas",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/stripe-atlas",
    verified_date: "Dec 2026"
  },
  {
    id: "us-sbir-phase-1",
    name: "US SBIR Phase I R&D Grant",
    provider: "U.S. National Science Foundation (NSF)",
    category: "Regional / Worldwide Grants",
    max_value_usd: 275000,
    direct_value_usd: 275000,
    benefit_summary: "Up to $275,000 in non-dilutive federal R&D funding for early-stage science and deep tech startups in the US.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US"],
      requires_incorporation: true,
      max_funding_usd: 2000000,
      max_age_months: 60,
      ai_only: false
    },
    expiry_window: "Non-dilutive grant",
    rejection_traps: [
      "Must be a small business based in the United States owned by US citizens or permanent residents.",
      "Requires rigorous technical proposal submission."
    ],
    apply_url: "https://seedfund.nsf.gov/",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/grants/us-sbir",
    verified_date: "Dec 2026"
  },
  {
    id: "eu-eic-accelerator",
    name: "EU EIC Accelerator Grant & Equity",
    provider: "European Innovation Council",
    category: "Regional / Worldwide Grants",
    max_value_usd: 2700000,
    direct_value_usd: 2700000,
    benefit_summary: "Up to €2.5M ($2.7M USD) in non-dilutive grant funding plus up to €15M in equity investment for breakthrough deep tech startups.",
    access_type: "direct",
    eligibility: {
      regions: ["EU / UK"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 84,
      ai_only: false
    },
    expiry_window: "Non-dilutive grant + Equity",
    rejection_traps: [
      "Must be a startup or SME based in an EU Member State or Associated Country.",
      "Requires high Technology Readiness Level (TRL 5+) and disruptive innovation."
    ],
    apply_url: "https://eic.ec.europa.eu/eic-accelerator-0",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/grants/eic",
    verified_date: "Dec 2026"
  },
  {
    id: "startup-india-sisfs",
    name: "Startup India Seed Fund Scheme (SISFS)",
    provider: "Government of India (DPIIT)",
    category: "Regional / Worldwide Grants",
    max_value_usd: 60000,
    direct_value_usd: 60000,
    benefit_summary: "Up to ₹50 Lakhs (approx $60,000 USD) in non-dilutive grant funding for proof of concept and prototype development.",
    access_type: "direct",
    eligibility: {
      regions: ["India"],
      requires_incorporation: true,
      max_funding_usd: 500000,
      max_age_months: 24,
      ai_only: false,
      india_dpiit_required: true
    },
    expiry_window: "Non-dilutive grant",
    rejection_traps: [
      "Must possess official DPIIT startup recognition certificate.",
      "Company must not have received more than ₹10L from other central government schemes.",
      "Must apply through recognized incubator partner."
    ],
    apply_url: "https://seedfund.startupindia.gov.in/",
    source_domain: "startupsmap.co.in",
    source_url: "https://startupsmap.co.in/sisfs",
    verified_date: "Dec 2026"
  },
  {
    id: "meity-tide-2",
    name: "MeitY TIDE 2.0 Grant",
    provider: "Ministry of Electronics and IT, India",
    category: "Regional / Worldwide Grants",
    max_value_usd: 36000,
    direct_value_usd: 36000,
    benefit_summary: "₹7 Lakhs to ₹30 Lakhs (approx $36,000 USD) grant for tech startups leveraging emerging tech (AI, IoT, Blockchain).",
    access_type: "direct",
    eligibility: {
      regions: ["India"],
      requires_incorporation: true,
      max_funding_usd: 300000,
      max_age_months: 60,
      ai_only: false,
      india_dpiit_required: true
    },
    expiry_window: "Non-dilutive grant",
    rejection_traps: [
      "Must be incubated at a MeitY TIDE 2.0 center (e.g., IITs, IISc, STPI incubators).",
      "Prototype or MVP must be ready for pilot deployment."
    ],
    apply_url: "https://tide.meity.gov.in/",
    source_domain: "startupsmap.co.in",
    source_url: "https://startupsmap.co.in/tide",
    verified_date: "Dec 2026"
  },
  {
    id: "birac-big",
    name: "BIRAC BIG Grant (Biotech Ignition Grant)",
    provider: "BIRAC, Government of India",
    category: "Regional / Worldwide Grants",
    max_value_usd: 60000,
    direct_value_usd: 60000,
    benefit_summary: "Up to ₹50 Lakhs ($60,000 USD) for biotech, healthcare, and life sciences innovations.",
    access_type: "direct",
    eligibility: {
      regions: ["India"],
      requires_incorporation: false,
      max_funding_usd: 200000,
      max_age_months: 18,
      ai_only: false
    },
    expiry_window: "Non-dilutive grant",
    rejection_traps: [
      "Target product must be in biotech, medtech, diagnostics, or digital health.",
      "Must apply during designated biannual call cycles."
    ],
    apply_url: "https://birac.nic.in/big.php",
    source_domain: "startupsmap.co.in",
    source_url: "https://startupsmap.co.in/birac",
    verified_date: "Dec 2026"
  },
  {
    id: "karnataka-elevate",
    name: "Karnataka ELEVATE NXT",
    provider: "Government of Karnataka",
    category: "Regional / Worldwide Grants",
    max_value_usd: 120000,
    direct_value_usd: 120000,
    benefit_summary: "Up to ₹1 Crore (approx $120,000 USD) non-dilutive seed grant for startups based in Karnataka.",
    access_type: "direct",
    eligibility: {
      regions: ["India"],
      requires_incorporation: true,
      max_funding_usd: 1000000,
      max_age_months: 60,
      ai_only: false,
      india_dpiit_required: true
    },
    expiry_window: "Non-dilutive grant",
    rejection_traps: [
      "Registered office must be located in Karnataka.",
      "Must pitch in front of state evaluation committee."
    ],
    apply_url: "https://itbt.karnataka.gov.in/",
    source_domain: "startupsmap.co.in",
    source_url: "https://startupsmap.co.in/elevate",
    verified_date: "Dec 2026"
  },
  {
    id: "datadog-startups",
    name: "Datadog for Startups",
    provider: "Datadog",
    category: "DevTools",
    max_value_usd: 15000,
    direct_value_usd: 5000,
    benefit_summary: "$5,000 to $15,000 in cloud monitoring, APM, and log management credits.",
    access_type: "hybrid",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must be a new Datadog organization."],
    apply_url: "https://www.datadoghq.com/startups",
    source_domain: "startup-perks.com",
    source_url: "https://startup-perks.com/datadog",
    verified_date: "Dec 2026"
  },
  {
    id: "sentry-startups",
    name: "Sentry Startup Program",
    provider: "Sentry",
    category: "DevTools",
    max_value_usd: 8000,
    direct_value_usd: 8000,
    benefit_summary: "1 year of Team plan free for error tracking and performance monitoring.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 3000000,
      max_age_months: 24,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must apply with corporate email domain."],
    apply_url: "https://sentry.io/startups",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/sentry",
    verified_date: "Dec 2026"
  },
  {
    id: "retool-startups",
    name: "Retool for Startups",
    provider: "Retool",
    category: "DevTools",
    max_value_usd: 12000,
    direct_value_usd: 12000,
    benefit_summary: "Free Retool Team or Business tier for building internal tools and admin panels.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must be under 3 years old and under $5M funding."],
    apply_url: "https://retool.com/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/retool",
    verified_date: "Dec 2026"
  },
  {
    id: "workos-startups",
    name: "WorkOS Startup Tier",
    provider: "WorkOS",
    category: "DevTools",
    max_value_usd: 25000,
    direct_value_usd: 25000,
    benefit_summary: "Free enterprise authentication (SAML, SCIM, SSO) for up to 1,000 active enterprise users.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 10000000,
      max_age_months: 36,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must implement enterprise SSO for B2B customers."],
    apply_url: "https://workos.com/startups",
    source_domain: "firstday.dev",
    source_url: "https://firstday.dev/workos",
    verified_date: "Dec 2026"
  },
  {
    id: "runware-startups",
    name: "Runware AI Generation Credits",
    provider: "Runware",
    category: "AI / LLM",
    max_value_usd: 15000,
    direct_value_usd: 15000,
    benefit_summary: "High-speed multimodal image and video generation API inference credits.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 3000000,
      max_age_months: 24,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must build generative media applications."],
    apply_url: "https://runware.ai/startups",
    source_domain: "firstday.dev",
    source_url: "https://firstday.dev/runware",
    verified_date: "Dec 2026"
  },
  {
    id: "elevenlabs-startups",
    name: "ElevenLabs Voice AI Startups",
    provider: "ElevenLabs",
    category: "AI / LLM",
    max_value_usd: 11000,
    direct_value_usd: 11000,
    benefit_summary: "Text-to-speech and voice cloning credits for AI voice agents and dubbing.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: false,
      max_funding_usd: 5000000,
      max_age_months: 24,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must attribute ElevenLabs where applicable."],
    apply_url: "https://elevenlabs.io/startups",
    source_domain: "startupcredits.fyi",
    source_url: "https://startupcredits.fyi/perks/elevenlabs",
    verified_date: "Dec 2026"
  },
  {
    id: "sarvam-ai",
    name: "Sarvam AI Indic LLM Credits",
    provider: "Sarvam AI",
    category: "AI / LLM",
    max_value_usd: 20000,
    direct_value_usd: 20000,
    benefit_summary: "Indic language foundational LLM and speech translation API credits for Indian languages.",
    access_type: "direct",
    eligibility: {
      regions: ["India"],
      requires_incorporation: true,
      max_funding_usd: 5000000,
      max_age_months: 36,
      ai_only: true
    },
    expiry_window: "12 months",
    rejection_traps: ["Must focus on Indian regional language products."],
    apply_url: "https://sarvam.ai/startups",
    source_domain: "startupsmap.co.in",
    source_url: "https://startupsmap.co.in/sarvam",
    verified_date: "Dec 2026"
  },
  {
    id: "mixpanel-startups",
    name: "Mixpanel for Startups",
    provider: "Mixpanel",
    category: "Analytics",
    max_value_usd: 50000,
    direct_value_usd: 50000,
    benefit_summary: "1 year free Growth plan (up to $50,000 value) for advanced product event analytics.",
    access_type: "direct",
    eligibility: {
      regions: ["Global / US", "EU / UK", "APAC", "India"],
      requires_incorporation: true,
      max_funding_usd: 8000000,
      max_age_months: 60,
      ai_only: false
    },
    expiry_window: "12 months",
    rejection_traps: ["Must send first telemetry event within 90 days of approval."],
    apply_url: "https://mixpanel.com/startups",
    source_domain: "creditforstartups.com",
    source_url: "https://creditforstartups.com/mixpanel",
    verified_date: "Dec 2026"
  }
];

export const CLOSED_PROGRAMS_DATA: ClosedProgram[] = [
  {
    id: "digitalocean-hatch",
    name: "DigitalOcean Hatch",
    provider: "DigitalOcean",
    closed_date: "Nov 2026",
    reason: "Program paused for restructuring until early 2027.",
    recommended_alternative: "Render for Startups or Cloudflare for Startups"
  },
  {
    id: "railway-startups",
    name: "Railway Startup Credits",
    provider: "Railway",
    closed_date: "Oct 2026",
    reason: "Replaced with usage-based free tier.",
    recommended_alternative: "Render for Startups"
  },
  {
    id: "supabase-startups",
    name: "Supabase Startup Program",
    provider: "Supabase",
    closed_date: "Sep 2026",
    reason: "Shifted to standard Pro tier free trial.",
    recommended_alternative: "MongoDB for Startups"
  },
  {
    id: "webflow-startups",
    name: "Webflow for Startups",
    provider: "Webflow",
    closed_date: "Aug 2026",
    reason: "Discontinued partner perk tier.",
    recommended_alternative: "Stripe Atlas Startup Perks"
  },
  {
    id: "figma-startups",
    name: "Figma for Startups",
    provider: "Figma",
    closed_date: "Jul 2026",
    reason: "Closed external startup credit application form.",
    recommended_alternative: "GitHub for Startups"
  },
  {
    id: "twilio-startups",
    name: "Twilio Startups",
    provider: "Twilio",
    closed_date: "Jun 2026",
    reason: "Absorbed into Segment & general developer credits.",
    recommended_alternative: "LiveKit Startups"
  },
  {
    id: "1password-startups",
    name: "1Password Business Startups",
    provider: "1Password",
    closed_date: "May 2026",
    reason: "Ended startup discount partnership.",
    recommended_alternative: "Ramp Startup Perks"
  },
  {
    id: "cohere-startups",
    name: "Cohere Startup Program",
    provider: "Cohere",
    closed_date: "Dec 2026",
    reason: "Consolidated into enterprise-only sales motions.",
    recommended_alternative: "Anthropic Claude Startups or NVIDIA Inception"
  },
  {
    id: "coreweave-startups",
    name: "CoreWeave Cloud Startups",
    provider: "CoreWeave",
    closed_date: "Nov 2026",
    reason: "Reserved strictly for Series A+ AI labs.",
    recommended_alternative: "NVIDIA Inception"
  },
  {
    id: "mistral-startups",
    name: "Mistral AI Compute",
    provider: "Mistral AI",
    closed_date: "Oct 2026",
    reason: "Transitioned to La Plateforme pay-as-you-go.",
    recommended_alternative: "Google Cloud Startups AI Track"
  },
  {
    id: "launchdarkly-startups",
    name: "LaunchDarkly Startups",
    provider: "LaunchDarkly",
    closed_date: "Sep 2026",
    reason: "Discontinued startup tier.",
    recommended_alternative: "Statsig for Startups"
  },
  {
    id: "newrelic-startups",
    name: "New Relic Startups",
    provider: "New Relic",
    closed_date: "Aug 2026",
    reason: "Restructured partner offerings.",
    recommended_alternative: "Datadog for Startups or Sentry"
  },
  {
    id: "lovable-startups",
    name: "Lovable Dev Startups",
    provider: "Lovable",
    closed_date: "Nov 2026",
    reason: "Paused free generation tier.",
    recommended_alternative: "Retool for Startups"
  },
  {
    id: "alibaba-ai-catalyst",
    name: "Alibaba Cloud AI Catalyst",
    provider: "Alibaba Cloud",
    closed_date: "Jul 2026",
    reason: "Geo-restricted to specific APAC jurisdictions.",
    recommended_alternative: "AWS Activate or Google Cloud Startups"
  },
  {
    id: "canva-startups",
    name: "Canva for Teams Startups",
    provider: "Canva",
    closed_date: "Jun 2026",
    reason: "Replaced with standard team plans.",
    recommended_alternative: "Ramp Startup Perks"
  },
  {
    id: "heap-hotjar",
    name: "Heap & Hotjar Startups",
    provider: "Hotjar",
    closed_date: "May 2026",
    reason: "Acquired and integrated into parent product suite.",
    recommended_alternative: "PostHog for Startups or Mixpanel"
  },
  {
    id: "replit-startups",
    name: "Replit Agent Startups",
    provider: "Replit",
    closed_date: "Oct 2026",
    reason: "Limited to internal accelerator cohorts.",
    recommended_alternative: "E2B Code Interpreter"
  },
  {
    id: "planetscale-startups",
    name: "PlanetScale Startups",
    provider: "PlanetScale",
    closed_date: "Mar 2026",
    reason: "Removed free hobby and startup tiers.",
    recommended_alternative: "MongoDB for Startups"
  },
  {
    id: "vercel-startups",
    name: "Vercel Startup Program",
    provider: "Vercel",
    closed_date: "Nov 2026",
    reason: "Transitioned to Vercel Pro credit vouchers via select VCs.",
    recommended_alternative: "Cloudflare for Startups"
  },
  {
    id: "notion-startups",
    name: "Notion for Startups",
    provider: "Notion",
    closed_date: "Jan 2026",
    reason: "Standardized into Ramp / Mercury perk bundles.",
    recommended_alternative: "Ramp Startup Perks"
  },
  {
    id: "linear-startups",
    name: "Linear Startup Perks",
    provider: "Linear",
    closed_date: "Feb 2026",
    reason: "Discontinued standalone startup credits.",
    recommended_alternative: "GitHub for Startups"
  },
  {
    id: "airtable-startups",
    name: "Airtable Startup Grants",
    provider: "Airtable",
    closed_date: "Apr 2026",
    reason: "Limited to enterprise accelerators.",
    recommended_alternative: "Retool for Startups"
  },
  {
    id: "zapier-startups",
    name: "Zapier for Startups",
    provider: "Zapier",
    closed_date: "Dec 2025",
    reason: "Ended startup tier.",
    recommended_alternative: "WorkOS or Retool"
  }
];

export interface FounderProfile {
  companyName: string;
  websiteUrl: string;
  corporateEmail: string;
  incorporationCountry: string;
  incorporationDate: string;
  founderName: string;
  founderLinkedin: string;
  pitch: string;
  description: string;
  monthlySpend: number;
  vcOrgIds: string;
}

export const DEFAULT_FOUNDER_PROFILE: FounderProfile = {
  companyName: "NexusAI Labs",
  websiteUrl: "https://nexusai.fyi",
  corporateEmail: "founder@nexusai.fyi",
  incorporationCountry: "United States (Delaware C-Corp)",
  incorporationDate: "2025-06-15",
  founderName: "Alex Mercer",
  founderLinkedin: "https://linkedin.com/in/alex-mercer",
  pitch: "Autonomous multi-agent orchestration for enterprise workflows.",
  description: "We are building an agentic workflow automation platform that connects LLMs to enterprise databases with zero latency and high security compliance. Our team has 10+ years of distributed systems experience.",
  monthlySpend: 2400,
  vcOrgIds: "YC W25 / NVIDIA Inception ID #88492"
};
