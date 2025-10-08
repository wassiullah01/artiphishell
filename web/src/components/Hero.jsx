import React, { useEffect, useRef } from "react";
import "../styles/hero.css";

export default function Hero() {
  // refs so we don't cause re-renders while the DOM animation runs
  const currentIndexRef = useRef(0);
  const falsePosRef = useRef(0);
  const truePosRef = useRef(0);
  const processingRef = useRef(false);
  const timersRef = useRef([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    const warningData = [
      { icon: "⚠️", text: "Integer Overflow Detected", severity: "high", isTrue: true },
      { icon: "🔍", text: "TOCTOU Race Condition", severity: "medium", isTrue: false },
      { icon: "💥", text: "Buffer Overflow Found", severity: "high", isTrue: true },
      { icon: "🧠", text: "Heap Overflow Warning", severity: "low", isTrue: false },
      { icon: "⚡", text: "Race Condition Alert", severity: "high", isTrue: true },
      { icon: "🔒", text: "SQL Injection Risk", severity: "high", isTrue: true },
      { icon: "🌐", text: "XSS Vulnerability", severity: "medium", isTrue: true },
      { icon: "🛡️", text: "CSRF Attack Vector", severity: "low", isTrue: false },
      { icon: "💾", text: "Memory Leak Detected", severity: "medium", isTrue: false },
      { icon: "🎯", text: "Null Pointer Dereference", severity: "high", isTrue: true },
      { icon: "🔥", text: "Use After Free", severity: "high", isTrue: true },
      { icon: "⚠️", text: "Double Free Error", severity: "medium", isTrue: true },
      { icon: "📝", text: "Format String Bug", severity: "low", isTrue: false },
      { icon: "📁", text: "Path Traversal Risk", severity: "medium", isTrue: true },
      { icon: "📊", text: "Stack Overflow", severity: "high", isTrue: true },
      { icon: "🔗", text: "Dangling Pointer", severity: "medium", isTrue: false }
    ];

    const $ = (sel) => document.querySelector(sel);
    const aiBrain = $("#aiBrain");
    const crosshair = $("#crosshair");
    const cardStack = $("#cardStack");
    const leftIndicator = $("#leftIndicator");
    const rightIndicator = $("#rightIndicator");
    const fpEl = $("#fpCount");
    const tpEl = $("#tpCount");

    if (!aiBrain || !crosshair || !cardStack || !leftIndicator || !rightIndicator || !fpEl || !tpEl) {
      // DOM not present (safety in case component unmounts fast)
      return;
    }

    const createWarningCard = (data) => {
      const card = document.createElement("div");
      card.className = "warning-card";
      card.innerHTML = `
        <div class="severity-badge ${data.severity}">${data.severity}</div>
        <div class="warning-icon">${data.icon}</div>
        <div class="warning-text">${data.text}</div>
      `;
      return card;
    };

    const updateCounters = () => {
      fpEl.textContent = String(falsePosRef.current);
      tpEl.textContent = String(truePosRef.current);
    };

    const showSwipeIndicator = (direction) => {
      const el = direction === "left" ? leftIndicator : rightIndicator;
      el.classList.add("show");
      const t = setTimeout(() => el.classList.remove("show"), 500);
      timersRef.current.push(t);
    };

    const reorderCards = () => {
      const cards = cardStack.querySelectorAll(".warning-card");
      cards.forEach((card, index) => {
        card.style.zIndex = String(5 - index);
        card.style.transition = "all 0.2s ease";
        if (index === 0) {
          card.style.transform = "scale(1) translateY(0) translateX(0)";
          card.style.opacity = "1";
        } else if (index === 1) {
          card.style.transform = "scale(0.95) translateY(-15px) translateX(0)";
          card.style.opacity = "0.9";
        } else if (index === 2) {
          card.style.transform = "scale(0.9) translateY(-30px) translateX(0)";
          card.style.opacity = "0.7";
        } else if (index === 3) {
          card.style.transform = "scale(0.85) translateY(-45px) translateX(0)";
          card.style.opacity = "0.5";
        }
      });
    };

    const addNewCard = () => {
      const cards = cardStack.querySelectorAll(".warning-card");
      if (cards.length < 4) {
        const newData = warningData[(currentIndexRef.current + cards.length) % warningData.length];
        const newCard = createWarningCard(newData);
        newCard.style.zIndex = String(5 - cards.length);
        newCard.style.opacity = "0";
        newCard.style.transform = "scale(0.8) translateY(300px) translateX(0)";
        cardStack.appendChild(newCard);
        const t = setTimeout(() => newCard.classList.add("arriving"), 25);
        timersRef.current.push(t);
      }
    };

    const processCard = () => {
      if (processingRef.current) return;

      const cards = cardStack.querySelectorAll(".warning-card");
      if (cards.length === 0) return;

      processingRef.current = true;
      const topCard = cards[0];
      const data = warningData[currentIndexRef.current % warningData.length];

      aiBrain.classList.add("swiping");
      const t1 = setTimeout(() => crosshair.classList.add("active"), 50);
      timersRef.current.push(t1);

      const t2 = setTimeout(() => {
        if (data.isTrue) {
          truePosRef.current += 1;
          topCard.classList.add("swiping-right");
          showSwipeIndicator("right");
        } else {
          falsePosRef.current += 1;
          topCard.classList.add("swiping-left");
          showSwipeIndicator("left");
        }
        updateCounters();

        const t3 = setTimeout(() => {
          if (topCard.parentNode) topCard.remove();
          reorderCards();
        }, 500);
        timersRef.current.push(t3);
      }, 200);
      timersRef.current.push(t2);

      const t4 = setTimeout(() => {
        aiBrain.classList.remove("swiping");
        crosshair.classList.remove("active");
        processingRef.current = false;
      }, 450);
      timersRef.current.push(t4);

      currentIndexRef.current += 1;
    };

    const initializeCards = () => {
      for (let i = 0; i < 4; i++) {
        const t = setTimeout(() => addNewCard(), i * 100);
        timersRef.current.push(t);
      }
    };

    const startTinderAnimation = () => {
      intervalRef.current = setInterval(() => {
        processCard();
        const t = setTimeout(addNewCard, 550);
        timersRef.current.push(t);
      }, 1200);
    };

    // init on mount (no CSS changes needed, you already have them)
    const tInit = setTimeout(() => {
      initializeCards();
      const tStart = setTimeout(startTinderAnimation, 1000);
      timersRef.current.push(tStart);
    }, 500);
    timersRef.current.push(tInit);

    // Header nav background adjust on scroll - REMOVED to prevent conflicts

    // cleanup on unmount
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="hero">
      {/* Background pieces you already style in hero.css */}
      <div className="hero-bg">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="grid-overlay" aria-hidden="true"></div>
      </div>

      {/* Left copy */}
      <div className="hero-home-left">
        <h1 className="hero-heading">
          Autonomous <br />
          <span className="accent">Triaging</span> & Cyber Defense
        </h1>
        <p className="lede">
          AI-powered platform for real-time vulnerability management and threat elimination. Debloat your
          security warning backlogs so your security engineers can focus on the fun stuff
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary btn-lg" href="#demo">Get a demo</a>
        </div>
      </div>

      {/* Right visual – EXACT class names / IDs preserved */}
      <div className="hero-home-right">
        <div className="hero-visual">
          <div className="triage-container">
            <div className="ai-brain" id="aiBrain">
              <div className="robot-emoji">🤖</div>
            </div>

            {/* Card stack (cards injected by JS) */}
            <div className="card-stack" id="cardStack"></div>

            {/* Crosshair effect */}
            <div className="crosshair" id="crosshair"></div>

            {/* Swipe indicators */}
            <div className="swipe-indicator left" id="leftIndicator">✗</div>
            <div className="swipe-indicator right" id="rightIndicator">✓</div>

            {/* Results counters */}
            <div className="results-area">
              <div className="result-counter false-positives">
                <span>✗</span>
                <span>False Positives: <span id="fpCount">0</span></span>
              </div>
              <div className="result-counter true-positives">
                <span>✓</span>
                <span>True Positives: <span id="tpCount">0</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
