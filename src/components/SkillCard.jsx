import React from 'react';

const SkillCard = ({ title, Icon, color }) => {
  return (
    <div className="lg:h-15 sm:h-25 lg:w-40 sm:w-70 px-4 border border-foreground/20 lg:rounded-2xl sm:rounded-4xl flex items-center gap-3 hover:shadow-lg active:shadow-lg hover:-translate-y-1 active:-translate-y-1 transition-all duration-300 hover:shadow-blue-500/20 active:shadow-blue-500/20">
      <Icon size={45} className={`${color} sm:hidden lg:flex`} />
      <Icon size={60} className={`${color} lg:hidden sm:flex`} />
      <span className="font-bold font-sans lg:text-[15px] sm:text-4xl">{title}</span>
    </div>
  );
};

export default SkillCard;