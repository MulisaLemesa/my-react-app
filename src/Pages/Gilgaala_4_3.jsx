import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_4_3 = () => {
  const [selections, setSelections] = useState({});

  const quizQuestions = [
    {
      id: "q1",
      text: "1. Kanneen armaan gadii keessaa hambaalee hafuuraa keessaatti kan ramadamu isa kami?",
      options: [
        { key: "A", text: "Gamoo", isCorrect: false },
        { key: "B", text: "Laggeen", isCorrect: false },
        { key: "C", text: "Amantii", isCorrect: true },
        { key: "D", text: "Siidaalee", isCorrect: false },
      ],
    },
    {
      id: "q2",
      text: "2. Hambaalee armaan gaditti tarreeffaman keessaa kan adda ta’e isa kami?",
      options: [
        { key: "A", text: "Haroo", isCorrect: true },
        { key: "B", text: "Masaraa", isCorrect: false },
        { key: "C", text: "Siidaalee", isCorrect: false },
        { key: "D", text: "Gamoo", isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "3. Kanneen armaan gadii keessaa hambaalee uumamaa kan ta’e isa kami?",
      options: [
        { key: "A", text: "Holqa Soof Umar", isCorrect: true },
        { key: "B", text: "Masaraa Abbaa Jifaar", isCorrect: false },
        { key: "C", text: "Dirree Sheek Husseen", isCorrect: false },
        { key: "D", text: "Siidaa Aksuum", isCorrect: false },
      ],
    },
    {
      id: "q4",
      text: "4. Bakki hambaalee beekamaan Keeniyaatti argamu isa kami?",
      options: [
        { key: "A", text: "Bataskaana Laallibalaa", isCorrect: false },
        { key: "B", text: "Soongoo minaaraa", isCorrect: false },
        { key: "C", text: "Paarkii biyyooleessaa Sibiiloyii", isCorrect: true },
        { key: "D", text: "Bakka awwaalcha Kaasubii", isCorrect: false },
      ],
    },
    {
      id: "q5",
      text: "5. Hambaalee Itoophiyaa keessattti argaman keessaa dirreen Sheek Husseen eessatti argama?",
      options: [
        { key: "A", text: "Naannoo Somaalee", isCorrect: false },
        { key: "B", text: "Naannoo Oromiyaa", isCorrect: true },
        { key: "C", text: "Naannoo Amaaraa", isCorrect: false },
        { key: "D", text: "Naannoo Affaar", isCorrect: false },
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
        <h1 className="quiz-title">Gilgaala 4.3</h1>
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
        <Link to="/boqonnaa4/4.3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa4/4.4" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_4_3;
