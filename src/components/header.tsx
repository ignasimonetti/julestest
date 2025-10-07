"use client";

import { useState } from "react";
import { Mountain, Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#", label: "Home" },
    { href: "#", label: "About" },
    { href: "#", label: "Categories" },
    { href: "#", label: "Contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between bg-background/80 backdrop-blur-sm">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <Mountain className="h-6 w-6" />
          <span className="font-semibold">OneDollar</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="hover:underline" prefetch={false}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button>Get this Template</Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button onClick={() => setIsMenuOpen(true)} variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open Menu</span>
          </Button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-background z-50 p-6"
          >
            <div className="flex justify-end mb-8">
              <Button onClick={() => setIsMenuOpen(false)} variant="ghost" size="icon">
                <X className="h-6 w-6" />
                <span className="sr-only">Close Menu</span>
              </Button>
            </div>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-2xl font-medium hover:underline"
                  onClick={() => setIsMenuOpen(false)}
                  prefetch={false}
                >
                  {link.label}
                </Link>
              ))}
              <Button size="lg" className="mt-8">Get this Template</Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}