import React, { useState, useMemo } from 'react';
import { Calendar, Clock, CreditCard, User, MessageSquare } from 'lucide-react';
import { Service, Provider, Booking } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { useBookings } from '../../hooks/useBookings';
import { getAvailableDates, getAvailableTimesForDate, formatDate, formatTime } from '../../utils/dateUtils';
import GlassCard from '../UI/GlassCard';
import LoadingSpinner from '../UI/LoadingSpinner';
import bookingsData from '../../data/bookings.json';

interface BookingFormProps {
  service: Service;
  provider: Provider;
  onSuccess: () => void;
  onBack: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ service, provider, onSuccess, onBack }) => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const { createBooking } = useBookings();
  
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  const availableDates = useMemo(() => {
    return getAvailableDates(provider.availability);
  }, [provider.availability]);

  const availableTimes = useMemo(() => {
    if (!selectedDate) return [];
    return getAvailableTimesForDate(provider.availability, selectedDate, bookingsData);
  }, [selectedDate, provider.availability]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime(''); // Reset time when date changes
  };

  const handleBookingSubmit = async () => {
    if (!user || !selectedDate || !selectedTime) {
      addNotification({
        type: 'error',
        title: 'Missing Information',
        message: 'Please select both date and time for your appointment.'
      });
      return;
    }

    setShowPayment(true);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      const bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'> = {
        userId: user.id,
        providerId: provider.id,
        serviceId: service.id,
        date: selectedDate,
        time: selectedTime,
        status: 'pending',
        totalAmount: service.price,
        paymentStatus: 'paid',
        notes: notes.trim() || undefined
      };

      const newBooking = createBooking(bookingData);

      addNotification({
        type: 'success',
        title: 'Booking Confirmed!',
        message: `Your appointment with ${provider.name} has been booked for ${formatDate(selectedDate)} at ${formatTime(selectedTime)}.`
      });

      onSuccess();
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Booking Failed',
        message: 'There was an error processing your booking. Please try again.'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (showPayment) {
    return (
      <div className="space-y-6">
        <GlassCard className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <CreditCard className="w-6 h-6 mr-2" />
            Payment Details
          </h2>

          {/* Booking Summary */}
          <div className="bg-white/50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Service:</span>
                <span className="font-medium">{service.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Provider:</span>
                <span className="font-medium">{provider.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-medium">{formatDate(selectedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="font-medium">{formatTime(selectedTime)}</span>
              </div>
              <div className="flex justify-between border-t pt-2 font-semibold">
                <span>Total:</span>
                <span>${service.price}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handlePaymentSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                value={paymentData.cardholderName}
                onChange={(e) => setPaymentData(prev => ({ ...prev, cardholderName: e.target.value }))}
                required
                className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: e.target.value }))}
                required
                className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, cvv: e.target.value }))}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={() => setShowPayment(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessing ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span className="ml-2">Processing...</span>
                  </>
                ) : (
                  `Pay $${service.price}`
                )}
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Provider & Service Info */}
      <GlassCard className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={provider.avatar}
            alt={provider.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h2 className="text-xl font-bold text-gray-800">{provider.name}</h2>
            <p className="text-gray-600">{service.name}</p>
            <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
              <span>${service.price}</span>
              <span>•</span>
              <span>{service.duration} minutes</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Booking Form */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Select Date & Time
        </h3>

        <div className="space-y-6">
          {/* Date Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Available Dates
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {availableDates.map(date => (
                <button
                  key={date}
                  onClick={() => handleDateChange(date)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                    selectedDate === date
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent'
                      : 'bg-white/50 border-white/30 text-gray-700 hover:bg-white/70'
                  }`}
                >
                  {formatDate(date)}
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          {selectedDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Available Times
              </label>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {availableTimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      selectedTime === time
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent'
                        : 'bg-white/50 border-white/30 text-gray-700 hover:bg-white/70'
                    }`}
                  >
                    {formatTime(time)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes (Optional)
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                placeholder="Any special requirements or notes for the provider..."
              />
            </div>
          </div>
        </div>

        <div className="flex space-x-4 pt-6">
          <button
            onClick={onBack}
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
          >
            Back
          </button>
          <button
            onClick={handleBookingSubmit}
            disabled={!selectedDate || !selectedTime}
            className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Payment
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default BookingForm;