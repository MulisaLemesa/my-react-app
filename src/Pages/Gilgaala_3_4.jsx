import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_4 = () => {
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.4</h1>
        <p className="quiz-subtitle">Albuuda Afrikaa Bahaa</p>
      </header>

      {/* SECTION I: DEEBII GABAABAA */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">I. Gaaffiilee Deebii Gabaabaa</h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p style={{ marginBottom: "15px" }}>
            <strong>
              1. Gosoota albuudaa gurguddoo Afrikaa bahaatti argaman barreessi.
            </strong>
          </p>
          <p style={{ marginBottom: "15px" }}>
            <strong>
              2. Rakkoowwan albuuda baasuufi itti fayyadamuu waliin wal qabatu
              barreessi.
            </strong>
          </p>

          <button
            className="g-btn-primary"
            onClick={() => setShowShortAnswers(!showShortAnswers)}
            style={{ cursor: "pointer", padding: "10px 20px" }}
          >
            {showShortAnswers ? "Deebii Dhoksi" : "Deebii Ilaali"}
          </button>

          {showShortAnswers && (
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
                <strong>Deebii 1:</strong> Gosootni albuudaa gurguddoo Afrikaa
                Bahaa keessatti argaman: Warqee (Gold), Dayimandii (Diamond),
                Ashaboo (Salt), Kaabili/Gaas uumamaa, Meetaalota (Copper,
                Nickel), fi Soda Ash (Magnesium).
              </p>

              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 2:</strong> Rakkoowwan gurguddoo albuuda baasuu
                waliin wal qabatan:
              </p>
              <ul>
                <li>Hanqina teeknoolojii ammayyaa.</li>
                <li>Hanqina kaappitaalaa (maallaqa gahaa).</li>
                <li>
                  Lolaa fi tasgabbii dhabuu naannoo albuudni jiruutti mul'atu.
                </li>
                <li>Hanqina madda annisaa (humna elektiriikii).</li>
                <li>Faalama naannoo albuuda baasuun wal qabatu.</li>
              </ul>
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
          to="/boqonnaa3/3.5"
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
          to="/boqonnaa3/3.6"
          className="g-btn-primary"
          style={{
            textDecoration: "none",
            padding: "10px",
            background: "#3498db",
            color: "#fff",
            borderRadius: "5px",
          }}
        >
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_4;
