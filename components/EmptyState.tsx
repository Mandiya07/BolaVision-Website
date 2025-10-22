
import React from 'react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  message: string;
  children?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, message, children }) => {
    return (
        <div className="text-center py-10 px-6">
            <div className="mx-auto h-12 w-12 text-gray-500">
                {icon}
            </div>
            <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-gray-400">{message}</p>
            {children && <div className="mt-6">{children}</div>}
        </div>
    );
};

export default EmptyState;
