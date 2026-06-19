import React from "react";

const CodeCard = ({ title, code }) => {
  return (
    <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm bg-white w-full max-w-112.5 h-auto transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <div className="flex px-4 py-2 border-b border-black/10 items-center bg-foreground/15">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>

        <div className="text-[12px] font-sans font-bold flex justify-center w-full">
          {title}
        </div>
      </div>

      {/* Content */}
      <pre className="p-6 overflow-x-auto">
        <code className="text-sm md:text-base">
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeCard;