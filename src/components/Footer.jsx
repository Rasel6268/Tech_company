"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const footerLinks = {
    services: [
      { name: "Custom Software", href: "/services" },
      { name: "Web Applications", href: "/services" },
      { name: "Mobile Engineering", href: "/services" },
      { name: "AI & Automation", href: "/services" },
      { name: "Cloud & DevOps", href: "/services" },
      { name: "UI/UX Design", href: "/services" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/team" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Technologies", href: "/technologies" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
    ],
  };

  const socialLinks = [
    { icon: <FaLinkedin className="w-3.5 h-3.5" />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FaGithub className="w-3.5 h-3.5" />, href: "https://github.com", label: "GitHub" },
    { icon: <FaTwitter className="w-3.5 h-3.5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <FaInstagram className="w-3.5 h-3.5" />, href: "https://instagram.com", label: "Instagram" },
    { icon: <FaYoutube className="w-3.5 h-3.5" />, href: "https://youtube.com", label: "YouTube" },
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
    <footer className="relative bg-[#090e1a] text-slate-300 border-t border-slate-800/90">
      {/* Subtle Top Hairline Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent pointer-events-none"
      />

      <div className="container-editorial pt-12 pb-8 lg:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-slate-800/80">
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center mb-4 focus:outline-none group"
              aria-label="QuisitiveTech Home"
            >
              <img
                src="/logo.png"
                alt="QuisitiveTech"
                className="h-6 sm:h-[26px] w-auto object-contain block brightness-0 invert transition-opacity duration-200 group-hover:opacity-85"
              />
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Software engineering and digital product studio partnering with ambitious teams to architect, design, and ship dependable systems.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300 mb-2.5">
                Engineering Dispatch
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-md px-3 py-2 text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed to QuisitiveTech updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email address"
                    aria-label="Work email address"
                    required
                    className="flex-1 min-w-0 px-3 py-2 bg-slate-900/90 border border-slate-800 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-md transition-all duration-200 active:scale-[0.98] inline-flex items-center gap-1.5 shrink-0 group"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Capabilities Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <a
                  href="mailto:contact@quisitivetech.com"
                  className="hover:text-white transition-colors"
                >
                  contact@quisitivetech.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <a
                  href="tel:+18005550199"
                  className="hover:text-white transition-colors"
                >
                  +1 (800) 555-0199
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="leading-snug">
                  500 Howard Street, San Francisco, CA
                </span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Socials */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} QuisitiveTech. All rights reserved.</span>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Security
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-8 h-8 rounded-md border border-slate-800/90 bg-slate-900/60 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 hover:bg-slate-800/80 transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
