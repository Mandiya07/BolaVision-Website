import React from 'react';

export const CardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M3.75 2.25A1.5 1.5 0 002.25 3.75v16.5a1.5 1.5 0 001.5 1.5h6.75a1.5 1.5 0 001.5-1.5V3.75a1.5 1.5 0 00-1.5-1.5H3.75z" />
  </svg>
);