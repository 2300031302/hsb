import React from 'react';
import { Star, MapPin, CheckCircle, Clock } from 'lucide-react';
import { Provider } from '../../types';
import GlassCard from '../UI/GlassCard';

interface ProviderCardProps {
  provider: Provider;
  onSelect: (provider: Provider) => void;
}

const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onSelect }) => {
  return (
    <GlassCard hover className="p-6 cursor-pointer" onClick={() => onSelect(provider)}>
      <div className="flex items-start space-x-4">
        <div className="relative">
          <img
            src={provider.avatar}
            alt={provider.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          {provider.verified && (
            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 truncate">{provider.name}</h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{provider.rating}</span>
              <span className="text-sm text-gray-500">({provider.reviewCount})</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-1">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{provider.location}</span>
          </div>

          <p className="text-sm text-gray-600 mt-2 line-clamp-2">{provider.description}</p>

          <div className="mt-3">
            <div className="flex flex-wrap gap-1">
              {provider.specialization.map((spec, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-2 py-1 rounded-md text-xs font-medium"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{provider.experience} years exp.</span>
            </div>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105">
              Select Provider
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProviderCard;