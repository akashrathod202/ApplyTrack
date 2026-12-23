function StatusCelebration({ celebration, onClose }) {
    if (!celebration) return null;
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={celebration.title}
          className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl"
        >
          <div className="mb-4 text-6xl">
            {celebration.kind === "offer" ? "🏆" : "🎉"}
          </div>
  
          <h2 className="text-2xl font-bold text-gray-900">
            {celebration.title}
          </h2>
  
          <p className="mt-3 text-gray-600">
            {celebration.message}
          </p>
  
          <button
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            {celebration.buttonText}
          </button>
        </div>
      </div>
    );
  }
  
  export default StatusCelebration;