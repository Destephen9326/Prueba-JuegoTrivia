"use client"

import { createContext, useContext, useState, ReactNode } from 'react';

type TriviaContextType = {
  puntaje: number;
  cantidadRespondidas: number;
  agregarPuntos: (puntos: number) => void;
  reiniciarJuego: () => void;
};

const TriviaContext = createContext<TriviaContextType | undefined>(undefined);

export function TriviaProvider({ children }: { children: ReactNode }) {
  const [puntaje, setPuntaje] = useState(0);
  const [cantidadRespondidas, setCantidadRespondidas] = useState(0);

  const agregarPuntos = (puntos: number) => {
    setPuntaje(puntaje + puntos);
    setCantidadRespondidas(cantidadRespondidas + 1);
  };

  const reiniciarJuego = () => {
    setPuntaje(0);
    setCantidadRespondidas(0);
  };

  return (
    <TriviaContext.Provider value={{ puntaje, cantidadRespondidas, agregarPuntos, reiniciarJuego }}>
      {children}
    </TriviaContext.Provider>
  );
}

export function useTrivia() {
  const context = useContext(TriviaContext);
  if (!context) {
    throw new Error('useTrivia debe usarse dentro de TriviaProvider');
  }
  return context;
}