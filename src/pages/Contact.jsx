import React from "react";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: "", message: "" });
  const [countdown, setCountdown] = React.useState(6);

  // Effect to animate the form on load
  React.useEffect(() => {
    if (window.gsap) {
      window.gsap.fromTo(
        ".contact-form-container",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      );
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to a server.
    // For this concept, we'll just simulate the submission.
    console.log("Message Sent:", formData);

    const onSubmissionComplete = () => {
      setIsSubmitted(true);

      // Start the countdown
      let seconds = 6;
      setCountdown(seconds);
      const intervalId = setInterval(() => {
        seconds--;
        setCountdown(seconds);
        if (seconds <= 0) {
          clearInterval(intervalId);
        }
      }, 1000);

      // Set a timer to refresh the form after 6 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", message: "" });
      }, 6000);
    };

    // Animate out the form and animate in the confirmation
    if (window.gsap) {
      const tl = window.gsap.timeline();
      tl.to(".contact-form", {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: "power2.in",
        onComplete: onSubmissionComplete,
      });

      // We need to ensure the confirmation message animation happens after the state is updated
      setTimeout(() => {
        if (document.querySelector(".confirmation-message")) {
          window.gsap.fromTo(
            ".confirmation-message",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
          );
        }
      }, 100);
    } else {
      onSubmissionComplete();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-32 pb-16 bg-[#0a192f] min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="contact-form-container max-w-2xl mx-auto text-center">
          {!isSubmitted ? (
            <div className="contact-form">
              <h1 className="text-5xl md:text-7xl font-black text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                Leave a Message
              </h1>
              <p className="text-lg text-gray-400 mt-4">
                His work is done, but his legacy is eternal. Your messages will
                be securely transmitted to a classified server. Though we cannot
                confirm his status, we ensure your words will reach their
                intended destination.
              </p>
              <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name (Optional)
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name (Optional)"
                    className="w-full bg-gray-800/50 border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message to the Captain..."
                    required
                    className="w-full bg-gray-800/50 border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold text-lg py-3 rounded-lg transition-all duration-300 ease-in-out shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
                >
                  Transmit Securely
                </button>
              </form>
            </div>
          ) : (
            <div
              className="confirmation-message"
              style={{ display: "block", opacity: 1 }}
            >
              <svg
                className="w-24 h-24 mx-auto text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="text-4xl font-bold text-white mt-6">
                Transmission Complete
              </h2>
              <p className="text-lg text-gray-300 mt-4">
                Thank you. Your message has been encrypted and sent. Be assured,
                it is in safe hands.
              </p>
              <p className="text-sm text-gray-500 mt-4">
                The form will reset in {countdown} seconds...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
