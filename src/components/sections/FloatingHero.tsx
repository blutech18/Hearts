import { useEffect, useRef } from "react";
import gsap from "gsap";

const FloatingHero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const heartsRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.8, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out", delay: 1.2 }
      );

      // Animate floating hearts
      const hearts = heartsRef.current?.querySelectorAll(".floating-heart");
      hearts?.forEach((heart, i) => {
        gsap.set(heart, {
          x: Math.random() * (window.innerWidth - 40),
          y: Math.random() * (window.innerHeight - 40),
        });
        gsap.to(heart, {
          y: `+=${Math.random() * 80 - 40}`,
          x: `+=${Math.random() * 60 - 30}`,
          rotation: Math.random() * 40 - 20,
          duration: 3 + Math.random() * 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      });
    }, sectionRef);

    const handleMouse = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX === undefined || clientY === undefined) return;
      mousePos.current = { x: clientX, y: clientY };

      const hearts = heartsRef.current?.querySelectorAll(".floating-heart");
      hearts?.forEach((heart) => {
        const rect = (heart as HTMLElement).getBoundingClientRect();
        const hx = rect.left + rect.width / 2;
        const hy = rect.top + rect.height / 2;
        const dx = hx - clientX;
        const dy = hy - clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200;
          gsap.to(heart, {
            x: `+=${dx * force * 0.3}`,
            y: `+=${dy * force * 0.3}`,
            duration: 0.6,
            ease: "power2.out",
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("touchmove", handleMouse);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("touchmove", handleMouse);
    };
  }, []);

  const heartSymbols = ["♥", "♡", "❤", "💕", "♥", "♡", "❤", "💗", "♥", "♡", "❤", "💕", "♥", "♡", "💗"];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(340 60% 95%), hsl(0 0% 100%), hsl(340 40% 94%))" }}
    >
      <div ref={heartsRef} className="absolute inset-0 pointer-events-none">
        {heartSymbols.map((h, i) => (
          <span
            key={i}
            className="floating-heart absolute text-valentine-rose/20 select-none"
            style={{ fontSize: `${16 + Math.random() * 32}px` }}
          >
            {h}
          </span>
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <h1
          ref={titleRef}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-valentine-deep leading-tight opacity-0"
        >
          Happy Valentine's
          <br />
          <span className="text-valentine-rose italic">Day, My Love</span>
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-md mx-auto opacity-0 font-sans-body"
        >
          A story written just for you ♡
        </p>
        <div className="mt-12 animate-bounce">
          <span className="text-valentine-rose/60 text-2xl">↓</span>
        </div>
      </div>
    </section>
  );
};

export default FloatingHero;
