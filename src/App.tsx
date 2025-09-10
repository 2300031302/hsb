import React, { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider, useNotifications } from './contexts/NotificationContext';
import { useAuth } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import Hero from './components/Home/Hero';
import FeaturedServices from './components/Home/FeaturedServices';
import HowItWorks from './components/Home/HowItWorks';
import AuthForm from './components/Auth/AuthForm';
import ServiceGrid from './components/Services/ServiceGrid';
import ProviderList from './components/Providers/ProviderList';
import BookingForm from './components/Booking/BookingForm';
import UserDashboard from './components/Dashboard/UserDashboard';
import NotificationToast from './components/UI/NotificationToast';
import { Service, Provider } from './types';
import servicesData from './data/services.json';
import providersData from './data/providers.json';

type Page = 'home' | 'services' | 'providers' | 'booking' | 'dashboard' | 'auth';

interface AppState {
  currentPage: Page;
  selectedService: Service | null;
  selectedProvider: Provider | null;
}

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const { notifications, removeNotification } = useNotifications();
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'home',
    selectedService: null,
    selectedProvider: null
  });

  const services = servicesData as Service[];
  const providers = providersData as Provider[];

  const navigateTo = (page: Page, service?: Service, provider?: Provider) => {
    setAppState({
      currentPage: page,
      selectedService: service || null,
      selectedProvider: provider || null
    });
  };

  const handleServiceSelect = (service: Service) => {
    navigateTo('providers', service);
  };

  const handleProviderSelect = (provider: Provider) => {
    if (!user) {
      navigateTo('auth');
      return;
    }
    setAppState(prev => ({
      ...prev,
      currentPage: 'booking',
      selectedProvider: provider
    }));
  };

  const handleBookingSuccess = () => {
    navigateTo('dashboard');
  };

  const handleAuthSuccess = () => {
    navigateTo('home');
  };

  const renderCurrentPage = () => {
    switch (appState.currentPage) {
      case 'home':
        return (
          <div>
            <Hero onGetStarted={() => navigateTo('services')} />
            <FeaturedServices 
              services={services}
              onServiceSelect={handleServiceSelect}
              onViewAll={() => navigateTo('services')}
            />
            <HowItWorks />
          </div>
        );
      
      case 'services':
        return (
          <div className="pt-20 px-4 py-12">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    Our Services
                  </span>
                </h1>
                <p className="text-xl text-gray-600">
                  Professional home services at your fingertips
                </p>
              </div>
              <ServiceGrid 
                services={services}
                onServiceSelect={handleServiceSelect}
              />
            </div>
          </div>
        );
      
      case 'providers':
        return appState.selectedService ? (
          <div className="pt-20 px-4 py-12">
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => navigateTo('services')}
                className="mb-6 text-purple-600 hover:text-purple-700 transition-colors duration-200"
              >
                ← Back to Services
              </button>
              <ProviderList
                providers={providers}
                selectedService={appState.selectedService}
                onProviderSelect={handleProviderSelect}
              />
            </div>
          </div>
        ) : null;
      
      case 'booking':
        return appState.selectedService && appState.selectedProvider ? (
          <div className="pt-20 px-4 py-12">
            <div className="max-w-2xl mx-auto">
              <BookingForm
                service={appState.selectedService}
                provider={appState.selectedProvider}
                onSuccess={handleBookingSuccess}
                onBack={() => navigateTo('providers', appState.selectedService)}
              />
            </div>
          </div>
        ) : null;
      
      case 'dashboard':
        return user ? (
          <div className="pt-20 px-4 py-12">
            <div className="max-w-6xl mx-auto">
              <UserDashboard />
            </div>
          </div>
        ) : null;
      
      case 'auth':
        return (
          <div className="pt-20">
            <AuthForm onSuccess={handleAuthSuccess} />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
      <Header 
        currentPage={appState.currentPage}
        onNavigate={(page) => navigateTo(page as Page)}
      />
      
      <main>
        {renderCurrentPage()}
      </main>

      {/* Notifications */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        {notifications.map(notification => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;