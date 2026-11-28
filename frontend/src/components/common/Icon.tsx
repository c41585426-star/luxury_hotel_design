import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', filled = false }) => (
  <span
    aria-hidden="true"
    className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
  >
    {name}
  </span>
);
