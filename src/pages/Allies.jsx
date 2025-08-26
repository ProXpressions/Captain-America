import React, { useEffect } from "react";

const Allies = () => {
  // Effect to animate cards into view on scroll
  useEffect(() => {
    if (window.gsap && window.gsap.ScrollTrigger) {
      // Animate the main grid of ally cards
      window.gsap.utils.toArray(".ally-card").forEach((card) => {
        window.gsap.fromTo(
          card,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });

      // Special animation for the Tony Stark section
      window.gsap.fromTo(
        ".tony-stark-section",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tony-stark-section",
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  const mainAllies = [
    {
      name: "Bucky Barnes",
      title: "The Winter Soldier",
      description:
        "Steve's childhood friend and brother in arms. Their bond transcended time, war, and brainwashing, proving to be one of the most enduring relationships in his life.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdOkzhAMpnfw2V9W46Ds_-2sWqTHbdL7Xatw&s",
    },
    {
      name: "Sam Wilson",
      title: "The Falcon",
      description:
        "A loyal friend and trusted partner. Sam's unwavering support and shared military background forged a deep connection, leading Steve to choose him as the next Captain America.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiTaAL1OciZbjUXhyM3J-Y-GSKS36Xgh-74Q&s",
    },
    {
      name: "Natasha Romanoff",
      title: "Black Widow",
      description:
        "A spy who became one of his closest confidants. They built a foundation of mutual respect and trust, working together to dismantle HYDRA from within S.H.I.E.L.D.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyv2jbaETXr2Q6WKB6UxpyV3IgLGbKrnN2kw&s",
    },
    {
      name: "Peggy Carter",
      title: "Agent Carter",
      description:
        "The love of his life and a founder of S.H.I.E.L.D. Peggy was his equal on and off the battlefield, a brilliant agent whose memory inspired him throughout his journey.",
      img: "https://upload.wikimedia.org/wikipedia/en/thumb/1/15/Hayley_Atwell_as_Peggy_Carter.jpg/250px-Hayley_Atwell_as_Peggy_Carter.jpg",
    },
    {
      name: "Nick Fury",
      title: "Director of S.A.B.E.R",
      description:
        "The enigmatic director who brought Steve into the modern world. Fury's vision for the Avengers Initiative gave Captain America a new purpose and a new team to lead.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTqRg3udCfL7Yp-50-2FItYdK7AuQ50IR2Cw&s",
    },
    {
      name: "Thor Odinson",
      title: "God of Thunder",
      description:
        "A prince from another world, Thor's immense power was matched only by his respect for Steve's leadership. They fought as equals, a soldier and a god, for the fate of the universe.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9jZeG9HGsbt4Z0MD2p4mt3LIj9F3jsmY89g&s",
    },
    {
      name: "Bruce Banner",
      title: "The Hulk",
      description:
        "A brilliant scientist and a powerhouse of pure rage. Dr. Banner's intellect and the Hulk's strength were invaluable, and he shared a mutual respect with Steve for his calm leadership.",
      img: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/ef439df9_50b6_4bee_97e4_e6df9dc0b8d2.jpeg",
    },
    {
      name: "Clint Barton",
      title: "Hawkeye",
      description:
        "The master archer who never missed. As a grounded family man and a peerless operative, Clint often served as the moral compass and steady hand of the team.",
      img: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/1f92373a_50d8_4800_8025_be7f2b840103.jpeg",
    },
    {
      name: "Wanda Maximoff",
      title: "Scarlet Witch",
      description:
        "One of the most powerful Avengers, Wanda's reality-bending abilities were a game-changer. Steve saw her potential and mentored her, helping her grow into a true hero.",
      img: "https://i.redd.it/picking-an-mcu-wanda-maximoff-look-costume-for-each-v0-v5nge4ae8ble1.jpg?width=850&format=pjpg&auto=webp&s=bccfccbe80dbfc27368459acdcdd8aea9326b39d",
    },
    {
      name: "Vision",
      title: "The Vision",
      description:
        "An android of immense power and profound humanity. Vision's logic and strength were a great asset, and he proved his worthiness and loyalty to the Avengers' cause time and again.",
      img: "https://www.denofgeek.com/wp-content/uploads/2021/01/webstory-benttany-vision-02@2x.jpg",
    },
  ];

  return (
    <div className="pt-32 pb-16 bg-[#0a192f] min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black text-center text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          Brothers in Arms
        </h1>
        <p className="text-center text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
          A hero is defined not just by his strength, but by the company he
          keeps. These are the allies who stood with Captain America through it
          all.
        </p>

        {/* Tony Stark Special Section */}
        <div className="tony-stark-section grid md:grid-cols-5 gap-8 items-center mt-20 bg-slate-800/20 p-8 rounded-lg border border-red-500/50">
          <div className="md:col-span-2">
            <img
              src="https://i.redd.it/x8aaxbjh8r6a1.jpg"
              alt="Tony Stark"
              className="rounded-lg w-full h-auto object-cover shadow-lg shadow-red-500/30"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Robert_Downey_Jr_at_Comic_Con_2007.jpg/250px-Robert_Downey_Jr_at_Comic_Con_2007.jpg`;
              }}
            />
          </div>
          <div className="md:col-span-3">
            <h3 className="text-2xl font-bold text-red-400">A Man of Iron</h3>
            <h2 className="text-4xl font-extrabold text-white mt-1 mb-4">
              Tony Stark
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              Though the world saw a futurist clashing with a man from the past,
              their ideological differences were tempered by a deep respect that
              grew into an unbreakable bond. They were brothers, not by blood,
              but by choice. Tony's genius and Steve's heart were the twin
              pillars of the Avengers. In the end, Tony's sacrifice was not just
              for the universe, but a final, profound act of love for his best
              friend and the future they built together.
            </p>
          </div>
        </div>

        {/* Other Allies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 cursor-pointer">
          {mainAllies.map((ally, index) => (
            <div
              key={index}
              className="ally-card bg-gray-800/30 rounded-lg overflow-hidden border border-gray-700 text-center p-6 transition-transform duration-300 hover:-translate-y-2"
            >
              <img
                src={ally.img}
                alt={ally.name}
                className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-400"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://placehold.co/128x128/0a192f/ffffff?text=${
                    ally.name.split(" ")[0]
                  }`;
                }}
              />
              <h3 className="text-2xl font-bold text-white mt-4">
                {ally.name}
              </h3>
              <p className="font-semibold text-blue-300 mb-2">{ally.title}</p>
              <p className="text-gray-400 text-sm">{ally.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Allies;
