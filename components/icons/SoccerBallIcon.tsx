import React from 'react';

export const SoccerBallIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563V9.333a2.52 2.52 0 012.33-2.493c.31-.028.62.028.91.139a2.52 2.52 0 011.66,1.439l.75 1.5M9 9.563c-1.35.347-2.25 1.5-2.25 2.937v.25c0 1.438.9 2.59 2.25 2.937M15 9.563c1.35.347 2.25 1.5 2.25 2.937v.25c0 1.438-.9 2.59-2.25 2.937m0-5.874c.31.028.62-.028.91-.139a2.52 2.52 0 011.66-1.439l.75-1.5M9 15.188c1.35-.347 2.25-1.5 2.25-2.937v-.25c0-1.438-.9-2.59-2.25-2.937m6 5.874c-1.35-.347-2.25-1.5-2.25-2.937v-.25c0-1.438.9-2.59 2.25-2.937M9 15.188l-1.007.448a2.52 2.52 0 01-2.617-1.439l-.75-1.5M15 15.188l1.007.448a2.52 2.52 0 002.617-1.439l.75-1.5" />
  </svg>
);