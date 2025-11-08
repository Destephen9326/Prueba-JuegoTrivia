"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTrivia } from "./context/TriviaContext";

type Pregunta = {
  idPregunta: string;
  descripcionPregunta: string;
  opcionRespuesta1: boolean;
  opcionRespuesta2: boolean;
  respuestaCorrecta: boolean;
  puntajePregunta: number;
};

export default function Home() {
  const router = useRouter();
  const { agregarPuntos, cantidadRespondidas } = useTrivia();
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [indicePreguntaActual, setIndicePreguntaActual] = useState(0);
  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState<boolean | null>(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  useEffect(() => {
    const listadoPreguntas: Pregunta[] = [
      {
        idPregunta: "1",
        descripcionPregunta: "La capital de Francia es Paris",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 10
      },
      {
        idPregunta: "2",
        descripcionPregunta: "El sol gira alrededor de la Tierra",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: false,
        puntajePregunta: 10
      },
      {
        idPregunta: "3",
        descripcionPregunta: "Los gatos son mamiferos",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 10
      },
      {
        idPregunta: "4",
        descripcionPregunta: "El agua hierve a 50 grados centigrados",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: false,
        puntajePregunta: 10
      },
      {
        idPregunta: "5",
        descripcionPregunta: "JavaScript es un lenguaje de programacion",
        opcionRespuesta1: true,
        opcionRespuesta2: false,
        respuestaCorrecta: true,
        puntajePregunta: 10
      }
    ];
    setPreguntas(listadoPreguntas);
  }, []);

  const manejarRespuesta = (respuesta: boolean) => {
    setRespuestaSeleccionada(respuesta);
    setMostrarResultado(true);
    
    const preguntaActual = preguntas[indicePreguntaActual];
    if (respuesta === preguntaActual.respuestaCorrecta) {
      agregarPuntos(preguntaActual.puntajePregunta);
    } else {
      agregarPuntos(0);
    }
  };

  const siguientePregunta = () => {
    if (indicePreguntaActual < preguntas.length - 1) {
      setIndicePreguntaActual(indicePreguntaActual + 1);
      setRespuestaSeleccionada(null);
      setMostrarResultado(false);
    } else {
      router.push("/results");
    }
  };

  if (preguntas.length === 0) {
    return <div>Cargando preguntas...</div>;
  }

  const preguntaActual = preguntas[indicePreguntaActual];

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <div className="mb-4">
          <span className="text-black font-bold">Pregunta {indicePreguntaActual + 1} de {preguntas.length}</span>
        </div>
        
        <h2 className="text-2xl font-bold mb-6 text-black">{preguntaActual.descripcionPregunta}</h2>
        
        <div className="space-y-4">
                      <button
            onClick={() => manejarRespuesta(preguntaActual.opcionRespuesta1)}
            disabled={mostrarResultado}
            className={`w-full p-4 text-left font-bold border-2 rounded-lg transition ${
              mostrarResultado && respuestaSeleccionada === preguntaActual.opcionRespuesta1
                ? respuestaSeleccionada === preguntaActual.respuestaCorrecta
                  ? "bg-green-100 border-green-500 text-green-800"
                  : "bg-red-100 border-red-500 text-red-800"
                : "border-gray-300 hover:border-blue-500 bg-gray-100 text-black"
            } ${mostrarResultado ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            Verdadero
          </button>
          
          <button
            onClick={() => manejarRespuesta(preguntaActual.opcionRespuesta2)}
            disabled={mostrarResultado}
            className={`w-full p-4 text-left font-bold border-2 rounded-lg transition ${
              mostrarResultado && respuestaSeleccionada === preguntaActual.opcionRespuesta2
                ? respuestaSeleccionada === preguntaActual.respuestaCorrecta
                  ? "bg-green-100 border-green-500 text-green-800"
                  : "bg-red-100 border-red-500 text-red-800"
                : "border-gray-300 hover:border-blue-500 bg-gray-100 text-black"
            } ${mostrarResultado ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            Falso
          </button>
        </div>

        {mostrarResultado && (
          <div className="mt-6">
            <p className={`text-lg font-semibold ${
              respuestaSeleccionada === preguntaActual.respuestaCorrecta 
                ? "text-green-600" 
                : "text-red-600"
            }`}>
              {respuestaSeleccionada === preguntaActual.respuestaCorrecta 
                ? "¡Correcto! +" + preguntaActual.puntajePregunta + " puntos" 
                : "Incorrecto. La respuesta era: " + (preguntaActual.respuestaCorrecta ? "Verdadero" : "Falso")}
            </p>
            
            <button
              onClick={siguientePregunta}
              className="mt-4 w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
            >
              {indicePreguntaActual < preguntas.length - 1 ? "Siguiente Pregunta" : "Ver Resultados"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}