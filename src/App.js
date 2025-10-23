import React, { useState } from "react";

function App() {
  const [displayText, setDisplayText] = useState("10 Things That Require Zero Talent");

  const handleClick = (key) => {
    const messages = {
      1: "Being On Time",
      2: "Making An Effort",
      3: "Being High Energy",
      4: "Having A Positive Attitude",
      5: "Being Passionate",
      6: "Using Good Body Language",
      7: "Being Coachable",
      8: "Doing A Little Extra",
      9: "Being Prepared",
      0: "Having A Strong Work Ethic",
      NAME: "REDEN LOBO JR",
      SUBJ: "C-PCIT9",
    };
    setDisplayText(messages[key]);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      <h1>REDEN LOBO JR - IT3B</h1>
      <h3>{displayText}</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gap: "10px",
          justifyContent: "center",
          marginTop: "30px",
        }}
      >
        {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
          <button
            key={num}
            style={{
              padding: "15px",
              backgroundColor: "#ddd",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
            onClick={() => handleClick(num)}
          >
            {num}
          </button>
        ))}

        <button
          style={{
            padding: "15px",
            backgroundColor: "#ddd",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={() => handleClick("NAME")}
        >
          NAME
        </button>

        <button
          style={{
            padding: "15px",
            backgroundColor: "#ddd",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={() => handleClick(0)}
        >
          0
        </button>

        <button
          style={{
            padding: "15px",
            backgroundColor: "#ddd",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={() => handleClick("SUBJ")}
        >
          SUBJ
        </button>
      </div>
    </div>
  );
}

export default App;