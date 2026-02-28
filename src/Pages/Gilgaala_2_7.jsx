import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_2_4 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Gaasota qilleensa keessatti argaman keessaa harki guddaan oksijiiniidha.",
      correct: "Soba", // Naayitiroojiniidha (78%)
    },
    {
      id: "tf2",
      text: "2. Jireenya ilma namaatiif hargansuun faayidaa hin qabu.",
      correct: "Soba",
    },
    {
      id: "tf3",
      text: "3. Gaasota gara keessaatti fudhataman keessaa soorata gubuun anniisaa kan oomishu oksijiniidha.",
      correct: "Dhugaa",
    },
  ];

  const multipleChoiceQuestions = [
    {
      id: "mc1",
      text: "1. Caasaa sirna hargansuu namaa kan hin taane kami?",
      options: [
        { key: "A", text: "Funyaan", isCorrect: false },
        { key: "B", text: "Afaan", isCorrect: false },
        { key: "C", text: "Arraba", isCorrect: true },
        { key: "D", text: "Somba", isCorrect: false },
      ],
    },
    {
      id: "mc2",
      text: "2. Caasaalee sirna hargansuu namaa keessaa qilleensa somba irraa fuudhuufi sombatti dabarsuuf kan fayyadu kami?",
      options: [
        { key: "A", text: "Laagaa", isCorrect: false },
        { key: "B", text: "Afuuffee qilleensaa (Alveoli)", isCorrect: true },
        { key: "C", text: "Funyaan", isCorrect: false },
        { key: "D", text: "Deebii hin qabu", isCorrect: false },
      ],
    },
  ];

  const handleSelect = (qId, val, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { val, isCorrect } }));
  };

  const renderFeedback = (qId) => {
    if (!selections[qId]) return null;
    return selections[qId].isCorrect ? (
      <span
        className="feedback-msg"
        style={{ color: "green", fontWeight: "bold", marginLeft: "10px" }}
      >
        ✅ Baay'ee gaariidhaa!
      </span>
    ) : (
      <span
        className="feedback-msg"
        style={{ color: "red", fontWeight: "bold", marginLeft: "10px" }}
      >
        ❌ Dogoggorte jirta, irra deebii yaali.
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 2.4</h1>

      {/* SECTION I */}
      <section>
        <h3 className="section-title">
          I. Himoota armaan gadii sirrii kan ta’e Dhugaa sirrii kan hin taane
          soba jechuun deebisi.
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

      {/* SECTION II */}
      <section>
        <h3 className="section-title">
          II. Deebii sirrii ta’e filachuun deebisi.
        </h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p>
              <strong>{q.text}</strong>
            </p>
            {q.options.map((opt) => (
              <div key={opt.key}>
                <label style={{ cursor: "pointer" }}>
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

      {/* NAVIGATION */}
      <div
        className="nav-buttons"
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Link to="/boqonnaa2/2.4" className="g-btn-secondary">
          ← Duubbatti
        </Link>
        <Link to="/boqonnaa2/2.5" className="g-btn-primary">
          Itti Aanu→
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_2_4;
