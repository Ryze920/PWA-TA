// src/components/User/CopyrightFooter.jsx

const CopyrightFooter = () => {
  const year = new Date().getFullYear();

  return (
    <div className="w-full px-4 py-4 flex flex-col items-center gap-1.5 border-t border-gray-100 bg-[#f6f7f9]">
      {/* Divider dot row */}
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span
          className="text-[10px] font-bold uppercase tracking-widest"
          style={{ color: "#008282" }}
        >
          Wisataku
        </span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
      </div>

      {/* Copyright line */}
      <p className="text-[11px] text-gray-400 font-medium text-center leading-relaxed">
        © {year} Wisataku Negeri Kahyangan
      </p>

      {/* Sub line */}
      <p className="text-[10px] text-gray-300 font-medium text-center">
        Hak cipta dilindungi · Seluruh konten adalah milik Negeri Kahyangan
      </p>
    </div>
  );
};

export default CopyrightFooter;
