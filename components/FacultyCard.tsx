import React from 'react';
import { Mail, Award, BookOpen } from 'lucide-react';
import { Faculty } from '../types';

interface FacultyCardProps {
  faculty: Faculty;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({ faculty }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group overflow-hidden flex flex-col h-full">
      <div className="flex p-5 gap-5 items-start">
        <img 
          src={faculty.image} 
          alt={faculty.name} 
          className="w-20 h-20 rounded-full object-cover border-2 border-gray-100 group-hover:border-klu-red transition-colors"
        />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-klu-red transition-colors">
            {faculty.name}
          </h3>
          <p className="text-sm font-medium text-klu-red mb-1">{faculty.designation}</p>
          <p className="text-xs text-gray-500 mb-3">{faculty.qualification}</p>
          
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <BookOpen size={12} className="text-gray-400" />
              <span className="truncate">{faculty.specialization}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Mail size={12} className="text-gray-400" />
              <span className="truncate">{faculty.email}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-auto border-t border-gray-50 bg-gray-50/50 px-5 py-2 flex justify-end">
        <button className="text-xs font-semibold text-klu-red hover:underline">View Profile &rarr;</button>
      </div>
    </div>
  );
};