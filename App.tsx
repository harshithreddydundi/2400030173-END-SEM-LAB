import React, { useState } from 'react';
import { DEPARTMENTS } from './constants';
import { Layout } from './components/Layout';
import { HeroSection } from './components/HeroSection';
import { FacultyCard } from './components/FacultyCard';
import { ContactInfo } from './components/ContactInfo';
import { Target, Lightbulb, Users } from 'lucide-react';

const App: React.FC = () => {
  // Simulate routing by state since we want a fast SPA feel
  const [activeDeptId, setActiveDeptId] = useState<string>(DEPARTMENTS[0].id);

  const activeDept = DEPARTMENTS.find(d => d.id === activeDeptId) || DEPARTMENTS[0];

  return (
    <Layout 
      departments={DEPARTMENTS} 
      currentDeptId={activeDeptId} 
      onSelectDept={setActiveDeptId}
    >
      <HeroSection department={activeDept} />

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Main Info */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* About Section */}
            <section id="about" className="animate-fade-in-up">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-klu-red rounded-sm"></span>
                About the Department
              </h2>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-gray-700 leading-relaxed text-lg">
                {activeDept.description}
              </div>
            </section>

            {/* Vision & Mission */}
            <section className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-900 text-white p-6 rounded-lg shadow-md relative overflow-hidden">
                <Target className="absolute top-4 right-4 text-white opacity-10 w-16 h-16" />
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Target size={20} /> Vision
                </h3>
                <p className="text-red-100 italic leading-relaxed">"{activeDept.vision}"</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb size={20} className="text-klu-red" /> Mission
                </h3>
                <ul className="space-y-2">
                  {activeDept.mission.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-klu-red rounded-full flex-shrink-0"></span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Faculty Section */}
            <section id="faculty">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-2 h-8 bg-klu-red rounded-sm"></span>
                  Our Faculty
                </h2>
                <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {activeDept.faculty.length} Members
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeDept.faculty.map(f => (
                  <FacultyCard key={f.id} faculty={f} />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            {/* HOD Message */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="h-2 bg-klu-red"></div>
              <div className="p-6 text-center">
                <div className="relative inline-block mb-4">
                  <img 
                    src={activeDept.hod.image} 
                    alt={activeDept.hod.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                  />
                  <div className="absolute bottom-0 right-0 bg-klu-red text-white p-1 rounded-full border-2 border-white">
                    <Users size={12} />
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900">{activeDept.hod.name}</h4>
                <p className="text-xs font-bold text-klu-red uppercase tracking-wider mb-4">Head of Department</p>
                <div className="text-sm text-gray-600 italic relative px-2">
                  <span className="text-4xl text-gray-200 absolute -top-4 -left-2">"</span>
                  {activeDept.hod.message}
                  <span className="text-4xl text-gray-200 absolute -bottom-6 -right-2">"</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-gray-800 text-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold mb-4 text-lg">Quick Access</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="block py-2 px-3 bg-gray-700 hover:bg-klu-red rounded transition-colors">Course Curriculum</a></li>
                <li><a href="#" className="block py-2 px-3 bg-gray-700 hover:bg-klu-red rounded transition-colors">Academic Calendar</a></li>
                <li><a href="#" className="block py-2 px-3 bg-gray-700 hover:bg-klu-red rounded transition-colors">Research Publications</a></li>
                <li><a href="#" className="block py-2 px-3 bg-gray-700 hover:bg-klu-red rounded transition-colors">Student Achievements</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <ContactInfo contact={activeDept.contact} />
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default App;