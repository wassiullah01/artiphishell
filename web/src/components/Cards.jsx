import React from "react";
import { motion } from "framer-motion";
import "../styles/cards.css";
import automatedGif from "../assets/automated.gif";
import securityGif from "../assets/secure.mp4";

const Cards = () => {
  const cards = [
    {
      title: "Security Issue Ingestions",
      desc: "Stream every scanner's findings into a single, orderly queue. We automatically deduplicate repeats, merge related alerts, score by risk and impact, and push the most actionable issues to the top so teams can remediate faster.",
      gif: securityGif,
      isVideo: true
    },
    {
      title: "Root Cause & Threat Analysis",
      desc: "AI traces the true flaw, separates noise from signal, and explains exploitability with clear reasoning.",
      gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ285OXJtaWwyajc2em5jOHpvY3kxbnJzc2dsajA1Z2dvbjN3aG90MiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26tn33aiTi1jkl6H6/giphy.gif",
      isVideo: false
    },
    {
      title: "POC & Exploit Generation",
      desc: "Generate working PoCs to prove impact, reproduce issues, and prioritize what truly threatens users.",
      gif: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWFpOWd3dXNwZ3pwcHNzMjNkYWluaG5mbXYzMzhkMjFzM2Y0ZGpxMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/66M6ZwJkTLYikvhrqZ/giphy.gif",
      isVideo: false
    },
    {
      title: "Automated Patching",
      desc: "High‑quality, context‑aware fixes that shrink remediation from weeks to hours without breaking features.",
      gif: automatedGif,
      isVideo: false
    },
    {
      title: "Real-time Security Monitoring",
      desc: "Live alerts, anomaly detection, and dashboards that track risk across your stack in real time.",
      gif: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNW4zaGFic3Noa3EzamhkdmVoNGo2NzRpdXBqbTBoaGNudWswamdlNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qgQUggAC3Pfv687qPC/giphy.gif",
      isVideo: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.section
      className="cards-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Section Heading */}
      <motion.div className="cards-heading" variants={itemVariants}>
        <h2 className="cards-title">AI-Powered Cyber Reasoning</h2>
        <h3 className="cards-belowtitle">Turning Vulnerabilities into Verified Solutions</h3>
        {/* <div className="cards-divider"></div> */}
      </motion.div>

      {/* First Row - Wider first card, narrower second card */}
      <div className="cards-row row-first">
        <motion.div className="card card-wide" variants={itemVariants}>
          <div className="card-gif-container">
            {cards[0].isVideo ? (
              <video src={cards[0].gif} className="card-gif" autoPlay muted loop playsInline onError={(e) => { e.target.style.display = 'none'; }} />
            ) : (
              <img src={cards[0].gif} alt={cards[0].title} className="card-gif" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300/1a1a1a/4A90E2?text=Loading...'; }} />
            )}
            <div className="card-glow"></div>
          </div>
          <div className="card-content">
            <h3>{cards[0].title}</h3>
            <p>{cards[0].desc}</p>
          </div>
        </motion.div>

        <motion.div className="card card-narrow" variants={itemVariants}>
          <div className="card-gif-container">
            {cards[1].isVideo ? (
              <video src={cards[1].gif} className="card-gif" autoPlay muted loop playsInline onError={(e) => { e.target.style.display = 'none'; }} />
            ) : (
              <img src={cards[1].gif} alt={cards[1].title} className="card-gif" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300/1a1a1a/4A90E2?text=Loading...'; }} />
            )}
            <div className="card-glow"></div>
          </div>
          <div className="card-content">
            <h3>{cards[1].title}</h3>
            <p>{cards[1].desc}</p>
          </div>
        </motion.div>
      </div>

      {/* Second Row - Three equal cards */}
      <div className="cards-row row-second">
        {cards.slice(2).map((card, index) => (
          <motion.div className="card card-equal" key={index + 2} variants={itemVariants}>
            <div className="card-gif-container">
              {card.isVideo ? (
                <video src={card.gif} className="card-gif" autoPlay muted loop playsInline onError={(e) => { e.target.style.display = 'none'; }} />
              ) : (
                <img src={card.gif} alt={card.title} className="card-gif" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300/1a1a1a/4A90E2?text=Loading...'; }} />
              )}
              <div className="card-glow"></div>
            </div>
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Cards;
