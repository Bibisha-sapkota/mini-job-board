export function SuccessModal({ onClose }) {
return (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
<div className="bg-white rounded-xl p-8 text-center w-full max-w-sm">
<div className="w-14 h-14 mx-auto rounded-full bg-green-500 flex items-center justify-center text-white text-2xl">
✓
</div>
<h2 className="text-lg font-semibold mt-4">Application Submitted!</h2>
<p className="text-sm text-gray-600 mt-2">
Your application has been successfully submitted.
</p>
<button
onClick={onClose}
className="mt-6 w-full py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
>
Continue Browsing
</button>
</div>
</div>
);
}