import React from "react";

const CodeCard = ({ title, code }) => {
  return (
    <div className="rounded-3xl overflow-hidden border border-black/10 shadow-sm bg-tertiary/60 w-full lg:h-auto sm:h-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:-translate-y-5 active:shadow-lg">
      {/* Header */}
      <div className="flex lg:px-4 sm:px-5 lg:py-2 sm:py-3 border-b border-black/10 items-center bg-background">
        <div className="flex gap-2">
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-red-400"></div>
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-yellow-400"></div>
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-green-400"></div>
        </div>

        <div className="lg:text-[12px] sm:text-4xl font-sans font-bold flex justify-center w-full">
          {title}
        </div>
      </div>

      {/* Content */}
      <pre className="p-6 overflow-x-auto">
        <code className="lg:text-base sm:text-4xl sm:text-black/80">
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeCard;