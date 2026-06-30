"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  TrendingUp, 
  Package, 
  Settings, 
  Search, 
  ArrowRight, 
  Loader2,
  DollarSign,
  ShoppingCart,
  Sparkles,
  BrainCircuit
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// --- ANIMATED TYPEWRITER COMPONENT ---
const Typewriter = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) clearInterval(intervalId);
    }, 2); // Faster typing speed
    
    return () => clearInterval(intervalId);
  }, [text]);

  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{displayedText}</ReactMarkdown>;
};

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  // Type explicitly define kiya hai taaki error na aaye
  const [reportData, setReportData] = useState<{report: string, images: string[]} | null>(null);
  
  const [thinkingStep, setThinkingStep] = useState("Initializing Nexus...");
  const steps = [
    "🌍 Scouting Global Markets...",
    "📸 Finding Visual Trends...",
    "🕵️ Spying on Competitor Pricing...",
    "🧠 Calculating Profit Margins...",
    "✍️ Drafting Artisan Strategy..."
  ];

  const runAnalysis = async () => {
    if (!query) return;
    setLoading(true);
    setReportData(null);
    
    let stepIndex = 0;
    const stepInterval = setInterval(() => {
        setThinkingStep(steps[stepIndex % steps.length]);
        stepIndex++;
    }, 1500);

    try {
      const res = await fetch("http://localhost:8000/run-nexus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setReportData(data);
    } catch (error) {
      alert("❌ Error: AI Server is offline.");
    }
    
    clearInterval(stepInterval);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex font-sans text-stone-900">
      
      {/* SIDEBAR (Shortened for brevity - keep your existing sidebar code) */}
      {/* --- SIDEBAR (Full Version) --- */}
      <aside className="w-64 bg-white border-r border-stone-200 hidden md:flex flex-col justify-between p-6 fixed h-full z-10">
        <div>
          <div className="mb-10 flex items-center space-x-2">
             <div className="w-8 h-8 bg-stone-900 flex items-center justify-center text-white font-serif font-bold rounded">C</div>
             <span className="font-serif text-xl font-bold tracking-widest">CRAFTX</span>
          </div>
          
          <nav className="space-y-2">
            <NavItem icon={LayoutDashboard} label="Overview" active />
            <NavItem icon={Package} label="My Inventory" />
            <NavItem icon={ShoppingCart} label="Orders" badge="3" />
            
            <div className="pt-8 pb-2">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 pl-4">Intelligence Engine</p>
              <NavItem icon={Sparkles} label="Nexus AI" highlight />
              <NavItem icon={TrendingUp} label="Market Reports" />
            </div>

            <div className="pt-4 pb-2">
               <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 pl-4">Account</p>
               <NavItem icon={Settings} label="Settings" />
            </div>
          </nav>
        </div>

        <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
          <div className="flex items-center space-x-3 mb-3">
             <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=Ahmed+Khan&background=random" alt="User" />
             </div>
             <div>
                <p className="text-xs font-bold text-stone-900">Ahmed Khan</p>
                <p className="text-[10px] text-stone-500">Master Weaver</p>
             </div>
          </div>
          <div className="flex items-center space-x-2 bg-white p-2 rounded border border-stone-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-wide text-stone-600">System Live</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-64 p-8 max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-serif text-3xl text-stone-900">Welcome back, Ahmed.</h1>
            <p className="text-stone-500 mt-1">Nexus Visual Engine is ready.</p>
          </div>
          <Link href="/" className="text-sm font-bold underline hover:text-stone-600">Back to Home</Link>
        </header>

        {/* INPUT SECTION */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden min-h-[600px]">
          <div className="p-6 border-b border-stone-100 bg-stone-50 flex justify-between items-center">
             <h2 className="font-serif text-xl text-stone-900 flex items-center">
               <Sparkles className="w-5 h-5 mr-2 text-orange-600 fill-orange-100" /> Nexus Market Intelligence
             </h2>
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
               <div className="flex-1 relative">
                 <Search className="absolute left-4 top-4 text-stone-400 w-5 h-5" />
                 <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask Nexus: e.g. 'Trending wool rugs 8x10 in New York'"
                    className="w-full pl-12 pr-4 py-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-stone-900 transition font-medium"
                    onKeyDown={(e) => e.key === "Enter" && runAnalysis()}
                 />
               </div>
               <button 
                 onClick={runAnalysis}
                 disabled={loading}
                 className="px-8 py-4 bg-stone-900 text-white font-bold tracking-wide rounded-xl hover:bg-black transition flex items-center justify-center disabled:opacity-50 min-w-[160px]"
               >
                 {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Run Analysis"}
               </button>
            </div>

            {/* LOADING */}
            {loading && (
                <div className="flex flex-col items-center justify-center py-20 space-y-4 animate-pulse">
                    <BrainCircuit className="w-16 h-16 text-stone-300" />
                    <p className="font-serif text-xl text-stone-500">{thinkingStep}</p>
                </div>
            )}

            {/* RESULT */}
            {reportData && !loading && (
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
                
                {/* --- VISUAL GALLERY (Fixed Image Logic) --- */}
                {reportData.images && reportData.images.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-1 h-48 bg-stone-100 border-b border-stone-200">
                        {reportData.images.slice(0, 4).map((img, idx) => (
                            <div key={idx} className="relative overflow-hidden group h-full">
                                <img src={img} alt="Trend" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-500 group-hover:scale-110" />
                            </div>
                        ))}
                    </div>
                ) : (
                    // Fallback if no images found
                    <div className="h-12 bg-stone-50 border-b border-stone-200 flex items-center justify-center text-xs text-stone-400">
                        No visual references available for this specific query.
                    </div>
                )}

                <div className="p-8">
                    {/* --- SPACING FIX (Typography Classes) --- */}
                    <div className="markdown-table prose prose-stone max-w-none 
                        prose-headings:font-serif prose-headings:text-stone-900 prose-headings:mt-8 prose-headings:mb-4
                        prose-p:text-stone-600 prose-p:my-4 prose-p:leading-relaxed
                        prose-li:my-2 prose-strong:text-stone-900">
                      
                      <Typewriter text={reportData.report} />

                    </div>
                    
                    <div className="mt-8 flex justify-between items-center border-t border-stone-100 pt-6">
                       <button className="px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase rounded hover:bg-green-700 transition shadow-lg shadow-green-200">
                           Start Production
                       </button>
                    </div>
                </div>
              </div>
            )}
            
            {!reportData && !loading && (
               <div className="text-center py-12 opacity-30">
                 <Sparkles className="w-12 h-12 mx-auto mb-4 text-stone-400" />
                 <p className="font-serif text-xl">Ready to scan the global market.</p>
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper (Keep this at bottom)
function NavItem({ icon: Icon, label, active, badge, highlight }: any) {
  return (
    <div className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer transition group ${active ? 'bg-stone-100 text-stone-900' : 'hover:bg-stone-50 text-stone-500'} ${highlight ? 'text-orange-600 bg-orange-50 hover:bg-orange-100' : ''}`}>
      <div className="flex items-center space-x-3"><Icon className="w-5 h-5" /><span className="font-medium text-sm">{label}</span></div>
    </div>
  )
}