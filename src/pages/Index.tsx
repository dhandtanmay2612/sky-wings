import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PopularDestinations from "@/components/PopularDestinations";
import JourneyHighlights from "@/components/JourneyHighlights";
import BookingForm from "@/components/BookingForm";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import PageTransition from "@/components/PageTransition";

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <ScrollProgress />
        <Navbar />
      <main id="main-content">
        <div id="home">
          <HeroSection />
        </div>
        <div id="destinations">
          <PopularDestinations />
        </div>
        <JourneyHighlights />
        <div id="booking">
          <BookingForm />
        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
      </main>
      <div id="footer">
        <Footer />
      </div>
    </div>
    </PageTransition>
  );
};

export default Index;
