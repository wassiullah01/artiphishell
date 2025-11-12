import React from "react";
import "../styles/trusted.css";

export default function Trusted() {
  const companies = [
    { name: "OpenAI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/OpenAI_logo_2025_%28wordmark%29.svg/330px-OpenAI_logo_2025_%28wordmark%29.svg.png" },
    { name: "Anthropic", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Anthropic_logo.svg/330px-Anthropic_logo.svg.png" },
    { name: "NVIDIA", logo: "https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg" },
    { name: "Hugging Face", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Glean_blue.png/250px-Glean_blue.png" },
    { name: "Locai", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Cohere_logo.svg/290px-Cohere_logo.svg.png" },
    { name: "Midjourney", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Upstage_Logo_Purple.svg/330px-Upstage_Logo_Purple.svg.png" },
    { name: "Cohere", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/DeepSeek_logo.svg/330px-DeepSeek_logo.svg.png" },
    { name: "Runway", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Cerence_logo_h_color.png/250px-Cerence_logo_h_color.png" },
    { name: "Character.AI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Scale_AI.svg/250px-Scale_AI.svg.png" },
    { name: "Perplexity", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Perplexity_AI_logo.svg/330px-Perplexity_AI_logo.svg.png" },
    { name: "DeepMind", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/DeepMind_new_logo.svg/330px-DeepMind_new_logo.svg.png" },
    { name: "HEYGEN", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/HeyGen_Logo.svg/280px-HeyGen_Logo.svg.png" },
    { name: "Palo Alto Networks", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/XAI-Logo.svg/120px-XAI-Logo.svg.png" },
    { name: "Fortinet", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Cognition_AI.png/330px-Cognition_AI.png" },
    { name: "Check Point", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Owkin_logo_2023.png/250px-Owkin_logo_2023.png" }
  ];

  // Create multiple copies for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <section className="trusted">
      <div className="trusted__container">
        <h2 className="trusted__title">
          Trusted by Leading AI & Cybersecurity Organizations
        </h2>
        
        <div className="trusted__carousel">
          <div className="trusted__track">
            {duplicatedCompanies.map((company, index) => (
              <div key={`${company.name}-${index}`} className="trusted__logo">
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="trusted__logo-img"
                  onError={(e) => {
                    // Fallback to text if image fails to load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className="trusted__logo-text" style={{ display: 'none' }}>
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
