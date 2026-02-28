import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_4_1 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  // I. Filannoo Data
  const mcQuestions = [
    {
      id: "q1",
      text: "1. Kanneen armaan gadii keessaa biyya Afrikaa Bahaa keessaa baay'ina ummataa guddaan tokkoffaa ta'e kami?",
      options: [
        { key: "A", text: "Keeniyaa" },
        { key: "B", text: "Taanzaaniyaa" },
        { key: "C", text: "Itoophiyaa" },
        { key: "D", text: "Ugaandaa" },
      ],
      correct: "C",
    },
    {
      id: "q2",
      text: "2. Guddina ummataa saffisaa naannoo Afrikaa Bahaatti mul'atuuf sababni guddaan maalii?",
      options: [
        { key: "A", text: "Hangi dhalootaa guddaa ta'uu" },
        { key: "B", text: "Hangi du'aa xiqqaachuu" },
        { key: "C", text: "Guddina saayinsii fi tajaajila fayyaa" },
        { key: "D", text: "Hunduu deebiidha" },
      ],
      correct: "D",
    },
    {
      id: "q3",
      text: "3. Naannoo ummanni itti dhuunfatee (dense) argamu kan ta'e kami?",
      options: [
        { key: "A", text: "Naannoo gammoojjii" },
        { key: "B", text: "Naannoo tulluufi gaarreen jallisiif mijatan" },
        { key: "C", text: "Naannoo bishaan dhabuu" },
        { key: "D", text: "Naannoo margaa gogogaa" },
      ],
      correct: "B",
    },
  ];

  const handleSelect = (id, key) => {
    setSelections((prev) => ({ ...prev, [id]: key }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 4.1</h1>
      </header>

      {/* SECTION I: FILANNOO */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">
          I. Gaaffilee armaan gadiif deebii sirrii ta’e filadhu.{" "}
        </h2>
        {mcQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p className="question-text">
              <strong>{q.text}</strong>
            </p>
            <div className="options-list">
              {q.options.map((opt) => (
                <label
                  key={opt.key}
                  style={{
                    display: "block",
                    margin: "8px 0",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={selections[q.id] === opt.key}
                    onChange={() => handleSelect(q.id, opt.key)}
                  />
                  <span style={{ marginLeft: "10px" }}>
                    {opt.key}. {opt.text}
                  </span>
                </label>
              ))}
            </div>
            {selections[q.id] && (
              <p
                style={{
                  fontWeight: "bold",
                  color: selections[q.id] === q.correct ? "#2e7d32" : "#d32f2f",
                }}
              >
                {selections[q.id] === q.correct
                  ? "✅ Deebii Sirriidha!"
                  : `❌ Dogoggora. Deebiin: ${q.correct}`}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* SECTION II: DEEBII GABAABAA */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">II. Deebii gabaabaa kenni.</h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p>
            <strong>
              1. Sababoota faca'insa ummataa Afrikaa Bahaa irratti dhiibbaa
              uuman sadii tarreessi.
            </strong>
          </p>
          <p>
            <strong>
              2. Garaagarummaa dhalootaa fi du'aa (Natural Increase) maali?
            </strong>
          </p>

          <button
            className="g-btn-primary"
            onClick={() => setShowShortAnswers(!showShortAnswers)}
            style={{ marginTop: "15px" }}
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
                <strong>Deebii 1:</strong> Faca'insa ummataa irratti kanneen
                dhiibbaa uuman:
              </p>
              <ul>
                <li>
                  Haala teessuma lafaa (Lafa diriiraa fi tulluufi gaarreen).
                </li>
                <li>
                  Haala qilleensa baramaa (Rooba gahaa fi ho'a madaalawaa).
                </li>
                <li>
                  Dhiheenya tajaajila hawaasummaa (Magaalota fi warshaalee).
                </li>
              </ul>
              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 2:</strong>
                Garaagarummaa hangi dhalootaa hangi du'aa irraa qabu{" "}
                <em>"Guddina Ummata Uumamaa"</em> (Natural Increase) jedhama.
                Kunis yoo dhaloonni du'a caalu ummanni ni dabala.
              </p>
              [Image of a demographic transition model chart]
            </div>
          )}
        </div>
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa4/4.2" className="g-btn-secondary">
          ← Duubbatti
        </Link>
        <Link to="/boqonnaa4/4.2" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_4_1;
