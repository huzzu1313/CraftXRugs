"use client";
import { useState, useEffect, use } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { supabase } from "../../../lib/supabase";

function formatSlugToTag(slug: string) {
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export default function SpacePage({ params }: { params: Promise<{ slug: string }> }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rugs, setRugs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const unwrappedParams = use(params);
  const dbTag = formatSlugToTag(unwrappedParams.slug);

  useEffect(() => {
    async function fetchFilteredRugs() {
      try {
        const { data, error } = await supabase
          .from('rugs')
          .select('*')
          .contains('spaces', [dbTag]) // Filters by Spaces Tag
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) setRugs(data);
      } catch (error) {
        console.error("Error fetching spaces:", error);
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
          <div className="flex items-center space-x-6"><button onClick={() => setIsMenuOpen(true)} className="hover:opacity-70 transition"><Menu strokeWidth={1} className="w-6 h-6 text-stone-900" /></button></div>
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] uppercase text-stone-900 absolute left-1/2 transform -translate-x-1/2">CRAFTX RUGS</Link>
          <div className="flex items-center space-x-6"><button className="hover:opacity-70 transition"><ShoppingBag strokeWidth={1} className="w-6 h-6 text-stone-900" /></button></div>
        </div>
      </nav>

      {/* HEADER BANNER */}
      <div className="bg-stone-100 py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-[1600px] mx-auto px-6 text-center">
          <p className="text-[10px] tracking-[0.3em] font-bold text-stone-400 uppercase mb-4">Curated Spaces</p>
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 uppercase">For The {dbTag}</h1>
        </div>
      </div>

      <div className="border-b border-stone-200"><div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center"><span className="text-[10px] tracking-[0.2em] text-stone-500 uppercase">{loading ? '...' : rugs.length} PRODUCTS</span></div></div>

      {/* RUG GRID */}
      <div className="max-w-[1600px] mx-auto px-6 py-12 md:py-20">
        {loading ? (
          <div className="text-center font-serif text-xl tracking-[0.2em] text-stone-400 py-24 uppercase">Loading Collection...</div>
        ) : rugs.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-xl tracking-[0.2em] text-stone-400 uppercase mb-4">No rugs found for this space yet.</p>
            <Link href="/collections" className="text-xs text-stone-500 border-b border-stone-500 pb-1 hover:text-stone-900 uppercase tracking-widest">Explore All Collections</Link>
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
                  <div className="flex items-center justify-center space-x-3 text-[10px] tracking-widest uppercase"><span className="text-stone-500">{rug.sku || 'TRADE EXCLUSIVE'}</span></div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}