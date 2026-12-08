"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/components/Shared/ThemeToggle";
import { EDITORIAL_EASE } from "@/components/Motion/MotionPrimitives";
import { useLenis } from "@/components/Motion/SmoothScrollProvider";

const SCROLL_THRESHOLD = 50;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const updateScroll = (y = window.scrollY) => {
      setScrolled(y > SCROLL_THRESHOLD);
    };

    const handleWindowScroll = () => updateScroll(window.scrollY);
    const handleLenisScroll = ({ scroll }) => updateScroll(scroll);

    updateScroll();
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    lenis?.on("scroll", handleLenisScroll);

    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
      lenis?.off("scroll", handleLenisScroll);
    };
  }, [lenis]);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setScrolled(window.scrollY > SCROLL_THRESHOLD);
  }, [pathname]);

  const navItems = [
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Technologies", href: "/technologies" },
    {
      name: "Company",
      href: "/about",
      dropdown: [
        { name: "About Us", href: "/about", desc: "Our story, mission & values" },
        { name: "Our Team", href: "/team", desc: "Engineers, designers & leaders" },
        { name: "Careers", href: "/careers", desc: "Open roles & culture" },
      ],
    },
    { name: "Blog", href: "/blog" },
  ];

  const isActive = (href) => pathname === href;
  const isHome = pathname === "/";
  const isVisible = scrolled || menuOpen;
  const isOverDarkHero = isHome && !isVisible;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isVisible
          ? "bg-white/95 dark:bg-[#090e1a]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 py-2 shadow-[0_2px_16px_rgba(11,19,43,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent py-3"
      }`}
    >
      <div className="container-editorial">
        <div className="flex items-center justify-between gap-4">
          {/* Compact, Proportioned Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none group"
            aria-label="QuisitiveTech Home"
          >
            <img
              src="/logo.png"
              alt="QuisitiveTech"
              className={`h-6 sm:h-[26px] w-auto object-contain block transition-all duration-300 group-hover:opacity-85 ${
                isOverDarkHero
                  ? "brightness-0 invert"
                  : "dark:brightness-0 dark:invert"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary">
            {navItems.map((item) => {
              const itemActive = item.dropdown
                ? item.dropdown.some((d) => isActive(d.href))
                : isActive(item.href);

              const linkColorClass = isOverDarkHero
                ? itemActive
                  ? "text-white"
                  : "text-white/80 hover:text-white"
                : itemActive
                ? "text-slate-950 dark:text-white"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white";

              const activeBarClass = isOverDarkHero
                ? "bg-blue-400"
                : "bg-blue-700 dark:bg-blue-400";

              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
                >
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )
                        }
                        aria-expanded={activeDropdown === item.name}
                        className={`relative inline-flex items-center gap-1 text-sm font-medium py-1.5 transition-colors duration-200 ${linkColorClass}`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`}
                        />
                        {itemActive && (
                          <motion.span
                            layoutId="nav-active-bar"
                            className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${activeBarClass}`}
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          />
                        )}
                      </button>

                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                            className="absolute top-full left-0 pt-2 w-60"
                          >
                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg py-1.5 overflow-hidden">
                              {item.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  onClick={() => setActiveDropdown(null)}
                                  className="block px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                                >
                                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                                    {subItem.name}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {subItem.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative inline-block text-sm font-medium py-1.5 transition-colors duration-200 ${linkColorClass}`}
                    >
                      {item.name}
                      {itemActive && (
                        <motion.span
                          layoutId="nav-active-bar"
                          className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${activeBarClass}`}
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle overDark={isOverDarkHero} />

            <Link
              href="/contact"
              className={`hidden lg:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 active:scale-[0.98] group ${
                isOverDarkHero
                  ? "bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-sm"
                  : "bg-slate-950 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white border border-transparent"
              }`}
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              className={`lg:hidden p-2 rounded-md border transition-colors ${
                isOverDarkHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                  : "border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="lg:hidden overflow-hidden"
            >
              <div className="mt-2.5 pt-3 pb-4 border-t border-slate-200/80 dark:border-slate-800/80">
                <div className="flex flex-col space-y-0.5">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="px-2 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
                  >
                    Home
                  </Link>
                  {navItems.map((item) => (
                    <div key={item.name}>
                      {item.dropdown ? (
                        <div>
                          <button
                            type="button"
                            onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                            className="flex items-center justify-between w-full px-2 py-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                          >
                            <span>{item.name}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileCompanyOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {mobileCompanyOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden pl-4 pb-1.5 space-y-0.5 border-l border-slate-200 dark:border-slate-800 ml-2"
                              >
                                {item.dropdown.map((subItem) => (
                                  <Link
                                    key={subItem.name}
                                    href={subItem.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="block py-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400"
                                  >
                                    {subItem.name}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="block px-2 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}

                  <div className="pt-3">
                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="btn-primary w-full py-2.5"
                    >
                      <span>Start a Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
