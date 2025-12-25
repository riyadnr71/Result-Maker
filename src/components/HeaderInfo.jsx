import React from "react";

const HeaderInfo = ({ header, setHeader }) => {
  return (
    <div className="mb-6">
      {/* Logo Upload */}
      <div className="flex justify-center mb-4 print:hidden">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (ev) => setHeader({ ...header, logo: ev.target.result });
              reader.readAsDataURL(file);
            }
          }}
        />
      </div>

      {/* Screen Mode Inputs */}
      <div className="print:hidden text-center">
        {header.logo && <img src={header.logo} alt="School Logo" className="mx-auto mb-2 h-20 w-20 object-contain" />}
        <input
          type="text"
          className="input input-bordered w-full max-w-md mx-auto mb-2"
          placeholder="বিদ্যালয়ের নাম"
          value={header.school}
          onChange={(e) => setHeader({ ...header, school: e.target.value })}
        />
        <input
          type="text"
          className="input input-bordered w-full max-w-md mx-auto mb-2"
          placeholder="শ্রেণি"
          value={header.className}
          onChange={(e) => setHeader({ ...header, className: e.target.value })}
        />
        <input
          type="text"
          className="input input-bordered w-full max-w-md mx-auto"
          placeholder="শাখা"
          value={header.section}
          onChange={(e) => setHeader({ ...header, section: e.target.value })}
        />
      </div>

      {/* Print Mode Header */}
      <div className="hidden print:flex items-center mb-2 gap-4">
        {header.logo && <img src={header.logo} alt="School Logo" className="h-16 w-16 object-contain flex-shrink-0" />}
        <div className="flex flex-col text-center">
          <h1 className="text-3xl font-bold">{header.school}</h1>
          <h2 className="text-xl font-semibold mt-1">
            শ্রেণি {header.className} ({header.section})
          </h2>
        </div>
      </div>

      <hr className="border-black mb-2 print:block hidden" />
    </div>
  );
};

export default HeaderInfo;
