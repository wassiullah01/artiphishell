import React from 'react';
import '../styles/cards.css';

const Cards = () => {
  const cardData = [
    {
      id: 1,
      title: 'Security Issue Ingestions',
      description: 'Your favorite SAST tools send the security issues to the Artiphishell platform. No more ticket assigned to John, who already has 100 warnings to issue due to yesterday!'
    },
    {
      id: 2,
      title: 'Root Cause & Threat Analysis',
      description: 'Advanced analysis to identify the reasons for such a warning, is this a real threat or a false positive?'
    },
    {
      id: 3,
      title: 'POC & Exploit Generation',
      description: 'Automatically generates proof-of-concept exploits to validate vulnerabilities and demonstrate real-world impact.'
    },
    {
      id: 4,
      title: 'Automated Patching',
      description: 'Instant patch generation reduces vulnerability windows from weeks to hours.'
    }
  ];

  return (
    <section className="cards-section">
      <div className="cards-container">
        {cardData.map((card) => (
          <div key={card.id} className="card">
            <div className="card-inner">
              <div className="card-front">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
              </div>
              <div className="card-back">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;
