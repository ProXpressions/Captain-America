import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Missions from "./pages/Missions";
import Allies from "./pages/Allies";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

const App = () => {
  const [gsapLoaded, setGsapLoaded] = useState(false);

  useEffect(() => {
    // Check if GSAP is already loaded
    if (window.gsap) {
      setGsapLoaded(true);
      return;
    }

    // Load GSAP core
    const gsapScript = document.createElement("script");
    gsapScript.src =
      "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    gsapScript.async = true;

    gsapScript.onload = () => {
      // After GSAP core is loaded, load ScrollTrigger plugin
      const scrollTriggerScript = document.createElement("script");
      scrollTriggerScript.src =
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js";
      scrollTriggerScript.async = true;

      scrollTriggerScript.onload = () => {
        // Register the ScrollTrigger plugin with GSAP
        if (window.gsap && window.ScrollTrigger) {
          window.gsap.registerPlugin(window.ScrollTrigger);
        }
        setGsapLoaded(true);
      };

      document.body.appendChild(scrollTriggerScript);
    };

    document.body.appendChild(gsapScript);

    return () => {
      // Clean up the script tags if the component unmounts
      const gsapScriptElement = document.querySelector('script[src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"]');
      const scrollTriggerScriptElement = document.querySelector('script[src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"]');
      
      if (gsapScriptElement) document.body.removeChild(gsapScriptElement);
      if (scrollTriggerScriptElement) document.body.removeChild(scrollTriggerScriptElement);
    };
  }, []);

  return (
    <div className="min-h-screen">
      {gsapLoaded ? (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/allies" element={<Allies />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </>
      ) : (
        <div className="min-h-screen flex items-center justify-center text-white text-2xl">
          Loading Sentinel...
        </div>
      )}
    </div>
  );
};

export default App;
