import React, { useMemo } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Teams from "./pages/Teams";
import Contact from "./pages/Contact";

function useInitialLoaderFlag() {
  return useMemo(() => {
    // detect hard reload vs SPA nav
    const nav = performance.getEntriesByType("navigation")[0];
    const isReload = nav && nav.type === "reload";
    const firstVisit = !sessionStorage.getItem("aps_loader_seen");

    // show on first visit OR real browser reload
    const show = firstVisit || isReload;
    if (firstVisit) sessionStorage.setItem("aps_loader_seen", "1");
    return show;
  }, []);
}

export default function App() {
  const showLoader = useInitialLoaderFlag();
  const location = useLocation(); // (kept to show this is SPA — no effect needed)

  return (
    <>
      {showLoader && <Loader />}
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/team" element={<Teams />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </>
  );
}
