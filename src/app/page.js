'use client'; 

import React, { useState, useEffect} from "react";



function Luz({ color, isOn }) {
  const styles = {
    width: "60px",
    height: "60px",
    margin: "10px",
    borderRadius: "50%",
    backgroundColor: isOn ? color : "#555",
    boxShadow: isOn ? `0 0 20px ${color}` : "none",
    transition: "background-color 0.3s",
  };
  return <div style={styles}></div>;
}


export default function LuzesLargada() {
  const numLuzes = 3; 
  const tempoEntreLuzes = 1000; 

  const [fase, setFase] = useState("parado"); 
  const [luzesAtivas, setLuzesAtivas] = useState(0);

  
  useEffect(() => {
    if (fase === "acendendo") {
      if (luzesAtivas < numLuzes) {
        const timer = setTimeout(() => {
          setLuzesAtivas((prev) => prev + 1);
        }, tempoEntreLuzes);
        return () => clearTimeout(timer);
      } else {
      
        const timer = setTimeout(() => {
          setFase("go");
        }, tempoEntreLuzes);
        return () => clearTimeout(timer);
      }
    }
  }, [fase, luzesAtivas]);

 
  function iniciarCorrida() {
    setLuzesAtivas(0);
    setFase("acendendo");
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Luzes da Largada</h1>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {}
        {Array.from({ length: numLuzes }).map((_, i) => (
          <Luz key={i} color="red" isOn={i < luzesAtivas} />
        ))}
        {}
        <Luz color="green" isOn={fase === "go"} />
      </div>
      {fase === "go" && (
        <h2 style={{ color: "green", marginTop: "10px" }}>GO!</h2>
      )}
      <button
        onClick={iniciarCorrida}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Iniciar Corrida
      </button>
    </div>
  );
}

