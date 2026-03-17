import { useState, useEffect } from "react";
import Magnet from "@/components/animations/Magnet";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reserve", href: "#reserve" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-lg shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="font-display text-2xl font-bold tracking-wide">
          <span className={scrolled ? "text-primary" : "text-primary-foreground"}>
            Lé Vantage
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {links.map((link) => (
            <Magnet key={link.href} strength={0.15}>
              <a
                href={link.href}
                className={`font-body text-sm font-medium tracking-widest uppercase transition-colors duration-300 hover:text-primary ${
                  scrolled ? "text-foreground" : "text-primary-foreground"
                }`}
              >
                {link.label}
              </a>
            </Magnet>
          ))}
        </div>

        <Magnet strength={0.2} className="hidden lg:block">
          <a
            href="#reserve"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-body text-sm font-medium tracking-wide hover:bg-primary/90 transition-colors"
          >
            Reserve Table
          </a>
        </Magnet>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden flex flex-col gap-1.5 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
        >
          <span className={`block w-6 h-0.5 bg-current transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-current transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border mt-2">
          <div className="flex flex-col p-6 gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-foreground text-base font-medium tracking-wide hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-body text-sm font-medium tracking-wide text-center mt-2"
            >
              Reserve Table
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
