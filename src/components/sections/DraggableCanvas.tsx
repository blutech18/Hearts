import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const photos = [
  { caption: "Beach memories 🏖️", rotation: -5, gradient: "from-pink-100 to-rose-200", image: "/7.jpg" },
  { caption: "Barber shop picture with me �", rotation: 3, gradient: "from-amber-100 to-pink-200", image: "/6.jpg" },
  { caption: "La Alon Coffee ☕", rotation: -8, gradient: "from-rose-100 to-pink-200", image: "/8.jpg" },
  { caption: "School picture �", rotation: 6, gradient: "from-sky-100 to-rose-200", image: "/9.jpg" },
  { caption: "Mirror shot �", rotation: -3, gradient: "from-violet-100 to-pink-200", image: "/10.jpg" },
];

const DraggableCanvas = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const polaroids = canvasRef.current?.querySelectorAll(".polaroid");
      if (!polaroids) return;

      polaroids.forEach((p) => {
        Draggable.create(p, {
          type: "x,y",
          bounds: canvasRef.current,
          inertia: true,
          edgeResistance: 0.65,
          onPress() {
            gsap.to(p, { scale: 1.05, zIndex: 100, duration: 0.2 });
          },
          onRelease() {
            gsap.to(p, { scale: 1, duration: 0.3 });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6" style={{ background: "hsl(var(--valentine-cream))" }}>
      <h2 className="font-serif text-4xl sm:text-5xl text-center text-valentine-deep mb-4">Memory Canvas</h2>
      <p className="text-center text-muted-foreground font-sans-body mb-12">
        Drag & toss the photos around ♡
      </p>

      <div
        ref={canvasRef}
        className="relative mx-auto w-full max-w-3xl h-[500px] sm:h-[600px] rounded-3xl border-2 border-dashed border-valentine-glow/30 overflow-hidden"
        style={{ background: "hsl(30 30% 96%)" }}
      >
        {photos.map((photo, i) => (
          <div
            key={i}
            className="polaroid absolute cursor-grab active:cursor-grabbing bg-white rounded-lg shadow-xl p-3 w-40 sm:w-48"
            style={{
              top: `${20 + Math.random() * 40}%`,
              left: `${10 + Math.random() * 50}%`,
              transform: `rotate(${photo.rotation}deg)`,
              zIndex: i + 1,
            }}
          >
            <div className={`w-full h-32 sm:h-40 rounded overflow-hidden relative`}>
              {/* Gradient background fallback */}
              <div className={`absolute inset-0 bg-gradient-to-br ${photo.gradient}`} />
              {/* Image */}
              {photo.image && (
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${photo.image})` }}
                />
              )}
            </div>
            <p className="text-xs sm:text-sm text-foreground/70 mt-2 font-sans-body text-center">{photo.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DraggableCanvas;
