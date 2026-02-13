import { useRef, useState } from "react";
import gsap from "gsap";

const GrandFinale = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [answered, setAnswered] = useState(false);

  const handleYes = () => {
    setAnswered(true);

    // Optimized confetti explosion
    const container = sectionRef.current;
    if (!container) return;

    // Reduce particle count significantly (150 -> 50) for better performance
    const particleCount = 50; 
    
    // Batch DOM updates using a fragment
    const fragment = document.createDocumentFragment();
    const hearts: HTMLSpanElement[] = [];

    for (let i = 0; i < particleCount; i++) {
      const heart = document.createElement("span");
      heart.textContent = ["♥", "❤", "💕", "💗", "♡"][Math.floor(Math.random() * 5)];
      heart.style.position = "fixed";
      heart.style.left = "50%";
      heart.style.top = "50%";
      // Use will-change to hint browser about optimizations
      heart.style.willChange = "transform, opacity"; 
      heart.style.fontSize = `${12 + Math.random() * 24}px`;
      heart.style.pointerEvents = "none";
      heart.style.zIndex = "9999";
      fragment.appendChild(heart);
      hearts.push(heart);
    }
    
    document.body.appendChild(fragment);

    // Use GSAP context for better cleanup and efficient batching
    const ctx = gsap.context(() => {
        hearts.forEach((heart) => {
            gsap.to(heart, {
                x: (Math.random() - 0.5) * window.innerWidth * 1.2, // Slightly reduced spread
                y: (Math.random() - 0.5) * window.innerHeight * 1.2,
                rotation: Math.random() * 360, // Reduced rotation range
                opacity: 0,
                scale: Math.random() * 1.5 + 0.5,
                duration: 1.5 + Math.random() * 1.5, // Slightly faster
                ease: "power2.out",
                onComplete: () => heart.remove(),
            });
        });
    });
    
    // Cleanup context after animation (approx max duration)
    setTimeout(() => ctx.revert(), 4000);
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "linear-gradient(135deg, hsl(340 60% 95%), hsl(0 0% 100%))" }}
    >
      <div className="text-center">
        {!answered ? (
          <>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-valentine-deep font-bold mb-8">
              Will you be my
              <br />
              <span className="text-valentine-rose italic valentine-text-glow">Valentine?</span>
            </h2>
            <button
              onClick={handleYes}
              className="px-8 py-4 sm:px-12 sm:py-5 text-lg sm:text-2xl font-serif font-bold text-white bg-valentine-rose rounded-full valentine-glow hover:scale-105 transition-transform duration-300 shadow-2xl"
            >
              Yes! ♡
            </button>
          </>
        ) : (
          <div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-valentine-rose font-bold valentine-text-glow">
              I Love You! 💝
            </h2>
            <p className="text-valentine-deep/60 text-lg sm:text-xl mt-6 font-sans-body">
              Today, tomorrow, and forever.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default GrandFinale;
