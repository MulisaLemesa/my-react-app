import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_4_4 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  // I. Dhugaa ykn Soba Data
  const tfQuestions = [
    {
      id: "tf1",
      text: "1. Hambaaleen kunuunsa naannoo keessaatti gahee hin qaban.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Naannoo tokkotti bu’uuraaleen misoomaa akka babal’atuuf hambaaleen gahee guddaa qabu.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Hambaaleen namoota biyya alaa qofaan daawwatama.",
      correct: "Soba",
    },
    {
      id: "tf4",
      text: "4. Dallaa hambaaleen keessa jiran keessatti hawaasni naannoo hojii mataa isaa gaggeessuu ni danda’a.",
      correct: "Soba",
    },
    {
      id: "tf5",
      text: "5. Hambaaleen madda turiizimii ta’an hambaalee nam-tolchee qofaadha.",
      correct: "Soba",
    },
  ];

  // II. Filannoo Data
  const mcQuestions = [
    {
      id: "q6",
      text: "6. Kanneen armaan gadii keessaa faayidaa hambaalee kan hin taane kami?",
      options: [
        "A. Carraa hojii uumuu",
        "B. Qabeenyi uumamaa qisaasa’uu",
        "C. Madda galii biyyaafi dhuunfaa ta’uu",
        "D. Miidhagina naannoo ta’uu",
      ],
      correct: "B",
    },
    {
      id: "q7",
      text: "7. Bakkee hambaaleen itti argaman kunuunsuu keessatti wanti jalqabarratti barbaachisu maaliidha?",
      options: [
        "A. Ummataaf hubannoo waa’ee hambaalee kennuu",
        "B. Dallaa itti ijaaruu",
        "C. Haaroomsuu",
        "D. Biqiloota naannoo sanatti dhaabuu",
      ],
      correct: "A",
    },
    {
      id: "q8",
      text: "8. Hambaaleen madda turiizimii ta’anii tajaajiluun isaanii ummata naannoof faayidaa maalii kenna?",
      options: [
        "A. Bu’uuraalee misoomaa akka babal’atan gochuu",
        "B. Tajaajilli hawaasaa akka babal’atan gochuu",
        "C. Daldalli akka guddatu gochuu",
        "D. Carraa hojii banuu",
        "E. Hunduu deebiidha",
      ],
      correct: "E",
    },
  ];

  const handleSelect = (id, val) =>
    setSelections((prev) => ({ ...prev, [id]: val }));

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 4.4</h1>
        <p className="quiz-subtitle">
          Kunuunsa Hambaalee fi Faayidaa Turiizimii
        </p>
      </header>

      {/* SECTION I: DHUGAA YKN SOBA */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">I. Dhugaa ykn Soba</h2>
        {tfQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{ marginBottom: "15px" }}
          >
            <p>{q.text}</p>
            <button
              onClick={() => handleSelect(q.id, "Dhugaa")}
              className="g-btn-secondary"
            >
              Dhugaa
            </button>
            <button
              onClick={() => handleSelect(q.id, "Soba")}
              className="g-btn-secondary"
              style={{ marginLeft: "10px" }}
            >
              Soba
            </button>
            {selections[q.id] && (
              <span
                style={{
                  marginLeft: "15px",
                  fontWeight: "bold",
                  color: selections[q.id] === q.correct ? "#2e7d32" : "#d32f2f",
                }}
              >
                {selections[q.id] === q.correct
                  ? "✅ Sirriidha!"
                  : "❌ Dogoggora!"}
              </span>
            )}
          </div>
        ))}
      </section>

      {/* SECTION II: FILANNOO */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">II. Filannoo</h2>
        {mcQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{ marginBottom: "20px" }}
          >
            <p>
              <strong>{q.text}</strong>
            </p>
            {q.options.map((opt) => (
              <label key={opt} style={{ display: "block", margin: "5px 0" }}>
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleSelect(q.id, opt[0])}
                />{" "}
                {opt}
              </label>
            ))}
            {selections[q.id] && (
              <p
                style={{
                  fontWeight: "bold",
                  color: selections[q.id] === q.correct ? "#2e7d32" : "#d32f2f",
                }}
              >
                {selections[q.id] === q.correct
                  ? "✅ Deebii Sirriidha!"
                  : `❌ Deebiin: ${q.correct}`}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* SECTION III: DEEBII GABAABAA */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">III. Deebii Gabaabaa</h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p>
            <strong>
              9. Hambaalee harka namaatiin hojjetaman sadii barreessi.
            </strong>
          </p>
          <p>
            <strong>10. Hambaalee uumamaa lama barreessi.</strong>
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
                <strong>Deebii 9 (Nam-tolchee):</strong> Siidaa Aksuum,
                Bataskaana Laallibalaa, Masaraa Faasiilii, Dallaa Jugul.
              </p>

              <p style={{ marginTop: "15px" }}>
                <strong>Deebii 10 (Uumamaa):</strong> Holqa Soof Umar, Paarkii
                Biyyooleessaa Gaarreen Semeeni, Haroo Viktooriyaa.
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
        <Link to="/boqonnaa4/4.5" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_4_4;
