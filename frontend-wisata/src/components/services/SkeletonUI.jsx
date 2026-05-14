// src/components/services/SkeletonUI.jsx

export const SkeletonBanner = () => {
  return (
    <div className="w-full h-44 md:h-72 lg:h-80 bg-gray-200 animate-pulse rounded-2xl md:rounded-3xl shadow-sm" />
  );
};

export const SkeletonTicket = () => {
  return (
    <div className="min-w-[148px] bg-white rounded-[20px] overflow-hidden border border-black/[0.07] flex-shrink-0 snap-center animate-pulse">
      <div className="h-[110px] bg-gray-200 w-full" />
      <div className="p-2.5 pb-3 space-y-3">
        <div className="h-3 bg-gray-200 rounded w-3/4" />
        <div className="h-2 bg-gray-200 rounded w-1/2" />
        <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-50">
          <div className="h-3 bg-gray-200 rounded w-1/3" />
          <div className="h-6 w-12 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonDestination = () => {
  return (
    <div className="flex gap-3 bg-white rounded-[20px] p-3 border border-black/[0.07] items-center animate-pulse">
      <div className="w-[72px] h-[72px] rounded-2xl bg-gray-200 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="h-2 bg-gray-200 rounded w-1/2" />
      </div>
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <div className="h-3 bg-gray-200 rounded w-16" />
        <div className="w-7 h-7 rounded-[10px] bg-gray-200" />
      </div>
    </div>
  );
};
