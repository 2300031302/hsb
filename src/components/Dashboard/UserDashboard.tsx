import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Star, MessageSquare } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useBookings, BookingWithDetails } from '../../hooks/useBookings';
import { formatDate, formatTime } from '../../utils/dateUtils';
import GlassCard from '../UI/GlassCard';
import LoadingSpinner from '../UI/LoadingSpinner';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const { bookings, loading, getUpcomingBookings, getPastBookings } = useBookings(user?.id);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingBookings = getUpcomingBookings();
  const pastBookings = getPastBookings();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'in-progress':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'completed':
        return 'text-green-700 bg-green-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const BookingCard: React.FC<{ booking: BookingWithDetails }> = ({ booking }) => (
    <GlassCard className="p-6 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start space-x-4">
        <img
          src={booking.service.image}
          alt={booking.service.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{booking.service.name}</h3>
              <p className="text-gray-600">{booking.provider.name}</p>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(booking.status)}
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(booking.date)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(booking.time)}</span>
            </div>
          </div>

          {booking.notes && (
            <div className="mt-2 p-2 bg-white/50 rounded-lg">
              <div className="flex items-start space-x-2">
                <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5" />
                <p className="text-sm text-gray-600">{booking.notes}</p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-4">
            <div className="text-lg font-semibold text-gray-800">
              ${booking.totalAmount}
            </div>
            <div className="flex items-center space-x-2">
              {booking.status === 'completed' && (
                <button className="flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700 transition-colors duration-200">
                  <Star className="w-4 h-4" />
                  <span>Rate Service</span>
                </button>
              )}
              {booking.status === 'pending' && (
                <button className="text-sm text-red-600 hover:text-red-700 transition-colors duration-200">
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <GlassCard className="p-6">
        <div className="flex items-center space-x-4">
          <img
            src={user?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'}
            alt={user?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600">Manage your bookings and track your services</p>
          </div>
        </div>
      </GlassCard>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6 text-center">
          <div className="text-3xl font-bold text-purple-600">{upcomingBookings.length}</div>
          <div className="text-gray-600 mt-1">Upcoming Bookings</div>
        </GlassCard>
        <GlassCard className="p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{pastBookings.length}</div>
          <div className="text-gray-600 mt-1">Completed Services</div>
        </GlassCard>
        <GlassCard className="p-6 text-center">
          <div className="text-3xl font-bold text-green-600">
            ${pastBookings.reduce((sum, booking) => sum + booking.totalAmount, 0)}
          </div>
          <div className="text-gray-600 mt-1">Total Spent</div>
        </GlassCard>
      </div>

      {/* Bookings Section */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">My Bookings</h2>
          <div className="flex space-x-1 bg-white/50 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Upcoming ({upcomingBookings.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'past'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Past ({pastBookings.length})
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {activeTab === 'upcoming' ? (
            upcomingBookings.length > 0 ? (
              upcomingBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">No upcoming bookings</h3>
                <p className="text-gray-500">Book a service to see it here</p>
              </div>
            )
          ) : (
            pastBookings.length > 0 ? (
              pastBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">No past bookings</h3>
                <p className="text-gray-500">Your completed services will appear here</p>
              </div>
            )
          )}
        </div>
      </GlassCard>
    </div>
  );
};

export default UserDashboard;