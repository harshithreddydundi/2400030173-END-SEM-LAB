import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Department } from '../types';

interface ContactInfoProps {
  contact: Department['contact'];
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ contact }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-klu-red">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Department</h3>
      <div className="space-y-6">
        <div className="flex items-start gap-4 group">
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-klu-red group-hover:bg-klu-red group-hover:text-white transition-colors">
            <Mail size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Email Us</p>
            <a href={`mailto:${contact.email}`} className="text-base text-gray-800 font-medium hover:text-klu-red transition-colors">
              {contact.email}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 group">
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-klu-red group-hover:bg-klu-red group-hover:text-white transition-colors">
            <Phone size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Call Us</p>
            <a href={`tel:${contact.phone}`} className="text-base text-gray-800 font-medium hover:text-klu-red transition-colors">
              {contact.phone}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 group">
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-klu-red group-hover:bg-klu-red group-hover:text-white transition-colors">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Visit Us</p>
            <p className="text-base text-gray-800 font-medium leading-snug">
              {contact.location}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};