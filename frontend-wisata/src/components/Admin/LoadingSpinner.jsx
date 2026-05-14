// src/components/UI/LoadingSpinner.jsx
const LoadingSpinner = ({ text = "Memuat data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 w-full h-full">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-[#008080]"></div>
      <p className="mt-4 text-gray-500 font-medium animate-pulse">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
