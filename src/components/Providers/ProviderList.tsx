import React, { useState, useMemo } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { Provider, Service } from '../../types';
import ProviderCard from './ProviderCard';
import GlassCard from '../UI/GlassCard';

interface ProviderListProps {
  providers: Provider[];
  selectedService: Service;
  onProviderSelect: (provider: Provider) => void;
}

const ProviderList: React.FC<ProviderListProps> = ({ 
  providers, 
  selectedService, 
  onProviderSelect 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'reviewCount'>('rating');

  const filteredProviders = useMemo(() => {
    let filtered = providers.filter(provider => {
      // Check if provider offers the selected service
      const offersService = provider.services.includes(selectedService.id);
      
      // Check search term
      const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           provider.specialization.some(spec => 
                             spec.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      
      // Check minimum rating
      const meetsRating = provider.rating >= minRating;
      
      return offersService && matchesSearch && meetsRating;
    });

    // Sort providers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'experience':
          return b.experience - a.experience;
        case 'reviewCount':
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [providers, selectedService.id, searchTerm, minRating, sortBy]);

  return (
    <div className="space-y-6">
      {/* Service Info */}
      <GlassCard className="p-6">
        <div className="flex items-center space-x-4">
          <img
            src={selectedService.image}
            alt={selectedService.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{selectedService.name}</h2>
            <p className="text-gray-600">{selectedService.description}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <span>${selectedService.price}</span>
              <span>•</span>
              <span>{selectedService.duration} minutes</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Filters */}
      <GlassCard className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search providers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Rating Filter */}
          <div className="relative">
            <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full pl-10 pr-4 py-2 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value={0}>All Ratings</option>
              <option value={4}>4+ Stars</option>
              <option value={4.5}>4.5+ Stars</option>
              <option value={4.8}>4.8+ Stars</option>
            </select>
          </div>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'rating' | 'experience' | 'reviewCount')}
            className="w-full px-4 py-2 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
          >
            <option value="rating">Highest Rated</option>
            <option value="experience">Most Experienced</option>
            <option value="reviewCount">Most Reviews</option>
          </select>
        </div>
      </GlassCard>

      {/* Results Count */}
      <div className="text-gray-600">
        {filteredProviders.length} provider{filteredProviders.length !== 1 ? 's' : ''} available for {selectedService.name}
      </div>

      {/* Providers List */}
      <div className="space-y-4">
        {filteredProviders.map(provider => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            onSelect={onProviderSelect}
          />
        ))}
      </div>

      {filteredProviders.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No providers found</div>
          <p className="text-gray-400 mt-2">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default ProviderList;