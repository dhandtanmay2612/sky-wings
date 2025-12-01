import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Users, Search, X, Bookmark } from "lucide-react";
import { isValidDate, isAfterOrEqual, formatFriendly } from "@/utils/dateHelpers";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/utils";
import { useBookings } from "@/hooks/useBookings";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";

interface FormErrors {
  departure?: string;
  destination?: string;
  departDate?: string;
  returnDate?: string;
  travelers?: string;
}

interface SavedFormData {
  departure: string;
  destination: string;
  departDate: string;
  returnDate: string;
  travelers: number;
}

interface FlightResult {
  id: number;
  airline: string;
  departureCity: string;
  destinationCity: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
  departure: string;
  destination: string;
  departDate: string;
  returnDate: string;
  travelers: number;
}

const STORAGE_KEY = "skywings:bookingForm";

const BookingForm = () => {
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorAnnouncement, setErrorAnnouncement] = useState("");
  const [results, setResults] = useState<FlightResult[]>([]);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();
  const { saveBooking } = useBookings();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDepartureSuggestions, setShowDepartureSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);

  // Lightweight list of common cities/airports for typeahead. In a real app, replace with API.
  const cityOptions = useRef<string[]>([
    "Chandigarh (IXC)",
    "Chennai (MAA)",
    "Chicago (ORD)",
    "Chandrapur",
    "Chandannagar",
    "Delhi (DEL)",
    "Mumbai (BOM)",
    "Bengaluru (BLR)",
    "Hyderabad (HYD)",
    "Kolkata (CCU)",
    "Pune (PNQ)",
    "Jaipur (JAI)",
    "Goa (GOI)",
    "Paris (CDG)",
    "Tokyo (HND)",
    "Dubai (DXB)",
    "New York (JFK)",
    "Bali (DPS)",
    "Santorini (JTR)"
  ]);
  const [filteredDeparture, setFilteredDeparture] = useState<string[]>([]);
  const [filteredDestination, setFilteredDestination] = useState<string[]>([]);

  // Load form data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed: SavedFormData = JSON.parse(savedData);
        // Validate and restore fields
        if (parsed.departure) setDeparture(parsed.departure);
        if (parsed.destination) setDestination(parsed.destination);
        if (parsed.departDate && isValidDate(parsed.departDate)) {
          setDepartDate(parsed.departDate);
        }
        if (parsed.returnDate && isValidDate(parsed.returnDate)) {
          setReturnDate(parsed.returnDate);
        }
        if (parsed.travelers && parsed.travelers >= 1) {
          setTravelers(parsed.travelers);
        }
      } catch (error) {
        console.error("Error loading saved form data:", error);
      }
    }

    // Check login status
    const loggedIn = localStorage.getItem("skywings:isLoggedIn");
    setIsLoggedIn(loggedIn === "true");
  }, []);

  // Save form data to localStorage (debounced)
  const saveToLocalStorage = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      const formData: SavedFormData = {
        departure,
        destination,
        departDate,
        returnDate,
        travelers,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }, 200);
  }, [departure, destination, departDate, returnDate, travelers]);

  // Save to localStorage whenever form fields change
  useEffect(() => {
    saveToLocalStorage();
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [saveToLocalStorage]);

  // Clear form and localStorage
  const handleClear = () => {
    setDeparture("");
    setDestination("");
    setDepartDate("");
    setReturnDate("");
    setTravelers(1);
    setErrors({});
    setResults([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const validateForm = (): { isValid: boolean; firstErrorKey?: string } => {
    const newErrors: FormErrors = {};

    // Validate all fields are required
    if (!departure.trim()) {
      newErrors.departure = "Departure location is required";
    }
    if (!destination.trim()) {
      newErrors.destination = "Destination is required";
    }
    if (!departDate) {
      newErrors.departDate = "Departure date is required";
    }
    if (!travelers || travelers < 1) {
      newErrors.travelers = "Number of travelers must be at least 1";
    }

    // Validate returnDate if present
    if (returnDate) {
      if (!isAfterOrEqual(returnDate, departDate)) {
        newErrors.returnDate = "Return date must be after departure date";
      }
    }

    setErrors(newErrors);
    
    // Update error announcement for screen readers
    if (Object.keys(newErrors).length > 0) {
      const errorMessages = Object.values(newErrors).filter(msg => msg);
      setErrorAnnouncement(`Form validation failed: ${errorMessages.join('. ')}`);
      const firstErrorKey = Object.keys(newErrors)[0];
      return { isValid: false, firstErrorKey };
    } else {
      setErrorAnnouncement("");
      return { isValid: true };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateForm();
    if (!validation.isValid) {
      // Focus the first invalid input
      if (validation.firstErrorKey) {
        const firstErrorInput = document.getElementById(validation.firstErrorKey);
        if (firstErrorInput) {
          firstErrorInput.focus();
        }
      }
      return;
    }

    setIsSubmitting(true);
    
    const formData = {
      departure,
      destination,
      departDate,
      returnDate,
      travelers
    };
    
    try {
      // Show searching toast
      toast({
        title: "Searching flights...",
        description: "Please wait while we search for the best flights.",
      });

      // Mock delay to simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate mock flight results
      const mockResults: FlightResult[] = [
        {
          id: 1,
          airline: "Skywings Airlines",
          departureCity: departure,
          destinationCity: destination,
          departureTime: "06:00",
          arrivalTime: "08:30",
          price: 4500 * travelers,
          duration: "2h 30m",
          departure,
          destination,
          departDate,
          returnDate,
          travelers
        },
        {
          id: 2,
          airline: "Global Express",
          departureCity: departure,
          destinationCity: destination,
          departureTime: "10:15",
          arrivalTime: "13:00",
          price: 5200 * travelers,
          duration: "2h 45m",
          departure,
          destination,
          departDate,
          returnDate,
          travelers
        },
        {
          id: 3,
          airline: "Premium Airways",
          departureCity: departure,
          destinationCity: destination,
          departureTime: "14:30",
          arrivalTime: "17:00",
          price: 6800 * travelers,
          duration: "2h 30m",
          departure,
          destination,
          departDate,
          returnDate,
          travelers
        },
        {
          id: 4,
          airline: "Swift Travel",
          departureCity: departure,
          destinationCity: destination,
          departureTime: "18:45",
          arrivalTime: "21:20",
          price: 5100 * travelers,
          duration: "2h 35m",
          departure,
          destination,
          departDate,
          returnDate,
          travelers
        }
      ];

      setResults(mockResults);

      // Show success toast
      toast({
        title: "Search complete!",
        description: `Found ${mockResults.length} flights for your journey.`,
      });
    } catch (error) {
      console.error('Error submitting search:', error);
      toast({
        title: "Search failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    return (
      departure.trim() !== "" &&
      destination.trim() !== "" &&
      departDate !== "" &&
      travelers >= 1 &&
      (!returnDate || isAfterOrEqual(returnDate, departDate))
    );
  };

  const handleSaveFlight = (flight: FlightResult) => {
    if (!isLoggedIn) {
      toast({
        title: "Please log in",
        description: "You need to log in to save flights. Redirecting to login page...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
      return;
    }

    saveBooking({
      departure: flight.departure,
      destination: flight.destination,
      departDate: flight.departDate,
      returnDate: flight.returnDate,
      travelers: flight.travelers,
      airline: flight.airline,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      price: flight.price,
      duration: flight.duration,
    });

    toast({
      title: "Flight saved!",
      description: `${flight.airline} flight saved to your profile.`,
    });
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-white" aria-labelledby="booking-heading">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-5xl">
          {/* Section Header */}
          <AnimatedSection>
            <div className="text-center mb-8 md:mb-12 space-y-4">
              <h2 id="booking-heading" className="text-3xl md:text-5xl font-bold text-foreground">
                Find Your Perfect Flight
              </h2>
              <p className="text-muted-foreground text-lg">
                Search and compare flights from hundreds of airlines worldwide
              </p>
            </div>
          </AnimatedSection>

          {/* Booking Card */}
          <Card className="border-2 shadow-lg">
            <CardHeader className="bg-gradient-sky text-primary-foreground rounded-t-xl">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Search className="h-6 w-6" aria-hidden="true" />
                Book Your Flight
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Visually-hidden aria-live container for assertive error announcements */}
                <div 
                  id="booking-errors" 
                  aria-live="assertive" 
                  aria-atomic="true" 
                  className="sr-only"
                >
                  {errorAnnouncement}
                </div>

                {/* Aria-live container for polite validation messages */}
                <div aria-live="polite" aria-atomic="true" className="sr-only">
                  {Object.values(errors).some(error => error) && (
                    <div>
                      Form validation errors: {Object.values(errors).filter(error => error).join('. ')}
                    </div>
                  )}
                </div>

                {/* Departure Location and Destination */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div 
                    className="space-y-2"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <Label htmlFor="departure" className="text-foreground font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      Departure Location
                    </Label>
                    <motion.div
                      whileFocus={prefersReducedMotion ? {} : { scale: 1.02 }}
                      transition={prefersReducedMotion ? {} : { type: "spring", stiffness: 200 }}
                    >
                      <Input
                      id="departure"
                      name="departure"
                      type="text"
                      placeholder="e.g., New York JFK"
                      value={departure}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDeparture(value);
                        if (errors.departure) setErrors({...errors, departure: undefined});
                        if (value.trim().length >= 2) {
                          const list = cityOptions.current
                            .filter(c => c.toLowerCase().includes(value.toLowerCase()))
                            .slice(0, 8);
                          setFilteredDeparture(list);
                          setShowDepartureSuggestions(list.length > 0);
                          setHighlightIndex(-1);
                        } else {
                          setShowDepartureSuggestions(false);
                        }
                      }}
                      onFocus={() => {
                        if (departure.trim().length >= 2 && filteredDeparture.length > 0) {
                          setShowDepartureSuggestions(true);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (!showDepartureSuggestions) return;
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setHighlightIndex(prev => Math.min(prev + 1, filteredDeparture.length - 1));
                        } else if (e.key === 'ArrowUp') {
                          e.preventDefault();
                          setHighlightIndex(prev => Math.max(prev - 1, 0));
                        } else if (e.key === 'Enter' && highlightIndex >= 0) {
                          e.preventDefault();
                          const choice = filteredDeparture[highlightIndex];
                          setDeparture(choice);
                          setShowDepartureSuggestions(false);
                        } else if (e.key === 'Escape') {
                          setShowDepartureSuggestions(false);
                        }
                      }}
                      onBlur={() => {
                        // Delay to allow click selection
                        setTimeout(() => setShowDepartureSuggestions(false), 150);
                      }}
                      required
                      maxLength={100}
                      className={`h-12 border-2 focus:border-primary ${errors.departure ? 'border-destructive' : ''}`}
                      aria-required="true"
                      aria-invalid={!!errors.departure}
                      aria-describedby={errors.departure ? 'departure-error' : undefined}
                    />
                      {showDepartureSuggestions && (
                        <ul
                          role="listbox"
                          className="mt-2 max-h-56 overflow-auto rounded-md border border-border bg-white shadow-md"
                        >
                          {filteredDeparture.map((item, idx) => (
                            <li
                              key={item}
                              role="option"
                              aria-selected={highlightIndex === idx}
                              className={`px-3 py-2 cursor-pointer hover:bg-accent ${highlightIndex === idx ? 'bg-accent' : ''}`}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setDeparture(item);
                                setShowDepartureSuggestions(false);
                              }}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      {errors.departure && (
                        <p id="departure-error" className="text-sm text-destructive" role="alert">
                          {errors.departure}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                  <motion.div 
                    className="space-y-2"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                  >
                    <Label htmlFor="destination" className="text-foreground font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                      Destination
                    </Label>
                    <motion.div
                      whileFocus={prefersReducedMotion ? {} : { scale: 1.02 }}
                      transition={prefersReducedMotion ? {} : { type: "spring", stiffness: 200 }}
                    >
                      <Input
                      id="destination"
                      name="destination"
                      type="text"
                      placeholder="e.g., Paris CDG"
                      value={destination}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDestination(value);
                        if (errors.destination) setErrors({...errors, destination: undefined});
                        if (value.trim().length >= 2) {
                          const list = cityOptions.current
                            .filter(c => c.toLowerCase().includes(value.toLowerCase()))
                            .slice(0, 8);
                          setFilteredDestination(list);
                          setShowDestinationSuggestions(list.length > 0);
                          setHighlightIndex(-1);
                        } else {
                          setShowDestinationSuggestions(false);
                        }
                      }}
                      onFocus={() => {
                        if (destination.trim().length >= 2 && filteredDestination.length > 0) {
                          setShowDestinationSuggestions(true);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (!showDestinationSuggestions) return;
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setHighlightIndex(prev => Math.min(prev + 1, filteredDestination.length - 1));
                        } else if (e.key === 'ArrowUp') {
                          e.preventDefault();
                          setHighlightIndex(prev => Math.max(prev - 1, 0));
                        } else if (e.key === 'Enter' && highlightIndex >= 0) {
                          e.preventDefault();
                          const choice = filteredDestination[highlightIndex];
                          setDestination(choice);
                          setShowDestinationSuggestions(false);
                        } else if (e.key === 'Escape') {
                          setShowDestinationSuggestions(false);
                        }
                      }}
                      onBlur={() => {
                        setTimeout(() => setShowDestinationSuggestions(false), 150);
                      }}
                      required
                      maxLength={100}
                      className={`h-12 border-2 focus:border-primary ${errors.destination ? 'border-destructive' : ''}`}
                      aria-required="true"
                      aria-invalid={!!errors.destination}
                      aria-describedby={errors.destination ? 'destination-error' : undefined}
                    />
                      {showDestinationSuggestions && (
                        <ul
                          role="listbox"
                          className="mt-2 max-h-56 overflow-auto rounded-md border border-border bg-white shadow-md"
                        >
                          {filteredDestination.map((item, idx) => (
                            <li
                              key={item}
                              role="option"
                              aria-selected={highlightIndex === idx}
                              className={`px-3 py-2 cursor-pointer hover:bg-accent ${highlightIndex === idx ? 'bg-accent' : ''}`}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setDestination(item);
                                setShowDestinationSuggestions(false);
                              }}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      {errors.destination && (
                        <p id="destination-error" className="text-sm text-destructive" role="alert">
                          {errors.destination}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                </div>

                {/* Dates and Travelers */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div 
                    className="space-y-2"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                  >
                    <Label htmlFor="departDate" className="text-foreground font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                      Departure Date
                    </Label>
                    <motion.div
                      whileFocus={prefersReducedMotion ? {} : { scale: 1.02 }}
                      transition={prefersReducedMotion ? {} : { type: "spring", stiffness: 200 }}
                    >
                      <Input
                        id="departDate"
                        name="departDate"
                        type="date"
                        value={departDate}
                        onChange={(e) => {
                          setDepartDate(e.target.value);
                          if (errors.departDate) setErrors({...errors, departDate: undefined});
                        }}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className={`h-12 border-2 focus:border-primary ${errors.departDate ? 'border-destructive' : ''}`}
                        aria-required="true"
                        aria-invalid={!!errors.departDate}
                        aria-describedby={errors.departDate ? 'departDate-error' : undefined}
                      />
                      {errors.departDate && (
                        <p id="departDate-error" className="text-sm text-destructive" role="alert">
                          {errors.departDate}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                  <motion.div 
                    className="space-y-2"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
                  >
                    <Label htmlFor="returnDate" className="text-foreground font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                      Return Date
                    </Label>
                    <motion.div
                      whileFocus={prefersReducedMotion ? {} : { scale: 1.02 }}
                      transition={prefersReducedMotion ? {} : { type: "spring", stiffness: 200 }}
                    >
                      <Input
                        id="returnDate"
                        name="returnDate"
                        type="date"
                        value={returnDate}
                        onChange={(e) => {
                          setReturnDate(e.target.value);
                          if (errors.returnDate) setErrors({...errors, returnDate: undefined});
                        }}
                        min={departDate || new Date().toISOString().split('T')[0]}
                        className={`h-12 border-2 focus:border-primary ${errors.returnDate ? 'border-destructive' : ''}`}
                        aria-invalid={!!errors.returnDate}
                        aria-describedby={errors.returnDate ? 'returnDate-error' : undefined}
                      />
                      {errors.returnDate && (
                        <p id="returnDate-error" className="text-sm text-destructive" role="alert">
                          {errors.returnDate}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                  <motion.div 
                    className="space-y-2"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
                  >
                    <Label htmlFor="travelers" className="text-foreground font-semibold flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                      Number of Travelers
                    </Label>
                    <motion.div
                      whileFocus={prefersReducedMotion ? {} : { scale: 1.02 }}
                      transition={prefersReducedMotion ? {} : { type: "spring", stiffness: 200 }}
                    >
                      <div 
                        className={`h-12 border-2 rounded-md flex items-center gap-2 px-4 focus-within:border-primary ${errors.travelers ? 'border-destructive' : 'border-border'}`}
                        id="travelers"
                        aria-required="true"
                        aria-invalid={!!errors.travelers}
                        aria-describedby={errors.travelers ? 'travelers-error' : undefined}
                      >
                      <button
                        type="button"
                        onClick={() => {
                          setTravelers(prev => Math.max(1, prev - 1));
                          if (errors.travelers) setErrors({...errors, travelers: undefined});
                        }}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setTravelers(prev => Math.max(1, prev - 1));
                            if (errors.travelers) setErrors({...errors, travelers: undefined});
                          }
                        }}
                        aria-label="Decrease number of travelers"
                      >
                        <span className="text-lg font-semibold">−</span>
                      </button>
                      <span className="flex-1 text-center font-semibold min-w-[40px]">
                        {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setTravelers(prev => prev + 1);
                          if (errors.travelers) setErrors({...errors, travelers: undefined});
                        }}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setTravelers(prev => prev + 1);
                            if (errors.travelers) setErrors({...errors, travelers: undefined});
                          }
                        }}
                        aria-label="Increase number of travelers"
                      >
                        <span className="text-lg font-semibold">+</span>
                      </button>
                    </div>
                      {errors.travelers && (
                        <p id="travelers-error" className="text-sm text-destructive" role="alert">
                          {errors.travelers}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                </div>

                {/* Submit Button and Clear Button */}
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <Button 
                    type="submit" 
                    variant="hero" 
                    size="lg" 
                    className="w-full md:w-auto md:min-w-[300px]"
                    disabled={!isFormValid() || isSubmitting}
                  >
                    <Search className="mr-2 h-5 w-5" aria-hidden="true" />
                    {isSubmitting ? 'Searching...' : 'Search Flights'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={handleClear}
                    className="w-full md:w-auto"
                  >
                    <X className="mr-2 h-4 w-4" aria-hidden="true" />
                    Clear
                  </Button>
                </div>
              </form>

              {/* Additional Info */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  All prices include taxes and fees. Book now and save up to 30% on select routes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {results.length > 0 && (
            <div className="mt-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-foreground">Flight Results</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setResults([])}
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear Results
                </Button>
              </div>
              <div className="space-y-4">
                {results.map((flight) => (
                  <Card key={flight.id} className="border-2 hover:border-primary transition-colors">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-xl font-semibold">{flight.airline}</h4>
                            <div className="text-2xl font-bold text-primary">
                              {formatPrice(flight.price)}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-muted-foreground">
                            <div>
                              <span className="text-sm font-semibold">{flight.departureTime}</span>
                              <span className="text-xs ml-1">- {flight.departureCity}</span>
                            </div>
                            <div className="text-center text-xs">{flight.duration}</div>
                            <div>
                              <span className="text-sm font-semibold">{flight.arrivalTime}</span>
                              <span className="text-xs ml-1">- {flight.destinationCity}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="lg" 
                            onClick={() => handleSaveFlight(flight)}
                            aria-label={`Save ${flight.airline} flight to profile`}
                          >
                            <Bookmark className="h-4 w-4 mr-2" />
                            Save Flight
                          </Button>
                          <Button variant="hero" size="lg" className="w-full md:w-auto">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
