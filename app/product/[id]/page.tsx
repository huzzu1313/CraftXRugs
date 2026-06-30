"use client";
import { useState, useEffect, use, useCallback } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { supabase } from "../../../lib/supabase";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rug, setRug] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const unwrappedParams = use(params);

  useEffect(() => {
    async function fetchRugDetails() {
      try {
        const { data, error } = await supabase
          .from('rugs')
          .select('*')
          .eq('id', unwrappedParams.id)
          .single();

        if (error) throw error;
        
        if (data) {
          const imagesArray = data.images && data.images.length > 0 ? data.images : [data.image_url];
          setRug({ ...data, images: imagesArray });
          setActiveIndex(0);
        }
      } catch (error) {
        console.error("Error fetching rug details:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRugDetails();
  }, [unwrappedParams.id]);

  const handleNext = useCallback(() => {
    if (rug?.images) {
      setActiveIndex((prev) => (prev + 1) % rug.images.length);
    }
  }, [rug]);

  const handlePrev = useCallback(() => {
    if (rug?.images) {
      setActiveIndex((prev) => (prev === 0 ? rug.images.length - 1 : prev - 1));
    }
  }, [rug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  if (loading) return <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-serif text-xl tracking-[0.2em] text-stone-400 uppercase">Loading Details...</div>;
  if (!rug) return <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center font-serif text-xl tracking-[0.2em] text-stone-900 uppercase">Rug Not Found <Link href="/collections" className="mt-6 text-xs text-stone-500 border-b border-stone-500 pb-1">Return to Collection</Link></div>;

  const activeImage = rug.images[activeIndex];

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
        <div className="relative w-4/5 md:w-[400px] h-full bg-[#FDFBF7] shadow-2xl flex flex-col pt-16 px-10"><button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 hover:rotate-90 transition duration-300"><X strokeWidth={1.5} className="w-8 h-8 text-stone-900" /></button><div className="flex flex-col space-y-6 mt-12"><Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Home</Link><Link href="/collections" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Collection</Link><Link href="/about" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">About Us</Link><Link href="/contact" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Contact</Link></div></div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-6 flex items-center space-x-4">
        <Link href="/collections" className="text-[10px] tracking-widest uppercase text-stone-400 hover:text-stone-900 transition flex items-center"><ArrowLeft className="w-3 h-3 mr-2" /> Back to Collection</Link>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-6 md:py-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* LEFT: IMAGE GALLERY */}
          <div className="w-full lg:w-3/5 flex flex-col space-y-4">
            
            {/* Main Image View (Changed to object-contain to show full rug) */}
            <div className="relative w-full h-[60vh] md:h-[80vh] bg-[#F2F1ED] border border-stone-100 group flex items-center justify-center p-4">
              <img 
                src={activeImage} 
                alt={rug.name} 
                className="w-full h-full object-contain transition-all duration-300 drop-shadow-sm"
              />
              
              {/* Overlay Arrows */}
              {rug.images.length > 1 && (
                <>
                  <button 
                    onClick={handlePrev}
                    // Mobile pe hamesha dikhega (opacity-100), desktop pe hover pe dikhega (md:opacity-0 md:group-hover:opacity-100)
                    className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white/90 p-2 md:p-3 text-stone-900 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-md rounded-full z-10"
                  >
                    <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white/90 p-2 md:p-3 text-stone-900 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-md rounded-full z-10"
                  >
                    <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                </>
              )}
            </div>
            
            {/* Thumbnail Strip */}
            {rug.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                {rug.images.map((imgUrl: string, idx: number) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 overflow-hidden border bg-[#F2F1ED] flex items-center justify-center transition-all ${activeIndex === idx ? 'border-stone-900 opacity-100 p-1' : 'border-stone-200 opacity-60 hover:opacity-100 p-2'}`}
                  >
                    <img src={imgUrl} alt={`view ${idx}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: PRODUCT DETAILS */}
          <div className="w-full lg:w-2/5 flex flex-col pt-4">
            <div className="mb-8 border-b border-stone-200 pb-8">
              <p className="text-[10px] tracking-[0.3em] font-bold text-stone-400 uppercase mb-4">{rug.sku || "TRADE EXCLUSIVE"}</p>
              <h1 className="font-serif text-4xl md:text-5xl text-stone-900 mb-6 uppercase leading-tight">{rug.name}</h1>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-8 text-xs tracking-widest uppercase mt-8">
                {rug.techniques && rug.techniques[0] && <div><span className="text-stone-400 block mb-1">Technique</span> <span className="font-bold text-stone-900">{rug.techniques[0]}</span></div>}
                {rug.material && <div><span className="text-stone-400 block mb-1">Material</span> <span className="font-bold text-stone-900">{rug.material}</span></div>}
                {rug.styles && rug.styles[0] && <div><span className="text-stone-400 block mb-1">Style</span> <span className="font-bold text-stone-900">{rug.styles[0]}</span></div>}
                {rug.spaces && rug.spaces[0] && <div><span className="text-stone-400 block mb-1">Ideal Space</span> <span className="font-bold text-stone-900">{rug.spaces[0]}</span></div>}
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-[10px] tracking-[0.2em] font-bold text-stone-900 uppercase mb-4">Craftsmanship Details</h3>
              <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                {rug.description || "A masterpiece woven with precision and care. Contact our trade team for full technical specifications, custom sizing, and material details."}
              </p>
            </div>

            <Link href="/contact" className="bg-stone-900 text-white text-[10px] tracking-[0.2em] font-bold uppercase py-5 px-8 text-center hover:bg-stone-800 transition w-full block">
              Request Trade Quote
            </Link>
            
            <p className="text-center text-[10px] text-stone-400 tracking-widest mt-4 uppercase">
              Bespoke sizing available upon request
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}