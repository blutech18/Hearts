import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Soundtrack = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const vinylRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    tweenRef.current = gsap.to(vinylRef.current, {
      rotation: 360,
      duration: 3,
      repeat: -1,
      ease: "none",
      paused: true,
    });
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const toggle = () => {
    if (isPlaying) {
      tweenRef.current?.pause();
    } else {
      tweenRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center py-24 px-6 bg-background">
      <div className="text-center">
        <h2 className="font-serif text-4xl sm:text-5xl text-valentine-deep mb-12">Our Soundtrack</h2>

        {/* Vinyl record */}
        <div className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 mb-10">
          <div
            ref={vinylRef}
            className="w-full h-full rounded-full shadow-2xl"
            style={{
              background: "conic-gradient(from 0deg, hsl(0 0% 15%), hsl(0 0% 25%), hsl(0 0% 15%), hsl(0 0% 20%), hsl(0 0% 15%))",
            }}
          >
            {/* Center label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-valentine-rose flex items-center justify-center shadow-inner">
                <span className="text-white font-serif text-xs sm:text-sm font-bold">♡</span>
              </div>
            </div>
            {/* Grooves */}
            {[32, 38, 44, 50, 56, 62, 68, 74, 80].map((size) => (
              <div
                key={size}
                className="absolute rounded-full border border-white/5"
                style={{
                  width: `${size}%`,
                  height: `${size}%`,
                  top: `${(100 - size) / 2}%`,
                  left: `${(100 - size) / 2}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Controls */}
        <button
          onClick={toggle}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-valentine-rose text-white font-sans-body font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow valentine-glow"
        >
          {isPlaying ? "⏸" : "▶"} {isPlaying ? "Pause" : "Play Our Song"}
        </button>
        <p className="text-muted-foreground text-sm mt-4 font-sans-body">
          Add your audio file later to make it play ♡
        </p>
      </div>
    </section>
  );
};

export default Soundtrack;
