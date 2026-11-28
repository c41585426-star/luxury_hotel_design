import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => (
  <div className={`flex flex-col gap-space-xs ${align === 'center' ? 'items-center text-center' : ''}`}>
    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
      {eyebrow}
    </span>
    <h2 className="font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-headline-lg-mobile text-on-surface font-normal">
      {title}
    </h2>
    {subtitle && (
      <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">{subtitle}</p>
    )}
  </div>
);
