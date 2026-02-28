import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_5_4 = () => {
  const [answers, setAnswers] = useState({});
  const [showModelAnswers, setShowModelAnswers] = useState(false);

  const questions = [
    {
      id: "q1",
      text: "1. Hiikk hongeefi beelaa adda baasii ibsi.",
      modelAnswer:
        "Hongeen rooba dhabuu ykn bishaan gahaa dhabuudha; beelli immoo hanqina nyaataa hammaataa lubbuu namaafi bineensotaa galaafatudha.",
    },
    {
      id: "q2",
      text: "2. Uumamuu hongeef wantoota sababa ta’an tarreessi.",
      modelAnswer:
        "Jiraachuu dhabuu qunnamtii qilleensaa, manca’iinsa bosonaa, jijjiirama qilleensaa (Global Warming) fi kkf.",
    },
    {
      id: "q3",
      text: "3. Sababa hongeetiin miidhaa namaafi bineensotarratti dhufu tarreessi.",
      modelAnswer:
        "Hanqina bishaanii, dhukkuba, hanqina dheedumsaa, du’a beeyiladaa fi namoota buqqa’insaaf saaxiluu.",
    },
  ];

  const handleInputChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 5.4</h1>
      </header>

      <section className="quiz-section">
        <h2 className="quiz-subtitle">
          Gaaffilee armaan gadiif deebii gabaabaa kenni:
        </h2>

        {questions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{ marginBottom: "20px" }}
          >
            <p className="question-text">
              <strong>{q.text}</strong>
            </p>
            <textarea
              className="answer-input"
              placeholder="Deebii kee asitti barreessi..."
              value={answers[q.id] || ""}
              onChange={(e) => handleInputChange(q.id, e.target.value)}
              style={{
                width: "100%",
                minHeight: "80px",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "10px",
                fontFamily: "inherit",
              }}
            />
            {showModelAnswers && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  backgroundColor: "#e8f5e9",
                  borderRadius: "10px",
                  borderLeft: "4px solid #2e7d32",
                }}
              >
                <small>
                  <strong>Fakkeenya Deebii:</strong> {q.modelAnswer}
                </small>
              </div>
            )}
          </div>
        ))}

        <button
          onClick={() => setShowModelAnswers(!showModelAnswers)}
          className="g-btn-secondary"
          style={{ marginTop: "10px" }}
        >
          {showModelAnswers ? "Deebii Dhoksi" : "Deebii Fakkeenyaa Ilaali"}
        </button>
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "40px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa5/5.4" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/Gilgaala_Boqonnaa_5" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_5_4;
