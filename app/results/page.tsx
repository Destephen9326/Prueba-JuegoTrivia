"use client"

import { useRouter } from "next/navigation";
import { useTrivia } from "../context/TriviaContext";

export default function Results() {
  const router = useRouter();
  const { puntaje, cantidadRespondidas, reiniciarJuego } = useTrivia();

  const handleReiniciar = () => {
    reiniciarJuego();
    router.push("/");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">¡Juego Terminado!</h1>
        
        <div className="my-8">
          <p className="text-gray-600 mb-2">Tu puntaje final:</p>
          <p className="text-6xl font-bold text-blue-600">{puntaje}</p>
          <p className="text-gray-600 mt-4">
            Respondiste {cantidadRespondidas} preguntas
          </p>
        </div>

        <button
          onClick={handleReiniciar}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-lg"
        >
          Jugar de Nuevo
        </button>
      </div>
    </div>
  );
}