import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frequent Traveler",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    comment: "Skywings made booking my dream vacation to Paris so easy! The prices were unbeatable and customer service was exceptional. Highly recommend!",
    location: "New York, USA"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Business Executive",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 5,
    comment: "I travel frequently for work and Skywings has become my go-to platform. The convenience and reliability are unmatched. Five stars!",
    location: "Singapore"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Travel Blogger",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    rating: 5,
    comment: "As a travel blogger, I've used many booking platforms. Skywings stands out with its user-friendly interface and amazing deals. Absolutely love it!",
    location: "Barcelona, Spain"
  },
  {
    id: 4,
    name: "David Kumar",
    role: "Adventure Seeker",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5,
    comment: "Booked my family vacation through Skywings and saved hundreds! The entire process was smooth and stress-free. Will definitely use again!",
    location: "Mumbai, India"
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "Retired Teacher",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    rating: 5,
    comment: "The 24/7 customer support is incredible! They helped me change my flight at the last minute without any hassle. Thank you, Skywings!",
    location: "London, UK"
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Digital Nomad",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    rating: 5,
    comment: "I'm constantly on the move and Skywings makes my life so much easier. Great prices, easy booking, and reliable service every time!",
    location: "Bali, Indonesia"
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 text-sm font-medium text-secondary">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Customer Reviews</span>
            </div>
            <h2 id="testimonials-heading" className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100">
              What Our Travelers Say
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Skywings for their travel needs
            </p>
          </div>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.id} delay={index * 0.1}>
              <Card 
                className="testimonial-card border-2 border-border group hover:border-primary transition-all duration-500 cursor-pointer"
                tabIndex={0}
                role="article"
                aria-label={`Testimonial from ${testimonial.name}`}
              >
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <Quote className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>

                {/* Rating */}
                <div className="flex gap-1" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" aria-hidden="true" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary group-hover:scale-110 transition-all duration-300">
                    <AvatarImage src={testimonial.avatar} alt={`${testimonial.name}'s profile picture`} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-muted px-6 py-3 rounded-full">
            <Star className="h-5 w-5 fill-secondary text-secondary" aria-hidden="true" />
            <span className="font-semibold text-foreground">4.9/5 Average Rating</span>
            <span className="text-muted-foreground">from 50,000+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
