"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Search, User, Heart, ShoppingBag, X } from "lucide-react";

export default function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(event.currentTarget);
    // YAHAN APNA WEB3FORMS KA ACCESS KEY DAAL 👇
    formData.append("access_key", "609610e8-3e89-434d-86a3-668f6187c34c");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting form.");
    }
    
    setIsSubmitting(false);
  }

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
            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl hover:text-stone-500 transition">About Us</Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl text-stone-500 transition">Contact</Link>
          </div>
        </div>
      </div>

      {/* --- PAGE CONTENT --- */}
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-32">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          
          {/* Contact Details Side */}
          <div className="md:w-1/3">
            <p className="text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase mb-6">Reach Out</p>
            <h1 className="font-serif text-4xl text-stone-900 mb-8">Trade & Bespoke Inquiries</h1>
            <p className="text-sm text-stone-600 leading-relaxed mb-12">
              We collaborate with interior designers, architects, and boutique retailers globally. Connect with our team to request our digital catalog or to discuss custom manufacturing projects.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">Email</h4>
                <a href="mailto:craftxrugs@gmail.com" className="text-sm text-stone-600 hover:text-stone-900 transition border-b border-transparent hover:border-stone-900">
                  craftxrugs@gmail.com
                </a>
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">Phone</h4>
                <a href="tel:+918766073486" className="text-sm text-stone-600 hover:text-stone-900 transition">
                  +91 87660 73486
                </a>
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-2">Headquarters</h4>
                <p className="text-sm text-stone-600">Mumbai, Maharashtra<br/>India</p>
              </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="md:w-2/3 bg-white p-8 md:p-12 shadow-sm border border-stone-100 relative overflow-hidden">
            
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <Heart className="w-12 h-12 text-stone-300 mb-6" />
                <h3 className="font-serif text-3xl text-stone-900 mb-4">Inquiry Received</h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto">
                  Thank you for reaching out. A member of our trade team will get back to you shortly regarding your project details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">First Name *</label>
                    <input type="text" name="First Name" className="border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" required />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Last Name *</label>
                    <input type="text" name="Last Name" className="border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" required />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Company / Firm Name</label>
                    <input type="text" name="Company Name" className="border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Email Address *</label>
                    <input type="email" name="Email" className="border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" required />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Project Details / Inquiry *</label>
                  <textarea name="Message" rows={4} className="border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm resize-none" required placeholder="Tell us about your requirements or request our latest catalog..."></textarea>
                </div>

                {/* Honeypot to prevent spam bots */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`bg-stone-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase py-4 px-10 transition w-full md:w-auto mt-4 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-800'}`}
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
            
          </div>

        </div>
      </div>

    </div>
  );
}