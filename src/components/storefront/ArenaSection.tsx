"use client";

import { useEffect, useRef, useState } from "react";
import {
  Trophy,
  Activity,
  Flame,
  Aperture,
  Gamepad2,
  Feather,
  Footprints,
  Bike,
  Target,
  Dumbbell,
  CircleDot,
  Shield,
  Mountain,
  Waves,
  Flag,
} from "lucide-react";

const CATEGORIES = [
  { id: 1, title: "Sepak Bola", image: "/Asset/categories/sepak-bola.jpg", icon: Trophy, color: "bg-blue-600/40" },
  { id: 2, title: "Futsal", image: "/Asset/categories/futsal.jpg", icon: Activity, color: "bg-emerald-600/40" },
  { id: 3, title: "Bola Basket", image: "/Asset/categories/basketball.jpg", icon: Flame, color: "bg-orange-600/40" },
  { id: 4, title: "Voli", image: "/images/online-jersey-1.webp", icon: Aperture, color: "bg-yellow-600/40" },
  { id: 5, title: "E-Sport", image: "/Asset/categories/esport.jpg", icon: Gamepad2, color: "bg-purple-600/40" },
  { id: 6, title: "Bulu Tangkis", image: "/Asset/categories/bulu-tangkis.jpg", icon: Feather, color: "bg-pink-600/40" },
  { id: 7, title: "Running", image: "/Asset/categories/running.jpg", icon: Footprints, color: "bg-red-600/40" },
  { id: 8, title: "Cycling", image: "/Asset/categories/cycling.jpg", icon: Bike, color: "bg-teal-600/40" },
  { id: 9, title: "Tenis", image: "/Asset/categories/tennis.jpg", icon: Target, color: "bg-lime-600/40" },
  { id: 10, title: "Gym & Fitness", image: "/Asset/categories/gym.jpg", icon: Dumbbell, color: "bg-slate-600/40" },
  { id: 11, title: "Baseball", image: "/Asset/categories/baseball.jpg", icon: CircleDot, color: "bg-sky-600/40" },
  { id: 12, title: "Rugby", image: "/Asset/categories/rugby.jpg", icon: Shield, color: "bg-indigo-600/40" },
  { id: 13, title: "Hiking & Outdoor", image: "/Asset/categories/hiking-outdoor.jpg", icon: Mountain, color: "bg-green-600/40" },
  { id: 14, title: "Swimming", image: "/Asset/categories/swimming.jpg", icon: Waves, color: "bg-cyan-600/40" },
  { id: 15, title: "Motorsport", image: "/Asset/categories/motorsport.jpg", icon: Flag, color: "bg-rose-600/40" },
];

export default function ArenaSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 256;
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const cardWidth = 256;

        if (scrollLeft + clientWidth >= scrollWidth - 100) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }
    }, 3000);
    const handleCategoryClick = (title: string) => {
    window.dispatchEvent(new CustomEvent("vexio:filter-catalog", { detail: { query: title } }));
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return () => clearInterval(interval);
  }, []);

  const handleScroll = () => {
    if (carouselRef.current) {
      const index = Math.round(carouselRef.current.scrollLeft / 256);
      setActiveIndex(index % 15);
    }
  };

  const handleCategoryClick = (title: string) => {
    window.dispatchEvent(new CustomEvent("vexio:filter-catalog", { detail: { query: title } }));
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="categories"
      className="relative w-full bg-white pt-16 md:pt-24 pb-24 md:pb-32 overflow-hidden font-sans"
    >
      {/* Concave Curve Divider from GallerySection */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
        <svg
          className="relative block w-full h-[30px] md:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C480,100 960,100 1440,0 L1440,0 L0,0 Z" className="fill-terra-black" />
        </svg>
      </div>

      {/* Header Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-terra-blue/20 blur-[120px] -z-10 rounded-full" />
          <div className="absolute -top-20 -left-20 w-64 h-64 border-[30px] border-terra-blue/10 rounded-full hidden lg:block" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 border-[40px] border-terra-black/[0.03] rounded-full hidden lg:block" />

          <div className="absolute top-10 left-[15%] opacity-20 -rotate-12 hidden md:block">
            <svg width="100" height="40" viewBox="0 0 100 40">
              <rect x="0" y="0" width="10" height="40" fill="#BDE0FF" />
              <rect x="20" y="0" width="10" height="40" fill="#BDE0FF" />
              <rect x="40" y="0" width="10" height="40" fill="#BDE0FF" />
            </svg>
          </div>

          <div className="absolute top-0 md:left-10 opacity-40 text-terra-blue animate-bounce [animation-duration:3s]">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 0V40M0 20H40" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="absolute top-0 right-0 opacity-20 hidden md:block">
            <svg width="150" height="150" viewBox="0 0 150 150">
              <pattern id="headerDotsLarge" x="0" y="0" width="15" height="15" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="2.5" fill="currentColor" />
              </pattern>
              <rect width="150" height="150" fill="url(#headerDotsLarge)" className="text-terra-black" />
            </svg>
          </div>

          <span className="inline-block text-terra-black text-xs md:text-sm font-bold uppercase tracking-widest mb-4 font-sans bg-terra-blue/20 px-4 py-1.5 rounded-full">
            Kategori Pilihan
          </span>
          <h2 className="font-display font-black text-4xl md:text-6xl text-terra-black uppercase tracking-tight mb-6">
            Pilih{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-terra-black to-gray-500">
              Arenamu
            </span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed font-sans font-medium px-4 md:px-0">
            Temukan perlengkapan yang dirancang khusus untuk setiap cabang olahraga. Mulai dari
            potongan bahan hingga sirkulasi udara, kami memastikan performa terbaikmu di lapangan.
          </p>
        </div>
      </div>

      {/* Full Bleed Carousel Area */}
      <div className="relative w-full z-10">
        <div
          className="w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0.5) 0%, black 15%, black 85%, rgba(0,0,0,0.5) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.5) 0%, black 15%, black 85%, rgba(0,0,0,0.5) 100%)",
          }}
        >
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-10 pt-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {CATEGORIES.map((cat, index) => {
              const IconComponent = cat.icon;
              const handleCategoryClick = (title: string) => {
    window.dispatchEvent(new CustomEvent("vexio:filter-catalog", { detail: { query: title } }));
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
                <div
                  key={`${cat.id}-${index}`}
                  onClick={() => handleCategoryClick(cat.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCategoryClick(cat.title);
                    }
                  }}
                  className="relative flex-none w-[200px] md:w-[240px] aspect-[3/4] snap-center group rounded-[1.5rem] overflow-hidden cursor-pointer shadow-lg transition-all duration-500 hover:-translate-y-2"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 mix-blend-multiply opacity-60 group-hover:opacity-80 transition-opacity duration-500 ${cat.color}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-6">
                    <IconComponent
                      size={64}
                      strokeWidth={1.5}
                      className="text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-6 text-center">
                    <h3 className="text-white font-display font-bold text-xl uppercase tracking-widest drop-shadow-md">
                      {cat.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dot Indicator */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToIndex(i * 3)}
              aria-label={`Slide kategori ${i + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                Math.floor(activeIndex / 3) === i
                  ? "w-8 h-2.5 bg-terra-black"
                  : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
