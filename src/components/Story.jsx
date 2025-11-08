import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useEffect } from "react";

import Button from "./Button";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const FloatingImage = () => {
  const frameRef = useRef(null);
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const paragraphRef = useRef(null);

  // -----------------------
  // 🎮 MOUSE 3D PARALLAX
  // -----------------------
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const xPos = clientX - rect.left;
    const yPos = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((yPos - centerY) / centerY) * -10;
    const rotateY = ((xPos - centerX) / centerX) * 10;

    gsap.to(element, {
      duration: 0.4,
      rotateX,
      rotateY,
      transformPerspective: 800,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const element = frameRef.current;
    if (element) {
      gsap.to(element, {
        duration: 0.4,
        rotateX: 0,
        rotateY: 0,
        ease: "power2.inOut",
      });
    }
  };

  // -----------------------
  // 🌀 SCROLL PARALLAX + FADE ANIMATIONS
  // -----------------------
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade-in
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      // Image parallax float
      gsap.to(frameRef.current, {
        yPercent: -20,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Title & text stagger reveal
      gsap.from([textRef.current, paragraphRef.current, buttonRef.current], {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // -----------------------
  // 🧠 RETURN JSX
  // -----------------------
  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative min-h-screen w-screen bg-black text-blue-50 overflow-hidden flex flex-col items-center justify-center py-16"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-[#020617] to-black opacity-80"></div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="font-general text-xs uppercase tracking-[4px] text-blue-200 md:text-[10px]">
          the multiversal ip world
        </p>

        {/* TITLE */}
        <div ref={textRef} className="mt-6">
          <AnimatedTitle
            title="the st<b>o</b>ry of <br /> a hidden real<b>m</b>"
            containerClass="pointer-events-none relative z-10"
          />
        </div>

        {/* Floating Image */}
        <div className="relative mt-12">
          <div className="story-img-container relative flex justify-center items-center">
            <div className="story-img-mask overflow-hidden rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)]">
              <div className="story-img-content">
                <img
                  ref={frameRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  onMouseEnter={handleMouseLeave}
                  src="/img/entrance.webp"
                  alt="entrance"
                  className="object-cover w-[85vw] max-w-[950px] rounded-2xl md:rounded-3xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Text + Button */}
        <div
          ref={paragraphRef}
          className="max-w-xl mt-16 text-center md:text-start md:ml-auto md:mr-24 text-blue-100"
        >
          <p className="font-circular-web leading-relaxed text-[15px] md:text-[17px]">
            Where realms converge, lies Zentry and the boundless pillar.
            Discover its secrets and shape your fate amidst infinite
            opportunities.
          </p>
        </div>

        <div ref={buttonRef}>
          <Button
            id="realm-btn"
            title="discover prologue"
            containerClass="mt-8 bg-blue-50 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default FloatingImage;
