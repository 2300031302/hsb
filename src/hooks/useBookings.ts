import { useState, useEffect } from 'react';
import { Booking, Service, Provider } from '../types';
import bookingsData from '../data/bookings.json';
import servicesData from '../data/services.json';
import providersData from '../data/providers.json';

export interface BookingWithDetails extends Booking {
  service: Service;
  provider: Provider;
}

export const useBookings = (userId?: string) => {
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = () => {
      setLoading(true);
      
      // Filter bookings by user if userId is provided
      const filteredBookings = userId 
        ? bookingsData.filter(booking => booking.userId === userId)
        : bookingsData;

      // Enrich bookings with service and provider details
      const enrichedBookings = filteredBookings.map(booking => {
        const service = servicesData.find(s => s.id === booking.serviceId);
        const provider = providersData.find(p => p.id === booking.providerId);
        
        return {
          ...booking,
          service: service!,
          provider: provider!
        };
      });

      setBookings(enrichedBookings);
      setLoading(false);
    };

    loadBookings();
  }, [userId]);

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `booking_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // In a real app, this would be an API call
    const service = servicesData.find(s => s.id === newBooking.serviceId);
    const provider = providersData.find(p => p.id === newBooking.providerId);

    const enrichedBooking: BookingWithDetails = {
      ...newBooking,
      service: service!,
      provider: provider!
    };

    setBookings(prev => [...prev, enrichedBooking]);
    return enrichedBooking;
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status, updatedAt: new Date().toISOString() }
          : booking
      )
    );
  };

  const getUpcomingBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const bookingDate = new Date(`${booking.date}T${booking.time}`);
      return bookingDate > now && booking.status !== 'cancelled';
    });
  };

  const getPastBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const bookingDate = new Date(`${booking.date}T${booking.time}`);
      return bookingDate <= now || booking.status === 'completed';
    });
  };

  return {
    bookings,
    loading,
    createBooking,
    updateBookingStatus,
    getUpcomingBookings,
    getPastBookings
  };
};