
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`w-12 h-1 bg-[#C5A059] mb-4 ${centered ? 'mx-auto' : ''}`}></div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-stone-500 max-w-2xl text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
