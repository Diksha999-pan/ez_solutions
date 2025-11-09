import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 mt-12 py-6">
      <div className="max-w-7xl mx-auto px-4 text-sm text-gray-400">
        © {new Date().getFullYear()} EZ Labs — Start Your Journey Here. All rights reserved.
      </div>
    </footer>
  );
}
