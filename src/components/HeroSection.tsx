import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import headerBg from "@/assets/header-bg.jpg";
import headerPlane from "@/assets/header.png";
import { scrollToSection } from "@/lib/scroll";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section 
      className="relative w-full h-screen overflow-hidden hero-pulse"
      aria-label="Hero section"
      style={{
        backgroundImage: `url(${headerBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Floating Cloud Particles */}
      <motion.div
        className="floating-cloud text-white/20 text-9xl absolute top-20 left-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        ☁
      </motion.div>
      <motion.div
        className="floating-cloud-delayed text-white/20 text-7xl absolute top-40 right-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        aria-hidden="true"
      >
        ☁
      </motion.div>
      <motion.div
        className="floating-cloud text-white/20 text-6xl absolute bottom-20 left-1/4"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        aria-hidden="true"
      >
        ☁
      </motion.div>
      {/* Content Container - Left Aligned */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-12 max-w-3xl text-left">
        <div className="space-y-6">
          {/* Subheading */}
          <AnimatedSection delay={0}>
            <p className="text-white/90 text-lg md:text-xl font-medium">
              Soar Beyond the Ordinary
            </p>
          </AnimatedSection>

          {/* Main Heading */}
          <AnimatedSection delay={0.1}>
            <h1 className="text-6xl md:text-8xl font-extrabold leading-tight text-white drop-shadow-lg relative">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent animate-gradient">
                Let the skies lead your next adventure.
              </span>
            </h1>
          </AnimatedSection>

          {/* CTA Button */}
          <AnimatedSection delay={0.2}>
            <motion.button
              onClick={() => scrollToSection("booking")}
              className="inline-block bg-black text-white rounded-full px-10 py-4 border-4 border-white font-semibold hover:bg-slate-800 transition-colors shadow-lg relative overflow-hidden"
              data-ripple
              aria-label="Book your trip"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              BOOK TRIP
            </motion.button>
          </AnimatedSection>
        </div>
      </div>

      {/* Animated Plane - Right Side */}
      <motion.img
        src={headerPlane}
        alt="Airplane"
        className="absolute right-10 bottom-1/3 w-[300px] h-[300px] object-contain hidden lg:block"
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          rotate: 0,
          y: [0, -15, 0]
        }}
        transition={{ 
          opacity: { duration: 1, ease: "easeOut" },
          scale: { duration: 0.8, ease: "easeOut" },
          rotate: { duration: 0.8, ease: "easeOut" },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
      />
    </section>
  );
};

export default HeroSection;
