const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-[24px] overflow-hidden animate-pulse">
      <div className="h-[140px] bg-gray-200" />

      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />

        <div className="flex gap-2 mt-2">
          <div className="h-6 w-16 bg-gray-200 rounded" />
          <div className="h-6 w-16 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
