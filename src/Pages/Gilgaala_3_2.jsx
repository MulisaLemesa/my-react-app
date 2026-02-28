import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_2 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  const quizQuestions = [
    {
      id: "q1",
      text: "1. Kanneen armaan gadii keessaa qabeenya uumamaa kan hin taane kami?",
      options: [
        { key: "A", text: "Bishaan", isCorrect: false },
        { key: "B", text: "Ifa Aduu", isCorrect: false },
        { key: "C", text: "Biyyee", isCorrect: false },
        { key: "D", text: "Elektirikii", isCorrect: true },
      ],
    },
    {
      id: "q2",
      text: "2. Gosoota biyyee armaan gadii keessaa kan bal’inaan oomisha midhaaniif mijataa ta’e isa kami?",
      options: [
        { key: "A", text: "Liitooslosii", isCorrect: false },
        { key: "B", text: "Akriisolsii", isCorrect: false },
        { key: "C", text: "Niitoosolsii", isCorrect: true },
        { key: "D", text: "Vertiisolsii", isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "3. Dhiqama biyyeef sababa kan ta’e kami?",
      options: [
        { key: "A", text: "Ciramuu bosonaa", isCorrect: false },
        { key: "B", text: "Baay’achuu ummataa", isCorrect: false },
        { key: "C", text: "Irraan gadee qotuu", isCorrect: false },
        { key: "D", text: "Hunduu deebiidha", isCorrect: true },
      ],
    },
    {
      id: "q4",
      text: "4. Kanneen armaan gadii keessaa biyyeen amala suphee qabu isa kami?",
      options: [
        { key: "A", text: "Niitoosolsii", isCorrect: false },
        { key: "B", text: "Vertiisolsii", isCorrect: true },
        { key: "C", text: "Akriisolsii", isCorrect: false },
        { key: "D", text: "Liitoosolsii", isCorrect: false },
      ],
    },
  ];

  const handleSelect = (qId, key, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { key, isCorrect } }));
  };

  const renderFeedback = (qId) => {
    const selection = selections[qId];
    if (!selection) return null;
    return (
      <span
        style={{
          marginLeft: "15px",
          color: selection.isCorrect ? "#2e7d32" : "#d32f2f",
          fontWeight: "bold",
        }}
      >
        {selection.isCorrect
          ? "✅ Deebii sirriidha!"
          : "❌ Dogoggora, irra deebii yaali."}
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.2</h1>
        <p className="quiz-subtitle">
          I. Gaaffilee armaan gadiif deebii sirrii ta’e filachuun deebisi.
        </p>
      </header>

      <section className="quiz-section">
        {quizQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p className="question-text">
              <strong>{q.text}</strong>
            </p>
            <div className="options-list">
              {q.options.map((opt) => (
                <div key={opt.key} className="option-item">
                  <label
                    className="radio-label"
                    style={{
                      display: "block",
                      margin: "8px 0",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={selections[q.id]?.key === opt.key}
                      onChange={() =>
                        handleSelect(q.id, opt.key, opt.isCorrect)
                      }
                    />
                    <span style={{ marginLeft: "10px" }}>
                      {opt.key}. {opt.text}
                    </span>
                  </label>
                </div>
              ))}
            </div>
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      <section className="short-answer-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">
          II. Gaaffiilee armaan gadiif deebii gabaabaa kenni.
        </h2>
        <div
          className="question-card"
          style={{ padding: "20px", backgroundColor: "#fdfdfd" }}
        >
          <p style={{ marginBottom: "15px" }}>
            <strong>
              1. Gosoota biyyee gurguddoo Afrikaa bahaatti argaman tarreessi.
            </strong>
          </p>
          <p style={{ marginBottom: "15px" }}>
            <strong>
              2. Gochaa namaa dhiqama biyyeef sababa ta’an tarreessi.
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
              }}
            >
              <p>
                <strong>Deebii 1:</strong> Niitoosolsii, Vertiisolsii,
                Liitoosolsii, Akriisolsii fi Kambisolsii.
              </p>
              [Image of soil types classification]
              <p style={{ marginTop: "10px" }}>
                <strong>Deebii 2:</strong> Ciramuu bosonaa, baay’achuu ummataa,
                irraan gadee qotuu fi hammaa ol dheechisuu.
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
        <Link to="/3.3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3/3.4" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_2;
