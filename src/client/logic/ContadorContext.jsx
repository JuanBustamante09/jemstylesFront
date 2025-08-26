import React, { createContext, useState } from 'react';

// 1. Crear el contexto
export const ContadorContext = createContext();

export function ContadorProvider({ children }) {
  const [contador, setContador] = useState(0);
  const [refreshBag, setRefreshBag] = useState(0)
  const [selectCategorie, setSelectCategorie] = useState("")

  return (
    <ContadorContext.Provider value={{ contador, setContador, refreshBag, setRefreshBag }}>
      {children}
    </ContadorContext.Provider>
  );
}
