"use client";

import { useEffect, useState } from "react";

import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Landing({
  onGetStarted,
}: {
  onGetStarted: () => void;
}) {
  return (
    <div className="bg-white">
      <Navbar onGetStarted={onGetStarted} />
      <Hero onGetStarted={onGetStarted} />
      <About />
      <Solutions />
      <Features />
      <CaseStudies />
      <Footer />
    </div>
  );
}

function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "nav-scrolled py-3" : "bg-transparent py-5 text-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-brand-500 text-white p-1.5 rounded-lg">
            <Icon name="leaf" className="w-5 h-5" />
          </div>
          <span
            className={`font-bold text-xl tracking-tight logo-text ${scrolled ? "" : "text-white"}`}
          >
            Mandi Mitra
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          {["Platform", "Sectors", "Resources", "Journal"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`nav-link hover:opacity-70 transition-opacity ${scrolled ? "" : "text-white/90"}`}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            className={`text-sm font-medium hover:opacity-70 ${scrolled ? "text-gray-900" : "text-white"}`}
          >
            Request Access
          </button>
          <button
            onClick={onGetStarted}
            className="btn-primary bg-white text-gray-900 px-5 py-2.5 rounded-full font-medium text-sm hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
          >
            Get Started
            <Icon name="arrowRight" className="w-4 h-4" />
          </button>
        </div>

        <button
          aria-label="Toggle navigation menu"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Icon
            name={mobileMenuOpen ? "x" : "menu"}
            className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`}
          />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white text-gray-900 shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden">
          {["Platform", "Sectors", "Resources", "Journal"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-medium p-2 hover:bg-gray-50 rounded-lg"
            >
              {link}
            </a>
          ))}
          <hr className="my-2" />
          <button
            onClick={onGetStarted}
            className="bg-brand-900 text-white px-5 py-3 rounded-xl font-medium flex justify-center items-center gap-2"
          >
            Get Started <Icon name="arrowRight" className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2939&auto=format&fit=crop"
          alt="Lush green rice field terraces"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Annual report format in Q4 2025 has been announced
            <a
              href="#"
              className="ml-2 underline decoration-white/50 hover:decoration-white"
            >
              See Report &rarr;
            </a>
          </div>
        </Reveal>

        <Reveal delay="delay-100">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            Engineering the Next Era of Sustainable Food Systems.
          </h1>
        </Reveal>

        <Reveal delay="delay-200">
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light">
            Optimize every acre through granular soil telemetry and AI-driven
            predictive insights. Scale your operations with a fully integrated,
            end-to-end smart farming ecosystem.
          </p>
        </Reveal>

        <Reveal delay="delay-300">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-xl"
            >
              Get Started
              <span className="bg-gray-900 text-white rounded-full p-1">
                <Icon name="arrowRight" className="w-4 h-4" />
              </span>
            </button>
            <button className="text-white font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-colors">
              View Case Studies
            </button>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-0 w-full z-10">
        <Reveal delay="delay-300">
          <p className="text-center text-white/60 text-sm font-medium mb-6 uppercase tracking-wider">
            Join trusted organizations collaborating with us
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale contrast-200">
            <span className="text-white font-bold text-xl font-serif">Cargill</span>
            <span className="text-white font-bold text-xl lowercase tracking-tighter">
              syngenta
            </span>
            <span className="text-white font-bold text-xl flex items-center gap-1">
              <Icon name="leaf" className="w-5 h-5" /> cansaas
            </span>
            <span className="text-white font-bold text-xl">Nestlé</span>
            <span className="text-white font-semibold text-xl border-l-4 border-brand-500 pl-2">
              Microsoft
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-24 md:py-32 bg-white px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-600 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-500"></span>
            About Us
          </div>
        </Reveal>
        <Reveal delay="delay-100">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-[1.2] tracking-tight">
            We design, deploy, operate and scale end-to-end precision farming
            systems. We work across every step — from soil mapping and sensor
            integration to the delivery of{" "}
            <span className="text-gradient font-semibold">real-time analytics</span>,{" "}
            <span className="text-gradient font-semibold">optimized yields</span>{" "}
            and{" "}
            <span className="text-gradient font-semibold">
              climate-resilient harvests
            </span>
            .
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="py-24 bg-gray-50 px-6 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Our Solution
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay="delay-100">
            <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6 tracking-tight">
              Intelligent Automation & Data
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-16 max-w-3xl">
              We bridge the gap between traditional agronomy and digital
              precision, offering innovative tools that empower you to optimize
              every acre with confidence. Our solutions help you monitor crop
              health, manage resources efficiently, and secure a successful
              harvest season after season.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "40%", label: "Reduced Water Waste" },
              { value: "22%", label: "Increased Harvest Yield" },
              { value: "30%", label: "Lower Input Costs" },
              { value: "95%", label: "Forecast Reliability" },
            ].map((stat, i) => (
              <Reveal key={i} delay={`delay-${(i % 3) * 100}`}>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-600 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Our Feature
            </div>
          </Reveal>
          <Reveal delay="delay-100">
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 tracking-tight">
              Precision Farming &
              <br />
              Data Intelligence
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal delay="delay-100">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 h-full flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                Soil Analysis
              </h4>
              <p className="text-gray-500 text-sm mb-8">
                Monitor soil moisture levels and nutrient density in real-time
                with granular IoT sensors.
              </p>

              <div className="mt-auto bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    <Icon name="barChart" className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-sm">
                    Soil Health Metrics
                  </span>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Nitrogen Level</span>
                      <span className="font-semibold">72%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-purple-500 h-1.5 rounded-full"
                        style={{ width: "72%" }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Phosphorus</span>
                      <span className="font-semibold">45%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full"
                        style={{ width: "45%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay="delay-200">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 h-full flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                Resource Control
              </h4>
              <p className="text-gray-500 text-sm mb-8">
                Automated irrigation and nutrient delivery that adjusts
                dynamically based on local weather patterns.
              </p>

              <div className="mt-auto bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-brand-600">
                    <Icon name="leaf" className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-sm">
                    Resource Efficiency
                  </span>
                </div>

                <div className="relative w-32 h-16 mx-auto overflow-hidden mb-2">
                  <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-[12px] border-gray-100 border-t-brand-500 border-r-brand-500 transform -rotate-45"></div>
                  <div className="absolute bottom-0 w-full text-center">
                    <span className="text-2xl font-bold text-gray-900">78</span>
                    <span className="text-xs text-gray-400 block -mt-1">
                      Optimal
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 mt-4">
                  System is running efficiently. No action needed.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay="delay-300">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 h-full flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                Supply Chain
              </h4>
              <p className="text-gray-500 text-sm mb-8">
                Ensure full traceability from seed to market, meeting the
                demands of global trade.
              </p>

              <div className="mt-auto bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <Icon name="home" className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-sm">Supply Chain</span>
                  </div>
                  <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-1 rounded-md">
                    +8.3%
                  </span>
                </div>

                <div className="space-y-3 mt-4">
                  <div className="w-full h-2 rounded-full bg-brand-500"></div>
                  <div className="w-3/4 h-2 rounded-full bg-blue-500"></div>
                  <div className="w-1/2 h-2 rounded-full bg-purple-500"></div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section className="py-24 bg-white px-6 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-600 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Case Studies
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight leading-tight">
              Proven Impact Through Data Driven Agriculture.
            </h2>
            <p className="mt-4 text-gray-500">
              We bridge the gap between traditional agronomy and digital
              precision, providing the tools you need to optimize every acre.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-12">
          <Reveal delay="delay-100">
            <div className="group flex flex-col md:flex-row gap-8 items-center cursor-pointer">
              <div className="w-full md:w-1/2 overflow-hidden rounded-3xl h-64 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1000&auto=format&fit=crop"
                  alt="Tractor in field"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Nordic Grain Labs
                </h3>
                <p className="text-gray-500 mb-6 line-clamp-3">
                  Optimized harvest efficiency by 18% using AI-driven yield
                  forecasting and automated storage humidity control algorithms.
                </p>
                <button className="text-sm font-medium text-brand-600 hover:text-brand-800 flex items-center gap-1">
                  Read Full Study <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay="delay-200">
            <div className="group flex flex-col md:flex-row-reverse gap-8 items-center cursor-pointer">
              <div className="w-full md:w-1/2 overflow-hidden rounded-3xl h-64 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=1000&auto=format&fit=crop"
                  alt="Drone over field"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Sunpeak Vineyards
                </h3>
                <p className="text-gray-500 mb-6 line-clamp-3">
                  Implemented real-time soil monitoring to transition toward 100%
                  organic and carbon-neutral operations while maintaining yield.
                </p>
                <button className="text-sm font-medium text-brand-600 hover:text-brand-800 flex items-center gap-1">
                  Read Full Study <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-white/10 text-white p-1.5 rounded-lg">
            <Icon name="leaf" className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">Mandi Mitra</span>
        </div>
        <div className="flex gap-6 text-sm text-white/60">
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
        <div className="text-sm text-white/40">
          &copy; 2026 Mandi Mitra. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
