"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck } from "lucide-react";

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
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36 pb-20">
      <div className="container-editorial">
        {/* Header */}
        <div className="max-w-3xl pb-12 mb-12 border-b border-slate-200/80 dark:border-slate-800/80">
          <p className="eyebrow mb-4">Contact QuisitiveTech</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Let&apos;s discuss your software project.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            Share your requirements, timeline, or technical goals. A senior solutions architect will review your inquiry and follow up directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#f8fafc] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                Direct Channels
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Project Inquiries
                    </div>
                    <a
                      href="mailto:contact@quisitivetech.com"
                      className="text-sm font-medium text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      contact@quisitivetech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Direct Line
                    </div>
                    <a
                      href="tel:+18005550199"
                      className="text-sm font-medium text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Headquarters
                    </div>
                    <div className="text-sm font-medium text-slate-950 dark:text-white">
                      500 Howard Street, San Francisco, CA
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Box */}
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                <Clock className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                <span>Response Commitment</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Technical inquiries are reviewed within{" "}
                <strong className="text-slate-900 dark:text-white font-medium">
                  2 business hours
                </strong>{" "}
                by an engineering lead—never an automated sales script.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                <span>Mutual NDA available prior to technical discovery</span>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-[#f8fafc] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white mb-6">
              Project Inquiry
            </h2>

            {submitted ? (
              <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 p-8 rounded-lg text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Inquiry Received
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Thank you for contacting QuisitiveTech. Our lead solutions architect will review your details and reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Company
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Organization name"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Service Area
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-950 dark:text-white focus:outline-none focus:border-blue-600 transition-colors"
                    >
                      <option value="Web Application">Web Application</option>
                      <option value="Mobile Application">Mobile Application</option>
                      <option value="AI Integration">AI &amp; Automation</option>
                      <option value="Cloud DevOps">Cloud &amp; DevOps</option>
                      <option value="UI/UX Design">UI/UX Product Design</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Project Overview &amp; Goals *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Briefly describe your product goals, target timeline, and any technical context..."
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-slate-950 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white text-sm font-medium rounded-md transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
