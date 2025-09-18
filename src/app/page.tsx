"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">TechNova</h1>
          <nav className="space-x-6 hidden md:flex font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-28 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h2 className="text-6xl font-extrabold mb-6 leading-tight">
          Build Smarter, Scale Faster
        </h2>
        <p className="text-xl max-w-2xl mb-8">
          TechNova empowers startups and businesses with AI-driven tools,
          automation, and analytics to accelerate growth.
        </p>
        <div className="space-x-4">
          <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:scale-105 transition-transform shadow-lg">
            Get Started
          </button>
          <button className="px-8 py-3 bg-blue-800 text-white font-semibold rounded-full hover:scale-105 transition-transform shadow-lg">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold text-center mb-14">Our Features</h3>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "AI Automation",
              desc: "Save time and resources with advanced AI workflows tailored to your business.",
            },
            {
              title: "Scalable Cloud",
              desc: "Seamlessly grow with our secure and reliable cloud infrastructure.",
            },
            {
              title: "Analytics Dashboard",
              desc: "Monitor performance and gain insights with real-time analytics.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-2xl hover:-translate-y-2 transition-all"
            >
              <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-100 py-20">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-14">Pricing Plans</h3>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                plan: "Starter",
                price: "$9/mo",
                desc: "Perfect for individuals and small projects.",
              },
              {
                plan: "Pro",
                price: "$29/mo",
                desc: "Ideal for growing teams and startups.",
              },
              {
                plan: "Enterprise",
                price: "$99/mo",
                desc: "For large-scale businesses with advanced needs.",
              },
            ].map((pkg, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md p-10 text-center hover:shadow-2xl hover:-translate-y-2 transition-all"
              >
                <h4 className="text-2xl font-bold mb-2">{pkg.plan}</h4>
                <p className="text-4xl font-extrabold text-blue-600 mb-4">
                  {pkg.price}
                </p>
                <p className="text-gray-600 mb-8">{pkg.desc}</p>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 py-20 text-center">
        <h3 className="text-4xl font-bold mb-6">Get in Touch</h3>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Have questions or want to work with us? Our team is ready to help you
          achieve your goals.
        </p>
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full hover:scale-105 transition-transform shadow-lg">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-10 mt-10">
        <p>© 2025 TechNova. Built with Next.js & TailwindCSS.</p>
      </footer>
    </div>
  );
};

export default HomePage;
