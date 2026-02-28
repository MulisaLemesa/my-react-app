import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_5 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswer, setShowShortAnswer] = useState(false);

  // I. Filannoo Data
  const mcQuestions = [
    {
      id: "q1",
      text: "1. Bineensota bosonaa keessaa waqtii caamaa baay’ee miidhamoo kan ta’e kami?",
      options: [
        { key: "A", text: "Kan foon nyaatan" },
        { key: "B", text: "Kan marga nyaatan" },
        { key: "C", text: "Kan margaafi foon nyaatan" },
        { key: "D", text: "Deebiin hin kennamne" },
      ],
      correct: "B",
    },
    {
      id: "q2",
      text: "2. Nyaata ofii barbaaduuf bineensi bosonaa waggaatti kiiloomeetira baay’ee deemu kami?",
      options: [
        { key: "A", text: "Arba" },
        { key: "B", text: "Gafarsa" },
        { key: "C", text: "Waraabeessa" },
        { key: "D", text: "Leenca" },
      ],
      correct: "A",
    },
    {
      id: "q3",
      text: "3. Bineensota Paarkota Serengeetii fi Maasaayi Maraa keessatti baay’inaan walfaana yaa’an keessaa kan lakkoofsa guddaan socho’u:",
      options: [
        { key: "A", text: "Waraabessa" },
        { key: "B", text: "Arba" },
        { key: "C", text: "Sattawwaa" },
        { key: "D", text: "Hardiidoo (Wildebeest)" },
      ],
      correct: "D",
    },
  ];

  const handleSelect = (id, key) => {
    setSelections((prev) => ({ ...prev, [id]: key }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.6</h1>
      </header>

      {/* SECTION I: FILANNOO */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">
          I. Himoota armaan gadii sirrii yoo ta’an Dhugaa yoo dogoggora ta’an
          immoo Soba jechuun barreessi.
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
        <h2 className="quiz-subtitle">
          II. Gaaffii armaan gadiif deebii gabaabaa kenni
        </h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p>
            <strong>
              1. Sababoota gurguddoo faca’insa bineensota bosonaa irratti
              murteessoo ta’an tarreessi.
            </strong>
          </p>

          <button
            className="g-btn-primary"
            onClick={() => setShowShortAnswer(!showShortAnswer)}
            style={{ marginTop: "15px" }}
          >
            {showShortAnswer ? "Deebii Dhoksi" : "Deebii Ilaali"}
          </button>

          {showShortAnswer && (
            <div
              className="answer-box"
              style={{
                marginTop: "20px",
                padding: "15px",
                borderLeft: "5px solid #2e7d32",
                backgroundColor: "#f1f8e9",
              }}
            >
              <p>Sababoota faca'insa bineensotaa irratti dhiibbaa uuman:</p>
              <ul>
                <li>
                  <strong>Rooba (Bishaan):</strong> Bineensonni bakka bishaan fi
                  margi jiru hordofu.
                </li>
                <li>
                  <strong>Ho'a:</strong> Teempireecharri madaalli jireenya
                  bineensotaa ni murteessa.
                </li>
                <li>
                  <strong>Gosa Biqiltootaa:</strong> Bakki jireenyaa (habitat)
                  fi madda nyaataa biqiltoota irratti hunda'a.
                </li>
                <li>
                  <strong>Gocha Namaa:</strong> Adamsaa seeraan alaa fi ciramuu
                  bosonaa.
                </li>
              </ul>
              [Image showing wildlife migration in Serengeti-Maasai Mara]
            </div>
          )}
        </div>
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa3/3.6" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3/3.7" className="g-btn-primary">
          Itti Aanu (3.6) →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_5;
