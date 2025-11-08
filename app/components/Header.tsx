"use client"

import { useTrivia } from "../context/TriviaContext";

export default function Header() {
  const { puntaje } = useTrivia();

  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Trivia Game</h1>
        <div className="text-xl">
          Puntaje: {puntaje}
        </div>
      </div>
    </header>
  );
}