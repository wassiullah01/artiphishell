import React from "react";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Cards from "../components/Cards";
import Trusted from "../components/Trusted";
import Testimonials from "../components/Testimonials";
import "../styles/home.css";

export default function Home() {
  return (
    <main className="home-main">
      <Hero />
      <Trusted />
      <HowItWorks />
      <Cards />
      <Testimonials />
      {/* other sections */}
    </main>
  );
}