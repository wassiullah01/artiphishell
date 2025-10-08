import React from "react";
import "../styles/teams.css";

const Teams = () => {
  const teamMembers = [
    {
      id: 1,
      initials: "JV",
      name: "Jay Vadayath",
      title: "PhD Student - ASU",
      research: "Dynamic Analysis, Fuzzing"
    },
    {
      id: 2,
      initials: "WG",
      name: "Wil Gibbs",
      title: "PhD Student - ASU",
      research: "Static Analysis, Root Cause"
    },
    {
      id: 3,
      initials: "FG",
      name: "Fabio Gritti",
      title: "PhD Student - UCSB",
      research: "Dynamic Analysis, Patching"
    },
    {
      id: 4,
      initials: "LD",
      name: "Lukas Dresel",
      title: "PhD Student - UCSB",
      research: "Dynamic Analysis, Fuzzing"
    },
    {
      id: 5,
      initials: "SU",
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
                  {member.initials}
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
