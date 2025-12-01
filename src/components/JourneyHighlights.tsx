import { Shield, Headphones, CreditCard, Award } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your privacy and security are our top priorities. All transactions are encrypted and protected.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: CreditCard,
    title: "Best Price Guarantee",
    description: "We match or beat any competitor's price. Find a better deal and we'll refund the difference.",
    color: "bg-secondary/10 text-secondary"
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated customer service team is always ready to assist you, anytime, anywhere.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized globally for excellence in customer service and travel innovation.",
    color: "bg-secondary/10 text-secondary"
  },
];

const JourneyHighlights = () => {
  return (
    <section className="py-16 md:py-24 bg-white" aria-labelledby="highlights-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 id="highlights-heading" className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100">
              Why Choose Skywings?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
              Experience the difference with our commitment to excellence and customer satisfaction
            </p>
          </div>
        </AnimatedSection>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div 
                  className="feature-card group text-center space-y-4 p-8 rounded-2xl border-2 border-border bg-card cursor-pointer"
                  tabIndex={0}
                  role="article"
                  aria-label={highlight.title}
                >
                  <div 
                    className={`inline-flex p-4 rounded-2xl ${highlight.color} group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 icon-bounce`}
                    onMouseEnter={(e) => {
                      e.currentTarget.classList.add('icon-bounce');
                      setTimeout(() => {
                        e.currentTarget.classList.remove('icon-bounce');
                      }, 600);
                    }}
                  >
                    <Icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors duration-300">
                    {highlight.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {highlight.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Stats Banner */}
        <AnimatedSection delay={0.3}>
          <div className="mt-16 md:mt-24 bg-gradient-sky rounded-3xl p-8 md:p-12 text-center shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-2">
                  <AnimatedCounter value={10000000} suffix="+" />
                </div>
                <div className="text-primary-foreground/90 font-medium">Bookings</div>
              </div>
              <div>
                <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-2">
                  <AnimatedCounter value={98} suffix="%" />
                </div>
                <div className="text-primary-foreground/90 font-medium">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-2">
                  <AnimatedCounter value={150} suffix="+" />
                </div>
                <div className="text-primary-foreground/90 font-medium">Countries</div>
              </div>
              <div>
                <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-2">24/7</div>
                <div className="text-primary-foreground/90 font-medium">Availability</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default JourneyHighlights;
