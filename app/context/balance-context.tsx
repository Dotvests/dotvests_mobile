// app/context/balance-context.tsx
import React, { createContext, useContext, useState } from 'react';

type BalanceContextType = {
  balance: number;
  setBalance: (value: number) => void;
};

const BalanceContext = createContext<BalanceContextType | null>(null);

export const BalanceProvider = ({ children }: { children: React.ReactNode }) => {
  const [balance, setBalance] = useState(1245680.75); // initial mock balance

  return (
    <BalanceContext.Provider value={{ balance, setBalance }}>
      {children}
    </BalanceContext.Provider>
  );
};

export const useBalance = () => {
  const context = useContext(BalanceContext);
  if (!context) throw new Error('useBalance must be used within a BalanceProvider');
  return context;
};
