import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import Button from "./Button";

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const NavBar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const audioRef = useRef(null);
  const navRef = useRef(null);
  const { y } = useWindowScroll();

  // Handle scroll visibility
  useEffect(() => {
    if (y === 0) {
      setIsNavVisible(true);
      navRef.current.classList.remove("floating-nav");
    } else if (y > lastScrollY) {
      setIsNavVisible(false);
      navRef.current.classList.add("floating-nav");
    } else {
      setIsNavVisible(true);
      navRef.current.classList.add("floating-nav");
    }
    setLastScrollY(y);
  }, [y, lastScrollY]);

  useEffect(() => {
    gsap.to(navRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.3,
      ease: "power2.out",
    });
  }, [isNavVisible]);

  // Handle audio toggle
  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying);
    setIsIndicatorActive(!isIndicatorActive);
  };

  useEffect(() => {
    if (audioRef.current) {
      isAudioPlaying ? audioRef.current.play() : audioRef.current.pause();
    }
  }, [isAudioPlaying]);

  return (
    <div
      ref={navRef}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[95%] rounded-2xl border border-white/10 bg-black/30 backdrop-blur-md shadow-lg"
    >
      <nav className="flex items-center justify-between px-6 py-3">
        {/* Left Side: Logo + Button */}
        <div className="flex items-center gap-5">
          <img src="/img/logo.png" alt="logo" className="w-10" />

          <Button
            title="Products"
            rightIcon={<TiLocationArrow />}
            containerClass="hidden md:flex items-center gap-2 bg-blue-500 text-white hover:bg-blue-400 transition-all px-3 py-2 rounded-lg"
          />
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex gap-6 text-sm">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-white/80 transition-all duration-300 hover:text-blue-400 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right: Audio visualizer */}
        <button
          onClick={toggleAudio}
          className="flex items-center justify-center gap-[3px] ml-4"
        >
          <audio ref={audioRef} src="/audio/loop.mp3" loop className="hidden" />
          {[1, 2, 3, 4].map((bar) => (
            <div
              key={bar}
              className={clsx(
                "h-4 w-[3px] rounded bg-blue-400 transition-all duration-150",
                isIndicatorActive && "animate-bounceY"
              )}
              style={{ animationDelay: `${bar * 0.1}s` }}
            />
          ))}
        </button>
      </nav>
    </div>
  );
};

export default NavBar;
