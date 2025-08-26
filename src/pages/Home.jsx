import React, { useEffect, useRef } from "react";
import { splitTextIntoWords } from "../lib/utils";

const Home = () => {
  const capImageRef = useRef(null);

  useEffect(() => {
    // Ensure GSAP is loaded before running animations
    if (window.gsap) {
      const tl = window.gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 1.0, // Start this timeline slightly after the navbar animates in
      });

      // Split text for animation
      const words = splitTextIntoWords(".split-text");

      // Initial states (hidden)
      tl.set(words, { y: 30, opacity: 0 });
      tl.set("#description", { y: 20, opacity: 0 });
      tl.set("#cta-button", { y: 20, opacity: 0 });
      tl.set("#cap-image", { x: 100, opacity: 0, scale: 0.8 });

      // Animation sequence
      tl.to(words, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
      })
        .to("#description", { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
        .to("#cta-button", { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
        .to(
          "#cap-image",
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "elastic.out(1, 0.75)",
          },
          "-=1"
        );
    }

    // Parallax effect on mouse move
    const handleMouseMove = (e) => {
      if (window.gsap && capImageRef.current) {
        const speed = -5;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;

        window.gsap.to(capImageRef.current, {
          xPercent: x / 2,
          yPercent: y / 2,
          ease: "power1.out",
          duration: 1,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="hero-bg min-h-screen flex items-center pt-24">
      <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-8 relative z-10">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase split-text text-glow">
            A Timeless Legend
          </h1>
          <p
            className="mt-6 text-lg md:text-xl max-w-xl mx-auto md:mx-0 text-gray-300"
            id="description"
          >
            From a selfless soldier in the great war to the leader of Earth's
            mightiest heroes, his journey is one of unwavering courage. After a
            lifetime of service, the Sentinel of Liberty has earned his peace,
            passing on the shield to a new generation. His legacy is eternal.
          </p>
          <div className="mt-10" id="cta-button">
            <a
              href="#"
              className="btn-primary text-white font-bold text-xl px-10 py-4 rounded-lg inline-block"
            >
              Explore His Legacy
            </a>
          </div>
        </div>

        {/* Right Content (Image) */}
        <div className="flex justify-center">
          <img
            ref={capImageRef}
            id="cap-image"
            src="https://c4.wallpaperflare.com/wallpaper/168/856/47/captain-america-chris-evans-captain-america-the-first-avenger-wallpaper-preview.jpg"
            alt="Captain America"
            className="captain-america-img w-full max-w-md lg:max-w-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://i.pinimg.com/736x/10/b3/d2/10b3d235e3cbd4e58c671f7a960c3f5c.jpg";
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default Home;
