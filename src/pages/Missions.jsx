import React, { useEffect } from "react";

const Missions = () => {
  // This effect uses GSAP and ScrollTrigger to animate each mission card as it enters the viewport.
  useEffect(() => {
    // Ensure GSAP and ScrollTrigger are available before attempting to animate.
    if (window.gsap && window.ScrollTrigger) {
      // Animate each card with a common fade-in-up effect
      window.gsap.utils.toArray(".mission-card").forEach((card, i) => {
        window.gsap.fromTo(
          card,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }
  }, []);

  // Array of mission data, each with unique styling classes
  const missions = [
    {
      title: "Operation: Rebirth",
      era: "World War II",
      description:
        "The successful Super-Soldier experiment that transformed Steve Rogers into Captain America, turning the tide against HYDRA's forces in Europe.",
      img: "https://townsquare.media/site/442/files/2016/07/captain-america-chris-evans.jpg",
      bgColor: "bg-gray-700/30",
      borderColor: "border-blue-400",
      shadowColor: "hover:shadow-blue-400/40",
      textColor: "text-blue-300",
    },
    {
      title: "The Battle of New York",
      era: "The Avengers Initiative",
      description:
        "Led the Avengers in their first major battle, defending New York City from a Chitauri invasion orchestrated by Loki.",
      img: "https://i0.wp.com/realvirtuality.info/wp-content/uploads/2018/04/Bildschirmfoto-2018-04-02-um-11.18.12.png?w=660&ssl=1",
      bgColor: "bg-indigo-900/30",
      borderColor: "border-purple-400",
      shadowColor: "hover:shadow-purple-400/40",
      textColor: "text-purple-300",
    },
    {
      title: "The Winter Soldier Uprising",
      era: "HYDRA's Infiltration",
      description:
        "Exposed HYDRA's deep infiltration of S.H.I.E.L.D. while confronting a mysterious and formidable assassin: the Winter Soldier.",
      img: "https://static1.colliderimages.com/wordpress/wp-content/uploads/2024/03/captain-america-the-winter-soldier.jpg?q=70&fit=contain&w=1200&h=628&dpr=1",
      bgColor: "bg-slate-800/30",
      borderColor: "border-slate-400",
      shadowColor: "hover:shadow-slate-400/40",
      textColor: "text-slate-300",
    },
    {
      title: "The Battle of Sokovia",
      era: "Age of Ultron",
      description:
        "Fought alongside the Avengers to prevent the sentient A.I. Ultron from causing a global extinction event by crashing the city of Sokovia.",
      img: "https://static1.srcdn.com/wordpress/wp-content/uploads/2022/10/Sokovia-Accords-Captain-America-Civil-War.webp?q=50&fit=crop&w=825&dpr=1.5",
      bgColor: "bg-red-900/30",
      borderColor: "border-red-400",
      shadowColor: "hover:shadow-red-400/40",
      textColor: "text-red-300",
    },
    {
      title: "The Infinity War",
      era: "The Mad Titan's Crusade",
      description:
        "A desperate, galaxy-spanning conflict to stop Thanos from collecting the Infinity Stones and wiping out half of all life in the universe.",
      img: "https://i.ytimg.com/vi/OvngUkG_Stw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCa8F6gB_1SWm4svhbCnYj2VNF8ww",
      bgColor: "bg-yellow-900/30",
      borderColor: "border-yellow-400",
      shadowColor: "hover:shadow-yellow-400/40",
      textColor: "text-yellow-300",
    },
    {
      title: "The Endgame",
      era: "The Final Stand",
      description:
        "The ultimate confrontation against Thanos. Leading the charge, Captain America proved worthy of Mjolnir and stood as the last line of defense before the triumphant return of all vanished heroes.",
      img: "https://www.screengeek.net/wp-content/uploads/2019/11/avengers-endgame-captain-america.jpg",
      bgColor: "bg-cyan-900/30",
      borderColor: "border-cyan-400",
      shadowColor: "hover:shadow-cyan-400/40",
      textColor: "text-cyan-300",
    },
  ];

  return (
    <div className="pt-32 pb-16 bg-[#0a192f] min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black text-center text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          Mission Debrief
        </h1>
        <p className="text-center text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
          A summary of key operations undertaken by Captain Steve Rogers
          throughout his service.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {missions.map((mission, index) => (
            <div
              key={index}
              className={`mission-card border-2 rounded-lg overflow-hidden transition-shadow duration-300 backdrop-blur-sm ${mission.bgColor} ${mission.borderColor} ${mission.shadowColor}`}
            >
              <img
                src={mission.img}
                alt={mission.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://placehold.co/600x400/0a192f/ffffff?text=Mission+Archive`;
                }}
              />
              <div className="p-6">
                <p className={`font-semibold mb-1 ${mission.textColor}`}>
                  {mission.era}
                </p>
                <h2 className="text-2xl font-bold text-white mb-3">
                  {mission.title}
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {mission.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Missions;
