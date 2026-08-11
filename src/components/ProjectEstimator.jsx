"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, ArrowRight, RefreshCw, Sparkles } from "lucide-react";

const ProjectEstimator = () => {
  const [selectedService, setSelectedService] = useState("web");
  const [selectedPlatform, setSelectedPlatform] = useState("fullstack");
  const [selectedFeatures, setSelectedFeatures] = useState(["auth", "ui"]);
  const [selectedTimeline, setSelectedTimeline] = useState("standard");

  const services = [
    { id: "web", name: "Web Application", baseCost: 5000, estWeeks: 4 },
    { id: "mobile", name: "Mobile App (iOS/Android)", baseCost: 7000, estWeeks: 6 },
    { id: "ai", name: "AI Agent & ML Integration", baseCost: 8000, estWeeks: 5 },
    { id: "cloud", name: "Cloud DevOps Migration", baseCost: 6000, estWeeks: 4 },
  ];

  const platforms = [
    { id: "frontend", name: "Frontend Only (React/Next.js)", multiplier: 1.0 },
    { id: "fullstack", name: "Full Stack (Frontend + Backend)", multiplier: 1.5 },
    { id: "enterprise", name: "Enterprise Multi-Tenant", multiplier: 2.2 },
  ];

  const featureOptions = [
    { id: "auth", name: "User Auth & Passkeys", cost: 800 },
    { id: "ui", name: "Custom Responsive Design System", cost: 1200 },
    { id: "payment", name: "Stripe / Payment Gateway", cost: 1000 },
    { id: "ai_bot", name: "AI Conversational Agent", cost: 2500 },
    { id: "analytics", name: "Real-time Telemetry Dashboard", cost: 1500 },
    { id: "multilingual", name: "Multi-language & i18n", cost: 700 },
  ];

  const timelines = [
    { id: "relaxed", name: "Standard Sprint (Flexible)", multiplier: 1.0 },
    { id: "standard", name: "Accelerated (4-8 Weeks)", multiplier: 1.15 },
    { id: "rush", name: "Dedicated Swarm (Express 2-4 Weeks)", multiplier: 1.35 },
  ];

  const toggleFeature = (id) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  // Calculate estimated total
  const currentServiceObj = services.find(s => s.id === selectedService) || services[0];
  const currentPlatformObj = platforms.find(p => p.id === selectedPlatform) || platforms[0];
  const currentTimelineObj = timelines.find(t => t.id === selectedTimeline) || timelines[0];

  const featuresTotalCost = selectedFeatures.reduce((acc, featId) => {
    const feat = featureOptions.find(f => f.id === featId);
    return acc + (feat ? feat.cost : 0);
  }, 0);

  const estimatedCost = Math.round(
    (currentServiceObj.baseCost * currentPlatformObj.multiplier + featuresTotalCost) * currentTimelineObj.multiplier
  );

  const estimatedWeeks = Math.max(
    2,
    Math.round(currentServiceObj.estWeeks * (currentTimelineObj.id === "rush" ? 0.6 : currentTimelineObj.id === "relaxed" ? 1.2 : 1.0))
  );

  return (
    <section className="py-20 lg:py-28 bg-gray-950 border-t border-gray-900">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Calculator className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Interactive Scope Calculator
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Estimate Your Project Scope with <span className="text-gradient">QuisitiveTech</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Select your requirements to get an instant scope estimate and timeline forecast.
          </p>
        </div>

        {/* Wizard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Options Column (7 cols) */}
          <div className="lg:col-span-7 bg-gray-900/60 border border-gray-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl space-y-8">
            {/* Step 1: Service Type */}
            <div>
              <label className="text-white font-bold text-base mb-3 block flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-xs">1</span>
                <span>Select Project Type</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedService(s.id)}
                    className={`p-4 rounded-xl text-left border transition-all text-xs sm:text-sm font-semibold flex justify-between items-center ${
                      selectedService === s.id
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-500 text-white shadow-lg shadow-cyan-500/10"
                        : "bg-gray-950/80 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                    }`}
                  >
                    <span>{s.name}</span>
                    {selectedService === s.id && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Architecture Scope */}
            <div>
              <label className="text-white font-bold text-base mb-3 block flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-xs">2</span>
                <span>Architecture Scope</span>
              </label>
              <div className="space-y-2">
                {platforms.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlatform(p.id)}
                    className={`w-full p-3.5 rounded-xl text-left border transition-all text-xs sm:text-sm font-semibold flex justify-between items-center ${
                      selectedPlatform === p.id
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-500 text-white"
                        : "bg-gray-950/80 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                    }`}
                  >
                    <span>{p.name}</span>
                    {selectedPlatform === p.id && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Key Features */}
            <div>
              <label className="text-white font-bold text-base mb-3 block flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-xs">3</span>
                <span>Key Features Needed (Select Multiple)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((f) => {
                  const isChecked = selectedFeatures.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeature(f.id)}
                      className={`p-3 rounded-xl text-left border transition-all text-xs font-semibold flex items-center justify-between ${
                        isChecked
                          ? "bg-cyan-500/10 border-cyan-500/60 text-cyan-300"
                          : "bg-gray-950/60 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                      }`}
                    >
                      <span className="truncate pr-2">{f.name}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? "bg-cyan-500 border-cyan-400" : "border-gray-700"}`}>
                        {isChecked && <CheckCircle2 className="w-3 h-3 text-gray-950" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Target Delivery Timeline */}
            <div>
              <label className="text-white font-bold text-base mb-3 block flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-xs">4</span>
                <span>Target Delivery Speed</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {timelines.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTimeline(t.id)}
                    className={`p-3 rounded-xl text-center border transition-all text-xs font-semibold ${
                      selectedTimeline === t.id
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-500 text-white"
                        : "bg-gray-950/80 border-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Estimate Result Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6 sticky top-28">
            <div className="flex justify-between items-center pb-4 border-b border-gray-800">
              <span className="text-white font-extrabold text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Estimated Summary</span>
              </span>
              <span className="text-xs px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold rounded-full">
                Instant Quote
              </span>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-950/90 border border-gray-800 rounded-xl p-5 text-center">
                <div className="text-xs text-gray-400 mb-1">Estimated Budget Range</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-gradient mb-1">
                  ${estimatedCost.toLocaleString()} — ${(estimatedCost * 1.25).toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">Based on standard QuisitiveTech engineering sprint rates</div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-gray-950/60 border border-gray-800 p-3.5 rounded-xl">
                  <div className="text-xs text-gray-400">Target Duration</div>
                  <div className="text-lg font-bold text-white mt-1">{estimatedWeeks} Weeks</div>
                </div>

                <div className="bg-gray-950/60 border border-gray-800 p-3.5 rounded-xl">
                  <div className="text-xs text-gray-400">Features Selected</div>
                  <div className="text-lg font-bold text-cyan-400 mt-1">{selectedFeatures.length} Modules</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href={{
                  pathname: "/contact",
                  query: {
                    service: selectedService,
                    platform: selectedPlatform,
                    budget: estimatedCost,
                  },
                }}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 group"
              >
                <span>Request Proposal For This Scope</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  setSelectedService("web");
                  setSelectedPlatform("fullstack");
                  setSelectedFeatures(["auth", "ui"]);
                  setSelectedTimeline("standard");
                }}
                className="w-full py-2 text-xs text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Calculator Options</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;
