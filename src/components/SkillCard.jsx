const SkillCard = ({ title, Icon, color }) => {
  return (
    <div className="w-full lg:w-42 h-26 sm:h-28 lg:h-15 px-3 sm:px-4 border border-foreground/20 rounded-3xl sm:rounded-4xl lg:rounded-2xl flex items-center gap-2.5 sm:gap-3 hover:shadow-lg active:shadow-lg hover:-translate-y-1 active:-translate-y-1 transition-all duration-300 hover:shadow-blue-500/20 active:shadow-blue-500/20">
      <Icon size={45} className={`${color} shrink-0 hidden lg:flex`} />
      <Icon size={54} className={`${color} shrink-0 flex lg:hidden`} />
      <span className="font-bold font-sans text-3xl sm:text-4xl lg:text-base leading-tight">
        {title}
      </span>
    </div>
  );
};

export default SkillCard;
