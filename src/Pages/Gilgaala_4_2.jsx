import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_4_2 = () => {
  const [selections, setSelections] = useState({});

  const quizQuestions = [
    {
      id: "q1",
      text: "1. Wanti qilleensa baramaa ilaalchisee qubsuma ummataa to’atu isa kami?",
      options: [
        { key: "A", text: "Hanga ho’aa", isCorrect: false },
        { key: "B", text: "Hanga roobaa", isCorrect: false },
        { key: "C", text: "Teessuma lafaa", isCorrect: false },
        { key: "D", text: "A fi B’n deebiidha.", isCorrect: true },
      ],
    },
    {
      id: "q2",
      text: "2. Teessumni lafaa ummanni baay’inaan irra qubatu isa kami?",
      options: [
        { key: "A", text: "Lafa diriiraa", isCorrect: true },
        { key: "B", text: "Lafa bu’aa bahii", isCorrect: false },
        { key: "C", text: "Lafa hallayyaa", isCorrect: false },
        { key: "D", text: "Lafa ho’aa cimaa", isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "3. Kanneen armaan gadii keessaa biyyi baay’ina ummataatiin sadarkaa tokkoffaarra jirtu eenyu?",
      options: [
        { key: "A", text: "Sudaan", isCorrect: false },
        { key: "B", text: "Keeniyaa", isCorrect: false },
        { key: "C", text: "Itoophiyaa", isCorrect: true },
        { key: "D", text: "Jibuutii", isCorrect: false },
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
        <h1 className="quiz-title">Gilgaala 4.2</h1>
        <p className="quiz-subtitle">
          I. Gaaffilee armaan gadiif deebii sirrii ta’e filachuun deebisi.
        </p>
      </header>

      <section className="quiz-section">
        {quizQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{ marginBottom: "25px" }}
          >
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

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa4/4.2" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa4/4.3" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_4_2;
