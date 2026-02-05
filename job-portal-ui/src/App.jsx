// src/App.jsx
import { useState } from "react";
import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import { JobDetailsModal } from "./components/JobDetailsModal";
import { SuccessModal } from "./components/SuccessModal";

export default function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">JobBoard</span>
          </div>
          {/* Optional Right Nav Items */}
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-purple-600 transition-colors">Find Jobs</a>
            <a href="#" className="hover:text-purple-600 transition-colors">Companies</a>
            <a href="#" className="hover:text-purple-600 transition-colors">Salaries</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-16 pb-12 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-purple-50 px-4 py-1.5 rounded-full text-sm font-medium text-purple-600 mb-6">
            ✨ Discover 500+ opportunities
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-gray-900">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Dream Job</span>
          </h1>
          
          <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto leading-relaxed">
            Connect with top companies and unlock your career potential with opportunities tailored just for you.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto shadow-sm">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by job title, company, or location..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-purple-500 shadow-sm text-gray-600 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-20 w-full flex-grow">
        <div className="flex justify-between items-center mb-6 mt-8">
          <h2 className="text-xl font-bold text-gray-900">Available Jobs</h2>
          <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-500 font-medium">
            {filteredJobs.length} jobs found
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onView={setSelectedJob} />
          ))}
          {filteredJobs.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-400">
              No jobs found matching your search.
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-bold text-gray-900">JobBoard</span>
          </div>
          <p className="text-sm text-gray-500">
             Crafted with  using React & Tailwind CSS.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <JobDetailsModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onApply={() => {
          setSelectedJob(null);
          setShowSuccess(true);
        }}
      />

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </div>
  );
}