import { Plane, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    // Store email in localStorage
    const existingSubscribers = localStorage.getItem("skywings:subscribers");
    const subscribers = existingSubscribers ? JSON.parse(existingSubscribers) : [];
    
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      localStorage.setItem("skywings:subscribers", JSON.stringify(subscribers));
    }

    toast({
      title: "Thanks for subscribing!",
      description: "You'll receive exclusive deals and travel tips.",
    });
    setEmail("");
  };

  const footerLinks = {
    company: [
      { label: "About Us", onClick: () => scrollToSection("footer") },
      { label: "Careers", onClick: () => scrollToSection("footer") },
      { label: "Press", onClick: () => scrollToSection("footer") },
      { label: "Blog", onClick: () => scrollToSection("footer") },
    ],
    support: [
      { label: "Help Center", onClick: () => scrollToSection("footer") },
      { label: "Contact Us", onClick: () => scrollToSection("footer") },
      { label: "FAQs", onClick: () => scrollToSection("footer") },
      { label: "Booking Guide", onClick: () => scrollToSection("footer") },
    ],
    legal: [
      { label: "Terms of Service", onClick: () => scrollToSection("footer") },
      { label: "Privacy Policy", onClick: () => scrollToSection("footer") },
      { label: "Cookie Policy", onClick: () => scrollToSection("footer") },
      { label: "Refund Policy", onClick: () => scrollToSection("footer") },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "https://example.com", label: "Facebook" },
    { icon: Twitter, href: "https://example.com", label: "Twitter" },
    { icon: Instagram, href: "https://example.com", label: "Instagram" },
    { icon: Linkedin, href: "https://example.com", label: "LinkedIn" },
  ];

  return (
    <footer id="footer" className="bg-slate-900 text-white mt-16 md:mt-24" role="contentinfo" aria-label="Footer">
      {/* Newsletter Section */}
      <div className="border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold">Stay Updated with Travel Deals</h3>
            <p className="text-white/80">
              Subscribe to our newsletter and get exclusive offers, destination guides, and travel tips
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-white/10 text-white border-2 border-white/20 focus:border-primary placeholder:text-white/60"
                aria-label="Email address for newsletter"
              />
              <Button type="submit" variant="secondary" size="lg" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="bg-gradient-sky p-2 rounded-lg group-hover:shadow-md transition-all duration-300">
                <Plane className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="text-2xl font-bold">Skywings</span>
            </a>
            <p className="text-white/80 leading-relaxed max-w-sm">
              Your trusted travel partner for discovering amazing destinations worldwide. 
              Book flights, explore new places, and create unforgettable memories.
            </p>
            <div className="pt-2">
              <Link to="/signup" className="text-primary hover:underline font-medium">
                Sign up for exclusive deals →
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/80">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                <a href="mailto:support@skywings.com" className="hover:text-primary transition-colors">
                  support@skywings.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>123 Travel Street, Adventure City</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      link.onClick();
                    }}
                    className="text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      link.onClick();
                    }}
                    className="text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      link.onClick();
                    }}
                    className="text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/80 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Skywings. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              size="lg"
              className="rounded-full h-14 w-14 shadow-lg bg-primary text-primary-foreground hover:bg-primary-dark"
              aria-label="Back to top"
            >
              <ArrowUp className="h-6 w-6" />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </footer>
  );
};

export default Footer;
