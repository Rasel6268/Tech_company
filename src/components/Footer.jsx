"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn, MdArrowForward, MdKeyboardArrowRight, MdCheckCircle } from "react-icons/md";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const footerLinks = {
    services: [
      { name: "Web Development", href: "/services" },
      { name: "Mobile Applications", href: "/services" },
      { name: "AI & ML Solutions", href: "/services" },
      { name: "Cloud & DevOps", href: "/services" },
      { name: "UI/UX Design", href: "/services" },
      { name: "Digital Transformation", href: "/services" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/team" },
      { name: "Careers", href: "/careers" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
  };

  const socialLinks = [
    { icon: <FaLinkedin />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FaTwitter />, href: "https://twitter.com", label: "Twitter" },
    { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
    { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
    { icon: <FaYoutube />, href: "https://youtube.com", label: "YouTube" },
    { icon: <FaFacebook />, href: "https://facebook.com", label: "Facebook" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-slate-900 dark:bg-gray-950 text-gray-300 overflow-hidden border-t border-slate-800 dark:border-gray-900 transition-colors duration-300">
      {/* Background Grid Pattern & Ambient Orbs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>
      
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Company Brand Column - 6 columns */}
          <div className="lg:col-span-6">
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center group">
                <img
                  src="/logo.png"
                  alt="QuisitiveTech Logo"
                  className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </div>
            
            <p className="text-slate-400 dark:text-gray-400 mb-8 leading-relaxed max-w-xl text-base">
              QuisitiveTech is a full-service software development and digital transformation agency. We design, engineer, and scale intelligent products that accelerate growth and empower businesses worldwide.
            </p>
            
            {/* Newsletter Subscription Card */}
            <div className="mb-8 max-w-md bg-slate-800/80 dark:bg-gray-900/60 backdrop-blur-md p-5 rounded-2xl border border-slate-700/80 dark:border-gray-800">
              <h3 className="text-white font-semibold mb-2 text-base flex items-center gap-2">
                <span>Stay Ahead in Tech</span>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs font-semibold rounded-full border border-blue-500/30">Newsletter</span>
              </h3>
              <p className="text-slate-400 dark:text-gray-400 text-xs mb-4">Subscribe for curated insights, case studies, and engineering updates.</p>

              {subscribed ? (
                <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-sm animate-in fade-in duration-300">
                  <MdCheckCircle className="w-5 h-5 shrink-0" />
                  <span>Thank you for subscribing to QuisitiveTech updates!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 bg-slate-900 dark:bg-gray-950 border border-slate-700 dark:border-gray-800 rounded-xl text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                    required
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-500 hover:to-indigo-500 transition-all flex items-center text-xs font-semibold shadow-md shadow-blue-500/20"
                  >
                    <span>Subscribe</span>
                    <MdArrowForward className="ml-1 w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Social Media Links */}
            <div>
              <h4 className="text-slate-300 dark:text-gray-300 font-medium mb-3 text-sm">Connect With Us</h4>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 dark:bg-gray-900 border border-slate-700 dark:border-gray-800 rounded-xl flex items-center justify-center text-slate-400 dark:text-gray-400 hover:text-blue-400 dark:hover:text-cyan-400 hover:border-blue-500/50 hover:bg-slate-700 dark:hover:bg-gray-800/80 transition-all group shadow-sm"
                    aria-label={social.label}
                  >
                    <span className="group-hover:scale-110 transition-transform">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links Column - 6 columns */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
              {/* Services Column */}
              <div>
                <h3 className="text-white font-semibold mb-5 text-base relative inline-block">
                  Services
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-blue-500 rounded-full"></span>
                </h3>
                <ul className="space-y-2.5">
                  {footerLinks.services.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-slate-400 dark:text-gray-400 hover:text-blue-400 dark:hover:text-cyan-400 text-sm transition-colors flex items-center group"
                        onMouseEnter={() => setHoveredItem(item.name)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <MdKeyboardArrowRight 
                          className={`mr-1.5 transition-transform ${hoveredItem === item.name ? 'translate-x-1 text-blue-400' : 'text-slate-600 dark:text-gray-600'}`}
                        />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company Column */}
              <div>
                <h3 className="text-white font-semibold mb-5 text-base relative inline-block">
                  Company
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-indigo-500 rounded-full"></span>
                </h3>
                <ul className="space-y-2.5">
                  {footerLinks.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-slate-400 dark:text-gray-400 hover:text-blue-400 dark:hover:text-cyan-400 text-sm transition-colors flex items-center group"
                        onMouseEnter={() => setHoveredItem(item.name)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <MdKeyboardArrowRight 
                          className={`mr-1.5 transition-transform ${hoveredItem === item.name ? 'translate-x-1 text-indigo-400' : 'text-slate-600 dark:text-gray-600'}`}
                        />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Responsive Contact Info Row */}
            <div className="mt-12 pt-8 border-t border-slate-800 dark:border-gray-900">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3 bg-slate-800/50 dark:bg-gray-900/40 p-3 rounded-xl border border-slate-700/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-center shrink-0">
                    <MdPhone className="text-blue-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 dark:text-gray-500 font-medium">Direct Line</div>
                    <a href="tel:+18005550199" className="text-xs font-semibold text-white hover:text-blue-400 transition-colors">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-slate-800/50 dark:bg-gray-900/40 p-3 rounded-xl border border-slate-700/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-sky-500/10 border border-sky-500/30 rounded-lg flex items-center justify-center shrink-0">
                    <MdEmail className="text-sky-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 dark:text-gray-500 font-medium">Inquiries</div>
                    <a href="mailto:contact@quisitivetech.com" className="text-xs font-semibold text-white hover:text-blue-400 transition-colors truncate block">
                      contact@quisitivetech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-slate-800/50 dark:bg-gray-900/40 p-3 rounded-xl border border-slate-700/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center justify-center shrink-0">
                    <MdLocationOn className="text-purple-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 dark:text-gray-500 font-medium">Headquarters</div>
                    <div className="text-xs font-semibold text-white">San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 dark:text-gray-500">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-semibold">QuisitiveTech</span>. All rights reserved.
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-blue-400 transition-colors">
              Security
            </Link>
            <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full text-emerald-400">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="font-semibold text-[11px]">24/7 Global Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;