
import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center" style={{ minHeight: 'calc(100vh - 160px)'}}>
    <div className="animate-spin rounded-full h-24 w-24 border-t-2 border-b-2 border-bolavision-gold"></div>
  </div>
);

export default LoadingSpinner;
