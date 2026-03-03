import { useState, useEffect } from "react";

function generarEscenarioIA(): string {
  const eventos = [
    "Se detecta formación de nubes cumulonimbus intensas.",
    "La humedad atmosférica supera el 85%.",
    "Una corriente fría entra en contacto con aire cálido.",
    "El radar detecta nubosidad densa en expansión."
  ];

  const riesgos = [
    "Posible tormenta eléctrica.",
    "Alta probabilidad de lluvia intensa.",
    "Riesgo de granizo.",
    "Probable aumento de vientos fuertes."
  ];

  const evento = eventos[Math.floor(Math.random() * eventos.length)];
  const riesgo = riesgos[Math.floor(Math.random() * riesgos.length)];

  return `${evento} ${riesgo}`;
}

export default function App() {
  const [escenario, setEscenario] = useState<string>("");
  const [puntaje, setPuntaje] = useState<number>(50);
  const [nivel, setNivel] = useState<number>(1);
  const [mensaje, setMensaje] = useState<string>("");

  useEffect(() => {
    setEscenario(generarEscenarioIA());
  }, []);

  function tomarDecision(tipo: string) {
    if (puntaje === 0 || puntaje === 100) return; // Bloquear si ya terminó el juego

    let cambio = 0;

    if (escenario.includes("tormenta") && tipo === "alerta") cambio = 15;
    else if (escenario.includes("lluvia") && tipo === "drenaje") cambio = 15;
    else if (escenario.includes("granizo") && tipo === "proteger") cambio = 15;
    else if (escenario.includes("vientos") && tipo === "cerrar") cambio = 15;
    else cambio = -10;

    const nuevo = Math.max(0, Math.min(100, puntaje + cambio));
    setPuntaje(nuevo);

    if (nuevo >= 80) setMensaje("🌟 Excelente gestión climática con IA predictiva.");
    else if (nuevo >= 40) setMensaje("⚖️ Gestión aceptable, pero puedes mejorar.");
    else setMensaje("🚨 La ciudad sufrió consecuencias climáticas.");

    setNivel(nivel + 1);
    setEscenario(generarEscenarioIA());
  }

  function reiniciarJuego() {
    setPuntaje(50);
    setNivel(1);
    setMensaje("");
    setEscenario(generarEscenarioIA());
  }

  return (
    <div style={{ 
      minHeight: "100vh",
      backgroundColor: "#dbeafe",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial"
    }}>
      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        width: "500px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}>
        <h2 style={{ textAlign: "center" }}>
          ☁️ IA Nubes: Gestión Climática Inteligente
        </h2>

        <p style={{
          background: "#f0f9ff",
          padding: "15px",
          borderRadius: "10px",
          minHeight: "60px"
        }}>
          {escenario}
        </p>

        <div style={{ marginTop: "15px" }}>
          <button onClick={() => tomarDecision("alerta")}>Emitir alerta temprana</button><br/><br/>
          <button onClick={() => tomarDecision("drenaje")}>Activar sistema de drenaje</button><br/><br/>
          <button onClick={() => tomarDecision("proteger")}>Proteger infraestructura</button><br/><br/>
          <button onClick={() => tomarDecision("cerrar")}>Cerrar espacios públicos</button>
        </div>

        <div style={{ marginTop: "20px" }}>
          <div style={{
            height: "15px",
            background: "#e5e7eb",
            borderRadius: "10px"
          }}>
            <div style={{
              width: puntaje + "%",
              height: "15px",
              background: puntaje >= 80 ? "#22c55e" : puntaje >= 40 ? "#3b82f6" : "#ef4444",
              borderRadius: "10px",
              transition: "width 0.5s ease"
            }}></div>
          </div>
          <p>Precisión de la IA: {puntaje}%</p>
        </div>

        <p>Nivel: {nivel}</p>
        <p>{mensaje}</p>

        {(puntaje === 0 || puntaje === 100) && (
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <p>{puntaje === 0 ? "💀 Fin del juego: la ciudad colapsó." : "🏆 ¡Victoria total! La IA salvó la ciudad."}</p>
            <button onClick={reiniciarJuego}>🔄 Reiniciar juego</button>
          </div>
        )}
      </div>
    </div>
  );
}
