import { useState, useRef, useEffect } from "react";
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

// ============= Tilt Wrapper =============
export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;
    setTransformStyle(
      `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`
    );
  };

  return (
    <div
      ref={itemRef}
      className={`${className} transition-transform duration-200`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTransformStyle("")}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

// ============= Card =============
export const BentoCard = ({
  src,
  title,
  description,
  isComingSoon,
  autoPlayAlways = false,
}) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);
  const videoRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();
    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    if (autoPlayAlways) return;
    setHoverOpacity(1);
    if (videoRef.current) {
      const p = videoRef.current.play();
      if (p && p.catch) p.catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (autoPlayAlways) return;
    setHoverOpacity(0);
    if (videoRef.current) videoRef.current.pause();
  };

  useEffect(() => {
    if (autoPlayAlways && videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise && playPromise.catch) playPromise.catch(() => {});
    }
  }, [autoPlayAlways]);

  return (
    <div
      className="relative w-full h-full overflow-hidden rounded-xl cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={hoverButtonRef}
    >
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Hover radial light */}
      <div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-400"
        style={{
          background: `radial-gradient(200px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(255,255,255,0.06), transparent)`,
          opacity: hoverOpacity,
        }}
      />

      <div className="relative z-10 flex flex-col justify-between p-6 text-blue-50 h-full">
        <div>
          <h1 className="bento-title special-font text-3xl md:text-4xl lg:text-5xl font-bold">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-sm text-sm sm:text-base lg:text-lg opacity-80 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {isComingSoon && (
          <div className="border-hsla relative flex w-fit items-center gap-1 overflow-hidden rounded-full bg-black/80 px-4 py-2 text-[10px] sm:text-xs uppercase text-white/70 transition-all duration-300 hover:bg-white hover:text-black">
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ============= Main Section =============
const Features = () => {
  useEffect(() => {
    const targets = gsap.utils.toArray(".bento-tilt");

    targets.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 80, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Parallax movement
    gsap.utils.toArray(".bento-tilt").forEach((wrap) => {
      gsap.to(wrap, {
        y: 0.05 * window.innerHeight,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="bg-black pb-32 md:pb-56 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="px-4 py-20 md:py-32 text-center md:text-left">
          <p className="font-circular-web text-sm sm:text-base text-blue-50 mb-3 tracking-widest">
            Into the Metagame Layer
          </p>
          <p className="max-w-2xl mx-auto md:mx-0 font-circular-web text-sm sm:text-base md:text-lg text-blue-50 opacity-60 leading-relaxed">
            Immerse yourself in a rich and ever-expanding universe where a vibrant array of products
            converge into an interconnected overlay experience on your world.
          </p>
        </div>

        {/* Hero Feature */}
        <BentoTilt className="bento-tilt border-hsla relative mb-12 md:mb-16 h-[60vh] sm:h-[70vh] lg:h-[80vh] w-full overflow-hidden rounded-2xl shadow-2xl">
          <BentoCard
            src="videos/feature-1.mp4"
            title={
              <>
                radia<b>n</b>t
              </>
            }
            description="A cross-platform metagame app, turning your activities across Web2 and Web3 games into a rewarding adventure."
            isComingSoon
            autoPlayAlways={true}
          />
        </BentoTilt>

        {/* Double Row Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
          <BentoTilt className="bento-tilt h-[60vh] sm:h-[70vh] lg:h-[75vh] rounded-2xl shadow-xl">
            <BentoCard
              src="videos/feature-2.mp4"
              title={
                <>
                  zig<b>m</b>a
                </>
              }
              description="An anime and gaming-inspired NFT collection — the IP primed for expansion."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt h-[60vh] sm:h-[70vh] lg:h-[75vh] rounded-2xl shadow-xl">
            <BentoCard
              src="videos/feature-3.mp4"
              title={
                <>
                  n<b>e</b>xus
                </>
              }
              description="A gamified social hub adding a new layer of play to online interaction."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt h-[60vh] sm:h-[70vh] lg:h-[75vh] rounded-2xl shadow-xl">
            <BentoCard
              src="videos/feature-4.mp4"
              title={
                <>
                  az<b>u</b>l
                </>
              }
              description="An AI companion that transforms your gameplay into an evolving experience."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt h-[60vh] sm:h-[70vh] lg:h-[75vh] rounded-2xl shadow-xl">
            <BentoCard src="videos/feature-5.mp4" title={null} description={null} />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
