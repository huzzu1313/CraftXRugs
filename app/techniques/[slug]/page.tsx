"use client";
import { useState, useEffect, use } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { supabase } from "../../../lib/supabase";

// Helper function: URL slug (hand-tufted) ko Database tag (Hand Tufted) me badalne ke liye
function formatSlugToTag(slug: string) {
  if (slug === 'hand-tufted') return 'Hand Tufted';
  if (slug === 'hand-knotted') return 'Hand Knotted';
  if (slug === 'hand-loom') return 'Hand Loom';
  if (slug === 'dhurrie') return 'Dhurrie';
  // Agar koi aur slug ho toh usko Capitalize kar dega
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export default function TechniquePage({ params }: { params: Promise<{ slug: string }> }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [rugs, setRugs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const unwrappedParams = use(params);
  const dbTag = formatSlugToTag(unwrappedParams.slug);

  useEffect(() => {
    async function fetchFilteredRugs() {
      try {
        // Supabase Query: Sirf wahi rugs lao jinke techniques array me ye tag ho
        const { data, error } = await supabase
          .from('rugs')
          .select('*')
          .contains('techniques', [dbTag])
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) setRugs(data);
      } catch (error) {
        console.error("Error fetching filtered rugs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFilteredRugs();
  }, [dbTag]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 w-full z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between relative">
          <div className="flex items-center space-x-6"><button onClick={() => setIsMenuOpen(true)} className="hover:opacity-70 transition"><Menu strokeWidth={1} className="w-6 h-6 text-stone-900" /></button><button className="hover:opacity-70 transition hidden md:block"><Search strokeWidth={1} className="w-5 h-5 text-stone-900" /></button></div>
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] uppercase text-stone-900 absolute left-1/2 transform -translate-x-1/2">CRAFTX RUGS</Link>
          <div className="flex items-center space-x-6"><button className="hover:opacity-70 transition"><ShoppingBag strokeWidth={1} className="w-6 h-6 text-stone-900" /></button></div>
        </div>
      </nav>

      {/* SLIDE-OUT MENU */}
      <div className={`fixed inset-0 z-50 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-500 ease-in-out`}>
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className="relative w-4/5 md:w-[400px] h-full bg-[#FDFBF7] shadow-2xl flex flex-col pt-16 px-10 overflow-y-auto"><button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 hover:rotate-90 transition duration-300"><X strokeWidth={1.5} className="w-8 h-8 text-stone-900" /></button><div className="flex flex-col space-y-6 mt-12"><Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Home</Link><Link href="/collections" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Collection</Link><div><button onClick={() => setIsTechOpen(!isTechOpen)} className="font-serif text-3xl hover:text-stone-500 transition flex items-center justify-between w-full">Technique <span className="text-lg ml-2">{isTechOpen ? '−' : '+'}</span></button>{isTechOpen && (<div className="flex flex-col space-y-4 mt-4 ml-4 border-l border-stone-300 pl-4"><Link href="/techniques/hand-tufted" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Hand-Tufted</Link><Link href="/techniques/hand-knotted" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Hand-Knotted</Link><Link href="/techniques/handloom" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Handloom</Link><Link href="/techniques/dhurrie" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Dhurrie</Link></div>)}</div><Link href="/about" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">About Us</Link><Link href="/contact" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Contact</Link></div></div>
      </div>

      {/* HEADER BANNER FOR TECHNIQUE */}
      <div className="bg-stone-100 py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-[1600px] mx-auto px-6 text-center">
          <p className="text-[10px] tracking-[0.3em] font-bold text-stone-400 uppercase mb-4">Curated Weaves</p>
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 uppercase">{dbTag} Collection</h1>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="border-b border-stone-200">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-[10px] tracking-[0.2em] text-stone-500 uppercase">{loading ? '...' : rugs.length} PRODUCTS</span>
        </div>
      </div>

      {/* RUG GRID */}
      <div className="max-w-[1600px] mx-auto px-6 py-12 md:py-20">
        {loading ? (
          <div className="text-center font-serif text-xl tracking-[0.2em] text-stone-400 py-24 uppercase">Loading Collection...</div>
        ) : rugs.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-xl tracking-[0.2em] text-stone-400 uppercase mb-4">No rugs found in this technique yet.</p>
            <Link href="/collections" className="text-xs text-stone-500 border-b border-stone-500 pb-1 hover:text-stone-900 hover:border-stone-900 transition uppercase tracking-widest">Explore All Collections</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {rugs.map((rug) => (
              <Link href={`/product/${rug.id}`} key={rug.id} className="group cursor-pointer flex flex-col">
                <div className="w-full aspect-[3/4] overflow-hidden bg-[#F2F1ED] mb-6">
                  <img src={rug.image_url} alt={rug.name} className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" />
                </div>
                <div className="text-center">
                  <h3 className="text-xs font-serif tracking-[0.2em] text-stone-900 mb-2 uppercase">{rug.name}</h3>
                  <div className="flex items-center justify-center space-x-3 text-[10px] tracking-widest uppercase">
                    <span className="text-stone-500">{rug.sku || 'TRADE EXCLUSIVE'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}