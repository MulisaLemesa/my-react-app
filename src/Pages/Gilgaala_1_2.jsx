import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css"; // Ensure this import is here

const Gilgaala_1_2 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  // Questions (keeping your logic)
  const trueFalseQuestions = [
    {
      id: "tf1_2_1",
      text: "1. Magaalaan Moqaadishoo, magaalaa buufata doonii qabdudha.",
      correct: "Dhugaa",
    },
    {
      id: "tf1_2_2",
      text: "2. Ugaandaafi Itoophiyaan biyyoota daangaa waliin qabanidha.",
      correct: "Soba",
    },
    {
      id: "tf1_2_3",
      text: "3. Biyyi Sudaan karaa Dhihaa garba guddaa Hindiin daangeeffama.",
      correct: "Soba",
    },
  ];

  const multipleChoiceQuestions = [
    {
      id: "mc1_2_1",
      text: "1. Biyyoonni Afrikaa bahaa qaama bishaana’oon hin daangeeffamne kami?",
      options: [
        {
          key: "A",
          text: "Ugaandaa, Itoophiyaa, Ruwaandaafi Buruundii",
          isCorrect: true,
        },
        {
          key: "B",
          text: "Itoophiyaa, Ugaandaa, Keeniyaafi Buruundii",
          isCorrect: false,
        },
        {
          key: "C",
          text: "Somaaliyaa, Ruwaandaa, Itoophiyaafi Buruundii",
          isCorrect: false,
        },
        {
          key: "D",
          text: "Itoophiyaa, Ugaandaa, Ruwaandaafi Ertiraa",
          isCorrect: false,
        },
      ],
    },
    {
      id: "mc1_2_2",
      text: "2. Biyyoonni Afrikaa bahaa Galaana diimaan wal daangeessan isaan kami?",
      options: [
        { key: "A", text: "Ruwaandaafi Taanzaaniyaa", isCorrect: false },
        { key: "B", text: "Jibuutiifi Somaaliyaa", isCorrect: false },
        { key: "C", text: "Ugaandaafi Ruwaandaa", isCorrect: false },
        { key: "D", text: "Jibuutiifi Ertiraa", isCorrect: true },
      ],
    },
  ];

  const shortAnswerQuestions = [
    {
      id: "sa1_2_1",
      q: "1. Qaamman bishaana’oo Afrikaa bahaa daangeessan tarreessi.",
      ans: "Garba Hindii (Indian Ocean), Galaana Diimaa (Red Sea), fi Goolabbii Adaan (Gulf of Aden).",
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
      <span className="feedback-sirrii">✅ Baay'ee gaariidhaa!</span>
    ) : (
      <span className="feedback-dogoggora">
        ❌ Dogoggorte jirta, irra deebii yaali.
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 1.2</h1>

      <section>
        <h3 className="section-title">I. Dhugaa yookiin Soba filadhu</h3>
        {trueFalseQuestions.map((q) => (
          <div key={q.id} className="question-block">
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

      <section>
        <h3 className="section-title">II. Deebii sirrii ta’e filadhu</h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} className="question-block">
            <p>
              <strong>{q.text}</strong>
            </p>
            {q.options.map((opt) => (
              <div key={opt.key} style={{ margin: "5px 0" }}>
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

      <section>
        <h3 className="section-title">III. Deebii gabaabaa kenni</h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} className="question-block">
            <p>{item.q}</p>
            <textarea
              className="input-field"
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
              style={{ width: "100%", marginBottom: "10px" }}
            />
            <button
              className="g-btn-primary"
              onClick={() => toggleAnswer(item.id)}
              style={{ padding: "5px 10px", fontSize: "0.9rem" }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div className="short-answer-box">
                <strong>Madda Deebii:</strong> {item.ans}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* NAVIGATION BUTTONS ARE NOW INSIDE THE CONTAINER */}
      <div className="nav-buttons">
        <Link to="/boqonnaa1/1.2" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa1/1.3" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_1_2;
