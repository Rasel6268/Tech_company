"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageSquare, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Web Application",
    budget: "$10,000 - $25,000",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 6000);
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "Web Application",
        budget: "$10,000 - $25,000",
        message: "",
      });
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen text-white pt-28 pb-20">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Get in Touch — QuisitiveTech
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Let's Engineer Your <span className="text-gradient">Next Breakthrough</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg">
            Have a project concept, need technical advisory, or want a custom scope proposal? Reach out to our technical engineering team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md space-y-6">
              <h2 className="text-xl font-bold text-white mb-2">Direct Contact Channels</h2>

              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-gray-950/80 rounded-xl border border-gray-800">
                  <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center shrink-0 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Inquiries & RFCs</div>
                    <a href="mailto:contact@quisitivetech.com" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                      contact@quisitivetech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-950/80 rounded-xl border border-gray-800">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-center shrink-0 text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Toll-Free Phone</div>
                    <a href="tel:+18005550199" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-950/80 rounded-xl border border-gray-800">
                  <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center justify-center shrink-0 text-purple-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Global HQ</div>
                    <div className="text-sm font-semibold text-white">500 Howard Street, San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Guarantee Box */}
            <div className="bg-gradient-to-br from-cyan-950/30 to-blue-950/30 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-md space-y-3">
              <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
                <Clock className="w-4 h-4" />
                <span>Rapid Response SLA</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                We review all technical inquiries within <strong className="text-white">2 business hours</strong>. You will receive an initial architecture feedback document and meeting invite.
              </p>
              <div className="flex items-center space-x-2 text-[11px] text-emerald-400 pt-2 border-t border-gray-800/80">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>NDA & Confidentiality Guaranteed</span>
              </div>
            </div>
          </div>

          {/* Form Box (7 cols) */}
          <div className="lg:col-span-7 bg-gray-900/60 border border-gray-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            <h2 className="text-2xl font-extrabold text-white mb-6">Send Us a Message</h2>

            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-xl text-center space-y-3 animate-in fade-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-bold text-white">Message Received!</h3>
                <p className="text-gray-300 text-sm">
                  Thank you for reaching out to QuisitiveTech. Our lead solution architect will review your project details and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Company Name</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Tech Ventures Inc."
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Service Category</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-cyan-500 text-sm"
                    >
                      <option value="Web Application">Web Application</option>
                      <option value="Mobile Application">Mobile Application</option>
                      <option value="AI Integration">AI Integration</option>
                      <option value="Cloud DevOps">Cloud DevOps</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">Project Overview & Requirements</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project goals, timelines, and technical requirements..."
                    className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2"
                >
                  <span>Submit Inquiry To QuisitiveTech</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
