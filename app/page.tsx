"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Search, User, Heart, ShoppingBag, X } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      
      {/* --- PROMO BAR --- */}
      <div className="bg-[#F2F1ED] text-stone-600 text-[10px] text-center py-2 tracking-[0.25em] uppercase border-b border-stone-100">
        Begin your rug story • Worldwide Shipping
      </div>

      {/* --- PREMIUM NAVBAR --- */}
      <nav className="sticky top-0 w-full z-40 bg-white/95 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between relative">
          <div className="flex items-center space-x-6">
            <button onClick={() => setIsMenuOpen(true)} className="hover:opacity-70 transition">
              <Menu strokeWidth={1} className="w-6 h-6 text-stone-900" />
            </button>
            <button className="hover:opacity-70 transition hidden md:block">
              <Search strokeWidth={1} className="w-5 h-5 text-stone-900" />
            </button>
          </div>

          <div className="text-3xl font-serif font-bold tracking-[0.2em] uppercase text-stone-900 absolute left-1/2 transform -translate-x-1/2 cursor-pointer">
            CRAFTX RUGS
          </div>

          <div className="flex items-center space-x-6">
            <button className="hover:opacity-70 transition hidden md:block">
              <User strokeWidth={1} className="w-5 h-5 text-stone-900" />
            </button>
            <button className="hover:opacity-70 transition hidden md:block">
              <Heart strokeWidth={1} className="w-5 h-5 text-stone-900" />
            </button>
            <button className="hover:opacity-70 transition">
              <ShoppingBag strokeWidth={1} className="w-6 h-6 text-stone-900" />
            </button>
          </div>
        </div>
      </nav>

      {/* --- SLIDE-OUT MENU WITH SUB-MENU --- */}
      <div className={`fixed inset-0 z-50 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-500 ease-in-out`}>
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className="relative w-4/5 md:w-[400px] h-full bg-[#FDFBF7] shadow-2xl flex flex-col pt-16 px-10 overflow-y-auto">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 hover:rotate-90 transition duration-300">
            <X strokeWidth={1.5} className="w-8 h-8 text-stone-900" />
          </button>
          
          <div className="flex flex-col space-y-6 mt-12">
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Home</Link>
            <Link href="/collections" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Collection</Link>
            
            {/* SUB-MENU LOGIC FOR TECHNIQUES */}
            <div>
              <button 
                onClick={() => setIsTechOpen(!isTechOpen)} 
                className="font-serif text-3xl hover:text-stone-500 transition flex items-center justify-between w-full"
              >
                Technique
                <span className="text-lg ml-2">{isTechOpen ? '−' : '+'}</span>
              </button>
              
              {/* Dropdown Options */}
              {isTechOpen && (
                <div className="flex flex-col space-y-4 mt-4 ml-4 border-l border-stone-300 pl-4">
                  <Link href="/techniques/hand-tufted" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Hand-Tufted</Link>
                  <Link href="/techniques/hand-knotted" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Hand-Knotted</Link>
                  <Link href="/techniques/handloom" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Handloom</Link>
                  <Link href="/techniques/dhurrie" onClick={() => setIsMenuOpen(false)} className="text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900">Dhurrie</Link>
                </div>
              )}
            </div>

            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">About Us</Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">Contact</Link>
          </div>
        </div>
      </div>

      {/* --- 1. HERO SECTION --- */}
      <div className="relative w-full h-[85vh] md:h-[90vh]">
        <img 
          src="/hero.jpeg.jpeg" 
          alt="CraftX Premium Rug Collection" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25"></div> 
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-white/95 uppercase mb-4 md:mb-6">
            Heritage Reimagined In Soft Form
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 md:mb-10 leading-tight max-w-4xl drop-shadow-md">
            Direct from Loom to Your Living Room.
          </h1>
          <Link href="#collections" className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white uppercase border-b border-white pb-1 hover:text-stone-200 hover:border-stone-200 transition">
            SHOP NOW
          </Link>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* --- 2. CURATED STYLES (7 Columns) --- */}
        <div id="collections" className="py-24">
          <h2 className="text-center font-serif text-sm md:text-base tracking-[0.2em] uppercase text-stone-800 mb-16">
            Curated Styles
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-x-4 gap-y-10 md:gap-6">
            {[
              { name: "Abstract", slug: "abstract", img: "https://rugberry.in/cdn/shop/files/6_15e1132c-48ab-4fc4-9a8a-ec90aa00e9e5.jpg?v=1768603827&width=800" },
              { name: "Geometric", slug: "geometric", img: "https://rugberry.in/cdn/shop/files/5_4dbead9d-a2a1-48bb-ab2f-840b880d6dc0.jpg?v=1768604389&width=800" },
              { name: "Modern", slug: "modern", img: "https://rugberry.in/cdn/shop/files/ba63d3081f87a7b3571fe035af9c242d.jpg?v=1768772141&width=800" },
              { name: "Traditional", slug: "traditional", img: "https://rugberry.in/cdn/shop/files/4_bb29e76f-36e1-43d0-8797-d5bfe77e7946.jpg?v=1768590987&width=800" },
              { name: "Solid", slug: "solid", img: "https://rugberry.in/cdn/shop/files/13.jpg?v=1768560307&width=800" },
              { name: "Floral", slug: "floral", img: "https://rugberry.in/cdn/shop/files/5_9deabd10-8a16-495e-a66c-24d0584a30da.jpg?v=1768601875&width=800" },
              { name: "Unshaped", slug: "unshaped", img: "https://rugberry.in/cdn/shop/files/8_41a95640-3972-4919-a309-b5e9beb195e1.jpg?v=1768603869&width=800" }
            ].map((item, idx) => (
              <Link href={`/styles/${item.slug}`} key={idx} className="group cursor-pointer flex flex-col items-center">
                <div className="w-full aspect-[3/4] overflow-hidden mb-4 bg-stone-100">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-stone-500 group-hover:text-stone-900 transition">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* --- 3. CURATED WEAVES (4 Columns) --- */}
        <div id="techniques" className="pb-24">
          <h2 className="text-center font-serif text-sm md:text-base tracking-[0.2em] uppercase text-stone-800 mb-16">
            Curated Weaves
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-12 max-w-6xl mx-auto">
            {[
              { name: "Hand Tufted", slug: "hand-tufted", img: "https://rugberry.in/cdn/shop/files/3_216deb04-3928-4058-a7da-3ce6d9595c95.jpg?v=1768591002&width=800" },
              { name: "Hand Knotted", slug: "hand-knotted", img: "https://casaevo.in/cdn/shop/files/timeless-heritage-hand-knotted-wool-rug.jpg?v=1771492359&width=960" },
              { name: "Hand Loom", slug: "hand-loom", img: "https://casaevo.in/cdn/shop/files/harmony-minimal-contemporary-blush-pink-handloom-wool-rug.webp?v=1774007782&width=960" },
              { name: "Dhurrie", slug: "dhurrie", img: "https://www.cocooncarpets.com/cdn/shop/files/HWSK-000175-PR-129_MULTI_-5X7-01.jpg?v=1775826780&width=823" }
            ].map((item, idx) => (
              <Link href={`/techniques/${item.slug}`} key={idx} className="group cursor-pointer flex flex-col items-center">
                <div className="w-full aspect-[3/4] overflow-hidden mb-4 bg-stone-100">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" 
                  />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-stone-500 group-hover:text-stone-900 transition">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* --- 4. CURATED SPACES (3 Columns) --- */}
        <div className="pb-24 md:pb-32">
          <h2 className="text-center font-serif text-sm md:text-base tracking-[0.2em] uppercase text-stone-800 mb-16">
            Curated Spaces
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto">
            {[
              { name: "Living Room", slug: "living-room", img: "https://cdn.shopify.com/s/files/1/0817/7949/0872/files/subnav_images_rooms_living-room_23dc2eab-c78e-4d06-b02d-a102b3dead4d.jpg?v=1723740245&quality=60&width=540" },
              { name: "Bedroom", slug: "bedroom", img: "https://cdn.shopify.com/s/files/1/0817/7949/0872/files/subnav_images_rooms_bedroom_220287f7-0fbb-4b48-84bc-a4e49335f472.jpg?v=1723740245&quality=60&width=540" },
              { name: "Dining Room", slug: "dining-room", img: "https://cdn.shopify.com/s/files/1/0817/7949/0872/files/subnav_images_rooms_dining-room_1_dc26b77c-3e73-477c-9713-b64488ce8fab.jpg?v=1723740245&quality=60&width=540" }
            ].map((item, idx) => (
              <Link href={`/spaces/${item.slug}`} key={idx} className="group cursor-pointer flex flex-col items-center">
                <div className="w-full aspect-[4/5] overflow-hidden mb-5 bg-stone-100">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" 
                  />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-stone-500 group-hover:text-stone-900 transition">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
        {/* --- FINAL MINIMAL FOOTER --- */}
      <footer className="bg-[#FDFBF7] py-20 px-6 border-t border-stone-100">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <h4 className="font-serif text-xl font-bold tracking-[0.2em] uppercase mb-4">CRAFTX RUGS</h4>
            <p className="text-[10px] text-stone-400 tracking-[0.2em] uppercase">© 2026 CRAFTX RUGS</p>
          </div>

          {/* Contact Details */}
          <div className="text-center md:text-right">
            <p className="text-xs tracking-[0.1em] text-stone-600 mb-2">craftxrugs@gmail.com</p>
            <p className="text-xs tracking-[0.1em] text-stone-600 mb-4">+91 87660 73486</p>
            <div className="flex justify-center md:justify-end space-x-6 text-[10px] tracking-[0.2em] uppercase">
              <Link href="#" className="hover:text-stone-900">Instagram</Link>
              <Link href="#" className="hover:text-stone-900">LinkedIn</Link>
            </div>
          </div>

        </div>
      </footer>
          </div>
        </div>
      
    
  ); // Yahan pe component band hoga
} // Yahan pe function band hoga
