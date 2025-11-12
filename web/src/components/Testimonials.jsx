import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/testimonials.css";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(2); // Start with middle card (index 2)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO of TechSecure",
      review: "Artiphishell has revolutionized our security testing approach. The automated vulnerability detection and fix generation has saved us countless hours while improving our security posture significantly. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dp: "https://i.pravatar.cc/150?img=47",
      links: {
        twitter: "https://twitter.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO of SecureCloud",
      review: "We've been using Artiphishell for six months and it's become an essential part of our development workflow. The AI-powered analysis is incredibly accurate and the patching suggestions are spot-on. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dp: "https://i.pravatar.cc/150?img=12",
      links: {
        twitter: "https://twitter.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Security Lead at DataGuard",
      review: "Artiphishell found critical vulnerabilities that our previous security audits missed. The detailed explanations and proof-of-concept generation make it easy for our team to understand and fix issues quickly. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dp: "https://i.pravatar.cc/150?img=5",
      links: {
        twitter: "https://twitter.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: 4,
      name: "David Kim",
      role: "Founder of CyberShield",
      review: "The speed and accuracy of Artiphishell is unmatched. What used to take our security team weeks now takes just hours. It's like having a team of expert security researchers available 24/7. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dp: "https://i.pravatar.cc/150?img=33",
      links: {
        twitter: "https://twitter.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: 5,
      name: "Jessica Martinez",
      role: "VP Engineering at SafeNet",
      review: "Artiphishell has transformed how we handle security assessments. The automated patching feature is a game-changer, and the real-time monitoring gives us complete visibility into our security posture. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dp: "https://i.pravatar.cc/150?img=68",
      links: {
        twitter: "https://twitter.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }
    }
  ];

  const getCardPosition = (index) => {
    const total = testimonials.length;
    // Normalize difference to range [0, total)
    const normalizedDiff = (index - activeIndex + total) % total;
    if (normalizedDiff === 0) return "center"; // active card
    if (normalizedDiff === 1) return "right"; // next card to the right
    if (normalizedDiff === total - 1) return "left"; // previous card to the left
    // Remaining cards are hidden to keep layout focused on three cards
    return "hidden";
  };

  const handleCardClick = (index) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  // Compute responsive target transforms for swapping animation
  const getTargetForPosition = (position) => {
    const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1440;

    if (position === "center") {
      return { x: 0, scale: 1, opacity: 1, filter: "blur(0px)" };
    }

    // Side cards
    let xTarget;
    if (viewportWidth <= 768) {
      // Match CSS: translateX(±90%) on mobile
      xTarget = position === "left" ? "-90%" : "90%";
    } else if (viewportWidth <= 1024) {
      xTarget = position === "left" ? -340 : 340;
    } else if (viewportWidth <= 1200) {
      xTarget = position === "left" ? -380 : 380;
    } else {
      xTarget = position === "left" ? -420 : 420;
    }

    return {
      x: xTarget,
      scale: 0.85,
      opacity: 0.45,
      filter: "blur(4px)"
    };
  };

  // We render all cards to avoid unmount/mount blink and just animate to targets

  return (
    <section className="testimonials-container">
      <div className="testimonials-heading">
        <h2 className="testimonials-title">
        Trusted by Security Leaders Automating 
        </h2>
        <h3 class="testimonials-belowtitle">Next Era of AppSec</h3>
        {/* <p className="testimonials-subtitle">
          Don't take it from us. See how real teams are using Artiphishell to test smarter and ship faster
        </p> */}
      </div>

      <div className="testimonials-carousel">
        <div className="carousel-wrapper">
          {testimonials.map((testimonial, index) => {
            const position = getCardPosition(index);
            const isActive = position === "center";

            return (
              <motion.div
                key={testimonial.id}
                className={`testimonial-card ${position} ${isActive ? "active" : ""}`}
                onClick={() => handleCardClick(index)}
                role={isActive ? undefined : "button"}
                tabIndex={isActive ? -1 : 0}
                aria-pressed={isActive}
                onKeyDown={(e) => {
                  if (!isActive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    handleCardClick(index);
                  }
                }}
                initial={getTargetForPosition(position)}
                animate={getTargetForPosition(position)}
                transition={{
                  x: { type: "spring", stiffness: 200, damping: 18, mass: 0.9 },
                  scale: { type: "spring", stiffness: 200, damping: 18, mass: 0.9 },
                  opacity: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                  filter: { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                }}
              >
                  <div className="card-header">
                    <div className="user-info">
                      <div className="user-dp-wrapper">
                        <div 
                          className="user-dp"
                          style={{ backgroundImage: `url(${testimonial.dp})` }}
                        ></div>
                      </div>
                      <div className="user-name-container">
                        <span className="user-name">{testimonial.name}</span>
                        <span className="user-role">{testimonial.role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-content">
                    <p className="testimonial-review">{testimonial.review}</p>
                  </div>

                  <div className="card-footer">
                    <div className="social-icons">
                      <a
                        href={testimonial.links.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon twitter-icon"
                        aria-label="Twitter"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                      <a
                        href={testimonial.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon github-icon"
                        aria-label="GitHub"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                      <a
                        href={testimonial.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon linkedin-icon"
                        aria-label="LinkedIn"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
