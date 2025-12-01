import { useState, useEffect } from "react";
import { Menu, X, Plane, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for navbar styling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Check login status
  useEffect(() => {
    const loggedIn = localStorage.getItem("skywings:isLoggedIn");
    setIsLoggedIn(loggedIn === "true");

    // Listen for storage changes
    const handleStorageChange = () => {
      const newStatus = localStorage.getItem("skywings:isLoggedIn");
      setIsLoggedIn(newStatus === "true");
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("skywings:isLoggedIn");
    localStorage.removeItem("skywings:user");
    setIsLoggedIn(false);
    window.location.reload();
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Destinations", id: "destinations" },
    { label: "Flights", id: "booking" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "footer" },
  ];

  return (
    <>
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg"
      >
        Skip to main content
      </a>

      <nav 
        className={`transition-all duration-300 py-6 z-50 ${
          scrolled 
            ? "sticky top-0 left-0 w-full bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-200" 
            : "absolute top-0 left-0 w-full bg-transparent"
        }`}
        role="navigation" 
        aria-label="Main navigation" 
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" aria-label="Skywings - Home">
            <div className={`p-2 rounded-lg group-hover:shadow-md transition-all duration-300 ${
              scrolled ? "bg-gradient-sky" : "bg-white"
            }`}>
              <Plane className={`h-6 w-6 ${scrolled ? "text-primary-foreground" : "text-primary"}`} aria-hidden="true" />
            </div>
            <span className={`text-xl md:text-2xl font-bold ${
              scrolled ? "bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent" : "text-white drop-shadow-md"
            }`}>
              Skywings
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }
                }}
                className={`hover:text-primary transition-colors duration-300 relative group font-medium ${
                  scrolled ? "text-slate-800" : "text-white drop-shadow-md"
                }`}
                role="link"
                tabIndex={0}
                aria-label={`Go to ${link.label}`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="default" aria-label="My Account" className={scrolled ? "text-slate-800 hover:text-primary" : "text-white hover:text-primary drop-shadow-md"}>
                    <User className="h-4 w-4 mr-2" />
                    My Account
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <Link to="/profile" className="w-full">
                    <DropdownMenuItem aria-label="View Profile">
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem onClick={handleLogout} aria-label="Logout">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login" aria-label="Login to your account">
                <Button variant="ghost" size="default" className={scrolled ? "text-slate-800 hover:text-primary" : "text-white hover:text-primary drop-shadow-md"}>
                  Login
                </Button>
              </Link>
            )}
            <Button variant="secondary" size="default" onClick={() => scrollToSection("booking")} aria-label="Book a flight">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden py-4 border-t animate-in slide-in-from-top-5 duration-300 ${
            scrolled ? "border-gray-200" : "border-white/20"
          }`}>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                    setIsMenuOpen(false);
                  }}
                  className={`hover:text-primary font-medium px-4 py-2 hover:bg-muted rounded-lg transition-all duration-300 ${
                    scrolled ? "text-slate-800" : "text-white"
                  }`}
                  role="link"
                  tabIndex={0}
                  aria-label={`Go to ${link.label}`}
                >
                  {link.label}
                </a>
              ))}
              {isLoggedIn ? (
                <>
                  <Link to="/profile" className="px-4 w-full">
                    <Button variant="ghost" size="default" className="w-full">
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </Button>
                  </Link>
                  <div className="px-4">
                    <Button variant="ghost" size="default" className="w-full" onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <Link to="/login" className="px-4">
                  <Button variant="ghost" size="default" className="w-full">
                    Login
                  </Button>
                </Link>
              )}
              <div className="px-4 pt-2">
                <Button 
                  variant="secondary" 
                  size="default" 
                  className="w-full"
                  onClick={() => scrollToSection("booking")}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    </>
  );
};

export default Navbar;
