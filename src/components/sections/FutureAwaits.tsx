import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FutureAwaits = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Reveal animation
      tl.fromTo(
        revealRef.current,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(150% at 50% 50%)",
          ease: "power2.inOut",
          duration: 1,
        }
      );

      // Image scaling (Cinematic zoom out)
      tl.fromTo(
        imageRef.current,
        { scale: 1.2, filter: "grayscale(100%) blur(4px)" },
        {
          scale: 1,
          filter: "grayscale(100%) blur(0px)",
          ease: "power1.out",
          duration: 1,
        },
        "<"
      );

      // Text transition
      tl.fromTo(
        textRef.current,
        { y: 20, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, ease: "power2.out", duration: 0.8 },
        "<+0.1"
      );
      
      // Fade out background text slightly to emphasize the reveal
      tl.to(
        bgTextRef.current,
        { opacity: 0.2, scale: 0.95, duration: 0.5 },
        "<"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const lyrics = `Love you like a brother Treat you like a friend Respect you like a lover Oh, oh, oh, oh, oh, oh You could bet that, never gotta sweat that (oh, oh, oh, oh, oh) You could bet that, never gotta sweat that (yeah, yeah, yeah) You could bet that, never gotta sweat that You could bet that, never gotta sweat that (yeah) If you be the cash I'll be the rubber band You be the match I will be a fuse, boom Painter, baby, you could be the muse I'm the reporter, baby, you could be the news 'Cause you're the cigarette and I'm the smoker We raise a bet 'cause you're the joker Checked off, you are the chalk And I can be the blackboard You can be the talk And I can be the walk, yeah Even when the sky comes falling Even when the sun don't shine I got faith in you and I So put your pretty little hand in mine Even when we're down to the wire, babe Even when it's do or die We could do it, baby, simple and plain 'Cause this love is a sure thing You could bet that, never gotta sweat that (yeah, yeah, yeah) You could bet that, never gotta sweat that You could bet that, never gotta sweat that You could bet that, never gotta sweat that You could be the lover, I'll be the fighter, babe If I'm the blunt (uh), you could be the lighter, babe Fire it up Writer, baby, you could be the quote, yeah (uh) If I'm the lyric, baby, you could be the note (uh), record that Saint I'm a sinner (uh), prize I'm a winner (uh) And it's you, what did I do to deserve that? Paper, baby, I'll be the pen Say that I'm the one 'cause you are a ten Real and not pretend Even when the sky comes falling (yeah, yeah, yeah, yeah, yeah) Even when the sun don't shine (yeah) I got faith in you and I So put your pretty little hand in mine Even when we're (you could bet that, never gotta sweat that) Down to the wire, baby Even when it's do or die (you could bet that, never gotta sweat that) (You could bet that, never gotta sweat that) We could do it baby, simple and plain (You could bet that, never gotta sweat that) 'Cause this love is a sure thing Uh, now rock with me, baby Let me hold you in my arms Talk with me babe, yeah, yeah Uh, now rock with me baby Let me hold you in my arms Talk with me babe, yeah, yeah This love between you and I is simple as pie, baby Yeah, it's such a sure thing (it's such a sure thing) Oh, it such a sure thing (it's such a sure thing) Even when (you could bet that, never gotta sweat that) The sky comes falling Even when (you could bet that, never gotta sweat that) The sun don't shine (You could bet that, never gotta sweat that) I got faith in you and I So put your pretty little hand in mine (you could bet that, never gotta sweat that) Even when (you could bet that, never gotta sweat that) We're down to the wire, babe Even when (you could bet that, never gotta sweat that) It's do or die (you could bet that, never gotta sweat that) We could do it, baby, simple and plain (You could bet that, never gotta sweat that) 'Cause this love is a sure thing Love you like a brother (you could bet that, never gotta sweat that) Treat you like a friend (you could bet that, never gotta sweat that) Respect you like a lover (you could bet that, never gotta sweat that) Oh, oh, oh, oh, oh, oh`;
  const repeatedLyrics = Array(10).fill(lyrics).join(" ");

  return (
    <section ref={sectionRef} className="relative h-screen flex items-center justify-center overflow-hidden" style={{ background: "hsl(var(--valentine-cream))" }}>
      {/* Revealed content */}
      <div
        ref={revealRef}
        className="absolute inset-0 flex items-center justify-center overflow-hidden bg-black z-20"
        style={{
          clipPath: "circle(0% at 50% 50%)",
        }}
      >
        {/* Background Image with Scaling */}
        <div 
          ref={imageRef}
          className="absolute inset-0 bg-cover bg-center opacity-70" 
          style={{ backgroundImage: "url(/gf.jpg)" }} 
        />
        
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/60" />

        {/* Lyrics Overlay */}
        <div className="absolute inset-0 p-0 text-justify opacity-50 text-[10px] sm:text-xs leading-relaxed font-mono text-white break-words select-none pointer-events-none drop-shadow-md">
          {repeatedLyrics}
        </div>

        <div ref={textRef} className="relative z-10 text-center px-6">
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-white font-bold drop-shadow-2xl tracking-tight">
            The Future
            <br />
            <span className="italic font-light text-valentine-rose">Awaits Us</span>
          </h2>
          <p className="text-white/90 text-lg sm:text-xl mt-8 max-w-md mx-auto font-sans-body drop-shadow-lg leading-relaxed font-light">
            Every tomorrow is brighter because I get to spend it with you.
          </p>
        </div>
      </div>

      {/* Background text (unrevealed state) */}
      <div ref={bgTextRef} className="relative z-0 text-center px-6 scale-100 transition-transform">
        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-valentine-deep font-bold tracking-tight">
          The Future
          <br />
          <span className="italic font-light">Awaits Us</span>
        </h2>
      </div>
    </section>
  );
};

export default FutureAwaits;
