import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const dates = [
  { title: "The Coffee Shop", caption: "Where it all began — two lattes and a thousand butterflies.", gradient: "from-pink-200 to-rose-300" },
  { title: "Sunset Walk", caption: "Golden light and your hand in mine. Time stood still.", gradient: "from-orange-200 to-pink-300" },
  { title: "Cooking Together", caption: "Flour everywhere, laughter in the air, love in every bite.", gradient: "from-rose-200 to-red-300" },
  { title: "Stargazing Night", caption: "A blanket, the stars, and the feeling that we're infinite.", gradient: "from-indigo-200 to-pink-300" },
  { title: "Dancing in Rain", caption: "No umbrella, no plan — just us and pure joy.", gradient: "from-sky-200 to-rose-300" },
];

const HorizontalJourney = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background">
      <div ref={trackRef} className="flex items-center h-screen gap-8 px-8 will-change-transform">
        {/* Intro card */}
        <div className="flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[40vw] flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-serif text-4xl sm:text-5xl text-valentine-deep">Our Journey</h2>
            <p className="text-muted-foreground mt-4 font-sans-body">Scroll to walk through our memories →</p>
          </div>
        </div>

        {dates.map((d, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[35vw] h-[70vh] rounded-3xl overflow-hidden shadow-2xl relative group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${d.gradient}`} />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 bg-gradient-to-t from-black/30 to-transparent">
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold">{d.title}</h3>
              <p className="text-white/80 text-sm sm:text-base mt-2 font-sans-body">{d.caption}</p>
            </div>
          </div>
        ))}

        {/* End spacer */}
        <div className="flex-shrink-0 w-[20vw]" />
      </div>
    </section>
  );
};

export default HorizontalJourney;
