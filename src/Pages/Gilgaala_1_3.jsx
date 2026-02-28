import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_1_3 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const trueFalseQuestions = [
    {
      id: "tf1_3_1",
      text: "1. Biyyi Itoophiyaa Sudaan kibbaa irraa gara lixaatti argamti.",
      correct: "Soba",
    },
    {
      id: "tf1_3_2",
      text: "2. Biyyi Somaaliyaa karaa kallattii bahaan Garba guddaa Hindiin daangeeffamti.",
      correct: "Dhugaa",
    },
  ];

  const multipleChoiceQuestions = [
    {
      id: "mc1_3_1",
      text: "1. Biyyi Itoophiyaa kallattii Dhihaatiin daangeessitu eenyu jedhamti?",
      options: [
        { key: "A", text: "Sudaan kibbaa", isCorrect: false },
        { key: "B", text: "Sudaan", isCorrect: false },
        { key: "C", text: "Keeniyaa", isCorrect: false },
        { key: "D", text: "A fi B deebiidha", isCorrect: true },
      ],
    },
    {
      id: "mc1_3_2",
      text: "2. Biyyi Keeniyaa biyya Ertiraa irraa kallattii kamitti argamti?",
      options: [
        { key: "A", text: "Kibbaa", isCorrect: true },
        { key: "B", text: "Kaabaa", isCorrect: false },
        { key: "C", text: "Bahaa", isCorrect: false },
        { key: "D", text: "Dhihaa", isCorrect: false },
      ],
    },
  ];

  const shortAnswerQuestions = [
    {
      id: "sa1_3_1",
      q: "1. Kallattiiwwan kudha jahan (16) tarreessi?",
      ans: "Kallattiiwwan bu'uuraa: Kaaba, Kibba, Baha, Dhiha. Kallattiiwwan giddu-galeessaa: Kaaba-Baha, Kaaba-Dhiha, Kibba-Baha, Kibba-Dhiha. Kallattiiwwan dabalataa: Kaaba-kaaba-Baha, Baha-kaaba-Baha, Baha-kibba-Baha, Kibba-kibba-Baha, Kibba-kibba-Dhiha, Dhiha-kibba-Dhiha, Dhiha-kaaba-Dhiha, fi Kaaba-kaaba-Dhiha.",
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
      <span style={{ color: "green", marginLeft: "10px", fontWeight: "bold" }}>
        ✅ Sirrii!
      </span>
    ) : (
      <span style={{ color: "red", marginLeft: "10px", fontWeight: "bold" }}>
        ❌ Dogoggora
      </span>
    );
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title-red">Gilgaala 1.3</h1>

      <section>
        <h3 className="section-title-red">
          I. Gaaffilee armaan gadii sirrii yoo ta’an ‘Dhugaa’, Sirrii kan hin
          taane immoo ‘Soba’ jechuun deebisi.{" "}
        </h3>
        {trueFalseQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card-red"
            style={{ backgroundColor: "#fff" }}
          >
            <p>{q.text}</p>
            {["Dhugaa", "Soba"].map((opt) => (
              <label
                key={opt}
                style={{ marginRight: "20px", cursor: "pointer" }}
              >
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

      <section>
        <h3 className="section-title-red">
          II. Gaaffilee armaan gaditti kennamaniif deebii sirrii ta’e filadhu.
        </h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} className="question-card-red">
            <p>
              <strong>{q.text}</strong>
            </p>
            {q.options.map((opt) => (
              <div key={opt.key} style={{ margin: "5px 0" }}>
                <label style={{ cursor: "pointer" }}>
                  <input
                    type="radio"
                    name={q.id}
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
        <h3 className="section-title-red">
          III. Gaaffilee armaan gadiif deebii gabaabaa kenni.{" "}
        </h3>
        {shortAnswerQuestions.map((item) => (
          <div
            key={item.id}
            className="question-card-red"
            style={{ backgroundColor: "#fff" }}
          >
            <p>{item.q}</p>
            <textarea
              className="input-field"
              rows="4"
              placeholder="Kallattiiwwan asitti barreessi..."
              style={{ width: "100%", padding: "10px" }}
            />
            <button
              className="g-btn-primary"
              onClick={() => toggleAnswer(item.id)}
              style={{ marginTop: "10px", fontSize: "14px" }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div className="ans-box-red">{item.ans}</div>
            )}
          </div>
        ))}
      </section>

      <div className="nav-buttons">
        {/* Fixed: Now points back to 1.2 */}
        <Link to="/boqonnaa1/1.2" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa1/1.4" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_1_3;
