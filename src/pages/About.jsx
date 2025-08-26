import React, { useEffect } from "react";

const About = () => {
  // This effect uses GSAP's ScrollTrigger to animate timeline items as they enter the viewport.
  useEffect(() => {
    // Ensure GSAP and ScrollTrigger are available before attempting to animate.
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.fromTo(
        ".timeline-item",
        { opacity: 0, y: 50 }, // Start state: invisible and slightly below position
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3, // Animate each item with a slight delay after the previous one
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".timeline-container", // The container that triggers the animation
            start: "top 80%", // Start animation when the top of the container is 80% from the top of the viewport
          },
        }
      );
    }
  }, []);

  // Array of objects containing the data for each section of the story.
  const storySections = [
    {
      title: "The Super-Soldier",
      text: "Born in 1918, Steve Rogers was a frail young man who grew up suffering from a number of health problems. His unwavering patriotism and desire to serve his country during World War II led him to volunteer for Project: Rebirth. Injected with the Super-Soldier Serum, he was transformed into the peak of human physical potential. As Captain America, he became a symbol of hope and a formidable warrior against the forces of HYDRA.",
      img: "https://r1.ilikewallpaper.net/iphone-wallpapers/download-109198/Endgame-Captain-America-Thor-Hammer-Lightning-4k-C_640.jpg",
    },
    {
      title: "The Man Out of Time",
      text: "In the final days of the war, Captain America made the ultimate sacrifice, crashing his plane in the Arctic to save millions. He was presumed dead but was instead frozen in suspended animation for nearly 70 years. Discovered by S.H.I.E.L.D., he awoke to a world he barely recognized, a true man out of time, grappling with the loss of everyone he once knew.",
      img: "https://actfourscreenplays.com/wordpress/wp-content/uploads/2014/04/Captain-America-Winter-Soldier-screenplay-analysis.jpg",
    },
    {
      title: "Leader of the Avengers",
      text: "Despite his personal struggles, Rogers' strategic mind and unwavering moral compass made him the natural leader of the Avengers. He led the team against countless threats, from alien invasions to rogue artificial intelligence. His leadership was tested during the ideological conflict of the Sokovia Accords, but he always stood firm for what he believed was right, even when it meant standing alone.",
      img: "https://upload.wikimedia.org/wikipedia/en/6/6b/Chris_Evans_as_Steve_Rogers_Captain_America.jpg",
    },
    {
      title: "A Life Fulfilled",
      text: "After the universe was saved from Thanos, Steve Rogers made a final journey. Tasked with returning the Infinity Stones to their proper timelines, he chose not to return to the present. Instead, he lived out a full life with his long-lost love, Peggy Carter. He returned as an old man, having found the peace he so richly deserved, and passed his iconic shield and the mantle of Captain America to his trusted friend, Sam Wilson.",
      img: "https://images.hindustantimes.com/rf/image_size_630x354/HT/p2/2019/08/18/Pictures/_56a12f72-c1be-11e9-a504-fd2d583231d6.jpg",
    },
  ];

  return (
    <div className="pt-32 pb-16 bg-[#0a192f]">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black text-center text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          The Life of a Legend
        </h1>
        <div className="timeline-container mt-16 max-w-4xl mx-auto space-y-12">
          {storySections.map((section, index) => (
            <div
              key={index}
              className="timeline-item grid md:grid-cols-5 gap-8 items-center"
            >
              {/* Alternating image/text order based on index */}
              <div
                className={`md:col-span-2 ${
                  index % 2 === 0 ? "md:order-1" : "md:order-2"
                }`}
              >
                <img
                  src={section.img}
                  alt={section.title}
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/600x400/0a192f/ffffff?text=${section.title.replace(
                      " ",
                      "+"
                    )}`;
                  }}
                />
              </div>
              <div
                className={`md:col-span-3 ${
                  index % 2 === 0 ? "md:order-2" : "md:order-1"
                }`}
              >
                <h2 className="text-3xl font-bold text-red-500 mb-3">
                  {section.title}
                </h2>
                <p className="text-gray-300 leading-relaxed">{section.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
