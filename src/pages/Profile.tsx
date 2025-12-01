import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBookings, Booking } from "@/hooks/useBookings";
import { User, Trash2, MapPin, Calendar, Users } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { bookings, removeBooking } = useBookings();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("skywings:isLoggedIn");
    if (isLoggedIn !== "true") {
      navigate("/login");
      return;
    }

    // Load user data
    const userData = localStorage.getItem("skywings:user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setUserName(user.name);
        setUserEmail(user.email);
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    }
  }, [navigate]);

  const handleRemoveBooking = (booking: Booking) => {
    removeBooking(booking.id);
    toast({
      title: "Booking removed",
      description: `Removed booking for ${booking.departure} → ${booking.destination}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 pt-20 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-gradient-sky p-4 rounded-full">
                  <User className="h-12 w-12 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-3xl">{userName || "User"}</CardTitle>
                  <p className="text-muted-foreground mt-1">{userEmail}</p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Saved Bookings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Calendar className="h-6 w-6" />
                Saved Bookings
              </CardTitle>
              <p className="text-muted-foreground">
                {bookings.length === 0
                  ? "You haven't saved any bookings yet."
                  : `You have ${bookings.length} saved booking${bookings.length !== 1 ? "s" : ""}`}
              </p>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No saved bookings found.</p>
                  <Link to="/">
                    <Button variant="outline">
                      Browse Flights
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <Card key={booking.id} className="border-2">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="text-xl font-semibold">{booking.airline}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {formatPrice(booking.price)}
                                </p>
                              </div>
                              <div className="text-2xl font-bold text-primary">
                                {formatPrice(booking.price)}
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span className="font-semibold">{booking.departure}</span>
                                <span className="text-muted-foreground">→</span>
                                <span className="font-semibold">{booking.destination}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.departDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                <span>{booking.travelers} Traveler{booking.travelers !== 1 ? "s" : ""}</span>
                              </div>
                              <div>
                                <span>Flight Time: {booking.duration}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Button
                              variant="destructive"
                              size="lg"
                              onClick={() => handleRemoveBooking(booking)}
                              className="w-full md:w-auto"
                              aria-label={`Remove booking for ${booking.departure} to ${booking.destination}`}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;

