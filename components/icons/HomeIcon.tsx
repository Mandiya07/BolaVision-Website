
import React from 'react';

export const HomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        {...props}
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={1.5} 
        stroke="currentColor"
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a.75.75 0 011.06 0l8.955 8.955a.75.75 0 01-1.06 1.06L12 4.56l-8.69 8.69a.75.75 0 01-1.06-1.061z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75v10.125a1.125 1.125 0 001.125 1.125h3.375v-6.75h3.75v6.75h3.375a1.125 1.125 0 001.125-1.125V9.75M8.25 21V15h7.5v6" />
    </svg>
);
