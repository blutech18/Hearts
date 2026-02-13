import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const letterLines = [
  "My Dearest Love,",
  "",
  "From the very first moment I saw you,",
  "I knew my world had changed forever.",
  "Your smile lights up even my darkest days,",
  "and your laughter is my favorite melody.",
  "",
  "Every second with you is a gift I never",
  "knew I needed, but now can't live without.",
  "You are my best friend, my confidant,",
  "my greatest adventure.",
  "",
  "This is our story — written in heartbeats.",
  "",
  "Forever Yours ♡",
];

const OpenLetter = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = linesRef.current?.querySelectorAll(".letter-line");
      lines?.forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: line,
              start: "top 85%",
              end: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center py-24 px-6 bg-background">
      <div className="max-w-2xl mx-auto">
        <div ref={linesRef} className="glass rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl border border-valentine-glow/30">
          {letterLines.map((line, i) => (
            <p
              key={i}
              className={`letter-line opacity-0 ${
                line === "" ? "h-6" : i === 0 || i === letterLines.length - 1
                  ? "font-serif text-2xl sm:text-3xl text-valentine-deep font-semibold"
                  : "font-sans-body text-base sm:text-lg text-foreground/80 leading-relaxed"
              } ${i === letterLines.length - 1 ? "mt-4 text-valentine-rose italic" : ""}`}
            >
              {line || "\u00A0"}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenLetter;
