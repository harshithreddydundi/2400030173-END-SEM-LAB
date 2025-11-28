import React from 'react';
import { GraduationCap, Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Department } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  departments: Department[];
  currentDeptId: string;
  onSelectDept: (id: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, departments, currentDeptId, onSelectDept }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800 font-sans">
      {/* Top Bar */}
      <div className="bg-klu-dark text-white text-xs py-2 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><Phone size={12} /> +91 863-2399999</span>
          <span className="flex items-center gap-1"><Mail size={12} /> info@kluniversity.in</span>
        </div>
        <div className="flex gap-3">
          <a href="#" className="hover:text-gray-300">Alumni</a>
          <a href="#" className="hover:text-gray-300">Careers</a>
          <a href="#" className="hover:text-gray-300">Login</a>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-klu-red text-white flex items-center justify-center rounded-sm shadow-sm">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-klu-red leading-none tracking-tight">KL UNIVERSITY</h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">Vijayawada | Hyderabad</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-6 text-sm font-semibold text-gray-700">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => onSelectDept(dept.id)}
                className={`transition-colors duration-200 uppercase text-xs tracking-wider pb-1 border-b-2 ${
                  currentDeptId === dept.id 
                  ? 'border-klu-red text-klu-red' 
                  : 'border-transparent hover:border-gray-300'
                }`}
              >
                {dept.id}
              </button>
            ))}
            <button className="text-gray-500 hover:text-klu-red">ADMISSIONS</button>
            <button className="text-gray-500 hover:text-klu-red">RESEARCH</button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-2">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => {
                  onSelectDept(dept.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-6 py-3 text-sm font-medium ${
                  currentDeptId === dept.id ? 'bg-klu-light text-klu-red' : 'text-gray-700'
                }`}
              >
                Department of {dept.slug.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-12 pb-6">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">KL University</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are committed to imparting quality education and fostering a culture of research and innovation.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><a href="#" className="hover:text-white">Academic Calendar</a></li>
              <li><a href="#" className="hover:text-white">Examinations</a></li>
              <li><a href="#" className="hover:text-white">Student Portal</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Contact</h3>
            <ul className="text-gray-400 text-sm space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Green Fields, Vaddeswaram,<br/>Guntur District, A.P., INDIA.</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} />
                <span>0863-2399999</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-klu-red transition"><Facebook size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-klu-red transition"><Twitter size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-klu-red transition"><Linkedin size={16} /></a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-600 text-xs border-t border-gray-800 pt-6">
          &copy; {new Date().getFullYear()} KL University. All rights reserved.
        </div>
      </footer>
    </div>
  );
};