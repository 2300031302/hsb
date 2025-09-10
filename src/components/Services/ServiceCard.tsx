import React from 'react';
import { Clock, DollarSign, Star } from 'lucide-react';
import { Service } from '../../types';
import GlassCard from '../UI/GlassCard';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  return (
    <GlassCard hover className="p-6 cursor-pointer" onClick={() => onSelect(service)}>
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
            {service.category}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-gray-800">{service.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{service.description}</p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{service.duration} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4" />
            <span className="font-semibold text-gray-800">${service.price}</span>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Features:</h4>
          <div className="flex flex-wrap gap-1">
            {service.features.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="bg-white/50 text-gray-600 px-2 py-1 rounded-md text-xs"
              >
                {feature}
              </span>
            ))}
            {service.features.length > 3 && (
              <span className="text-xs text-gray-500">
                +{service.features.length - 3} more
              </span>
            )}
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105">
          Book Now
        </button>
      </div>
    </GlassCard>
  );
};

export default ServiceCard;