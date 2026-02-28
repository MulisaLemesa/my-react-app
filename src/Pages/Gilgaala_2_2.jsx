import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_2_2 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Laguun xurii/dhiiga ji’aan qaama hormaata dubartii keessaa yaa’udha.",
      correct: "Dhugaa",
    },
    {
      id: "tf2",
      text: "2. Dirqisiisanii gudeeduun rakkoo fayyaafi hawaasummaaf dubartii saaxila.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Moodesiin meeshaa qulqullina marsaa laguu eeguuf tajaajiludha.",
      correct: "Dhugaa",
    },
  ];

  const shortAnswerQuestions = [
    {
      id: "sa1",
      q: "1. Jijjiiramoota baayoloojikaalawaa dhiiraafi dubara irratti yeroo dargaggummaa dhufu tarreessi.",
      ans: "Dhiira irratti: Sagaleen furdachuu, areeda biqilchuu, kafni babal'achuu. Dubara irratti: Harmi guddachuu, laguun dhufuu, mudhiin qalla'achuu.",
    },
    {
      id: "sa2",
      q: "2. Saal-lammeessoo (Saalfannoo) jechuun maal jechuu dha?",
      ans: "Jijjiirama qaamaa yeroo dargaggummaa (puberty) dhufanii fi kormaa dhalarraa adda baasanii mul'isaniidha. Fakkeenyaaf: Rifeensa naannoo qaama saalaa, jijjiirama sagalee kkf.",
    },
    {
      id: "sa3",
      q: "3. Qaamni namaa erga dhalatee kaasee sadarkaalee guddina adda addaa inni keessa darbu tarreessuun ibsi.",
      ans: "Sadarkaaleen kunniin: 1. Da'imummaa (Infancy), 2. Ijoollummaa (Childhood), 3. Dargaggummaa (Adolescence), 4. Ga'eessummaa (Adulthood) fi 5. Dulloomuu (Old age).",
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
      <span
        className="feedback-msg"
        style={{ color: "green", fontWeight: "bold", marginLeft: "10px" }}
      >
        ✅ Deebii sirriidha!
      </span>
    ) : (
      <span
        className="feedback-msg"
        style={{ color: "red", fontWeight: "bold", marginLeft: "10px" }}
      >
        ❌ Irra deebii yaali.
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 2.2</h1>

      {/* SECTION I - True/False */}
      <section>
        <h3 className="section-title">
          I. Himoota armaan gadii sirrii kan ta’e Dhugaa sirrii kan hin taane
          Soba jechuun deebisi.
        </h3>
        {trueFalseQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p>{q.text}</p>
            {["Dhugaa", "Soba"].map((opt) => (
              <label
                key={opt}
                style={{ marginRight: "20px", cursor: "pointer" }}
              >
                <input
                  type="radio"
                  name={q.id}
                  checked={selections[q.id]?.val === opt}
                  onChange={() => handleSelect(q.id, opt, opt === q.correct)}
                />{" "}
                {opt}
              </label>
            ))}
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      {/* SECTION II - Short Answer */}
      <section>
        <h3 className="section-title">
          II. Gaaffiwwan armaan gadiitiif deebii quubsaa kenni
        </h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} className="question-card">
            <p>
              <strong>{item.q}</strong>
            </p>
            <textarea
              style={{
                width: "100%",
                borderRadius: "8px",
                padding: "10px",
                border: "1px solid #ccc",
                marginBottom: "10px",
              }}
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              className="view-ans-btn"
              style={{
                padding: "8px 16px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div
                className="ans-box"
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  background: "#f9f9f9",
                  borderLeft: "4px solid #4CAF50",
                }}
              >
                <p>
                  <em>{item.ans}</em>
                </p>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* NAVIGATION */}
      <div className="nav-buttons">
        <Link to="/boqonnaa2/2.2" className="g-btn-secondary">
          ← Duubbatti
        </Link>
        <Link to="/boqonnaa2/2.3" className="g-btn-primary">
          Itti aanuu
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_2_2;
