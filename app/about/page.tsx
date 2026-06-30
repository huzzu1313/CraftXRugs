"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Search, User, Heart, ShoppingBag, X } from "lucide-react";

export default function About() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className="sticky top-0 w-full z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between relative">
          <div className="flex items-center space-x-6">
            <button onClick={() => setIsMenuOpen(true)} className="hover:opacity-70 transition">
              <Menu strokeWidth={1} className="w-6 h-6 text-stone-900" />
            </button>
            <button className="hover:opacity-70 transition hidden md:block">
              <Search strokeWidth={1} className="w-5 h-5 text-stone-900" />
            </button>
          </div>
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] uppercase text-stone-900 absolute left-1/2 transform -translate-x-1/2">
            CRAFTX RUGS
          </Link>
          <div className="flex items-center space-x-6">
            <button className="hover:opacity-70 transition">
              <ShoppingBag strokeWidth={1} className="w-6 h-6 text-stone-900" />
            </button>
          </div>
        </div>
      </nav>

      {/* --- SLIDE-OUT MENU --- */}
      <div className={`fixed inset-0 z-50 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-500 ease-in-out`}>
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className="relative w-4/5 md:w-[400px] h-full bg-[#FDFBF7] shadow-2xl flex flex-col pt-16 px-10">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 hover:rotate-90 transition duration-300">
            <X strokeWidth={1.5} className="w-8 h-8 text-stone-900" />
          </button>
          <div className="flex flex-col space-y-8 mt-12">
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Home</Link>
            <Link href="/collections" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Collection</Link>
            <Link href="/techniques" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Technique</Link>
            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl text-stone-500 transition">About Us</Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Contact</Link>
          </div>
        </div>
      </div>

      {/* --- PAGE CONTENT --- */}
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
        
        {/* Intro */}
        <div className="text-center mb-24">
          <p className="text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase mb-6">Our Story</p>
          <h1 className="font-serif text-4xl md:text-6xl text-stone-900 mb-8 leading-tight">
            Redefining Luxury,<br/>One Knot at a Time.
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed max-w-2xl mx-auto">
            Based in India, CraftX Rugs is a premier luxury design house dedicated to the art of bespoke rug manufacturing. We bridge the gap between centuries-old weaving traditions and contemporary global interiors, offering uncompromising quality to discerning interior designers and lifestyle brands worldwide.
          </p>
        </div>

        {/* The Process */}
        <div className="mb-24 border-t border-stone-200 pt-20">
          <h2 className="font-serif text-3xl text-stone-900 mb-10 text-center">The Making of an Heirloom</h2>
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="md:w-1/3">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">01. Design & Sourcing</h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-sm text-stone-600 leading-relaxed">Every masterpiece begins with a vision. We source only the finest New Zealand wool, pure silk, and natural botanicals. Our design team works meticulously to ensure patterns and palettes meet the highest international standards.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="md:w-1/3">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">02. The Art of Weaving</h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-sm text-stone-600 leading-relaxed">Crafted by master artisans whose skills have been passed down through generations. Whether it is the intricate hand-knotting process that takes months to complete, or the versatile hand-tufting technique, every single thread is placed with intention and precision.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="md:w-1/3">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">03. Washing & Finishing</h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-sm text-stone-600 leading-relaxed">The final alchemy. Each rug undergoes rigorous herbal washing to bring out the natural luster of the fibers. It is then hand-carved, stretched, and inspected to ensure it lies perfectly flat and feels impossibly soft underfoot.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Rug Care */}
        <div className="bg-[#F2F1ED] p-10 md:p-16">
          <h2 className="font-serif text-3xl text-stone-900 mb-8 text-center">Rug Care & Maintenance</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-8 text-center max-w-xl mx-auto">
            A CraftX rug is an investment designed to last generations. Follow these basic care instructions to maintain its beauty and structural integrity over time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-3">Routine Vacuuming</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Vacuum regularly using a low-power setting without a beater brush to prevent shedding and fiber damage.</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-3">Spills & Stains</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Never rub. Immediately blot spills with a clean, un-dyed cloth. For tough stains, consult a professional rug cleaner.</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-3">Rotation</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Rotate your rug every 3-6 months to ensure even wear and prevent localized fading from direct sunlight.</p>
            </div>
          </div>
        </div>

      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-[#FDFBF7] py-12 px-6 border-t border-stone-100">
        <div className="max-w-[1600px] mx-auto text-center">
           <h4 className="font-serif text-xl font-bold tracking-[0.2em] uppercase mb-4">CRAFTX RUGS</h4>
           <p className="text-[10px] text-stone-400 tracking-[0.2em] uppercase">© 2026 CRAFTX RUGS | MUMBAI, INDIA</p>
        </div>
      </footer>
    </div>
  );
}
