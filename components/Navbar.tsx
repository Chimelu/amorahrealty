"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Set mounted after hydration completes
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Check initial scroll position after a brief delay
    const timer = setTimeout(() => {
      handleScroll();
    }, 0);
    
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Ensure server and client initial render match - only use mounted state after hydration
  const shouldBeAbsolute = isHomePage && !isScrolled && mounted;
  const shouldHaveBackground = (isScrolled && mounted) || !isHomePage;

  return (
    <nav
      suppressHydrationWarning
      className={`${
        shouldBeAbsolute ? "absolute" : "sticky"
      } ${shouldBeAbsolute ? "top-8" : "top-0"} left-0 right-0 z-40 transition-all duration-300 ${
        shouldHaveBackground
          ? "bg-primary-black/95 backdrop-blur-sm text-white shadow-lg"
          : "bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className={`flex items-center ${isHomePage && !isScrolled && mounted ? "md:mt-0 mt-4" : ""}`}>
            <Image
              src="/assests/amorahlogo.jpg"
              alt="Amorah Realty Logo"
              width={150}
              height={50}
              className="h-10 md:h-12 w-auto object-contain"
              priority
            />
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link
              href="/"
              className="hover:text-primary-gold transition-colors"
            >
              Home
            </Link>
            <Link
              href="/buy"
              className="hover:text-primary-gold transition-colors"
            >
              Buy
            </Link>
            <Link
              href="/rent"
              className="hover:text-primary-gold transition-colors"
            >
              Rent
            </Link>
            <Link
              href="/sell"
              className="hover:text-primary-gold transition-colors"
            >
              Sell
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary-gold transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className={`md:hidden text-white focus:outline-none ${isHomePage && !isScrolled && mounted ? "mt-4" : "mt-2"}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-primary-black z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } shadow-2xl`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <Image
              src="/assests/amorahlogo.jpg"
              alt="Amorah Realty Logo"
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
            />
            <button
              onClick={closeMobileMenu}
              className="text-white focus:outline-none"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-4">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-red/20 rounded-lg transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/buy"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-red/20 rounded-lg transition-colors font-medium"
              >
                Buy
              </Link>
              <Link
                href="/rent"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-red/20 rounded-lg transition-colors font-medium"
              >
                Rent
              </Link>
              <Link
                href="/sell"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-red/20 rounded-lg transition-colors font-medium"
              >
                Sell
              </Link>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-red/20 rounded-lg transition-colors font-medium"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </nav>
  );
}

