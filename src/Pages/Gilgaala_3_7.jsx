import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_5 = () => {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.5</h1>
        <p className="quiz-subtitle">Eegumsa fi Kunuunsa Qabeenya Uumamaa</p>
      </header>

      {/* SECTION I: DEEBII GABAABAA */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">I. Gaaffiilee Deebii Gabaabaa</h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <div style={{ marginBottom: "20px" }}>
            <p>
              <strong>
                1. Garaagarummaa eegumsaafi kunuunsa qabeenya uumamaa barreessi.
              </strong>
            </p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <p>
              <strong>
                2. Sochii hawaasaafi hojiilee oomishaa qabeenya uumamaa miidhan
                tarreessi.
              </strong>
            </p>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <p>
              <strong>
                3. Biyyoota Afrikaa bahaa qabeenya bineensota bosonaa irraa
                galii guddaa argatan tarreessi.
              </strong>
            </p>
          </div>

          <button
            className="g-btn-primary"
            onClick={() => setShowAnswers(!showAnswers)}
            style={{ marginTop: "10px", cursor: "pointer" }}
          >
            {showAnswers ? "Deebii Dhoksi" : "Deebii Ilaali"}
          </button>

          {showAnswers && (
            <div
              className="answer-box"
              style={{
                marginTop: "20px",
                padding: "15px",
                borderLeft: "5px solid #2e7d32",
                backgroundColor: "#f1f8e9",
                lineHeight: "1.6",
              }}
            >
              <p>
                <strong>Deebii 1:</strong>
                <em>Eegumsi (Preservation)</em> qabeenya uumamaa tuqaa tokko
                malee akka jiruun eeguu yoo ta'u,
                <em>Kunuunsi (Conservation)</em> garuu qabeenya uumamaa bifa
                itti fufiinsa qabuun (sustainable way) faayidaa irra oolchuudha.
              </p>

              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 2:</strong>
                Ciramuu bosonaa, qonna baballisuu, hammaa ol dheechisuu, adamsaa
                bineensotaa seeraan alaa, fi baballina magaalaafi warshaalee
                (faalama naannoo).
              </p>

              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 3:</strong>
                Keeniyaa, Taanzaaniyaa, fi Ugaandaan qabeenya bineensota bosonaa
                (pariikaalee) irraa galii dalagaa tajaajila tuuriizimiitiin
                argatu.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link
          to="/boqonnaa3/3.8"
          className="g-btn-secondary"
          style={{
            textDecoration: "none",
            padding: "10px",
            background: "#95a5a6",
            color: "#fff",
            borderRadius: "5px",
          }}
        >
          ← Duubatti
        </Link>
        <Link
          to="/Gilgaala_xumura_3"
          className="g-btn-primary"
          style={{
            textDecoration: "none",
            padding: "10px",
            background: "#3498db",
            color: "#fff",
            borderRadius: "5px",
          }}
        >
          Itti aanu
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_5;
