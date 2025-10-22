import React from 'react';

// This component now renders the official BolaVision logo as text.
export const OfficialBolaVisionLogo: React.FC<React.HTMLAttributes<HTMLSpanElement>> = (props) => (
  <span 
    {...props}
    className={`text-bolavision-green font-black tracking-tighter ${props.className || ''}`}
    >
    BolaVision
  </span>
);