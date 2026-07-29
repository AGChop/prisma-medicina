import React, { createContext, useContext, useState } from 'react';
import type { Rol } from '../types';

interface RoleContextType {
  rol: Rol;
  setRol: (rol: Rol) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rol, setRol] = useState<Rol>('Residente'); // Default to Residente as requested

  return (
    <RoleContext.Provider value={{ rol, setRol }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole debe ser utilizado dentro de un RoleProvider');
  }
  return context;
};
