import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_1 = () => {
  const [selections, setSelections] = useState({});

  const quizQuestions = [
    {
      id: "q1",
      text: "1. Kanneen armaan gadii keessaa tokko qabiyyee qilleensa baramaa miti?",
      options: [
        { key: "A", text: "Teempireechara", isCorrect: false },
        { key: "B", text: "Jiidhiinsa", isCorrect: false },
        { key: "C", text: "Naannoo qilleensa jiidhaa hoo’aa", isCorrect: true },
        { key: "D", text: "Duumeessa", isCorrect: false },
      ],
    },
    {
      id: "q2",
      text: "2. Kanneen armaan gadii keessaa wantoota qabiyyee qilleensa baramaa too’atan kan ta’e kami?",
      options: [
        {
          key: "A",
          text: "Naannoo qilleensa jiidhaa mudhii lafaa",
          isCorrect: false,
        },
        { key: "B", text: "Ol ka’iinsa lafaa", isCorrect: true },
        {
          key: "C",
          text: "Naannoo qilleensa gammoojjii ho’aa",
          isCorrect: false,
        },
        { key: "D", text: "Afi C’n deebiidha", isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "3. Waa’ee Naannoo qilleensa baramaa jiidhaa ho’aa mudhii lafaa kamtu sirriidha?",
      options: [
        {
          key: "A",
          text: "Rooba waggaa guutuu 2000mm argata.",
          isCorrect: true,
        },
        {
          key: "B",
          text: "Hanga teempireecharaa xiqqaa qaba.",
          isCorrect: false,
        },
        { key: "C", text: "Dhiibbaa qilleensaa guddaa qaba", isCorrect: false },
        {
          key: "D",
          text: "Hangi faca’iinsa roobaa waggaa guutuu garaagara.",
          isCorrect: false,
        },
      ],
    },
    {
      id: "q4",
      text: "4. Naannoon qilleensa baramaa gammoojjiifi gammoojjii ho’aa eessatti argama?",
      options: [
        { key: "A", text: "Kibba Keeniyaa", isCorrect: false },
        { key: "B", text: "Ugaandaa", isCorrect: false },
        { key: "C", text: "Taanzaaniyaa", isCorrect: false },
        { key: "D", text: "Hunduu deebiidha", isCorrect: true },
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
        <h1 className="quiz-title">Gilgaala 3.1</h1>
        <p className="quiz-subtitle">
          I. Gaaffilee armaan gadiif deebii sirrii ta’e filadhu.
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

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3/3.2" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_1;
