import React from "react";

const ArVrSection = () => (
  <section id="ar-vr" className="py-20">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
        Experience Our Impact
      </h2>
      <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>
      <p className="max-w-3xl mx-auto text-gray-600 mb-12">
        Step beyond the screen. Use our virtual and augmented reality
        experiences to see the real-world change you can be a part of.
      </p>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <h3 className="text-2xl font-semibold text-blue-800 mb-4">
            Virtual Field Visit
          </h3>
          <p className="text-gray-600 mb-6">
            Take an immersive 360° tour of our latest project site and see our
            work up close.
          </p>
          <a
            href="/public/project-title/app-files/index.html"
            target="_blank"
            className="btn-gradient text-gray-500 font-semibold px-6 py-3 rounded-full"
          >
            Launch Tour
          </a>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <h3 className="text-2xl font-semibold text-blue-800 mb-4">
            Visualize Your Donation (AR)
          </h3>
          <p className="text-gray-600 mb-6">
            Use your smartphone to see what your contribution can provide in
            augmented reality.
          </p>
          <a
            href="/public/Ar-experience/index.html"
            target="_blank"
            className="btn-gradient text-gray-500 font-semibold px-6 py-3 rounded-full"
          >
            Start AR Experience
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ArVrSection;
