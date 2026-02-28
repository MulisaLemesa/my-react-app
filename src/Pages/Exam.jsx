import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Boqonnaa.css";

const Exam = () => {
  const [studentInfo, setStudentInfo] = useState({ firstName: "", phone: "" });
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(1);
  const navigate = useNavigate();

  const questions = [
    {
      id: 1,
      q: "1. Biyyoota asiin gadii keessaa karaa Kibbaa Itoophiyaa kan daangessu kami?",
      options: ["A. Sudaan", "B. Keeniyaa", "C. Somaaliyaa", "D. Jibuutii"],
      correct: "B. Keeniyaa",
    },
    // ... (Questions 2-18 remain the same)
    {
      id: 19,
      q: "19. Kaartaa asiin gadii irraa sarara gadee irratti argama sirri Itoophiyaa kan ta’e kami?",
      image: "/q19.png", // Correctly assigned to a property
      options: [
        "A. 3° Kaaba hanga 15° Kaaba",
        "B. 3° Kibba hanga 15° Kibba",
        "C. 33° Baha hanga 48° Baha",
        "D. 33° Kaaba hanga 48° Kaaba",
      ],
      correct: "A. 3° Kaaba hanga 15° Kaaba",
    },
    {
      id: 20,
      q: "20. Barattoonni sa’aatii lama osoo daree ta’anii baratanii daqiiqaa meeqaaf baratan?",
      options: [
        "A. Daqiiqaa 60",
        "B. Daqiiqaa 80",
        "C. Daqiiqaa 100",
        "D. Daqiiqaa 120",
      ],
      correct: "D. Daqiiqaa 120",
      explanation: "Sa'aatii 1 = Daqiiqaa 60. Kanaaf, 2 * 60 = 120.",
    },
    {
      id: 21,
      q: "21. Kaartaa Afrikaa bahaa asiin gadii irratti biyyoonni lakkoofsa 1 fi 4'n agarsiifaman eenyu fa'i?",
      image: "/q21.png", // Added image path property
      options: [
        "A. Itoophiyaafi Keeniyaa",
        "B. Itoophiyaafi Ugaandaa",
        "C. Itoophiyaafi Sudaan Kibbaa",
        "D. Keeniyaafi Taanzaaniyaa",
      ],
      correct: "A. Itoophiyaafi Keeniyaa",
    },
    // ... (Questions 22-31 remain the same)
  ];

  // Logic remains the same...
  const handleSelect = (qId, option) => {
    if (!submitted) {
      setAnswers({ ...answers, [qId]: option });
      setActiveQuestion(qId);
    }
  };

  const calculatePercentage = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) score++;
    });
    return Math.round((score / questions.length) * 100);
  };

  const getFeedback = (percent) => {
    if (percent >= 85)
      return { msg: "Baay'ee Gaariidha! Ati jabaataadha.", color: "#4caf50" };
    if (percent >= 70)
      return { msg: "Gaariidha! Itti fufi.", color: "#2196f3" };
    if (percent >= 60)
      return { msg: "Giddu-galeessa. Ammas dubbisuu qabda.", color: "#ff9800" };
    return {
      msg: "Gara fuulduraatti jabaachuu si barbaachisa.",
      color: "#f44336",
    };
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setActiveQuestion(1);
  };

  const scrollToQuestion = (id) => {
    setActiveQuestion(id);
    const element = document.getElementById(`q-${id}`);
    if (element)
      element.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (!isStarted) {
    return (
      <div className="chapter-page">
        <div className="lesson-card login-card">
          <h1 className="g-title">Galmee Barataa</h1>
          <div className="input-group">
            <label>Maqaa Keeti</label>
            <input
              type="text"
              placeholder="Fakkeenya: Caaltuu"
              value={studentInfo.firstName}
              onChange={(e) =>
                setStudentInfo({ ...studentInfo, firstName: e.target.value })
              }
            />
          </div>
          <div className="input-group">
            <label>Lakkoofsa Bilbilaa</label>
            <input
              type="tel"
              placeholder="09..."
              value={studentInfo.phone}
              onChange={(e) =>
                setStudentInfo({ ...studentInfo, phone: e.target.value })
              }
            />
          </div>
          <button
            className="g-btn-primary"
            disabled={!studentInfo.firstName || !studentInfo.phone}
            onClick={() => setIsStarted(true)}
          >
            Qorumsa Jalqabi
          </button>
        </div>
      </div>
    );
  }

  const scorePercent = submitted ? calculatePercentage() : 0;
  const feedback = submitted ? getFeedback(scorePercent) : null;

  return (
    <div className="chapter-page">
      <div
        className="exam-container"
        style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
      >
        <div className="questions-section" style={{ flex: "3" }}>
          <div className="lesson-card">
            <div className="exam-header">
              <h1 className="g-title">
                Madaallii Barnoota Hawwaasaa fi Saayinsii
              </h1>
              <span className="user-badge">👤 {studentInfo.firstName}</span>
            </div>

            {questions.map((item) => (
              <div
                key={item.id}
                id={`q-${item.id}`}
                className="exam-question-box"
                style={{
                  padding: "15px",
                  marginBottom: "20px",
                  borderRadius: "8px",
                  backgroundColor:
                    activeQuestion === item.id ? "#f8fafc" : "transparent",
                  border: submitted
                    ? answers[item.id] === item.correct
                      ? "2px solid #4caf50"
                      : "2px solid #94a3b8"
                    : activeQuestion === item.id
                      ? "2px solid #1a365d"
                      : "1px solid #ddd",
                  borderLeft:
                    activeQuestion === item.id
                      ? "8px solid #1a365d"
                      : "1px solid #ddd",
                }}
              >
                <p
                  style={{
                    fontWeight: activeQuestion === item.id ? "bold" : "normal",
                  }}
                >
                  {item.q}
                </p>

                {/* DYNAMIC IMAGE RENDERING */}
                {item.image && (
                  <div style={{ textAlign: "center", margin: "15px 0" }}>
                    <img
                      src={item.image}
                      alt={`Question ${item.id}`}
                      className="exam-img"
                      style={{
                        width: "100%",
                        maxWidth: "500px",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
                )}

                <div className="options-list">
                  {item.options.map((opt) => (
                    <label
                      key={opt}
                      className={`option-item ${submitted && opt === item.correct ? "is-correct" : submitted && answers[item.id] === opt ? "is-wrong" : answers[item.id] === opt ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        disabled={submitted}
                        checked={answers[item.id] === opt}
                        onChange={() => handleSelect(item.id, opt)}
                      />
                      {opt}
                      {submitted && opt === item.correct && <span> ✅</span>}
                      {submitted &&
                        answers[item.id] === opt &&
                        opt !== item.correct && <span> ❌</span>}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {/* Submit and Result UI remains the same */}
            {!submitted ? (
              <button
                className="g-btn-primary"
                style={{ width: "100%", marginTop: "20px" }}
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length < questions.length}
              >
                Qorumsa Galchi (Submit)
              </button>
            ) : (
              <div
                className="result-box"
                style={{
                  textAlign: "center",
                  border: `2px solid ${feedback.color}`,
                  padding: "20px",
                  borderRadius: "10px",
                }}
              >
                <h2 style={{ color: feedback.color }}>
                  Qabxii Kee: {scorePercent}%
                </h2>
                <p style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
                  {feedback.msg}
                </p>
                <button className="g-btn-primary" onClick={handleRetake}>
                  🔄 Irra Deebi'i
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Sidebar */}
        <div
          className="nav-sidebar"
          style={{ flex: "1", position: "sticky", top: "20px" }}
        >
          {/* ... Sidebar code remains same ... */}
        </div>
      </div>
    </div>
  );
};

export default Exam;
