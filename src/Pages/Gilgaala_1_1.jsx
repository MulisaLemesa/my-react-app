import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_1_1 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Argamni bir-qabaa argama bakka tokkoo digiriidhaan ibsamudha.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Argama bir-qabaatiin argamni Itoophiyaafi Afrikaa bahaa tokkodha.",
      correct: "Soba",
    },
    {
      id: "tf3",
      text: "3. Argamni sirrii argama qaama beekamoon wal-bira qabuun ibsamudha.",
      correct: "Soba",
    },
  ];

  const multipleChoiceQuestions = [
    {
      id: "mc1",
      text: "1. Sararri yaadaa gadee kan magaalala Akraa keessa qaxxaamuru maal jedhama?",
      options: [
        { key: "A", text: "Giriinwichii Guddicha", isCorrect: true },
        { key: "B", text: "mudhii lafaa", isCorrect: false },
        { key: "C", text: "Sarara kaappirikoornii", isCorrect: false },
        { key: "D", text: "sarara kaansarii", isCorrect: false },
      ],
    },
    {
      id: "mc2",
      text: "2. Gammachuun kallattii Bahaatiin 50° 15’ irra jira yoo ta’e, Caaltuun immoo kallattii Dhihaan 50° 15’ irra dhaabbattee kan jirtu yoo ta’e, eenyutu Giriinwichiitti dhihaata?",
      options: [
        { key: "A", text: "Caaltuu", isCorrect: false },
        { key: "B", text: "Gammachuu", isCorrect: false },
        { key: "C", text: "Lachuu fageenya wal qixarra jiru", isCorrect: true },
        { key: "D", text: "Deebiin hin kennamne.", isCorrect: false },
      ],
    },
  ];

  const shortAnswerQuestions = [
    {
      id: "sa1",
      q: "1. Argama Afrikaa bahaa bir-qabaan ibsi.",
      ans: "Afrikaan bahaa bahaan Garba Hindii fi Galaana Diimaan, kaabaan Naannoo Sahaaraa, kibbaan Afrikaa Kibbaa, akkasumas dhihaan Rippabliika Dimookiraatawaa Koongoo fi Afrikaa Giddu-galeessaatti aantee argamti.",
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
      <span className="feedback-msg" style={{ color: "green" }}>
        ✅ Baay'ee gaariidhaa!
      </span>
    ) : (
      <span className="feedback-msg" style={{ color: "red" }}>
        ❌ Dogoggorte jirta, irra deebii yaali.
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 1.1</h1>

      {/* SECTION I */}
      <section>
        <h3 className="section-title">I. Dhugaa yookiin Soba filadhu</h3>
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

      {/* SECTION II */}
      <section>
        <h3 className="section-title">II. Filannoo</h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p>
              <strong>{q.text}</strong>
            </p>
            {q.options.map((opt) => (
              <div key={opt.key}>
                <label>
                  <input
                    type="radio"
                    name={q.id}
                    checked={selections[q.id]?.val === opt.key}
                    onChange={() => handleSelect(q.id, opt.key, opt.isCorrect)}
                  />{" "}
                  {opt.key}. {opt.text}
                </label>
              </div>
            ))}
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      {/* SECTION III */}
      <section>
        <h3 className="section-title">III. Deebii Gabaabaa</h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} className="question-card">
            <p>{item.q}</p>
            <textarea
              style={{ width: "100%", borderRadius: "5px", padding: "10px" }}
              rows="3"
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                marginTop: "10px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              {showAnswers[item.id] ? "Dhoksi" : "Deebii Ilaali"}
            </button>
            {showAnswers[item.id] && <div className="ans-box">{item.ans}</div>}
          </div>
        ))}
      </section>

      {/* NAVIGATION */}
      <div className="nav-buttons">
        <Link to="/boqonnaa1" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa1/1.2" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_1_1;
