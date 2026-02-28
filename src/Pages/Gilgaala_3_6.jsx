import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_3_6 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswer, setShowShortAnswer] = useState(false);

  // I. Dhugaa ykn Soba Data
  const tfQuestions = [
    {
      id: "tf1",
      text: "1. Saffisaan dabaluun lakkoofsa ummataa qabeenya bosonaa irratti miidhaa guddaa geessisa.",
      correct: "Dhugaa",
    },
    {
      id: "tf2",
      text: "2. Biqiloonni uumamaa madaalliin naannoo uumamaa akka hin jeeqamne taasisu.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Ciramni bosonaa gammoojjummaa babaldhisuu keessatti gahee olaanaa qaba.",
      correct: "Dhugaa",
    },
  ];

  const handleTFSelect = (id, value) => {
    setSelections((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 3.6</h1>
      </header>

      {/* SECTION I: DHUGAA YKN SOBA */}
      <section className="quiz-section">
        <h2 className="quiz-subtitle">
          I. Himoota armaan gadii sirrii yoo ta’an Dhugaa yoo dogoggora ta’an
          immoo Soba jechuun barreessi.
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

      {/* SECTION II: DEEBII GABAABAA */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h2 className="quiz-subtitle">
          II. Gaaffii armaan gadiif deebii gabaabaa kenni.
        </h2>
        <div className="question-card" style={{ padding: "20px" }}>
          <p>
            <strong>
              1. Haala teessuma lafaafi haala qilleensa baramaa irratti
              hundaa’uun gosoota biqiloota Afrikaa bahaa 3 barreessi.
            </strong>
          </p>

          <button
            className="g-btn-primary"
            onClick={() => setShowShortAnswer(!showShortAnswer)}
            style={{ marginTop: "15px", cursor: "pointer" }}
          >
            {showShortAnswer ? "Deebii Dhoksi" : "Deebii Ilaali"}
          </button>

          {showShortAnswer && (
            <div
              className="answer-box"
              style={{
                marginTop: "20px",
                padding: "15px",
                borderLeft: "5px solid #2e7d32",
                backgroundColor: "#f1f8e9",
                lineHeight: "1.6",
              }}
            >
              <p>
                Gosootni biqiloota Afrikaa bahaa gurguddoon sadii kanneen armaan
                gadiiti:
              </p>
              <ul style={{ marginTop: "10px" }}>
                <li>
                  <strong>
                    Bosona Roobaa Mudhii Lafaa (Equatorial Rain Forests):
                  </strong>{" "}
                  Naannoo rooba waggaa guutuu argatutti biqilu.
                </li>

                <li>
                  <strong>Saavaanaa (Savanna):</strong> Naannoo margaa fi
                  mukkeen dhuunhaa qaban kanneen rooba gannaa qofa argatanitti
                  biqilu.
                </li>

                <li>
                  <strong>
                    Biqiltoota Gammoojjii (Desert and Semi-desert Vegetation):
                  </strong>{" "}
                  Biqiltoota qoraattii qaban kanneen naannoo gogogaatti biqilan.
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* NAVIGATION */}
      <footer
        className="nav-buttons"
        style={{ marginTop: "40px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa3/3.7" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3/3.8" className="g-btn-primary">
          Itti Aanu
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_3_6;
