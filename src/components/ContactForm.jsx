import React, { useState } from "react";
import mandalaLeft from "../assets/mandala-left.png"; // bottom-left mandala
import mandalaRight from "../assets/mandala-right.png"; // top-right mandala

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState({ success: null, error: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus({ success: false, error: "All fields are required." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ success: false, error: "Please enter a valid email address." });
      return;
    }

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ success: true, error: "" });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else throw new Error("Failed to submit form.");
    } catch (error) {
      setStatus({ success: false, error: error.message });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-transparent overflow-hidden"
    >
      {/* ---------- Mandala Backgrounds ---------- */}
      <img
        src={mandalaLeft}
        alt="Mandala Left"
        className="absolute bottom-0 left-0 w-[280px] md:w-[380px] opacity-40 rotate-[8deg] pointer-events-none"
      />
      <img
        src={mandalaRight}
        alt="Mandala Right"
        className="absolute top-0 right-0 w-[280px] md:w-[380px] opacity-40 rotate-[-8deg] pointer-events-none"
      />

      {/* ---------- Main Grid ---------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-start">
        
        {/* ---------- LEFT SIDE (Description Text) ---------- */}
        <div className="font-open-sans text-[#252729] space-y-5 md:pr-12 mt-40">
          <p className="text-[16px] leading-relaxed text-[#252729] max-w-[600px]">
            Whether you have an idea, a question, or simply want to explore how
            V can work together, you’re just a message away. <br />
            Let’s catch up over coffee or a call. <br />
              Great stories always begin with a good conversation.
           
          </p>

        </div>

        {/* ---------- RIGHT SIDE (Heading + Form) ---------- */}
        <div className="flex flex-col items-start space-y-6">
          {/* Headings */}
          <div>
            <h2 className="font-serif italic text-[36px] md:text-[40px] text-[#2e2a25]">
              Join the Story
            </h2>
            <p className="text-[18px] text-[#252729] font-normal">
              Ready to bring your vision to life? Let’s talk.
            </p>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/90 p-6 rounded-lg shadow-md space-y-4 w-full max-w-md border border-[#f3e6e2]"
          >
            <input
              type="text"
              name="name"
              placeholder="Your name*"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#e85a4f]"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email*"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#e85a4f]"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone*"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#e85a4f]"
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Your message*"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#e85a4f]"
            ></textarea>

            <button
              type="submit"
              className="bg-[#e85a4f] text-white font-semibold px-6 py-2 rounded-md hover:bg-[#c64940] transition w-full md:w-auto"
            >
              Submit
            </button>

            {status.success && (
              <p className="text-green-600 font-medium mt-2">
                Form submitted successfully ✅
              </p>
            )}
            {status.error && !status.success && (
              <p className="text-red-600 font-medium mt-2">{status.error}</p>
            )}
          </form>
          <div className="pt-6">
            <p className="text-[#e85a4f] text-[15px] font-medium">
              <a href="mailto:verntia@varnanfilms.co.in" className="hover:underline">
                verntia@varnanfilms.co.in
              </a>{" "}
              &nbsp; | &nbsp; +91 9871368456
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
