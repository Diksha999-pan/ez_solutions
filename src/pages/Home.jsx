import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
 <section id="home">
  <Hero />
</section>

<section id="services" className="mt-12">
  <Services />
</section>

<section id="ourstory" className="mt-12">
  <OurStory />
</section>

<section id="theirstories" className="mt-12">
  <TheirStories />
</section>

<section id="varnan" className="mt-12">
  <Varnan />
</section>

    </main>
  );
}
