import { useRef, useState } from "react";
import gsap from "gsap";

const words = [
  { word: "Beautiful", gradient: "from-pink-300 to-rose-400" },
  { word: "Brave", gradient: "from-amber-300 to-pink-400" },
  { word: "Funny", gradient: "from-yellow-200 to-pink-300" },
  { word: "Brilliant", gradient: "from-violet-300 to-rose-400" },
  { word: "Kind", gradient: "from-sky-300 to-pink-300" },
  { word: "Adventurous", gradient: "from-emerald-200 to-pink-300" },
  { word: "Magical", gradient: "from-purple-300 to-rose-400" },
  { word: "Radiant", gradient: "from-orange-200 to-pink-400" },
];

const WordsGallery = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handleEnter = (i: number, e: React.MouseEvent | React.TouchEvent) => {
    setActiveIdx(i);
    const img = imageRef.current;
    if (!img) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    gsap.set(img, { x: clientX - 80, y: clientY - 80 });
    gsap.to(img, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const img = imageRef.current;
    if (!img) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    gsap.to(img, { x: clientX - 80, y: clientY - 80, duration: 0.4, ease: "power2.out" });
  };

  const handleLeave = () => {
    setActiveIdx(null);
    gsap.to(imageRef.current, { opacity: 0, scale: 0.8, duration: 0.2 });
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl sm:text-5xl text-valentine-deep mb-16">Words I Love About You</h2>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {words.map((w, i) => (
            <span
              key={i}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-valentine-deep/30 hover:text-valentine-rose transition-colors duration-300 cursor-default select-none px-2"
              onMouseEnter={(e) => handleEnter(i, e)}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              onTouchStart={(e) => handleEnter(i, e)}
              onTouchMove={handleMove}
              onTouchEnd={handleLeave}
            >
              {w.word}
            </span>
          ))}
        </div>
      </div>

      {/* Floating image */}
      <div
        ref={imageRef}
        className="fixed top-0 left-0 w-40 h-40 rounded-2xl shadow-2xl pointer-events-none z-50 opacity-0 scale-75"
      >
        {activeIdx !== null && (
          <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${words[activeIdx].gradient}`} />
        )}
      </div>
    </section>
  );
};

export default WordsGallery;
