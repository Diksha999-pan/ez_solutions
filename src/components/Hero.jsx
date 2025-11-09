import React from "react";
import heroMandala from "../assets/Hero_Mandala.svg"; // your mandala image
import vfilmsLogo from "../assets/image.png";
export default function Hero() {
  return (
    <section
      id="home"
      className="hero flex flex-col md:flex-row items-center justify-between gap-10 py-20 md:py-28 px-6 md:px-12"
    >
      {/* ---------- Left Side (Mandala + V Films logo) ---------- */}
      <div className="flex flex-col items-center md:items-start w-full md:w-1/2 text-center md:text-left relative">
        <div className="relative w-[280px] md:w-[360px] h-[280px] md:h-[360px] mx-auto flex items-center justify-center">
          {/* Mandala background only behind logo */}
          <div
            className="absolute inset-0 bg-no-repeat bg-center bg-contain opacity-70"
            style={{ backgroundImage: `url(${heroMandala})` }}
          ></div>

          <img
            src={vfilmsLogo}
            alt="V Films Logo"
            className="relative w-[140px] md:w-[200px] object-contain z-10"
          />
        </div>
      </div>

      {/* ---------- Right Side (Text content) ---------- */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
        <h1 className="font-island text-[#0F3255] text-4xl sm:text-6xl md:text-[80px] lg:text-[100px] leading-tight text-center">
          Varnan is where stories find <br className="hidden md:block" /> their
          voice and form
        </h1>
        <div className="flex flex-col items-center justify-center mt-6 space-y-6">
       
          <p className="font-open-sans text-[#e24d28] text-[38px] sm:text-[40px] md:text-[42px] leading-[1] text-center tracking-normal">
            Films <span className="mx-2">.</span> Brands{" "}
            <span className="mx-2">.</span> Art
          </p>

       
          <p className="font-inter text-[#252729] text-[18px] leading-[1.3] tracking-[0px] text-center md:text-left max-w-[500px] mx-auto md:mx-0">
            Since 2009, V’ve been telling stories - stories of people, their
            journeys, and the places that shape them.
            <br />
            Some begin in polished boardrooms, others in humble <br />
            village squares. But every story starts the same way - by <br />
            listening with intention. V believes it takes trust, patience,
            <br /> and an eye for the unseen to capture what truly matters.
            <br />V doesn’t just tell stories — V honors them.
          </p>
        </div>
      </div>
    </section>
  );
}
