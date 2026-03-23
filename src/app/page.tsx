"use client";
import React, { useState, useEffect } from 'react';

// --- Extensive Product Data ---
const PRODUCTS = [
  { id: 1, name: "LEMTOSH", price: 28500, category: "Originals", color: "Tortoise", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500", description: "The MOSCOT classic with diamond rivets." },
  { id: 2, name: "MILTZEN", price: 31000, category: "Originals", color: "Flesh", img: "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=500", description: "Round, full-view frames named after Uncle Heshey." },
  { id: 3, name: "GELVINK", price: 26000, category: "Spirit", color: "Black", img: "https://images.unsplash.com/photo-1511499767350-a1590fdb7351?q=80&w=500", description: "Streamlined and handcrafted from acetate." },
  { id: 4, name: "DAHVEN", price: 34500, category: "New Arrival", color: "Olive", img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=500", description: "Bold, thick-rimmed square frames." },
  { id: 5, name: "ZOLMAN", price: 29000, category: "Vintage", color: "Amber", img: "https://images.unsplash.com/photo-1591076482161-421a3a948337?q=80&w=500", description: "Perfectly round frames from the 1930s." },
  { id: 6, name: "SHTARKER", price: 32000, category: "Iconic", color: "Gold", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=500", description: "The aviator style reimagined for NYC." },
];

const REVIEWS = [
  { name: "John D.", text: "The quality of the acetate is unmatched. Best glasses I've ever owned.", rating: 5 },
  { name: "Sarah L.", text: "Shipping to Lahore was fast, and the packaging was beautiful.", rating: 5 },
  { name: "Ahmed K.", text: "Iconic look. I feel like a movie star wearing my Lemtosh.", rating: 4 },
];

export default function ProfessionalMoscot() {
  const [view, setView] = useState('home'); 
  const [cart, setCart] = useState<any[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A] selection:bg-yellow-200">
      
      {/* --- ANNOUNCEMENT BAR --- */}
      <div className="bg-black text-white text-[10px] py-2 text-center font-bold tracking-[0.2em] uppercase">
        Free Worldwide Shipping on Orders Over Rs. 50,000
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-100 bg-white/90 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex gap-6 items-center">
           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-2xl">☰</button>
           <div className="hidden md:flex gap-4 text-[11px] font-black uppercase tracking-widest">
              <button onClick={() => setView('shop')} className="hover:text-yellow-600">Shop</button>
              <button onClick={() => setView('about')} className="hover:text-yellow-600">Heritage</button>
           </div>
        </div>

        <h1 onClick={() => setView('home')} className="text-3xl md:text-5xl font-black tracking-tighter cursor-pointer text-center">
          MOSCOT
        </h1>

        <div className="flex items-center gap-5 font-bold">
          <button onClick={() => setView('admin')} className="hidden sm:block text-[10px] border border-black px-2 py-1 uppercase">Staff</button>
          <button onClick={() => setView('cart')} className="flex items-center gap-1">
            <span className="text-xs uppercase hidden sm:inline">Bag</span>
            <span className="bg-yellow-400 px-2 py-0.5 rounded-full text-xs">{cart.length}</span>
          </button>
        </div>
      </nav>

      {/* --- SIDE MENU (MOBILE) --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-110 bg-black/50" onClick={() => setIsMenuOpen(false)}>
          <div className="w-80 h-full bg-white p-10 animate-slide-right" onClick={e => e.stopPropagation()}>
            <h2 className="text-3xl font-black mb-10 italic underline">MENU</h2>
            <ul className="space-y-6 text-xl font-bold uppercase italic">
              <li className="hover:pl-4 transition-all cursor-pointer" onClick={() => {setView('home'); setIsMenuOpen(false)}}>Home</li>
              <li className="hover:pl-4 transition-all cursor-pointer" onClick={() => {setView('shop'); setIsMenuOpen(false)}}>Shop All</li>
              <li className="hover:pl-4 transition-all cursor-pointer" onClick={() => {setView('about'); setIsMenuOpen(false)}}>The Story</li>
              <li className="hover:pl-4 transition-all cursor-pointer border-t pt-4">Prescription</li>
            </ul>
          </div>
        </div>
      )}

      {/* --- HOME PAGE CONTENT --- */}
      {view === 'home' && (
        <main>
          {/* Hero Section */}
          <section className="relative h-[90vh] flex items-center justify-center">
            <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover grayscale-50">
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative text-center text-white p-5">
              <h2 className="text-7xl md:text-9xl font-black italic mb-4 animate-bounce">SINCE 1915</h2>
              <p className="text-xl md:text-2xl font-light mb-8 max-w-xl mx-auto">Five Generations of New York City Eyewear Excellence.</p>
              <button onClick={() => setView('shop')} className="bg-yellow-400 text-black px-12 py-5 font-black text-xl hover:scale-110 transition-transform">
                EXPLORE COLLECTION
              </button>
            </div>
          </section>

          {/* Featured Categories */}
          <section className="py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="relative group cursor-pointer overflow-hidden h-125">
              <img src="https://images.unsplash.com/photo-1511499767350-a1590fdb7351?q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-10 text-white">
                <h3 className="text-4xl font-black italic">EYEGLASSES</h3>
                <p className="underline font-bold mt-2">View the Original Collection</p>
              </div>
            </div>
            <div className="relative group cursor-pointer overflow-hidden h-125">
              <img src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-10 text-white">
                <h3 className="text-4xl font-black italic">SUNGLASSES</h3>
                <p className="underline font-bold mt-2">Protect your eyes in style</p>
              </div>
            </div>
          </section>

          {/* Heritage Section */}
          <section className="bg-yellow-400 py-24 px-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black mb-8 italic">"IF IT'S NOT A MOSCOT, IT'S NOT AN ORIGINAL."</h2>
            <p className="text-xl font-bold max-w-3xl mx-auto leading-relaxed">
              Every frame is handcrafted using the finest materials, real hardware, and hinges that are riveted through the temples and fronts to ensure the sturdiest construction possible.
            </p>
          </section>
        </main>
      )}

      {/* --- SHOP PAGE --- */}
      {view === 'shop' && (
        <section className="p-10">
          <div className="flex flex-col md:flex-row justify-between items-baseline border-b-2 border-black pb-10 mb-10 gap-4">
             <h2 className="text-6xl font-[1000] italic">THE SHOP</h2>
             <div className="flex gap-4 font-bold text-xs uppercase">
                <button className="bg-black text-white px-4 py-2">All</button>
                <button className="border border-black px-4 py-2 hover:bg-black hover:text-white">Acetate</button>
                <button className="border border-black px-4 py-2 hover:bg-black hover:text-white">Metal</button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="group">
                <div className="relative aspect-4/5 bg-gray-50 flex items-center justify-center p-12 overflow-hidden border-2 border-transparent group-hover:border-black transition-all">
                  <img src={p.img} alt={p.name} className="w-full h-full object-contain group-hover:scale-110 transition duration-500" />
                  <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform">
                    <button onClick={() => addToCart(p)} className="w-full bg-black text-white py-4 font-black uppercase tracking-widest text-sm">Quick Add to Cart</button>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">{p.name}</h3>
                    <span className="font-bold text-lg">Rs. {p.price.toLocaleString()}</span>
                  </div>
                  <p className="text-gray-500 font-bold text-xs uppercase mb-3">{p.color} • {p.category}</p>
                  <p className="text-sm text-gray-700 leading-snug">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- ABOUT PAGE --- */}
      {view === 'about' && (
        <section className="animate-in fade-in zoom-in duration-700">
           <div className="h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1500" className="opacity-50 w-full h-full object-cover" />
              <h2 className="absolute text-white text-6xl md:text-9xl font-black italic tracking-tighter">OUR STORY</h2>
           </div>
           <div className="max-w-5xl mx-auto px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl font-black italic mb-6 uppercase">109 Years of NYC History</h3>
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  Great-Great-Grandfather Hyman Moscot began selling ready-made eyeglasses from a pushcart on Orchard Street on Manhattan's Lower East Side, and the rest, as they say, is history.
                </p>
                <p className="text-lg leading-relaxed text-gray-700">
                  Today, the 5th Generation is still at the helm, ensuring every pair of MOSCOT frames meets the highest standards of quality and style.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1556740734-7f95626903fb?q=80&w=400" className="rounded-xl shadow-lg rotate-3" />
                <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=400" className="rounded-xl shadow-lg -rotate-3 mt-10" />
              </div>
           </div>
        </section>
      )}

      {/* --- CART VIEW --- */}
      {view === 'cart' && (
        <section className="p-10 max-w-4xl mx-auto min-h-screen">
          <div className="flex justify-between items-end border-b-4 border-black pb-6 mb-10">
            <h2 className="text-5xl font-black italic">SHOPPING BAG</h2>
            <p className="font-bold text-gray-500 uppercase tracking-widest">{cart.length} Items Selected</p>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-40 border-4 border-dashed border-gray-100">
              <p className="text-3xl font-black text-gray-300 italic mb-8 uppercase tracking-widest">The bag is empty</p>
              <button onClick={() => setView('shop')} className="bg-black text-white px-10 py-4 font-bold uppercase hover:bg-yellow-400 hover:text-black transition">Browse Shop</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                {cart.map((item, i) => (
                  <div key={i} className="flex gap-6 border-b pb-8 group">
                    <div className="w-32 h-32 bg-gray-50 shrink-0">
                      <img src={item.img} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="text-xl font-black italic">{item.name}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-bold hover:underline">Remove</button>
                      </div>
                      <p className="text-sm font-bold text-gray-500 uppercase">{item.color} / Single Vision</p>
                      <p className="mt-4 font-bold">Rs. {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 p-8 h-fit border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-2xl font-black mb-6 italic underline">ORDER SUMMARY</h3>
                <div className="space-y-4 border-b border-gray-300 pb-4 mb-4 font-bold">
                  <div className="flex justify-between"><span>Subtotal</span><span>Rs. {totalPrice.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span className="text-green-600 font-black">FREE</span></div>
                </div>
                <div className="flex justify-between text-2xl font-[1000] mb-8">
                  <span>TOTAL</span><span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <button className="w-full bg-black text-white py-5 font-black uppercase italic tracking-widest text-lg hover:bg-yellow-400 hover:text-black transition">Proceed to Checkout</button>
                <p className="text-[10px] text-center mt-4 text-gray-500 font-bold">SSL SECURED & ENCRYPTED PAYMENT</p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* --- ADMIN LOGIN --- */}
      {view === 'admin' && (
        <section className="py-32 flex justify-center bg-[#FDFDFD]">
          <div className="w-full max-w-md border-4 border-black p-12 bg-white shadow-[15px_15px_0px_0px_#FACC15]">
            <div className="text-center mb-10">
              <div className="text-5xl mb-4 text-yellow-400">🔒</div>
              <h2 className="text-3xl font-black italic uppercase tracking-tighter">Inventory Access</h2>
              <p className="text-xs font-bold text-gray-400 mt-2">AUTHORIZED PERSONNEL ONLY</p>
            </div>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="EMPLOYEE ID" className="w-full p-4 border-2 border-black font-bold uppercase focus:bg-yellow-50 outline-none" />
              <input type="password" placeholder="ACCESS KEY" className="w-full p-4 border-2 border-black font-bold uppercase focus:bg-yellow-50 outline-none" />
              <button className="w-full bg-black text-white py-4 font-black uppercase italic tracking-widest hover:bg-yellow-400 hover:text-black transition duration-300">Login to Dashboard</button>
            </form>
          </div>
        </section>
      )}

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="bg-gray-50 py-24 px-10 border-y border-black">
        <h2 className="text-center text-4xl font-black italic mb-16 uppercase">What Our Family Says</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-white p-8 border border-gray-200">
               <div className="text-yellow-400 text-xl mb-4">{"★".repeat(r.rating)}</div>
               <p className="italic font-bold text-lg mb-6">"{r.text}"</p>
               <p className="text-sm font-black uppercase tracking-widest">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-white pt-20 pb-10 px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1 text-center md:text-left">
            <h2 className="text-5xl font-black italic mb-4">MOSCOT</h2>
            <p className="text-gray-400 font-bold text-xs leading-loose">
              108 Orchard Street<br/>New York, NY 10002<br/>United States
            </p>
          </div>
          <div>
            <h4 className="font-black italic text-lg mb-6 uppercase border-b border-gray-800 pb-2">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-bold uppercase">
              <li className="hover:text-yellow-400 cursor-pointer">Track Order</li>
              <li className="hover:text-yellow-400 cursor-pointer">Returns</li>
              <li className="hover:text-yellow-400 cursor-pointer">Size Guide</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black italic text-lg mb-6 uppercase border-b border-gray-800 pb-2">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-bold uppercase">
              <li className="hover:text-yellow-400 cursor-pointer">Our Heritage</li>
              <li className="hover:text-yellow-400 cursor-pointer">Store Locator</li>
              <li className="hover:text-yellow-400 cursor-pointer">Careers</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black italic text-lg mb-6 uppercase border-b border-gray-800 pb-2">Newsletter</h4>
            <p className="text-xs font-bold text-gray-500 mb-4 uppercase">Get 10% off your first frame.</p>
            <div className="flex">
              <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-b-2 border-white w-full py-2 outline-none font-bold uppercase text-xs" />
              <button className="border-b-2 border-white px-4 font-black text-xs italic">JOIN</button>
            </div>
          </div>
        </div>
        <div className="text-[10px] text-center border-t border-gray-900 pt-10 text-gray-600 font-bold tracking-[0.3em] uppercase">
          © 2026 MOSCOT EYEWEAR INC. Handcrafted in NYC. All Rights Reserved.
        </div>
      </footer>

      {/* --- CSS FOR ANIMATIONS --- */}
      <style jsx global>{`
        @keyframes slideRight {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-right {
          animation: slideRight 0.4s ease-out;
        }
      `}</style>

    </div>
  );
}