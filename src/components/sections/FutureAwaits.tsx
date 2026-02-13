import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FutureAwaits = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        revealRef.current,
        { clipPath: "circle(5% at 50% 50%)" },
        {
          clipPath: "circle(75% at 50% 50%)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            end: "bottom 50%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center" style={{ background: "hsl(var(--valentine-cream))" }}>
      {/* Revealed gradient */}
      <div
        ref={revealRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, hsl(340 80% 65%), hsl(350 90% 55%), hsl(20 90% 60%), hsl(40 90% 65%))",
          clipPath: "circle(5% at 50% 50%)",
        }}
      >
        <div className="text-center px-6">
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-white font-bold">
            The Future
            <br />
            <span className="italic">Awaits Us</span>
          </h2>
          <p className="text-white/80 text-lg sm:text-xl mt-6 max-w-md mx-auto font-sans-body">
            Every tomorrow is brighter because I get to spend it with you.
          </p>
        </div>
      </div>

      {/* Background text */}
      <div className="relative z-0 text-center px-6">
        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-valentine-deep/10 font-bold">
          The Future
          <br />
          <span className="italic">Awaits Us</span>
        </h2>
      </div>
    </section>
  );
};

export default FutureAwaits;
