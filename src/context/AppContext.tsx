import { createContext, useState, ReactNode } from "react";

export const AppContext = createContext<any>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<any[]>([]);

  return (
    <AppContext.Provider value={{ data, setData }}>
      {children}
    </AppContext.Provider>
  );
}