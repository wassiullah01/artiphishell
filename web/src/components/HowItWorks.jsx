import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "../styles/howItWorks.css";

// Import premium images for each step
import vulnerabilityScanningImg from "../assets/vulner_scan.png";
import aiFuzzingImg from "../assets/ai-fuzzing.jpg";
import deploymentImg from "../assets/deployment.jpg";
import cveReproductionImg from "../assets/cve-repoo.jpg";

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Individual refs for each step
  const stepRefs = useRef([]);
  
  // State to track screen size
  const [isDesktop, setIsDesktop] = useState(false);
  
  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const steps = [
    {
      id: 1,
      title: "Vulnerability Scanning",
      description: "Our advanced system continuously monitors your codebase, identifying potential security vulnerabilities in real-time. Using sophisticated scanning algorithms and machine learning models, we detect common security flaws, injection vulnerabilities, authentication bypasses, and configuration issues. Our comprehensive analysis covers both static and dynamic code patterns, ensuring no security gaps go unnoticed. The system provides detailed vulnerability reports with severity ratings, affected code locations, and remediation recommendations to help your development team address issues before they become critical security risks.",
      image: vulnerabilityScanningImg,
      fallbackImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=500&fit=crop&crop=center" // Network security scanning
    },
    {
      id: 2,
      title: "AI Fuzzing",
      description: "Our cutting-edge AI-powered fuzzing technology simulates sophisticated attack scenarios to uncover hidden vulnerabilities that traditional testing methods miss. The system employs advanced machine learning algorithms to generate intelligent test cases, adapt to application behavior, and identify edge cases that could lead to security breaches. By continuously evolving attack patterns and learning from previous test results, our AI fuzzing engine can discover complex vulnerabilities including race conditions, memory corruption issues, and logic flaws. This proactive approach ensures your applications are thoroughly tested against both known and emerging threat vectors.",
      image: aiFuzzingImg,
      fallbackImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=500&fit=crop&crop=center" // AI/ML technology
    },
    {
      id: 3,
      title: "Deployment",
      description: "Our streamlined deployment pipeline ensures secure code reaches production environments with confidence and efficiency. The system integrates seamlessly with your existing CI/CD workflows, providing automated security checks, dependency scanning, and compliance validation at every stage of the deployment process. Advanced containerization and infrastructure-as-code practices ensure consistent, reproducible deployments across all environments. Real-time monitoring and rollback capabilities provide immediate response to any security incidents, while comprehensive audit trails maintain full visibility into deployment activities for compliance and security governance requirements.",
      image: deploymentImg,
      fallbackImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=500&fit=crop&crop=center" // Data analytics/deployment
    },
    {
      id: 4,
      title: "CVE Reproduction",
      description: "Our specialized CVE reproduction system validates and tests your applications against known security vulnerabilities from the Common Vulnerabilities and Exposures database. The system automatically identifies relevant CVEs based on your technology stack, dependencies, and code patterns, then creates controlled reproduction environments to test your applications' resilience. By simulating real-world attack scenarios based on published vulnerability details, we can accurately assess your security posture and provide actionable remediation guidance. This proactive approach helps prevent exploitation of known vulnerabilities and ensures your systems remain protected against emerging threats in the cybersecurity landscape.",
      image: cveReproductionImg,
      fallbackImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=500&fit=crop&crop=center" // Security testing
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      x: -30
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  const textVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      x: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.4
      }
    }
  };

  // Individual step animation variants
  const stepVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const imageStepVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 60,
      rotateX: 15,
      filter: "blur(8px) brightness(0.7)"
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px) brightness(1)",
      transition: {
        duration: 1.0,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.4,
        scale: {
          type: "spring",
          stiffness: 120,
          damping: 20
        },
        rotateX: {
          duration: 0.9,
          ease: [0.25, 0.46, 0.45, 0.94]
        },
        filter: {
          duration: 0.8,
          ease: "easeOut"
        }
      }
    }
  };

  const textStepVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      x: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        delay: 0.1
      }
    }
  };

  const descriptionVariants = {
    hidden: { 
      opacity: 0, 
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  // Desktop-specific image variants for professional look
  const desktopImageVariants = {
    hidden: { 
      opacity: 0.3,
      filter: "blur(8px) brightness(0.4) saturate(0.6) contrast(0.7)"
    },
    visible: {
      opacity: 1,
      filter: "blur(0px) brightness(1) saturate(1) contrast(1)",
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.4,
        opacity: {
          duration: 0.8,
          ease: "easeOut"
        },
        filter: {
          duration: 1.0,
          ease: "easeOut"
        }
      }
    }
  };

  // Mobile image variants (simpler)
  const mobileImageVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      y: 30
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  return (
    <section className="hiw" ref={ref}>
      <div className="container">
        {/* Header Section */}
        <motion.div 
          className="hiw__header"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 
            className="hiw__title"
            variants={titleVariants}
          >
            How It Works
          </motion.h2>
          
          <motion.div 
            className="hiw__subtitle"
            variants={subtitleVariants}
          >
            A guide to Artiphishell's process
          </motion.div>
          
          <motion.p 
            className="hiw__description"
            variants={descriptionVariants}
          >
            We ingest scanner signals and SBOM data, reproduce issues in an isolated sandbox to prove exploitability, synthesize minimal patches, and push evidence-backed outcomes into your workflow
          </motion.p>
        </motion.div>

        {/* Timeline Section */}
        <div className="hiw__timeline">
          {steps.map((step, index) => {
            const stepRef = useRef(null);
            const stepInView = useInView(stepRef, { once: true, margin: "-150px" });
            
            return (
              <motion.div
                key={step.id}
                ref={stepRef}
                className="hiw__step"
                variants={stepVariants}
                initial="hidden"
                animate={stepInView ? "visible" : "hidden"}
              >
                {/* Step Circle - Only visible on mobile */}
                <div className="hiw__step-circle"></div>

                {/* Desktop Content Wrapper */}
                <div className="hiw__step-content">
                  <motion.h3 
                    className="hiw__step-title"
                    variants={textStepVariants}
                    initial="hidden"
                    animate={stepInView ? "visible" : "hidden"}
                  >
                    {step.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="hiw__step-description"
                    variants={textStepVariants}
                    initial="hidden"
                    animate={stepInView ? "visible" : "hidden"}
                  >
                    {step.description}
                  </motion.p>
                </div>

                {/* Step Image */}
                <motion.img
                  src={step.image}
                  alt={step.title}
                  className="hiw__step-image"
                  variants={isDesktop ? desktopImageVariants : mobileImageVariants}
                  initial="hidden"
                  animate={stepInView ? "visible" : "hidden"}
                  onError={(e) => {
                    e.target.src = step.fallbackImage;
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}