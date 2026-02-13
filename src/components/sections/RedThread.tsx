import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { title: "Day 1", desc: "Wa ta kabalo pero familiar ratas matag usa ato.", date: "Day 1" },
  { title: "Week 2", desc: "Bawal pero sge nata uban haha.", date: "Week 2" },
  { title: "Month 3", desc: "Diri na medjo ga lisod kay ga ilhanay nas batasan pero glad kay nakaya nato matag usa.", date: "Month 3" },
  { title: "Month 6", desc: "Acceptance, forgivness, og uban pa.", date: "Month 6" },
  { title: "Month 9", desc: "Pinaka lisod sa tanan, hapit pa mag bulag.", date: "Month 9" },
  { title: "Today", desc: "Still galisod pero gakayanon na og taas og luag2 na ang pag sabot sa matag usa.", date: "Today" },
];

const RedThread = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Draw the thread
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        });
      }

      // Reveal milestones
      const dots = sectionRef.current?.querySelectorAll(".milestone-item");
      dots?.forEach((dot) => {
        gsap.fromTo(
          dot,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dot,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-6" style={{ background: "hsl(var(--valentine-cream))" }}>
      <h2 className="font-serif text-4xl sm:text-5xl text-center text-valentine-deep mb-20">
        The Red Thread of Fate
      </h2>

      <div className="relative max-w-2xl mx-auto">
        {/* SVG Thread */}
        <svg
          className="absolute left-6 sm:left-8 top-0 w-1 h-full -translate-x-1/2"
          viewBox="0 0 2 1000"
          preserveAspectRatio="none"
          style={{ height: "100%" }}
        >
          <path
            ref={pathRef}
            d="M1,0 L1,1000"
            stroke="hsl(350, 80%, 55%)"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        <div className="space-y-16">
          {milestones.map((m, i) => (
            <div key={i} className="milestone-item flex items-start gap-6 sm:gap-8 opacity-0">
              {/* Dot */}
              <div className="relative z-10 flex-shrink-0 w-12 sm:w-16 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-valentine-rose valentine-glow" />
              </div>

              {/* Content */}
              <div className="glass rounded-2xl p-5 sm:p-6 flex-1 border border-valentine-glow/20">
                <h3 className="font-serif text-xl sm:text-2xl text-valentine-deep mt-1">{m.title}</h3>
                <p className="text-muted-foreground text-sm sm:text-base mt-2 font-sans-body">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RedThread;
