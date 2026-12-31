import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About";
import School from "./components/School";
import Works from "./components/Works";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const keAtas = () => window.scrollTo({ top: 0, behavior: "smooth" });

function Portfolio() {
  // Jangan beri class page-enter di sini: transform merusak menu fixed
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <Navbar onHome={keAtas} />
      </header>

      <main>
        <Home />
        <div id="about">
          <About />
          <div className="grid gap-12 bg-gradient-to-b from-accent/20 via-bg to-accent/20 px-5 pb-24 pt-16 sm:px-10 lg:grid-cols-2">
            <School />
            <Experience />
          </div>
        </div>
        <Works />
        <Contact />
      </main>

      <Footer onHome={keAtas} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;