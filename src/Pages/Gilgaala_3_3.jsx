import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_3 = () => {
  const [selections, setSelections] = useState({});
  const [matchingSelections, setMatchingSelections] = useState({});

  // I. Dhugaa ykn Soba Data
  const tfQuestions = [
    {
      id: "tf1",
      text: "1. Lagni Naayil Adiin laga gaarreen Taanzaaniyaa keessaa maddudha.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Laggeen Afrikaa bahaa baay’een isaanii tajaajila geejjibaaf oolu.",
      correct: "Soba",
    },
    {
      id: "tf3",
      text: "3. Haroon Taangaanikaa sulula Qiinxamaa guddaa Afrikaa bahaa keessatti argama.",
      correct: "Dhugaa",
    },
  ];

  // II. Matching Data
  const matchingData = {
    items: [
      { id: "m1", term: "1. Asab", correct: "D" },
      { id: "m2", term: "2. Daareesalaam", correct: "A" },
      { id: "m3", term: "3. Barbaraa", correct: "C" },
      { id: "m4", term: "4. Moqaadishoo", correct: "B" },
      { id: "m5", term: "5. Mombaasaa", correct: "E" },
    ],
    options: [
      { key: "A", text: "Taanzaaniyaa" },
      { key: "B", text: "Somaaliyaa" },
      { key: "C", text: "Somaaliilaandii" },
      { key: "D", text: "Ertiraa" },
      { key: "E", text: "Keeniyaa" },
      { key: "F", text: "Itoophiyaa" },
    ],
  };

  // III. Filannoo Data
  const mcQuestions = [
    {
      id: "q1",
      text: "1. Laggeen kamiyyuu caalaa lagni fageenya dheeraa adeemu isa kami?",
      options: [
        { key: "A", text: "Laga Gannaalee" },
        { key: "B", text: "Laga Baaroo" },
        { key: "C", text: "Laga Naayil" },
        { key: "D", text: "Laga Takazee" },
      ],
      correct: "C",
    },
    {
      id: "q2",
      text: "2. Hidhi laga Haawaas irratti hidhamee humna elektiriikii maddisiisu maal jedhama?",
      options: [
        { key: "A", text: "Finca’aa" },
        { key: "B", text: "Malkaa waakkannaa" },
        { key: "C", text: "Qooqaa" },
        { key: "D", text: "Gilgel gibee" },
      ],
      correct: "C",
    },
    {
      id: "q3",
      text: "3. Qaamonni bishaanii kan akka Garbaawwaniifi Galaanotaa:",
      options: [
        { key: "A", text: "Bishaan qulqulluu tajaajila jallisiif ooludha." },
        { key: "B", text: "Bishaan soogidda of keessaa qabudha." },
        { key: "C", text: "Bishaan geejjibaaf ooludha." },
        { key: "D", text: "‘B’ fi ‘C’n deebiidha" },
      ],
      correct: "D",
    },
  ];

  const handleTFSelect = (id, value) => {
    setSelections((prev) => ({ ...prev, [id]: value }));
  };

  const handleMatchChange = (itemId, selectedKey) => {
    setMatchingSelections((prev) => ({ ...prev, [itemId]: selectedKey }));
  };

  const handleMCSelect = (id, key) => {
    setSelections((prev) => ({ ...prev, [id]: key }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.3</h1>
      </header>

      {/* SECTION I: DHUGAA YKN SOBA */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">
          I. Gaaffilee armaan gadii sirrii yoo ta’an ‘Dhugaa’ sirriimiti yoo
          ta’an immoo ‘Soba’ jechuun deebisi.
        </h2>
        {tfQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p className="question-text">
              <strong>{q.text}</strong>
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                onClick={() => handleTFSelect(q.id, "Dhugaa")}
                className="g-btn-secondary"
              >
                Dhugaa
              </button>
              <button
                onClick={() => handleTFSelect(q.id, "Soba")}
                className="g-btn-secondary"
              >
                Soba
              </button>
              {selections[q.id] && (
                <span
                  style={{
                    marginLeft: "15px",
                    fontWeight: "bold",
                    color:
                      selections[q.id] === q.correct ? "#2e7d32" : "#d32f2f",
                  }}
                >
                  {selections[q.id] === q.correct
                    ? "✅ Sirriidha!"
                    : "❌ Dogoggora!"}
                </span>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* SECTION II: MATCHING (As per your requested format) */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">
          II. Gaaffilee toora ‘A’ jala jiran deebii sirrii ta’e kan toora ’B’
          jala jiran wajjiin walitti firoomsi.
        </h2>
        <div
          className="question-card"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          <div className="column-a">
            <h3>Toora 'A'</h3>
            {matchingData.items.map((item) => (
              <div
                key={item.id}
                style={{
                  margin: "15px 0",
                  display: "flex",
                  alignItems: "center",
                  gap: "25px",
                }}
              >
                <span style={{ minWidth: "140px" }}>{item.term}</span>
                <select
                  value={matchingSelections[item.id] || ""}
                  onChange={(e) => handleMatchChange(item.id, e.target.value)}
                  style={{ padding: "8px", borderRadius: "8px" }}
                >
                  <option value="">...</option>
                  {matchingData.options.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.key}
                    </option>
                  ))}
                </select>
                {matchingSelections[item.id] && (
                  <span>
                    {matchingSelections[item.id] === item.correct ? "✅" : "❌"}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="column-b">
            <h3>Toora 'B'</h3>
            {matchingData.options.map((opt) => (
              <div key={opt.key} style={{ margin: "15px 0" }}>
                <strong>{opt.key}.</strong> {opt.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION III: FILANNOO */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">
          III. Gaaffilee armaan gadii deebii sirrii ta’e filachuun deebisi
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
                    onChange={() => handleMCSelect(q.id, opt.key)}
                  />
                  <span style={{ marginLeft: "10px" }}>{opt.text}</span>
                </label>
              ))}
            </div>
            {selections[q.id] && (
              <p
                style={{
                  color: selections[q.id] === q.correct ? "#2e7d32" : "#d32f2f",
                  fontWeight: "bold",
                }}
              >
                {selections[q.id] === q.correct
                  ? "✅ Deebii sirriidha!"
                  : `❌ Dogoggora. Deebiin: ${q.correct}`}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa3/3.4" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3/3.5" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_3;
