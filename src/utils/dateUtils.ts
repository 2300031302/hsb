export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));
  
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

export const isTimeSlotAvailable = (
  providerAvailability: any[],
  selectedDate: string,
  selectedTime: string,
  existingBookings: any[]
): boolean => {
  // Check if the provider has availability for this date and time
  const dayAvailability = providerAvailability.find(
    availability => availability.date === selectedDate
  );
  
  if (!dayAvailability || !dayAvailability.timeSlots.includes(selectedTime)) {
    return false;
  }

  // Check if there's already a booking for this date and time
  const hasConflict = existingBookings.some(
    booking => 
      booking.date === selectedDate && 
      booking.time === selectedTime &&
      booking.status !== 'cancelled'
  );

  return !hasConflict;
};

export const getAvailableDates = (providerAvailability: any[]): string[] => {
  return providerAvailability.map(availability => availability.date);
};

export const getAvailableTimesForDate = (
  providerAvailability: any[],
  selectedDate: string,
  existingBookings: any[]
): string[] => {
  const dayAvailability = providerAvailability.find(
    availability => availability.date === selectedDate
  );
  
  if (!dayAvailability) return [];

  // Filter out booked time slots
  return dayAvailability.timeSlots.filter((timeSlot: string) => {
    const hasConflict = existingBookings.some(
      booking => 
        booking.date === selectedDate && 
        booking.time === timeSlot &&
        booking.status !== 'cancelled'
    );
    return !hasConflict;
  });
};