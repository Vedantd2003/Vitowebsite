import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const ImageClipBox = ({ src, clipClass }) => (
  <div className={`${clipClass} relative overflow-hidden`}>
    <img
      src={src}
      alt=""
      className="object-cover w-full h-full scale-110 opacity-90"
    />
  </div>
);

const Contact = () => {
  const sectionRef = useRef(null);
  const swordmanRef = useRef(null);
  const leftImagesRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade-in
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      // Swordman parallax
      gsap.to(swordmanRef.current, {
        yPercent: -20,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Left images parallax
      gsap.to(leftImagesRef.current, {
        yPercent: 15,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Smooth text transitions with adjustable speed
      const speed = 1; // change this to make it faster/slower (0.5 = slower, 2 = faster)
      gsap.utils.toArray(contentRef.current.children).forEach((el) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        });

        tl.fromTo(
          el,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2 / speed,
            ease: "power3.out",
          }
        ).to(
          el,
          {
            y: -20,
            opacity: 0,
            duration: 1 / speed,
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: el,
              start: "bottom 80%",
              end: "bottom 20%",
              scrub: true,
            },
          },
          "+=0.1"
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative flex justify-center items-center min-h-screen w-full overflow-hidden bg-linear-to-b from-[#000814] via-[#001d3d] to-black text-blue-50"
    >
      {/* LEFT floating background images */}
      <div
        ref={leftImagesRef}
        className="absolute left-0 top-0 hidden sm:flex flex-col gap-16 h-full w-72 lg:w-96 px-10"
      >
        <ImageClipBox src="/img/contact-1.webp" clipClass="rounded-2xl shadow-lg" />
        <ImageClipBox
          src="/img/contact-2.webp"
          clipClass="rounded-2xl shadow-2xl translate-y-20"
        />
      </div>

      {/* RIGHT swordman (foreground) */}
      <div
        ref={swordmanRef}
        className="absolute right-0 bottom-0 w-72 sm:w-96 md:w-104 opacity-95"
      >
        <img
          src="/img/swordman.webp"
          alt="Swordman"
          className="w-full object-contain drop-shadow-[0_0_60px_rgba(0,0,0,0.8)]"
        />
      </div>

      {/* CENTER CONTENT */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl"
      >
        <p className="mb-6 font-general text-[12px] uppercase tracking-[0.25em] text-blue-200">
          Join Vito
        </p>

        <AnimatedTitle
          title="let&#39;s b<b>u</b>ild the <br /> new era of <br /> g<b>a</b>ming t<b>o</b>gether."
          className="special-font w-full font-zentry text-2xl md:text-[5rem] font-black leading-[0.9] text-white"
        />

        <a
          href="https://www.linkedin.com/in/vedant-deshpande-a19426221/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            title="Contact me"
            containerClass="mt-10 mb-10 bg-blue-50 text-black font-semibold px-8 py-3 rounded-full shadow-xl hover:scale-105 cursor-pointer transition-transform duration-300"
          />
        </a>
      </div>
    </section>
  );
};

export default Contact;
