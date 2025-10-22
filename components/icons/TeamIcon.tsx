import React from 'react';

export const TeamIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962c.566-.16-1.168.356-1.168.356m0 0a3 3 0 01.168 4.963 12.082 12.082 0 01-5.168 0 3 3 0 01.168-4.963m9.342 2.162a3 3 0 00-4.682-2.72 9.094 9.094 0 003.741-.479m0 0c-.58.192-.58.549 0 .634a12.083 12.083 0 01-5.168 0c-.58-.192-.58-.549 0-.634a9.094 9.094 0 015.168 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 8.716A7.5 7.5 0 0112 15m-9.752-6.284A7.5 7.5 0 0112 15m0 0a7.5 7.5 0 01-9.752-6.284M12 15a7.5 7.5 0 019.752-6.284" />
  </svg>
);
