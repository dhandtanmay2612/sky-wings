import { useState, useEffect } from "react";

export interface Booking {
  id: string;
  departure: string;
  destination: string;
  departDate: string;
  returnDate: string;
  travelers: number;
  airline: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
  savedAt: string;
}

const STORAGE_KEY = "skywings:bookings";

export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (error) {
        console.error("Error loading bookings:", error);
      }
    }
  };

  const saveBooking = (booking: Omit<Booking, "id" | "savedAt">) => {
    const newBooking: Booking = {
      ...booking,
      id: `booking-${Date.now()}`,
      savedAt: new Date().toISOString(),
    };

    const updated = [...bookings, newBooking];
    setBookings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newBooking;
  };

  const removeBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearAllBookings = () => {
    setBookings([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    bookings,
    saveBooking,
    removeBooking,
    clearAllBookings,
    loadBookings,
  };
};

