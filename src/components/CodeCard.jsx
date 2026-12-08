const CodeCard = ({ title, code }) => {
  return (
    <div className="rounded-3xl overflow-hidden border border-espresso/20 shadow-md bg-tertiary dark:bg-surface w-full h-auto transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 active:scale-[0.99] hover:shadow-lg active:shadow-lg">
      {/* Header */}
      <div className="flex lg:px-4 sm:px-5 lg:py-2.5 sm:py-3 border-b border-espresso/15 items-center bg-surface dark:bg-espresso/75">
        <div className="flex gap-2">
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-red-400"></div>
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-yellow-400"></div>
          <div className="lg:w-3 lg:h-3 sm:h-5 sm:w-5 rounded-full bg-green-400"></div>
        </div>

        <div className="lg:text-[12px] sm:text-4xl font-sans font-bold text-dark/90 dark:text-primary/90 flex justify-center w-full">
          {title}
        </div>
      </div>

      {/* Content */}
      <pre className="p-6 whitespace-pre-wrap wrap-break-word lg:whitespace-pre">
        <code className="text-xl sm:text-[1.75rem] lg:text-base text-dark dark:text-primary/90">
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeCard;
