import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import bgImage from "./assets/BG.png";
// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const root = ReactDOM.createRoot(document.getElementById("root"));
document.body.style.backgroundImage = `url(${bgImage})`;
document.body.style.backgroundRepeat = "no-repeat";
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";
document.body.style.backgroundAttachment = "fixed";
document.body.style.backgroundColor = "#fbf1eb";
root.render(
  <React.StrictMode>
    <div className="min-h-screen text-[#2d2d2d]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section id="home">
          <Hero />
        </section>
        
 <section id="contact" className="mt-12">
          <ContactForm />
        </section>

        <section id="services" className="mt-12">
          <Services />
        </section>

        <section id="portfolio" className="mt-12">
          <Portfolio />
        </section>

       
      </main>

      <Footer />
    </div>
  </React.StrictMode>
);
