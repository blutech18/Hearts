import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const letterLines = [
  "My Dearest Love, Arnie",
  "",
  "We both know we have come a long way,",
  "growing from a difficult start into something real.",
  "But what truly matters is today.",
  "We have faced our karma and paid our dues,",
  "surviving and thriving through every single day.",
  "We both know exactly what kind of love we hold.",
  "",
  "I know the past few days have been filled",
  "with struggles, disappointments, and heavy emotions.",
  "But please, trust that this is all part of the process—",
  "the necessary steps we must take to become great.",
  "It is the ladder that will lift us to the top.",
  "",
  "I love you always. Happy Valentine's Day.",
  "Our time together has only just begun,",
  "and there are so many journeys waiting ahead of us.",
  "Let us both stay strong for this relationship.",
  "",
  "This note may be short,",
  "but I hope you appreciate the love within it.",
  "Mwuaa ♡",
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
