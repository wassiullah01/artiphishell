import React from "react";
import "../styles/teams.css";

const Teams = () => {
  const teamMembers = [
    {
      id: 1,
      initials: "JV",
      image: "/images/team/jay-vadayath.jpg", // Future image path
      name: "Jay Vadayath",
      title: "PhD Student - ASU",
      research: "Dynamic Analysis, Fuzzing"
    },
    {
      id: 2,
      initials: "WG",
      image: "/images/team/wil-gibbs.jpg", // Future image path
      name: "Wil Gibbs",
      title: "PhD Student - ASU",
      research: "Static Analysis, Root Cause"
    },
    {
      id: 3,
      initials: "FG",
      image: "/images/team/fabio-gritti.jpg", // Future image path
      name: "Fabio Gritti",
      title: "PhD Student - UCSB",
      research: "Dynamic Analysis, Patching"
    },
    {
      id: 4,
      initials: "LD",
      image: "/images/team/lukas-dresel.jpg", // Future image path
      name: "Lukas Dresel",
      title: "PhD Student - UCSB",
      research: "Dynamic Analysis, Fuzzing"
    },
    {
      id: 5,
      initials: "SU",
      image: "/images/team/saad-ullah.jpg", // Future image path
      name: "Saad Ullah",
      title: "PhD Student - BU",
      research: "Artificial Intelligence, LLMs"
    }
  ];

  return (
    <main className="teams-main">
      <section className="teams-section">
        <div className="teams-container">
          <div className="teams-header">
            <h1 className="teams-title">Meet Our Team</h1>
            <p className="teams-subtitle">
              World-class researchers pushing the boundaries of autonomous cybersecurity
            </p>
          </div>
          
          <div className="teams-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className="initials-circle">
                  {/* CURRENT: Display initials */}
                  {member.initials}
                  
                  {/* FUTURE: Uncomment below and comment above to use images */}
                  {/* <img 
                    src={member.image} 
                    alt={`${member.name} profile`}
                    className="team-member-image"
                    onError={(e) => {
                      // Fallback to initials if image fails to load
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span style={{display: 'none'}}>{member.initials}</span> */}
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-title">{member.title}</p>
                <p className="member-research">{member.research}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Teams;
