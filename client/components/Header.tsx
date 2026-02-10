import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Franchise", href: "/franchise" },
    { label: "Contact", href: "/contact" },
  ];

  const handleNavClick = (href: string) => {
    // If clicking the same page link, scroll to top smoothly
    if (location.pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border transition-all duration-300">
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F0ecdac731651420eb28fa7d1805a1410%2Fc46b313ed0f344249856f2e89e366417?format=webp&width=800&height=1200"
              alt="Kaarwash24"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-foreground font-medium hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/917480011800?text=Hi, I'd like to book a car detailing service with Kaarwash24"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 border-t border-border" id="mobile-nav">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => {
                  setIsOpen(false);
                  handleNavClick(link.href);
                }}
                className="block py-3 text-foreground font-medium hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/917480011800?text=Hi, I'd like to book a car detailing service with Kaarwash24"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 w-full px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-opacity-90 transition-all text-center"
            >
              Book Now
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
