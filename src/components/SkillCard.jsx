const SkillCard = ({ title, Icon, color }) => {
  return (
    <div className="w-full lg:w-42 h-26 sm:h-28 lg:h-15 px-3 sm:px-4 border border-espresso/15 bg-tertiary/55 dark:bg-surface/40 hover:bg-tertiary/90 active:bg-tertiary/90 dark:hover:bg-surface/75 dark:active:bg-surface/75 hover:border-espresso/30 active:border-espresso/30 rounded-3xl sm:rounded-4xl lg:rounded-2xl flex items-center gap-2.5 sm:gap-3 hover:shadow-lg active:shadow-lg hover:-translate-y-1 active:-translate-y-1 active:scale-95 transition-all duration-300 hover:shadow-blue-500/15 active:shadow-blue-500/15">
      <Icon size={45} className={`${color} shrink-0 hidden lg:flex`} />
      <Icon size={54} className={`${color} shrink-0 flex lg:hidden`} />
      <span className="font-bold font-sans text-3xl sm:text-4xl lg:text-base text-primary leading-tight">
        {title}
      </span>
    </div>
  );
};

export default SkillCard;
