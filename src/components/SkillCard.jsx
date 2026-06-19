import React from 'react';

const SkillCard = ({ title, Icon, color }) => {
  return (
    <div className="h-15 w-40 px-4 border border-foreground/20 rounded-2xl flex items-center gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:shadow-blue-500/20">
      <Icon size={45} className={color} />
      <span className="font-bold font-sans text-[15px]">{title}</span>
    </div>
  );
};

export default SkillCard;