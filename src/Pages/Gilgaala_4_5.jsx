import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_4_5 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  // I. Filannoo Data
  const mcQuestions = [
    {
      id: "q1",
      text: "1. Wantoonni hambaalee lafa dawoo bineensotaa miidhan:",
      options: [
        { key: "A", text: "Adamoo", isCorrect: false },
        { key: "B", text: "Daandiin keessa bahuu", isCorrect: false },
        { key: "C", text: "Bosona ciruu", isCorrect: false },
        { key: "D", text: "Hunduu deebiidha", isCorrect: true },
      ],
    },
    {
      id: "q2",
      text: "2. Taateen uumamaa hambaalee miidhuu danda’u isa kami?",
      options: [
        { key: "A", text: "Qonna", isCorrect: false },
        { key: "B", text: "Sochii lafaa", isCorrect: true },
        { key: "C", text: "Qorannoo gaggeessu", isCorrect: false },
        { key: "D", text: "Adamoo", isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "3. Hambaaleen madda turiizimii ta’uudhaaf:",
      options: [
        { key: "A", text: "Eegamuufi kunuunsamuu qabu", isCorrect: true },
        { key: "B", text: "Adamoo gaggeessuu", isCorrect: false },
        {
          key: "C",
          text: "Hojii qonnaa kessatti gaggeessuu",
          isCorrect: false,
        },
        { key: "D", text: "Bosona ciruu", isCorrect: false },
      ],
    },
    {
      id: "q4",
      text: "4. Bu’uuraaleen misoomaa akkamitti hambaalee miidhuu danda’u?",
      options: [
        {
          key: "A",
          text: "Dallaa isaanii diiganii daandii baasuun",
          isCorrect: false,
        },
        { key: "B", text: "Bosona ciranii mana ijaaruun", isCorrect: false },
        {
          key: "C",
          text: "Naannoo hambaaleetti ifaa galchuun",
          isCorrect: false,
        },
        { key: "D", text: "A fi B’n deebiidha.", isCorrect: true },
      ],
    },
  ];

  const handleSelect = (qId, key, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { key, isCorrect } }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 4.5</h1>
        <p className="quiz-subtitle">
          Wantoota Hambaalee Miidhanii fi Rakkoolee Mudatan
        </p>
      </header>

      {/* SECTION I: FILANNOO */}
      <section className="quiz-section">
        {mcQuestions.map((q) => (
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
                    checked={selections[q.id]?.key === opt.key}
                    onChange={() => handleSelect(q.id, opt.key, opt.isCorrect)}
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
                  color: selections[q.id].isCorrect ? "#2e7d32" : "#d32f2f",
                }}
              >
                {selections[q.id].isCorrect
                  ? "✅ Deebii sirriidha!"
                  : "❌ Dogoggora, irra deebii yaali."}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* SECTION II: DEEBII GABAABAA */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">II. Deebii Sirrii Kenni</h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p>
            <strong>
              6. Taateewwan namaa hambaalee miidhuu danda’an maal fa’i?
            </strong>
          </p>
          <p>
            <strong>
              7. Taateewwan uumamaa hambaalee miidhuu danda’an maal fa’i?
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
              }}
            >
              <p>
                <strong>Deebii 6 (Gocha Namaa):</strong> Adamoo seeraan alaa,
                cirama bosonaa, baballina qonnaa, ijaarsa daandii fi manneenii
                naannoo hambaaleetti gaggeeffamu, fi hambaalee seeraan alaa
                daldaluu.
              </p>

              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 7 (Taateewwan Uumamaa):</strong> Sochii lafaa
                (Earthquake), lolaa, rooba cimaa (eroshinii), daballii ho'aa, fi
                balaa ibidda bosonaa uumamaan ka'u.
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
        <Link to="/boqonnaa4/4.3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa4/xumura" className="g-btn-primary">
          Gilgaala Xumuraa →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_4_5;
