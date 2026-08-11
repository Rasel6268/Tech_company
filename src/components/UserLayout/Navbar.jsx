"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import ThemeToggle from "@/components/Shared/ThemeToggle";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    {
      name: "Company",
      href: "#",
      dropdown: [
        { name: "About Us", href: "/about" },
        { name: "Our Team", href: "/team" },
        { name: "Careers", href: "/careers" },
      ],
    },
    { name: "Services", href: "/services" },
    { name: "Technologies", href: "/technologies" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-950/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-gray-800/80 shadow-md dark:shadow-2xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-11/12 max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          {/* Main Logo (1st Logo) */}
          <Link href="/" className="flex items-center space-x-2 group">
            <img
              src="/logo.png"
              alt="QuisitiveTech Logo"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-7">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <>
                    <button
                      className="flex items-center space-x-1.5 text-slate-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-cyan-400 font-medium text-sm transition-colors py-2"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.name ? "rotate-180 text-blue-600 dark:text-cyan-400" : ""}`} />
                    </button>
                    {activeDropdown === item.name && (
                      <div className="absolute top-full left-0 mt-1 w-52 bg-white dark:bg-gray-900/95 backdrop-blur-xl rounded-xl shadow-xl dark:shadow-2xl py-2 border border-slate-200 dark:border-gray-800 animate-in fade-in slide-in-from-top-2 duration-200">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2.5 text-sm text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-gray-800/60 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="text-slate-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-cyan-400 font-medium text-sm transition-colors py-2"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Theme Toggle & CTA */}
          <div className="flex items-center space-x-4">
            <ThemeToggle scrolled={scrolled} />
            
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-slate-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-6 h-6 text-blue-600 dark:text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="lg:hidden mt-4 bg-white dark:bg-gray-900/95 backdrop-blur-2xl rounded-2xl border border-slate-200 dark:border-gray-800 shadow-2xl p-6 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <div key={item.name} className="border-b border-slate-200 dark:border-gray-800/50 pb-3 last:border-0 last:pb-0">
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                        className="flex justify-between items-center w-full text-slate-800 dark:text-gray-200 font-medium text-base py-1 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileCompanyOpen ? "rotate-180 text-blue-600 dark:text-cyan-400" : ""}`} />
                      </button>
                      {mobileCompanyOpen && (
                        <div className="mt-2 ml-4 space-y-2 pl-2 border-l-2 border-blue-500/30">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 text-sm py-1.5 transition-colors"
                              onClick={() => setMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block text-slate-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-cyan-400 font-medium text-base py-1 transition-colors"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="flex items-center justify-center space-x-2 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/20"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
