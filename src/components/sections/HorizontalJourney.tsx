import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const dates = [
  { title: "First Meet", caption: "Where it all began.", image: "/2.JPG", gradient: "from-pink-200 to-rose-300" },
  { title: "Coffee Date", caption: "Simple moments, great conversations.", image: "/5.jpeg", gradient: "from-orange-200 to-pink-300" },
  { title: "Church", caption: "Faith and love growing together.", image: "/1.jpeg", gradient: "from-rose-200 to-red-300" },
  { title: "Living", caption: "Everyday life with you is a blessing.", image: "/4.jpeg", gradient: "from-indigo-200 to-pink-300" },
  { title: "Dinner Dates", caption: "Good food and even better company.", image: "/3.jpeg", gradient: "from-sky-200 to-rose-300" },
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
            <div className={`absolute inset-0 bg-gradient-to-br ${d.gradient} opacity-90`} />
            {d.image && (
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url(${d.image})` }} 
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
            
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold drop-shadow-md">{d.title}</h3>
              <p className="text-white/90 text-sm sm:text-base mt-2 font-sans-body drop-shadow-sm">{d.caption}</p>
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
