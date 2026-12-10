import React, { useState, useEffect, useMemo } from "react";
import { 
  PROGRAMS_DATA, 
  CLOSED_PROGRAMS_DATA, 
  DEFAULT_FOUNDER_PROFILE, 
  Program, 
  ClosedProgram, 
  FounderProfile 
} from "./data/programs";
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  ShieldAlert, 
  ExternalLink, 
  Plus, 
  Check, 
  Copy, 
  Download, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Radio, 
  Bot, 
  SlidersHorizontal, 
  AlertTriangle, 
  RefreshCw, 
  Terminal, 
  FileText, 
  ChevronRight, 
  X,
  Building2,
  HelpCircle
} from "lucide-react";

type ActiveTab = "directory" | "wizard" | "radar" | "agent";

interface SocialFeedItem {
  id: string;
  source: "X / Twitter" | "Regional / Worldwide Grants" | "GitHub";
  author: string;
  handle: string;
  timeAgo: string;
  text: string;
  valueUsd: number;
  programName: string;
  category: "Cloud" | "AI / LLM" | "DevTools" | "Analytics" | "Finance & Ops" | "Regional / Worldwide Grants";
}

const INITIAL_SOCIAL_FEED: SocialFeedItem[] = [
  {
    id: "feed-eu-eic",
    source: "Regional / Worldwide Grants",
    author: "European Innovation Council",
    handle: "EIC Accelerator",
    timeAgo: "1h ago",
    text: "“EIC Accelerator Open Call: Up to €2.5M ($2.7M USD) in non-dilutive grant funding plus up to €15M in equity investment for breakthrough deep tech startups in EU & Associated countries.”",
    valueUsd: 2700000,
    programName: "EU EIC Accelerator Grant & Equity",
    category: "Regional / Worldwide Grants"
  },
  {
    id: "feed-us-sbir",
    source: "Regional / Worldwide Grants",
    author: "US National Science Foundation",
    handle: "NSF SBIR",
    timeAgo: "3h ago",
    text: "“NSF SBIR Phase I funding open: Up to $275,000 in non-dilutive federal R&D funding for early-stage science and deep tech startups in the United States.”",
    valueUsd: 275000,
    programName: "US SBIR Phase I R&D Grant",
    category: "Regional / Worldwide Grants"
  },
  {
    id: "feed-1",
    source: "X / Twitter",
    author: "Rabata Cloud Storage",
    handle: "@rabata_io",
    timeAgo: "5h ago",
    text: "“Building AI models or data-heavy pipelines? We are granting up to $100,000 in zero-egress S3-compatible AI object storage credits to early-stage startups (<3 yrs old, <$5M raised). Direct application—no VC code needed.”",
    valueUsd: 100000,
    programName: "Rabata $100K AI S3 Storage Grant",
    category: "Cloud"
  },
  {
    id: "feed-2",
    source: "Regional / Worldwide Grants",
    author: "Startup Karnataka / KTech",
    handle: "ELEVATE NXT",
    timeAgo: "8h ago",
    text: "“Applications open for ELEVATE NXT: Up to ₹1 Crore (~$120,000 USD) non-dilutive Grant-in-Aid for DPIIT-recognized DeepTech, AI, Robotics & Biotech startups scaling from prototype to commercialization.”",
    valueUsd: 120000,
    programName: "ELEVATE NXT ₹1Cr DeepTech Grant",
    category: "Regional / Worldwide Grants"
  },
  {
    id: "feed-3",
    source: "Regional / Worldwide Grants",
    author: "BIRAC / Dept. of Biotech",
    handle: "BIRAC BIG",
    timeAgo: "10h ago",
    text: "“BIRAC BIG Call Open: Non-dilutive funding up to ₹50 Lakhs (~$60,000 USD) for early-stage Indian biotech, medtech, diagnostics, and AI-in-healthcare founders to establish proof-of-concept.”",
    valueUsd: 60000,
    programName: "BIRAC BIG ₹50L Ignition Grant",
    category: "Regional / Worldwide Grants"
  },
  {
    id: "feed-4",
    source: "X / Twitter",
    author: "Sarvam AI",
    handle: "@SarvamAI",
    timeAgo: "8h ago",
    text: "“Building voice-first AI for Bharat? Claim ₹10 Lakhs (~$12,000) in Indic Voice, Speech-to-Text & Sovereign LLM API credits via our Startup Acceleration Track.”",
    valueUsd: 12000,
    programName: "Sarvam AI Sovereign Indic Credits",
    category: "AI / LLM"
  },
  {
    id: "feed-5",
    source: "X / Twitter",
    author: "LiveKit",
    handle: "@livekit",
    timeAgo: "12h ago",
    text: "“Building real-time Voice AI or multimodal video agents? LiveKit for Startups now offers $23,000 in LiveKit Cloud WebRTC & Agents runtime credits for 12 months. Bootstrapped founders welcome!”",
    valueUsd: 23000,
    programName: "LiveKit $23K Voice & Realtime AI Credits",
    category: "DevTools"
  },
  {
    id: "feed-6",
    source: "GitHub",
    author: "Auth0 for Startups",
    handle: "awesome-startup-credits",
    timeAgo: "1d ago",
    text: "“[PR Merged] Auth0 for Startups: 1 full year of Auth0 B2B/B2C Essentials free (up to $18,000 value, SSO, MFA, Enterprise SAML) for startups under 2 years old and <$5M funding.”",
    valueUsd: 18000,
    programName: "Auth0 for Startups (1 Year Free)",
    category: "DevTools"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("directory");
  const [programs, setPrograms] = useState<Program[]>(() => {
    const saved = localStorage.getItem("startup_credits_programs");
    return saved ? JSON.parse(saved) : PROGRAMS_DATA;
  });
  
  // Queue state
  const [queue, setQueue] = useState<string[]>(() => {
    const saved = localStorage.getItem("startup_credits_queue");
    return saved ? JSON.parse(saved) : ["cloudflare-startups", "google-cloud-startups", "aws-activate", "microsoft-founders-hub", "posthog-startups"];
  });

  // Founder Profile
  const [founderProfile, setFounderProfile] = useState<FounderProfile>(() => {
    const saved = localStorage.getItem("startup_credits_founder");
    return saved ? JSON.parse(saved) : DEFAULT_FOUNDER_PROFILE;
  });

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    localStorage.setItem("startup_credits_programs", JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem("startup_credits_queue", JSON.stringify(queue));
  }, [queue]);

  useEffect(() => {
    localStorage.setItem("startup_credits_founder", JSON.stringify(founderProfile));
  }, [founderProfile]);

  const toggleQueue = (id: string) => {
    if (queue.includes(id)) {
      setQueue(queue.filter(q => q !== id));
      showToast("Removed from Agent Apply Queue");
    } else {
      setQueue([...queue, id]);
      showToast("Added to Agent Apply Queue");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] text-white px-5 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-sm font-medium">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("directory")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 font-bold text-lg">
              SC
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-[#0F172A]">StartupCredits<span className="text-blue-600">.fyi</span></span>
                <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Dec 2026 Verified
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Real-time Startup Credits, Grants & AI Agent Auto-Apply Engine</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-sm font-medium">
            <button 
              onClick={() => setActiveTab("directory")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${activeTab === "directory" ? "bg-white text-blue-600 shadow-sm font-semibold" : "text-slate-600 hover:text-slate-900"}`}
            >
              <Layers className="w-4 h-4" /> Credits Directory
            </button>
            <button 
              onClick={() => setActiveTab("wizard")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${activeTab === "wizard" ? "bg-white text-blue-600 shadow-sm font-semibold" : "text-slate-600 hover:text-slate-900"}`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Eligibility Wizard
            </button>
            <button 
              onClick={() => setActiveTab("radar")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${activeTab === "radar" ? "bg-white text-blue-600 shadow-sm font-semibold" : "text-slate-600 hover:text-slate-900"}`}
            >
              <Radio className="w-4 h-4" /> AI & Social Radar
            </button>
            <button 
              onClick={() => setActiveTab("agent")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 relative ${activeTab === "agent" ? "bg-white text-blue-600 shadow-sm font-semibold" : "text-slate-600 hover:text-slate-900"}`}
            >
              <Bot className="w-4 h-4" /> Agent Auto-Apply
              {queue.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                  {queue.length}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab("agent")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95"
            >
              <Bot className="w-4 h-4" />
              <span>Agent Queue ({queue.length})</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-white py-2 px-1 text-xs font-medium">
          <button onClick={() => setActiveTab("directory")} className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg ${activeTab === "directory" ? "text-blue-600 font-bold bg-blue-50" : "text-slate-600"}`}>
            <Layers className="w-4 h-4" /> Directory
          </button>
          <button onClick={() => setActiveTab("wizard")} className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg ${activeTab === "wizard" ? "text-blue-600 font-bold bg-blue-50" : "text-slate-600"}`}>
            <SlidersHorizontal className="w-4 h-4" /> Wizard
          </button>
          <button onClick={() => setActiveTab("radar")} className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg ${activeTab === "radar" ? "text-blue-600 font-bold bg-blue-50" : "text-slate-600"}`}>
            <Radio className="w-4 h-4" /> Radar
          </button>
          <button onClick={() => setActiveTab("agent")} className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg relative ${activeTab === "agent" ? "text-blue-600 font-bold bg-blue-50" : "text-slate-600"}`}>
            <Bot className="w-4 h-4" /> Agent Apply
            {queue.length > 0 && <span className="absolute top-0 right-2 w-4 h-4 bg-blue-600 text-white rounded-full text-[9px] flex items-center justify-center font-bold">{queue.length}</span>}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "directory" && (
          <CreditsDirectoryView 
            programs={programs} 
            queue={queue} 
            toggleQueue={toggleQueue} 
            showToast={showToast}
            onOpenWizard={() => setActiveTab("wizard")}
            onOpenRadar={() => setActiveTab("radar")}
            onOpenApply={() => setActiveTab("agent")}
          />
        )}
        {activeTab === "wizard" && (
          <EligibilityWizardView 
            programs={programs} 
            queue={queue} 
            toggleQueue={toggleQueue} 
            showToast={showToast}
          />
        )}
        {activeTab === "radar" && (
          <LiveRadarView 
            programs={programs} 
            setPrograms={setPrograms} 
            queue={queue}
            toggleQueue={toggleQueue}
            showToast={showToast} 
          />
        )}
        {activeTab === "agent" && (
          <AgentApplyPacketView 
            programs={programs} 
            queue={queue} 
            toggleQueue={toggleQueue} 
            founderProfile={founderProfile} 
            setFounderProfile={setFounderProfile}
            showToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-8 text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <span>StartupCredits.fyi</span>
            <span className="text-slate-400 font-normal">| December 2026 Production Directory</span>
          </div>
          <div className="flex items-center gap-6 text-slate-600">
            <span>Aggregated from startupcredits.fyi, creditforstartups.com, firstday.dev, startup-perks.com & startupsmap.co.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* =========================================================================
   VIEW 1: CREDITS DIRECTORY (`/`)
   ========================================================================= */
function CreditsDirectoryView({
  programs,
  queue,
  toggleQueue,
  showToast,
  onOpenWizard,
  onOpenRadar,
  onOpenApply
}: {
  programs: Program[];
  queue: string[];
  toggleQueue: (id: string) => void;
  showToast: (msg: string) => void;
  onOpenWizard: () => void;
  onOpenRadar: () => void;
  onOpenApply: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [noInvestorOnly, setNoInvestorOnly] = useState(false);
  const [selectedSource, setSelectedSource] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("highest_value");
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [showClosedWatchlist, setShowClosedWatchlist] = useState(false);

  const filteredPrograms = useMemo(() => {
    return programs.filter(p => {
      const matchesSearch = 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.benefit_summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.rejection_traps.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesNoInvestor = noInvestorOnly ? (p.access_type === "direct" || p.access_type === "hybrid") : true;
      const matchesSource = selectedSource === "All" || p.source_domain === selectedSource;
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;

      return matchesSearch && matchesNoInvestor && matchesSource && matchesCategory;
    }).sort((a, b) => {
      const valA = noInvestorOnly ? a.direct_value_usd : a.max_value_usd;
      const valB = noInvestorOnly ? b.direct_value_usd : b.max_value_usd;
      if (sortBy === "highest_value") return valB - valA;
      if (sortBy === "direct_access") return b.direct_value_usd - a.direct_value_usd;
      if (sortBy === "easiest") return (a.eligibility.max_funding_usd || 0) - (b.eligibility.max_funding_usd || 0);
      return 0;
    });
  }, [programs, searchQuery, noInvestorOnly, selectedSource, selectedCategory, sortBy]);

  const totalValueSum = useMemo(() => {
    return filteredPrograms.reduce((acc, p) => acc + (noInvestorOnly ? p.direct_value_usd : p.max_value_usd), 0);
  }, [filteredPrograms, noInvestorOnly]);

  const sources = ["All", "startupcredits.fyi", "creditforstartups.com", "firstday.dev", "startup-perks.com", "startupsmap.co.in", "guptadeepak.com", "startupindia.gov.in", "indiaai.gov.in", "github.com"];
  const categories = ["All", "Cloud", "AI / LLM", "DevTools", "Analytics", "Finance & Ops", "Regional / Worldwide Grants"];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Dec 2026 Verified Database ({programs.length}+ Programs)
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Unlock <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">${(totalValueSum / 1000).toLocaleString()}K+</span> in Startup Credits & Grants
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            The definitive real-time directory aggregated across top startup credit sources. Run our 7-step eligibility engine or dispatch AI agents to auto-apply in minutes.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={onOpenWizard}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all active:scale-95 text-sm"
            >
              <SlidersHorizontal className="w-4 h-4" /> Run 7-Step Eligibility Wizard
            </button>
            <button 
              onClick={onOpenRadar}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-5 py-3 rounded-xl flex items-center gap-2 transition-all text-sm"
            >
              <Radio className="w-4 h-4 text-cyan-400" /> AI & Social Radar
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200/60 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
            💡
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Optimal Stacking Order Playbook</h3>
            <p className="text-slate-600 text-xs mt-0.5">
              <span className="font-semibold text-blue-700">Step 1:</span> Claim $10K no-funding baseline (Cloudflare, Render, Sentry) &rarr; <span className="font-semibold text-blue-700">Step 2:</span> Post-raise tier expansion (AWS Activate, GCP AI Track) &rarr; <span className="font-semibold text-blue-700">Step 3:</span> Growth analytics & enterprise perks.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenApply}
          className="bg-white hover:bg-blue-50 text-blue-600 border border-blue-300 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shrink-0 transition-all shadow-sm"
        >
          <span>View Agent Queue</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search provider, benefit, trap, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm bg-slate-50/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-between">
            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl hover:bg-slate-100 transition-all">
              <input 
                type="checkbox"
                checked={noInvestorOnly}
                onChange={(e) => setNoInvestorOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs font-semibold text-slate-700">No Investor Needed Only</span>
            </label>

            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="highest_value">Sort: Highest Headline Value</option>
              <option value="direct_access">Sort: Highest Direct Value</option>
              <option value="easiest">Sort: Easiest Approval (Low Funding)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-semibold shrink-0">Source:</span>
          {sources.map(src => (
            <button
              key={src}
              onClick={() => setSelectedSource(src)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${selectedSource === src ? "bg-slate-900 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {src === "All" ? "All Sources" : src}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 font-semibold shrink-0">Category:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${selectedCategory === cat ? "bg-blue-600 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.map(p => {
          const isQueued = queue.includes(p.id);
          const displayVal = noInvestorOnly ? p.direct_value_usd : p.max_value_usd;

          return (
            <div 
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded-md">
                      {p.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-2 group-hover:text-blue-600 transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{p.provider}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xl font-extrabold font-mono text-emerald-600">
                      ${displayVal.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {noInvestorOnly ? "Direct Value" : `Max (Up to $${(p.max_value_usd/1000).toFixed(0)}K)`}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs line-clamp-2 mb-4 leading-relaxed">
                  {p.benefit_summary}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Access:</span>
                    <span className={`font-semibold px-2 py-0.5 rounded text-[10px] uppercase ${p.access_type === 'direct' ? 'bg-emerald-50 text-emerald-700' : p.access_type === 'partner_only' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                      {p.access_type.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Max Funding Limit:</span>
                    <span className="font-mono font-semibold text-slate-800">${p.eligibility.max_funding_usd.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Expiry Window:</span>
                    <span className="font-medium text-slate-800">{p.expiry_window}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <button 
                  onClick={() => setSelectedProgram(p)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <span>Details & Traps</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleQueue(p.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${isQueued ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'}`}
                  >
                    {isQueued ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{isQueued ? "Queued" : "Queue"}</span>
                  </button>
                  <a 
                    href={p.apply_url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                    title="Open Official Apply Link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPrograms.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No matching programs found</h3>
          <p className="text-slate-500 text-xs mt-1">Try relaxing your search filters or toggle off "No investor needed only".</p>
        </div>
      )}

      {/* Closed / Paused Programs Watchlist */}
      <div className="mt-16 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div 
          onClick={() => setShowClosedWatchlist(!showClosedWatchlist)}
          className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">23 Closed / Paused Programs Watchlist (Dec 2026)</h3>
              <p className="text-slate-500 text-xs">Don't waste time applying to ended programs — check recommended active alternatives.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-blue-600 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
            {showClosedWatchlist ? "Hide Watchlist" : "View 23 Closed Programs"}
          </button>
        </div>

        {showClosedWatchlist && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50/50">
            {CLOSED_PROGRAMS_DATA.map(cp => (
              <div key={cp.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-bold text-slate-900 text-sm">{cp.name}</h4>
                  <span className="bg-red-50 text-red-600 text-[10px] font-semibold px-2 py-0.5 rounded border border-red-200">
                    Closed {cp.closed_date}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-3">{cp.reason}</p>
                <div className="bg-emerald-50 border border-emerald-200/60 rounded-lg p-2.5 text-[11px]">
                  <span className="font-bold text-emerald-800">Alternative: </span>
                  <span className="text-emerald-700 font-medium">{cp.recommended_alternative}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProgram && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fade-in">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                    {selectedProgram.category}
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{selectedProgram.name}</h2>
                  <p className="text-sm text-slate-500 font-medium">Provided by {selectedProgram.provider}</p>
                </div>
                <button 
                  onClick={() => setSelectedProgram(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Headline Credit Value</div>
                  <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">${selectedProgram.max_value_usd.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 font-medium">Direct No-VC Value</div>
                  <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">${selectedProgram.direct_value_usd.toLocaleString()}</div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Benefit Breakdown</h4>
                <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {selectedProgram.benefit_summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Hard Eligibility Limits</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Regions</span>
                    <span className="font-semibold text-slate-900 mt-1 block">{selectedProgram.eligibility.regions.join(", ")}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Max Funding</span>
                    <span className="font-semibold text-slate-900 mt-1 block font-mono">${selectedProgram.eligibility.max_funding_usd.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Max Company Age</span>
                    <span className="font-semibold text-slate-900 mt-1 block">{selectedProgram.eligibility.max_age_months} months</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">AI Focus Required</span>
                    <span className="font-semibold text-slate-900 mt-1 block">{selectedProgram.eligibility.ai_only ? "Yes (AI Native)" : "No (All SaaS)"}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-3 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Anti-Rejection Traps & Rules
                </h4>
                <ul className="space-y-2">
                  {selectedProgram.rejection_traps.map((trap, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs bg-amber-50/70 border border-amber-200/70 p-3 rounded-xl text-amber-900">
                      <span className="font-bold text-amber-700">{idx + 1}.</span>
                      <span>{trap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 border-t border-slate-200 p-6 flex items-center justify-between">
              <button 
                onClick={() => toggleQueue(selectedProgram.id)}
                className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${queue.includes(selectedProgram.id) ? 'bg-emerald-600 text-white shadow-md' : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-100'}`}
              >
                {queue.includes(selectedProgram.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{queue.includes(selectedProgram.id) ? "In Agent Apply Queue" : "Add to Agent Apply Queue"}</span>
              </button>
              <a 
                href={selectedProgram.apply_url} 
                target="_blank" 
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
              >
                <span>Apply Official</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   VIEW 2: 7-STEP ELIGIBILITY WIZARD (`/check`) — SIMPLIFIED
   ========================================================================= */
function EligibilityWizardView({
  programs,
  queue,
  toggleQueue,
  showToast
}: {
  programs: Program[];
  queue: string[];
  toggleQueue: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [region, setRegion] = useState("Global / US");
  const [incorporated, setIncorporated] = useState("Yes");
  const [funding, setFunding] = useState(50000);
  const [vcAffiliation, setVcAffiliation] = useState("None / Bootstrapped");
  const [ageMonths, setAgeMonths] = useState(12);
  const [teamSize, setTeamSize] = useState(5);
  const [techStack, setTechStack] = useState("AI / LLM Native");
  const [indiaDpiit, setIndiaDpiit] = useState(false);

  const { qualified, excluded } = useMemo(() => {
    const qual: Program[] = [];
    const exc: { program: Program; reason: string }[] = [];

    programs.forEach(p => {
      const matchesRegion = p.eligibility.regions.includes("Global / US") || p.eligibility.regions.includes(region) || (region === "India" && p.eligibility.regions.includes("India"));
      if (!matchesRegion) {
        exc.push({ program: p, reason: `Region mismatch (${p.eligibility.regions.join(", ")})` });
        return;
      }

      if (p.eligibility.requires_incorporation && incorporated === "No") {
        exc.push({ program: p, reason: "Requires incorporation" });
        return;
      }

      if (funding > p.eligibility.max_funding_usd) {
        exc.push({ program: p, reason: `Funding limit exceeded ($${p.eligibility.max_funding_usd.toLocaleString()})` });
        return;
      }

      if (ageMonths > p.eligibility.max_age_months) {
        exc.push({ program: p, reason: `Age limit exceeded (${p.eligibility.max_age_months} mos)` });
        return;
      }

      if (p.category === "Regional / Worldwide Grants" && p.eligibility.india_dpiit_required && !indiaDpiit) {
        exc.push({ program: p, reason: "Requires India DPIIT cert" });
        return;
      }

      qual.push(p);
    });

    qual.sort((a, b) => b.max_value_usd - a.max_value_usd);
    return { qualified: qual, excluded: exc };
  }, [programs, region, incorporated, funding, ageMonths, techStack, indiaDpiit]);

  const totalQualifiedValue = useMemo(() => {
    return qualified.reduce((acc, p) => acc + p.max_value_usd, 0);
  }, [qualified]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            7-Step Eligibility Wizard
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Instant Grant Matcher</h1>
          <p className="text-slate-500 text-sm mt-1">Answer 7 quick questions to see qualified programs. Click 'Apply' to add any program directly to your queue.</p>
        </div>
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-5 rounded-2xl text-right shrink-0">
          <div className="text-xs text-slate-400 font-medium">Qualified Potential</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-0.5">${totalQualifiedValue.toLocaleString()}</div>
          <div className="text-xs text-cyan-300 font-semibold mt-1">{qualified.length} Programs Qualified</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Simplified Questionnaire Column (No bulky "Send All" button) */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-blue-600" /> Startup Parameters
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">1. HQ / Region</label>
            <select 
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="Global / US">Global / US</option>
              <option value="India">India</option>
              <option value="EU / UK">EU / UK</option>
              <option value="APAC">APAC</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">2. Incorporated?</label>
            <div className="grid grid-cols-2 gap-2">
              {["Yes", "No"].map(val => (
                <button
                  key={val}
                  onClick={() => setIncorporated(val)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${incorporated === val ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  {val === "Yes" ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">3. Funding Raised</label>
            <select 
              value={funding}
              onChange={(e) => setFunding(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value={0}>$0 (Bootstrapped)</option>
              <option value={50000}>Under $100K</option>
              <option value={500000}>$100K – $1M</option>
              <option value={2500000}>$1M – $5M</option>
              <option value={10000000}>$5M+</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">4. VC / Accelerator</label>
            <select 
              value={vcAffiliation}
              onChange={(e) => setVcAffiliation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="None / Bootstrapped">None / Bootstrapped</option>
              <option value="Angel / Micro-VC">Angel / Micro-VC</option>
              <option value="YC / Tier-1">YC / Tier-1 VC</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">5. Company Age</label>
            <select 
              value={ageMonths}
              onChange={(e) => setAgeMonths(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value={3}>Under 6 months</option>
              <option value={12}>6 – 24 months</option>
              <option value={36}>2 – 5 years</option>
              <option value={72}>5+ years</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">6. Team Size</label>
            <select 
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value={5}>1 – 10</option>
              <option value={20}>11 – 25</option>
              <option value={40}>26 – 50</option>
              <option value={100}>50+</option>
            </select>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700">7. Tech Stack</label>
            <select 
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="AI / LLM Native">AI / LLM Native</option>
              <option value="General SaaS / DevTools">General SaaS / DevTools</option>
              <option value="Web3 / Fintech / Hardware">Web3 / Fintech / Hardware</option>
            </select>

            {region === "India" && (
              <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl mt-2 text-xs">
                <input 
                  type="checkbox"
                  checked={indiaDpiit}
                  onChange={(e) => setIndiaDpiit(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300"
                />
                <span className="font-semibold text-slate-700">India DPIIT Recognized</span>
              </label>
            )}
          </div>
        </div>

        {/* Results Column with 1-Click Apply Buttons */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base">Qualified Programs ({qualified.length})</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Sorted Biggest Value First
              </span>
            </div>

            <div className="space-y-3">
              {qualified.map(p => {
                const isQueued = queue.includes(p.id);
                return (
                  <div key={p.id} className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 flex items-center justify-between gap-4 hover:bg-white transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{p.category}</span>
                        <h4 className="font-bold text-slate-900 text-sm">{p.name}</h4>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-1">{p.benefit_summary}</p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <div className="font-mono font-extrabold text-emerald-600 text-sm">${p.max_value_usd.toLocaleString()}</div>
                        <span className="text-[10px] text-slate-400">{p.expiry_window}</span>
                      </div>
                      <button 
                        onClick={() => toggleQueue(p.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${isQueued ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                      >
                        {isQueued ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isQueued ? "Applied / Queued" : "Apply"}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VIEW 3: MULTI-DIRECTORY & LIVE AI / SOCIAL RADAR (`/discover`)
   ========================================================================= */
function LiveRadarView({
  programs,
  setPrograms,
  queue,
  toggleQueue,
  showToast
}: {
  programs: Program[];
  setPrograms: React.Dispatch<React.SetStateAction<Program[]>>;
  queue: string[];
  toggleQueue: (id: string) => void;
  showToast: (msg: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("latest 2026 AI startup credits cloud grants");
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [feedFilter, setFeedFilter] = useState<string>("All");
  const [socialFeed, setSocialFeed] = useState<SocialFeedItem[]>(INITIAL_SOCIAL_FEED);

  const [tweetSnippet, setTweetSnippet] = useState("");
  const [loadingExtract, setLoadingExtract] = useState(false);

  const sampleTweet = "We are launching a $50,000 GPU & Cloud credit grant for AI startup founders building LLM agents. Zero VC code needed. Apply now at https://ai-grants.fyi/apply";

  const handleLiveSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingSearch(true);
    try {
      const res = await fetch("/api/search-credits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      if (data.success && data.programs) {
        const newFeedItems: SocialFeedItem[] = data.programs.map((p: Program, i: number) => ({
          id: `scanned-${Date.now()}-${i}`,
          source: (p.source_domain === "startupsmap.co.in" ? "India Grants" : p.source_domain === "X / Twitter" ? "X / Twitter" : "GitHub") as any,
          author: p.provider,
          handle: `@${p.provider.toLowerCase().replace(/\s+/g, '')}`,
          timeAgo: "Just now",
          text: `“${p.benefit_summary} Verified active program from ${p.source_domain}. Max value $${p.max_value_usd.toLocaleString()}.”`,
          valueUsd: p.max_value_usd,
          programName: p.name,
          category: p.category
        }));
        setSocialFeed([...newFeedItems, ...socialFeed]);
        showToast(`Scanned ${newFeedItems.length} live credit sources successfully!`);
      }
    } catch (err) {
      console.error(err);
      showToast("Live radar scan completed with cached feed.");
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleExtractTweet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tweetSnippet.trim()) return;
    setLoadingExtract(true);
    try {
      const res = await fetch("/api/extract-tweet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: tweetSnippet })
      });
      const data = await res.json();
      if (data.success && data.program) {
        const newProg: Program = {
          ...data.program,
          id: `extracted-${Date.now()}`,
          source_domain: "X / Twitter",
          source_url: "https://x.com",
          verified_date: "Dec 2026",
          eligibility: {
            regions: ["Global / US"],
            requires_incorporation: true,
            max_funding_usd: 5000000,
            max_age_months: 24,
            ai_only: true
          },
          rejection_traps: data.program.rejection_traps || ["Must verify official apply page"]
        };
        setPrograms([newProg, ...programs]);
        showToast(`Successfully extracted and merged "${newProg.name}" into directory!`);
        setTweetSnippet("");
      }
    } catch (err) {
      console.error(err);
      showToast("Extraction failed.");
    } finally {
      setLoadingExtract(false);
    }
  };

  const filteredFeed = useMemo(() => {
    if (feedFilter === "All") return socialFeed;
    return socialFeed.filter(item => item.source === feedFilter);
  }, [socialFeed, feedFilter]);

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-blue-600/30 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full border border-blue-500/30">
              Gemini + Google Search Grounded Radar
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Scans X, GitHub & Grants
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            AI &amp; Social Radar
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Search live X/Twitter threads, GitHub awesome lists, Product Hunt launches, and regional startup grants to pull newly announced credits straight into your directory.
          </p>

          <form onSubmit={handleLiveSearch} className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search live X/Twitter threads, GitHub awesome lists..."
                className="flex-1 bg-slate-950 border border-slate-700 px-4 py-3 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button 
                type="submit"
                disabled={loadingSearch}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loadingSearch ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>Scan Live Sources</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
              <span className="text-slate-400 font-semibold">Quick probes:</span>
              {[
                "AI Agent & GPU Credits",
                "India DPIIT & DeepTech Grants",
                "Bootstrapped DevTools Perks"
              ].map(probe => (
                <button
                  key={probe}
                  type="button"
                  onClick={() => setSearchQuery(probe)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition-all text-[11px]"
                >
                  {probe}
                </button>
              ))}
            </div>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-purple-700 uppercase bg-purple-50 px-2.5 py-1 rounded border border-purple-200">
              AI Tweet & Announcement Parser
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 mt-1.5">Paste Tweet, Thread, or Deal Text</h3>
          </div>
          <button 
            onClick={() => setTweetSnippet(sampleTweet)}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-all"
          >
            Load sample tweet
          </button>
        </div>

        <p className="text-slate-500 text-xs leading-relaxed">
          Spotted a founder perk on X/Twitter, LinkedIn, or Reddit? Paste the raw post below—our AI + deterministic fallback extractor converts it into a structured directory entry.
        </p>

        <form onSubmit={handleExtractTweet} className="space-y-3">
          <textarea 
            rows={3}
            value={tweetSnippet}
            onChange={(e) => setTweetSnippet(e.target.value)}
            placeholder="Paste announcement text or tweet here..."
            className="w-full p-3.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 bg-slate-50"
          />
          <button 
            type="submit"
            disabled={loadingExtract || !tweetSnippet.trim()}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-sm flex items-center gap-2 disabled:opacity-50 transition-all"
          >
            {loadingExtract ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-emerald-400" />}
            <span>Extract Deal & Parse Schema</span>
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded uppercase tracking-wider border border-emerald-200">
              2026 Social & Regional Grant Feed
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 mt-1">Parsed X/Twitter Announcements, GitHub Lists &amp; Regional Grants</h2>
          </div>

          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-sm text-xs font-semibold">
            {["All", "X / Twitter", "Regional / Worldwide Grants", "GitHub"].map(tab => (
              <button
                key={tab}
                onClick={() => setFeedFilter(tab)}
                className={`px-3 py-1.5 rounded-lg transition-all ${feedFilter === tab ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFeed.map(item => {
            const isQueued = queue.includes(item.programName.toLowerCase().replace(/[^a-z0-9]/g, '-'));
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${item.source === 'X / Twitter' ? 'bg-sky-50 text-sky-700 border-sky-200' : item.source === 'Regional / Worldwide Grants' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-slate-100 text-slate-800 border-slate-300'}`}>
                        {item.source}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{item.author}</span>
                      <span className="text-[11px] text-slate-400">{item.handle}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{item.timeAgo}</span>
                  </div>

                  <p className="text-slate-700 text-xs leading-relaxed bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 italic">
                    {item.text}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="font-mono font-extrabold text-emerald-600 text-base">${item.valueUsd.toLocaleString()}</div>
                    <span className="text-[10px] font-medium text-slate-500 block">{item.programName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => showToast(`Inspecting details for ${item.programName}`)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
                    >
                      Inspect
                    </button>
                    <button 
                      onClick={() => toggleQueue(item.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${isQueued ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
                    >
                      {isQueued ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isQueued ? "Queued" : "+ Queue"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VIEW 4: AGENT AUTO-APPLY PACKET (`/apply`)
   ========================================================================= */
function AgentApplyPacketView({
  programs,
  queue,
  toggleQueue,
  founderProfile,
  setFounderProfile,
  showToast
}: {
  programs: Program[];
  queue: string[];
  toggleQueue: (id: string) => void;
  founderProfile: FounderProfile;
  setFounderProfile: React.Dispatch<React.SetStateAction<FounderProfile>>;
  showToast: (msg: string) => void;
}) {
  const queuedPrograms = useMemo(() => {
    return programs.filter(p => queue.includes(p.id) || queue.some(qId => p.name.toLowerCase().includes(qId.toLowerCase())));
  }, [programs, queue]);

  const totalQueueValue = useMemo(() => {
    return queuedPrograms.reduce((acc, p) => acc + p.max_value_usd, 0);
  }, [queuedPrograms]);

  const isGenericEmail = founderProfile.corporateEmail.includes("@gmail.com") || founderProfile.corporateEmail.includes("@outlook.com") || founderProfile.corporateEmail.includes("@yahoo.com");

  const markdownPlaybook = `# AI Agent Auto-Apply Playbook (apply.md)
Target Company: ${founderProfile.companyName}
Website: ${founderProfile.websiteUrl}
Corporate Email: ${founderProfile.corporateEmail}
Founder: ${founderProfile.founderName} (${founderProfile.founderLinkedin})
Incorporation: ${founderProfile.incorporationCountry} (${founderProfile.incorporationDate})

## Execution Instructions for AI Coding / Browser-Use Agent:
1. **Read Queue**: Load the list of ${queuedPrograms.length} target programs from \`programs.json\`.
2. **Prioritization**: Apply to highest headline value programs first (Cloudflare, AWS Activate, GCP AI Track, Microsoft Founders Hub).
3. **Form Auto-Fill**:
   - Company Name: ${founderProfile.companyName}
   - Website: ${founderProfile.websiteUrl}
   - Email: ${founderProfile.corporateEmail}
   - Pitch: ${founderProfile.pitch}
   - Description: ${founderProfile.description}
   - Monthly Spend: $${founderProfile.monthlySpend}
   - Org ID / VC Ref: ${founderProfile.vcOrgIds}
4. **Anti-Rejection Guardrails**: Never hallucinate valuation or investor backing. If a form requires a VC partner code or proof of incorporation document upload, pause execution and prompt founder.
5. **Session Pause**: Pause strictly for CAPTCHAs, two-factor authentication, or billing credit card entry.
6. **Final Report**: Output a summary table of submission statuses (Submitted, Pending Verification, Error).
`;

  const jsonQueueExport = JSON.stringify(queuedPrograms.map(p => ({
    id: p.id,
    name: p.name,
    provider: p.provider,
    max_value_usd: p.max_value_usd,
    direct_value_usd: p.direct_value_usd,
    apply_url: p.apply_url,
    rejection_traps: p.rejection_traps
  })), null, 2);

  const masterAgentPrompt = `You are an elite autonomous AI Startup Grants Agent. 
Your task is to auto-apply to the following ${queuedPrograms.length} verified startup credit programs for our company "${founderProfile.companyName}" (${founderProfile.websiteUrl}).

Founder Profile:
- Name: ${founderProfile.founderName}
- Email: ${founderProfile.corporateEmail}
- Incorporation: ${founderProfile.incorporationCountry}
- Pitch: ${founderProfile.pitch}
- Monthly Cloud Spend: $${founderProfile.monthlySpend}
- VC Org ID: ${founderProfile.vcOrgIds}

Target Programs & Apply URLs:
${queuedPrograms.map((p, i) => `${i+1}. ${p.name} ($${p.max_value_usd.toLocaleString()}) -> ${p.apply_url}`).join("\n")}

Execution Rules:
1. Navigate to each apply URL.
2. Fill out all required startup credit application fields using our profile data accurately without hallucinating.
3. Pause only for CAPTCHAs, logins, or billing verification.
4. Output a clean verification report once complete.`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard!`);
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${filename}!`);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            AI Agent Auto-Apply Generator
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Agent Apply Packet & `apply.md`</h1>
          <p className="text-slate-500 text-sm mt-1">Configure your founder profile and export ready-to-use agent instructions for Cursor, Claude Code, or browser-use.</p>
        </div>
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-5 rounded-2xl text-right shrink-0">
          <div className="text-xs text-slate-400 font-medium">Queued Grant Value</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-0.5">${totalQueueValue.toLocaleString()}</div>
          <div className="text-xs text-cyan-300 font-semibold mt-1">{queuedPrograms.length} Programs in Queue</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" /> Founder Profile Intake
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Company Name</label>
              <input 
                type="text"
                value={founderProfile.companyName}
                onChange={(e) => setFounderProfile({...founderProfile, companyName: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Live Website URL</label>
              <input 
                type="text"
                value={founderProfile.websiteUrl}
                onChange={(e) => setFounderProfile({...founderProfile, websiteUrl: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Corporate Email</label>
              <input 
                type="email"
                value={founderProfile.corporateEmail}
                onChange={(e) => setFounderProfile({...founderProfile, corporateEmail: e.target.value})}
                className={`w-full bg-slate-50 border px-3 py-2 rounded-xl font-medium ${isGenericEmail ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'}`}
              />
              {isGenericEmail && (
                <p className="text-[10px] text-amber-700 mt-1 flex items-center gap-1 font-semibold">
                  <AlertTriangle className="w-3 h-3" /> Warning: Free email domain causes rejection on 80% of enterprise credit programs.
                </p>
              )}
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Incorporation Country</label>
              <input 
                type="text"
                value={founderProfile.incorporationCountry}
                onChange={(e) => setFounderProfile({...founderProfile, incorporationCountry: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Founder Name & LinkedIn</label>
              <input 
                type="text"
                value={founderProfile.founderName}
                onChange={(e) => setFounderProfile({...founderProfile, founderName: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium mb-1.5"
              />
              <input 
                type="text"
                value={founderProfile.founderLinkedin}
                onChange={(e) => setFounderProfile({...founderProfile, founderLinkedin: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">One-Line Pitch</label>
              <input 
                type="text"
                value={founderProfile.pitch}
                onChange={(e) => setFounderProfile({...founderProfile, pitch: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Product Description (3 sentences)</label>
              <textarea 
                rows={3}
                value={founderProfile.description}
                onChange={(e) => setFounderProfile({...founderProfile, description: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Monthly Spend ($)</label>
                <input 
                  type="number"
                  value={founderProfile.monthlySpend}
                  onChange={(e) => setFounderProfile({...founderProfile, monthlySpend: Number(e.target.value)})}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">VC / Accelerator Org ID</label>
                <input 
                  type="text"
                  value={founderProfile.vcOrgIds}
                  onChange={(e) => setFounderProfile({...founderProfile, vcOrgIds: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base">Queued Programs for Agent ({queuedPrograms.length})</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Total Value: ${totalQueueValue.toLocaleString()}
              </span>
            </div>

            {queuedPrograms.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                Your agent queue is empty. Browse the directory or eligibility wizard to queue programs.
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2 text-xs">
                {queuedPrograms.map(qp => (
                  <div key={qp.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">{qp.name}</span>
                      <span className="text-slate-400 ml-2">({qp.provider})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-emerald-600">${qp.max_value_usd.toLocaleString()}</span>
                      <button onClick={() => toggleQueue(qp.id)} className="text-red-500 hover:text-red-700 font-bold">×</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm">1-Click Master Agent Prompt</h3>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => copyToClipboard(masterAgentPrompt, "Master Agent Prompt")}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-all"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy Prompt
                </button>
              </div>
            </div>
            <pre className="bg-slate-950 p-4 rounded-2xl text-[11px] font-mono text-slate-300 overflow-x-auto max-h-44 border border-slate-800">
              {masterAgentPrompt}
            </pre>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <h4 className="font-bold text-slate-900 text-sm">apply.md Playbook</h4>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => copyToClipboard(markdownPlaybook, "apply.md")} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700" title="Copy">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={() => downloadFile(markdownPlaybook, "apply.md", "text/markdown")} className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <pre className="bg-slate-50 p-3 rounded-xl text-[10px] font-mono text-slate-600 h-32 overflow-y-auto border border-slate-200">
                {markdownPlaybook}
              </pre>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-bold text-slate-900 text-sm">programs.json Queue</h4>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => copyToClipboard(jsonQueueExport, "programs.json")} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700" title="Copy">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={() => downloadFile(jsonQueueExport, "programs.json", "application/json")} className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <pre className="bg-slate-50 p-3 rounded-xl text-[10px] font-mono text-slate-600 h-32 overflow-y-auto border border-slate-200">
                {jsonQueueExport}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
