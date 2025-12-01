import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Plane, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { destinations } from "@/data/destinations";
import PageTransition from "@/components/PageTransition";

const allDestinations = destinations;

const AllDestinations = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <div className="bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 md:py-24" aria-labelledby="destinations-heading">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <AnimatedSection>
            <div className="text-center mb-12 md:mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 text-sm font-medium text-primary">
                <Plane className="h-4 w-4" aria-hidden="true" />
                <span>All Destinations</span>
              </div>
              <h2 id="destinations-heading" className="text-3xl md:text-5xl font-bold text-foreground">
                Explore All Destinations
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover amazing destinations worldwide with unbeatable prices and exceptional service
              </p>
            </div>
          </AnimatedSection>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {allDestinations.map((destination, index) => (
              <AnimatedSection key={destination.id} delay={index * 0.1}>
                <Card 
                  className="destination-card group overflow-hidden border-2 border-border hover:border-primary transition-all duration-500 cursor-pointer"
                  tabIndex={0}
                  role="article"
                  aria-label={`Destination: ${destination.name}`}
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img 
                      src={destination.image} 
                      alt={`Scenic view of ${destination.name}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    {destination.featured && (
                      <Badge className="absolute top-4 right-4 bg-gradient-sunset border-0 shadow-lg">
                        Featured
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {destination.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md shrink-0">
                          <Star className="h-4 w-4 fill-secondary text-secondary" aria-hidden="true" />
                          <span className="text-sm font-semibold">{destination.rating}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm">{destination.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <div>
                        <div className="text-2xl font-bold text-primary">{formatPrice(destination.price)}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {destination.travelers} travelers
                        </div>
                      </div>
                      <Link to={`/destination/${destination.id}`}>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button 
                            variant="default" 
                            size="sm" 
                            className="group-hover:bg-primary-dark"
                          >
                            View Details
                          </Button>
                        </motion.div>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
    </PageTransition>
  );
};

export default AllDestinations;

