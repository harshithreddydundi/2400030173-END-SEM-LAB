import React from 'react';
import { Department } from '../types';

interface HeroSectionProps {
  department: Department;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ department }) => {
  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gray-900">
        <img 
          src={department.heroImage} 
          alt={department.name} 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative h-full container mx-auto px-6 flex flex-col justify-end pb-16">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 bg-klu-red text-white text-xs font-bold tracking-wider uppercase mb-4 rounded-sm">
            Academic Department
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {department.name}
          </h1>
          <p className="text-lg text-gray-200 leading-relaxed max-w-2xl">
            {department.description.substring(0, 150)}...
          </p>
        </div>
      </div>
    </div>
  );
};