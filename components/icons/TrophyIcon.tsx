import React from 'react';

export const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        {...props}
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
        strokeWidth={1.5}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 011.05-5.983 9.75 9.75 0 018.9-5.983h.01c2.909 0 5.62.96 7.84 2.65l-.33 1.638a2.25 2.25 0 01-2.12 2.12H18a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75h2.25a.75.75 0 00.75-.75v-2.252a3.75 3.75 0 00-3.32-3.642 9.75 9.75 0 00-9.75-9.75H7.5A9.75 9.75 0 002.25 12.75v4.5a3.75 3.75 0 003.75 3.75h9.75a.75.75 0 00.75-.75V18a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75v-.75a.75.75 0 00-.75-.75H16.5z" />
    </svg>
);
