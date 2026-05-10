"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Plane, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Accueil", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Destinations", href: "#destinations" },
  { name: "Processus", href: "#processus" },
  { name: "Packs", href: "#packs" },
  { name: "FAQ", href: "#faq" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-primary/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <div className="bg-brand-glacier text-white p-2 rounded-lg">
            <Plane size={24} className="transform -rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className={`font-heading font-bold text-xl leading-none ${isScrolled ? "text-primary dark:text-white" : "text-white"}`}>
              MBM Travel Gate
            </span>
            <span className={`text-[10px] tracking-widest uppercase ${isScrolled ? "text-gray-500 dark:text-gray-300" : "text-white/80"}`}>
              L'excellence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-glacier ${
                    isScrolled ? "text-gray-700 dark:text-gray-200" : "text-white/90"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <a
              href="tel:+33758440092"
              className={cn(
                buttonVariants({ variant: "outline" }),
                `rounded-full border-brand-glacier text-brand-glacier hover:bg-brand-glacier hover:text-white ${
                  !isScrolled ? "bg-transparent text-white border-white/30 hover:border-white hover:bg-white/10" : ""
                }`
              )}
            >
              <Phone className="w-4 h-4 mr-2" />
              Réserver un appel
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden z-50 p-2 rounded-full ${
            isScrolled || isMobileMenuOpen ? "text-primary dark:text-white" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-primary pt-24 px-6 pb-6 flex flex-col h-screen"
          >
            <ul className="flex flex-col gap-6 flex-1">
              {navLinks.map((link) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-heading font-semibold text-primary dark:text-white"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4">
              <a href="tel:+33758440092" className={cn(buttonVariants(), "w-full rounded-full bg-brand-glacier text-white h-14 text-lg")}>
                <Phone className="w-5 h-5 mr-2" />
                Réserver un appel
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
