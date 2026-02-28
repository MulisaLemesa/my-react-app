import React, { useState } from "react";
import { Link } from "react-router-dom"; // Fixed: Added Import
import "./Gilgaala.css";

const Gilgaala_5_1 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  // I. Dhugaa yookiin Soba
  const trueFalseQuestions = [
    {
      id: "tf5_1_1",
      text: "1. Dhukkubni HIV/AIDS karaa nama irraa namatti daddarbu keessaa inni tokko wal-wajjiiin nyaachuuni.",
      correct: "Soba",
    },
    {
      id: "tf5_1_2",
      text: "2. Hubannoon dhukkuba HIV/AIDS hawaasa hubachiisnu keessaa tokko karaalee dhukkubichi itti daddarbudha.",
      correct: "Soba",
    },
  ];

  // II. Filannoo
  const multipleChoiceQuestions = [
    {
      id: "mc5_1_1",
      text: "1. ‘HIV’n kanneen armaan gadii keessaa isa kamiin daddarba?",
      options: [
        {
          key: "A",
          text: "Wal-qunnamtii saalaa daangaa hin qabne",
          isCorrect: true,
        },
        { key: "B", text: "Karaa bookee busaa", isCorrect: false },
        { key: "C", text: "Waliin barachuu", isCorrect: false },
        { key: "D", text: "Wajjiin nyaachuu", isCorrect: false },
      ],
    },
    {
      id: "mc5_1_2",
      text: "2. ‘HIV/AIDS’n maatii tokko hubuu kan danda’u akkamitti?",
      options: [
        { key: "A", text: "Galii maatii hir’isuun", isCorrect: false },
        { key: "B", text: "Dhukkuba biroof saaxilamuu", isCorrect: false },
        {
          key: "C",
          text: "Qaamaafi xin-sammuu namootaa hubuun",
          isCorrect: false,
        },
        { key: "D", text: "Hundinuu deebii ta’u", isCorrect: true },
      ],
    },
  ];

  // III. Deebii Gabaabaa
  const shortAnswerQuestions = [
    {
      id: "sa5_1_1",
      q: "1. Dargaggoonni namoota dhibee ‘HIV/AIDS’n qabamaniif kunuunsa kennuu keessatti gahee akkamii qabu?",
      ans: "Dargaggoonni namoota HIV/AIDS waliin jiraatan gargaaruu, jajjabeessuu, kofalchiisuu fi akka isaan of hin lagatne gochuu keessatti gahee guddaa qabu.",
    },
    {
      id: "sa5_1_2",
      q: "2. Maloonni ittisa ‘HIV/AIDS’ maal fa’adha?",
      ans: "Maloonni ittisaa: Of qusachuu (Abstinence), amanamummaa, fi meeshaalee qara qaban waliin fayyadamuu dhiisuu dha.",
    },
  ];

  const handleSelect = (qId, val, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { val, isCorrect } }));
  };

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderFeedback = (qId) => {
    if (!selections[qId]) return null;
    return selections[qId].isCorrect ? (
      <span style={{ color: "green", fontWeight: "bold", marginLeft: "10px" }}>
        ✅ Sirrii!
      </span>
    ) : (
      <span style={{ color: "red", fontWeight: "bold", marginLeft: "10px" }}>
        ❌ Dogoggora
      </span>
    );
  };

  return (
    <div
      className="quiz-wrapper"
      style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}
    >
      <h1 className="main-title">Gilgaala 5.1</h1>

      {/* SECTION I */}
      <section className="section-card">
        <h3>I. Dhugaa yookiin Soba</h3>
        {trueFalseQuestions.map((q) => (
          <div key={q.id} style={{ marginBottom: "15px" }}>
            <p>{q.text}</p>
            {["Dhugaa", "Soba"].map((opt) => (
              <label key={opt} style={{ marginRight: "10px" }}>
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleSelect(q.id, opt, opt === q.correct)}
                />{" "}
                {opt}
              </label>
            ))}
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      {/* SECTION II */}
      <section className="section-card" style={{ marginTop: "30px" }}>
        <h3>II. Filannoo</h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} style={{ marginBottom: "20px" }}>
            <p>{q.text}</p>
            {q.options.map((opt) => (
              <label
                key={opt.key}
                style={{ display: "block", margin: "5px 0" }}
              >
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleSelect(q.id, opt.key, opt.isCorrect)}
                />{" "}
                <strong>{opt.key}.</strong> {opt.text}
              </label>
            ))}
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      {/* SECTION III */}
      <section className="section-card" style={{ marginTop: "30px" }}>
        <h3>III. Deebii Gabaabaa</h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} style={{ marginBottom: "25px" }}>
            <p>
              <strong>{item.q}</strong>
            </p>
            <textarea
              style={{ width: "100%", borderRadius: "8px", padding: "10px" }}
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                display: "block",
                marginTop: "10px",
                padding: "8px 15px",
                cursor: "pointer",
              }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  backgroundColor: "#f0f0f0",
                  borderLeft: "5px solid #007bff",
                }}
              >
                {item.ans}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* NAVIGATION */}
      <footer style={{ marginTop: "40px", display: "flex", gap: "20px" }}>
        <Link to="/boqonnaa5" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa5/5.2" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_5_1;
