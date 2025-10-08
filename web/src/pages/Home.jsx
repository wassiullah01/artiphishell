import React from "react";
import Hero from "../components/Hero";
import Cards from "../components/Cards";
import "./Home.css";

export default function Home() {
  return (
    <main className="home-main">
      <Hero />
      <Cards />
      {/* other sections */}
    </main>
  );
}