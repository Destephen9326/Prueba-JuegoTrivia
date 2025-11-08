import type { Metadata } from "next";
import "./globals.css";
import { TriviaProvider } from "./context/TriviaContext";
import Header from "../app/components/Header";

export const metadata: Metadata = {
  title: "Trivia App",
  description: "Juego de trivia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <TriviaProvider>
          <Header />
          <main className="container mx-auto p-4">
            {children}
          </main>
        </TriviaProvider>
      </body>
    </html>
  );
}