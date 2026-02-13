import { useRef, useState } from "react";
import gsap from "gsap";

const reasons = [
  "I love you my Pretty palablab",
  "Ikaw ra kasabot sako :(",
  "Bisan mag away ta, sge ko hunahuna unta wala ta nag away :(",
  "I love your thighs",
  "You ass is hot",
  "You always makes me H*rny",
];

const SecretEnvelopes = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const handleClick = (i: number, el: HTMLDivElement) => {
    if (openIdx === i) {
      // Close
      const flap = el.querySelector(".envelope-flap") as HTMLElement;
      const letter = el.querySelector(".envelope-letter") as HTMLElement;
      gsap.to(letter, { y: 0, opacity: 0, duration: 0.3 });
      gsap.to(flap, { rotateX: 0, duration: 0.4, delay: 0.2 });
      setOpenIdx(null);
    } else {
      const flap = el.querySelector(".envelope-flap") as HTMLElement;
      const letter = el.querySelector(".envelope-letter") as HTMLElement;
      gsap.to(flap, { rotateX: 180, duration: 0.5, ease: "power2.inOut" });
      gsap.to(letter, { y: -40, opacity: 1, duration: 0.5, delay: 0.3, ease: "power2.out" });
      setOpenIdx(i);
    }
  };

  const handleHover = (el: HTMLDivElement, enter: boolean) => {
    if (enter) {
      gsap.to(el, {
        rotation: gsap.utils.random(-3, 3),
        duration: 0.1,
        yoyo: true,
        repeat: 5,
        onComplete: () => gsap.set(el, { rotation: 0 }),
      });
    }
  };

  return (
    <section className="py-24 px-6" style={{ background: "hsl(var(--valentine-cream))" }}>
      <h2 className="font-serif text-4xl sm:text-5xl text-center text-valentine-deep mb-4">Secret Love Notes</h2>
      <p className="text-center text-muted-foreground font-sans-body mb-16">Click to open each envelope ♡</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
        {reasons.map((reason, i) => (
          <div
            key={i}
            className="relative cursor-pointer"
            style={{ perspective: "600px" }}
            onClick={(e) => handleClick(i, e.currentTarget)}
            onMouseEnter={(e) => handleHover(e.currentTarget, true)}
          >
            {/* Envelope body */}
            <div className="bg-white rounded-xl shadow-lg p-6 pt-10 h-36 sm:h-40 flex items-center justify-center relative overflow-visible border border-valentine-glow/20">
              {/* Flap */}
              <div
                className="envelope-flap absolute top-0 left-0 right-0 h-10 bg-valentine-blush rounded-t-xl origin-top"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  transformStyle: "preserve-3d",
                  background: "hsl(var(--valentine-glow))",
                }}
              />

              {/* Letter inside */}
              <div className="envelope-letter absolute inset-x-4 top-4 bottom-4 bg-white rounded-lg shadow-md flex items-center justify-center p-3 opacity-0">
                <p className="text-xs sm:text-sm text-valentine-deep font-sans-body text-center font-medium">
                  {reason}
                </p>
              </div>

              {/* Envelope icon */}
              {openIdx !== i && (
                <span className="text-3xl sm:text-4xl">💌</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SecretEnvelopes;
