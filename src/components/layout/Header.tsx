import React, { useState } from "react";
import { NavLink } from "@/components/NavLink";
import { Car, Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Cars", path: "/cars" },
    { label: "About", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-primary shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <img src="/carmart_logo2.png" className="w-[120px]" alt="" />
          </NavLink>

          <nav className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              end
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
              activeClassName="text-accent"
            >
              Home
            </NavLink>
            <NavLink
              to="/cars"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
              activeClassName="text-accent"
            >
              Cars
            </NavLink>
            <NavLink
              to="/about"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
              activeClassName="text-accent"
            >
              About
            </NavLink>
            <NavLink
              to="/blog"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
              activeClassName="text-accent"
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
              activeClassName="text-accent"
            >
              Contact Us
            </NavLink>
          </nav>

          <button
            onClick={toggleMenu}
            className="text-white md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-56 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-4 py-4 border-t border-border">
            {navItems.map((navItem) => (
              <NavLink
                key={navItem.path}
                to={navItem.path}
                className="flex items-center gap-2 text-primary-foreground hover:opacity-90 transition-opacity"
                activeClassName="text-accent"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {navItem.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-foreground/50 backdrop-blur-sm -z-10"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
