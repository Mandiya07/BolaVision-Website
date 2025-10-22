import React, { useState, createContext, useContext, ReactNode } from 'react';

interface TabsContextType {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('This component must be used within a <Tabs> component.');
  }
  return context;
};

export const Tabs: React.FC<{ children: ReactNode; defaultIndex?: number }> = ({ children, defaultIndex = 0 }) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabList: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className="border-b border-gray-700">
      <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
        {React.Children.toArray(children).filter(Boolean)}
      </nav>
    </div>
  );
};

export const Tab: React.FC<{ children: ReactNode; index: number }> = ({ children, index }) => {
  const { activeIndex, setActiveIndex } = useTabs();
  const isActive = activeIndex === index;

  const classes = isActive
    ? 'border-bolavision-gold text-bolavision-gold whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm'
    : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm';

  return (
    <button onClick={() => setActiveIndex(index)} className={classes}>
      {children}
    </button>
  );
};

export const TabPanels: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { activeIndex } = useTabs();
  const panels = React.Children.toArray(children).filter(Boolean);
  return <div className="py-8">{panels[activeIndex]}</div>;
};

export const TabPanel: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <>{children}</>;
};
