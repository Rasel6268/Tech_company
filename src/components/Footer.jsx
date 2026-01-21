"use client";
import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn, MdArrowForward, MdKeyboardArrowRight } from "react-icons/md";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [hoveredItem, setHoveredItem] = useState(null);

  const footerLinks = {
    services: [
      { name: "Web Development", href: "/services/web" },
      { name: "Mobile Apps", href: "/services/mobile" },
      { name: "UI/UX Design", href: "/services/design" },
      { name: "Cloud Solutions", href: "/services/cloud" },
      { name: "AI Integration", href: "/services/ai" },
      { name: "DevOps", href: "/services/devops" },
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
      console.log("Subscribed:", email);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-gray-900 text-gray-300 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                             linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        ></div>
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Logo and Description - 6 columns */}
          <div className="lg:col-span-6">
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">SD</span>
                </div>
                <span className="text-white text-xl font-bold">Dev<span className="text-cyan-400">Agency</span></span>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed max-w-2xl">
              Transforming ideas into powerful digital solutions. We build innovative software that drives business growth and creates lasting impact.
            </p>
            
            {/* Newsletter Subscription */}
            <div className="mb-8 max-w-md">
              <h3 className="text-white font-semibold mb-4 text-lg">Stay Updated</h3>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-md hover:from-cyan-700 hover:to-blue-700 transition-all flex items-center"
                >
                  <span className="text-sm font-medium">Join</span>
                  <MdArrowForward className="ml-1" />
                </button>
              </form>
              <p className="text-gray-500 text-sm mt-2">No spam, just valuable insights</p>
            </div>

            {/* Social Links moved here */}
            <div className="mt-8">
              <h4 className="text-white font-medium mb-4">Connect With Us</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800/70 backdrop-blur-sm border border-gray-700/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group"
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

          {/* Quick Links - 6 columns for services and company */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
              {/* Services Column */}
              <div>
                <h3 className="text-white font-semibold mb-6 text-lg relative inline-block">
                  Services
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></span>
                </h3>
                <ul className="space-y-3">
                  {footerLinks.services.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center group"
                        onMouseEnter={() => setHoveredItem(item.name)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <MdKeyboardArrowRight 
                          className={`mr-2 transition-transform ${hoveredItem === item.name ? 'translate-x-1 text-cyan-400' : 'text-gray-600'}`}
                        />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company Column */}
              <div>
                <h3 className="text-white font-semibold mb-6 text-lg relative inline-block">
                  Company
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full"></span>
                </h3>
                <ul className="space-y-3">
                  {footerLinks.company.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-blue-400 transition-colors flex items-center group"
                        onMouseEnter={() => setHoveredItem(item.name)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <MdKeyboardArrowRight 
                          className={`mr-2 transition-transform ${hoveredItem === item.name ? 'translate-x-1 text-blue-400' : 'text-gray-600'}`}
                        />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Info in smaller format */}
            <div className="mt-12 pt-8 border-t border-gray-800/50">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-600/20 to-cyan-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <MdPhone className="text-cyan-400" />
                  </div>
                  <div className="text-xs text-gray-400">Phone</div>
                  <a href="tel:+11234567890" className="text-sm text-white hover:text-cyan-400 transition-colors">
                    +1 (123) 456-7890
                  </a>
                </div>

                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600/20 to-blue-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <MdEmail className="text-blue-400" />
                  </div>
                  <div className="text-xs text-gray-400">Email</div>
                  <a href="mailto:hello@devagency.com" className="text-sm text-white hover:text-blue-400 transition-colors">
                    hello@devagency.com
                  </a>
                </div>

                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600/20 to-purple-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <MdLocationOn className="text-purple-400" />
                  </div>
                  <div className="text-xs text-gray-400">Location</div>
                  <div className="text-sm text-white">SF, CA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-gray-800/50"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} DevAgency. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="/privacy" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Terms of Service
            </a>
            <a href="/cookies" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Cookie Policy
            </a>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">24/7 Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;