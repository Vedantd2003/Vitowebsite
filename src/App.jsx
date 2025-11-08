import { useEffect } from "react";
import LocomotiveScroll from "locomotive-scroll";

import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "locomotive-scroll/dist/locomotive-scroll.css";

function App() {
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: document.querySelector("main"),
      smooth: true,
      multiplier: 1.1,
      lerp: 0.075,
    });
    return () => scroll.destroy();
  }, []);

  return (
    <main data-scroll-container className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <About />
      <Features />
      <Story />
      <Contact />
      <br></br>
      <Footer />
    </main>
  );
}

export default App;
