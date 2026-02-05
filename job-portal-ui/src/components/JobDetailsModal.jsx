// src/components/JobDetailsModal.jsx
export function JobDetailsModal({ job, onClose, onApply }) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl p-8 relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"
        >
          ✕
        </button>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
          <p className="text-purple-600 font-medium">{job.company}</p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-6">
          <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full font-medium">
            {job.type}
          </span>
          <span className="flex items-center gap-1">📍 {job.location}</span>
          <span className="font-semibold text-gray-900">{job.salary}</span>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">About the Role</h3>
          <p className="text-gray-600 leading-relaxed text-sm">{job.description}</p>
        </div>

        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-2">Skills Required</h3>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 border border-gray-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onApply}
            className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors shadow-lg shadow-purple-200"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}

// src/components/SuccessModal.jsx
export function SuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl p-10 text-center w-full max-w-sm shadow-xl relative">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Application Sent!</h2>
        <p className="text-gray-500 mb-8">
          Good luck! We've sent your details to the HR team.
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          Continue Browsing
        </button>
      </div>
    </div>
  );
}