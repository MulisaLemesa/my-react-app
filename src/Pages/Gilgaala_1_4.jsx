import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_1_4 = () => {
  const [inputs, setInputs] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const handleInputChange = (id, value) => {
    setInputs((prev) => ({ ...prev, [id]: value }));
  };

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Helper to validate user input against correct numbers
  const checkResult = (id, correctValue) => {
    if (!inputs[id]) return null;
    return inputs[id].trim() === correctValue ? (
      <span style={{ color: "green", fontWeight: "bold", marginLeft: "10px" }}>
        ✅ Sirrii!
      </span>
    ) : (
      <span
        style={{ color: "#e53e3e", fontWeight: "bold", marginLeft: "10px" }}
      >
        ❌ Yaalii deebisi
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 1.4</h1>

      <section>
        <h3 className="section-title">
          I. Gaaffiilee armaan gadiif deebii kenni
        </h3>
        <div className="question-block">
          <p>
            1. Fakkii reektaangilii armaan gadii (Fakkii 1.8) ilaaliitii gaaffii
            qubeewwan “M” fi “O” irratti dhiyaatan hojjedhu.
          </p>

          {/* IMAGE SECTION */}
          <div style={{ textAlign: "center", margin: "20px 0" }}>
            <img
              src="/g14.png"
              alt="Fakkii 1.8"
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
            />
            <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "5px" }}>
              Fakkii 1.8
            </p>
          </div>

          {/* Sub-question a */}
          <div
            style={{
              marginBottom: "30px",
              padding: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            <p>
              <strong>a)</strong> Dheerinni kaartaa irratti “M” fi “O” jidduu
              jiru 4 cm yoo ta’e, fageenyi lafa irraa hammam ta’a?
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <input
                type="text"
                className="input-field"
                placeholder="Fageenya (km)..."
                style={{ width: "200px" }}
                onChange={(e) => handleInputChange("q1a", e.target.value)}
              />
              {checkResult("q1a", "16")}
            </div>

            <button
              className="g-btn-primary"
              onClick={() => toggleAnswer("q1a")}
            >
              {showAnswers["q1a"] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>

            {showAnswers["q1a"] && (
              <div className="ans-box-visible">
                <strong>Deebii: 16 km</strong>
                <p>
                  <em>
                    Shallaggii: $$4 \text{cm} \times 400,000 = 1,600,000 \text
                    {cm} = 16 \text{km}$$
                  </em>
                </p>
              </div>
            )}
          </div>

          {/* Sub-question b */}
          <div style={{ marginBottom: "15px", padding: "10px" }}>
            <p>
              <strong>b)</strong> Reektaangiliin kaartaa irratti muldhatu
              dheerina 6 cm fi dalga 7 cm yoo qabaate, baldhinni lafaa kaartaa
              kana irratti kaafame hammam ta’a?
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <input
                type="text"
                className="input-field"
                placeholder="Baldhina (km²)..."
                style={{ width: "200px" }}
                onChange={(e) => handleInputChange("q1b", e.target.value)}
              />
              {checkResult("q1b", "672")}
            </div>

            <button
              className="g-btn-primary"
              onClick={() => toggleAnswer("q1b")}
            >
              {showAnswers["q1b"] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>

            {showAnswers["q1b"] && (
              <div className="ans-box-visible">
                <strong>Deebii: 672 km²</strong>
                <p>
                  <em>Shallaggii:</em>
                </p>
                <ul>
                  <li>
                    Dheerinna: $6 \text{cm} \times 4 = 24 \text{km}$
                  </li>
                  <li>
                    Dalga: $7 \text{cm} \times 4 = 28 \text{km}$
                  </li>
                  <li>
                    Baldhina: $24 \text{km} \times 28 \text{km} = 672 \text{km}
                    ^2$
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="nav-buttons">
        <Link to="/boqonnaa1/1.3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa1/1.5" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_1_4;
