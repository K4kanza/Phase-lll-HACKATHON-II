import React from 'react';
import Link from 'next/link';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in pl-4 pr-4">
      <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6 drop-shadow-sm">
        Master Your Day
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
        Stay organized, focused, and get more done with our powerful yet simple Todo App.
        Track your tasks, manage projects, and achieve your goals.
      </p>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <Link href="/todos" className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:-translate-y-1 hover:shadow-xl">
          Get Started
        </Link>
        <Link href="/signin" className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-full shadow border border-indigo-200 hover:bg-gray-50 transition duration-300 transform hover:-translate-y-1">
          Sign In
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full max-w-6xl">
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
          <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition-colors">Organize Tasks</h3>
          <p className="text-gray-600 leading-relaxed">Keep track of everything in one place. Categorize and prioritize your workflow effortlessly to stay on top of your game.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
          <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-purple-600 transition-colors">Boost Productivity</h3>
          <p className="text-gray-600 leading-relaxed">Focus on what matters most. Set deadlines and never miss a beat with smart reminders designed to keep you moving forward.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
          <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 text-pink-600 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-pink-600 transition-colors">Track Progress</h3>
          <p className="text-gray-600 leading-relaxed">Visualize your achievements and stay motivated as you check off your completed items and reach your milestones.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
