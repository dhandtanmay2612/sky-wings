import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Star, Clock, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";
import { formatPrice } from "@/lib/utils";
import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const destination = destinations.find(d => d.id === parseInt(id || "0"));

  if (!destination) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Destination Not Found</h1>
            <Link to="/">
              <Button>Go to Home</Button>
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        <Navbar />
        
        {/* Hero Image Section */}
        <section className="relative h-[60vh] overflow-hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            <img
              src={destination.images[0]}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80" />
          </motion.div>
          
          <div className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-6 pb-12">
            <div className="flex items-center gap-4 mb-4">
              <Link to="/destinations">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Badge className="bg-primary text-white">{destination.continent}</Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4">
              {destination.name}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              {destination.overview}
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 -mt-20 relative z-20 mb-12">
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-slate-800">Rating</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{destination.rating}</p>
                <p className="text-sm text-slate-600">{destination.travelers} travelers</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-slate-800">Duration</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{destination.duration}</p>
                <p className="text-sm text-slate-600">Best time: {destination.bestTime}</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="h-5 w-5 text-green-600" />
                  <span className="font-semibold text-slate-800">Best Time</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{destination.bestTime}</p>
                <p className="text-sm text-slate-600">Perfect weather</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.4}>
              <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 shadow-lg">
                <p className="text-white/80 text-sm mb-2">Starting from</p>
                <p className="text-3xl font-bold text-white">{formatPrice(destination.price)}</p>
                <p className="text-white/80 text-sm">Per person</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Gallery */}
          <AnimatedSection>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.images.slice(1).map((img, idx) => (
                  <motion.div
                    key={idx}
                    className="relative overflow-hidden rounded-2xl aspect-[16/10] group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={img}
                      alt={`${destination.name} - Image ${idx + 2}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Highlights */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <AnimatedSection>
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Trip Highlights</h2>
                <ul className="space-y-3">
                  {destination.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Star className="h-4 w-4 text-primary fill-primary" />
                      </div>
                      <span className="text-slate-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Travel Tips</h2>
                <ul className="space-y-3">
                  {destination.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-600 text-sm">💡</span>
                      </div>
                      <span className="text-slate-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>

          {/* Itinerary */}
          <AnimatedSection>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Itinerary</h2>
              <div className="space-y-6">
                {destination.itinerary.map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border border-border"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                          Day {item.day}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                        <ul className="space-y-2 mb-4">
                          {item.activities.map((activity, actIdx) => (
                            <li key={actIdx} className="flex items-center gap-2 text-slate-700">
                              <Clock className="h-4 w-4 text-primary" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Utensils className="h-4 w-4" />
                          <span className="font-medium">Meals: {item.mealPlan}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* CTA */}
          <AnimatedSection delay={0.3}>
            <div className="mt-16 bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Experience {destination.name}?</h2>
              <p className="text-xl text-white/90 mb-8">Book your trip now and create unforgettable memories</p>
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Book This Trip - {formatPrice(destination.price)}
              </Button>
            </div>
          </AnimatedSection>
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default DestinationDetail;

