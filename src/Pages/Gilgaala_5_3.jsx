import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_Hunda = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState(false);

  const handleRadioChange = (qId, value, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { value, isCorrect } }));
  };

  const renderFeedback = (qId) => {
    const selection = selections[qId];
    if (!selection) return null;
    return (
      <span
        className={`feedback-tag ${selection.isCorrect ? "correct" : "wrong"}`}
      >
        {selection.isCorrect
          ? " ✅ Deebii Sirriidha"
          : " ❌ Deebii Sirrii miti"}
      </span>
    );
  };

  return (
    <div className="quiz-container">
      {/* --- GILGAALA 5.2 SECTION --- */}
      <div className="section-divider" />
      {/* --- GILGAALA 5.3 SECTION --- */}
      <header className="quiz-header">
        <h1>Gilgaala 5.3</h1>
      </header>

      {/* I. DHUGAA YKN SOBA */}
      <section className="quiz-section">
        <h3 className="section-title">
          I. Himoonni armaan gadii yoo sirrii ta’an ‘Dhugaa’ yoo dogoggora ta’an
          immoo ‘Soba’ filadhu.
        </h3>
        {[
          {
            id: "53_t1",
            q: "1. Gaa’elli dirqii barmaatilee miidhaa fidan keessa isa tokkodha.",
            a: "Dhugaa",
          },
          {
            id: "53_t2",
            q: "2. Shamarran kittaanuun miidhaa qaamaafi xiin-sammuu irratti fida.",
            a: "Dhugaa",
          },
          {
            id: "53_t3",
            q: "3. Barmaatileen miidhaa fidan dhukkuba HIV/AIDS’f nama hin saaxilan.",
            a: "Soba",
          },
          {
            id: "53_t4",
            q: "4. Hubannoon hawaasni keenya barmaatilee miidhaa fidan irratti qabu daran olaanaadha.",
            a: "Soba",
          },
        ].map((item) => (
          <div key={item.id} className="question-card">
            <p>{item.q}</p>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name={item.id}
                  onChange={() =>
                    handleRadioChange(item.id, "Dhugaa", item.a === "Dhugaa")
                  }
                  checked={selections[item.id]?.value === "Dhugaa"}
                />{" "}
                Dhugaa
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name={item.id}
                  onChange={() =>
                    handleRadioChange(item.id, "Soba", item.a === "Soba")
                  }
                  checked={selections[item.id]?.value === "Soba"}
                />{" "}
                Soba
              </label>
              {renderFeedback(item.id)}
            </div>
          </div>
        ))}
      </section>

      {/* II. FILANNOO */}
      <section className="quiz-section">
        <h3 className="section-title">
          II. Gaaffiiwwan armaan gadiif deebii sirrii filadhu.
        </h3>
        {[
          {
            id: "53_m1",
            q: "1. Kanneen armaan gadii keessa tokko barmaatilee miidhaa fidanidha.",
            opts: [
              "A. Ilkaan daa’immanii gubuu",
              "B. Kittaana dubaraa",
              "C. Dirqisiisanii gudeeduu",
              "D. Hunduu deebiidha",
            ],
            c: "D",
          },
          {
            id: "53_m2",
            q: "2. Rakkoollee xin-sammuun wal qabatanii shamarraan irratti dhufan keessaa tokko:",
            opts: [
              "A. Ofitti amanamummaa dhabuu",
              "B. Gaa’ela ho’aa godhachuu",
              "C. Gammachuu qabaachu",
              "D. Deebiin hin kennamne",
            ],
            c: "A",
          },
          {
            id: "53_m3",
            q: "3. Barmaatileen miidhaa fidan kun rakkoon inni hawaasummaa irratti qabu maali?",
            opts: [
              "A. Misooma keessatti guddina ariifachisafida",
              "B. Caarraa barnootaafi hojii dhabuu fida",
              "C. Karooran da’uuf haala mijeessa",
              "D. Hunduu deebiidha",
            ],
            c: "B",
          },
          {
            id: "53_m4",
            q: "4. Rakkoon ga’eela ijoollummaan dhufu isa kami?",
            opts: [
              "A. Dhukkuboota adda addaaf saaxila",
              "B. Hirkattummaa fida",
              "C. Carraa barnoota shamarraanii guba",
              "D. Hundi deebiidha",
            ],
            c: "D",
          },
          {
            id: "53_m5",
            q: "5. Barmaatileen miidhaa fidan dhukkubaa kamiif nama saaxilu?",
            opts: [
              "A. HIV/AIDS",
              "B. Onnee",
              "C. Sombaa",
              "D. Hundii deebiidha",
            ],
            c: "A",
          },
        ].map((item) => (
          <div key={item.id} className="question-card">
            <p>
              <strong>{item.q}</strong>
            </p>
            <div className="radio-list">
              {item.opts.map((opt) => (
                <label key={opt} className="radio-label-block">
                  <input
                    type="radio"
                    name={item.id}
                    onChange={() =>
                      handleRadioChange(item.id, opt[0], opt[0] === item.c)
                    }
                    checked={selections[item.id]?.value === opt[0]}
                  />{" "}
                  {opt}
                </label>
              ))}
            </div>
            {renderFeedback(item.id)}
          </div>
        ))}
      </section>

      {/* III. DEEBII GABAABAA */}
      <section className="quiz-section">
        <h3 className="section-title">
          III. Gaaffilee armaan gadiif deebii gabaabaa kenni.
        </h3>
        <div className="short-answer-display">
          <p>
            1. Naannoo ykn magaalaa keessa jirattu keessatti barmaatileen
            miidhaa fidan maal fa’adha?
          </p>
          <p>
            2. Dubartoota umrii malee heerumsiisuun rakkoon inni fidu maali?
          </p>
          <p>
            3. Barmaatileen miidhaa fidan akkamitti HIV/AIDS’f nama saaxilu?
          </p>
          <p>
            4. Barmaatilee miidhaa fidan kana hambisuuf gaheen isinirraa eegamu
            maali?
          </p>
        </div>
        <button
          className="g-btn-accent"
          onClick={() => setShowAnswers(!showAnswers)}
        >
          {showAnswers
            ? "Deebii Fakkeenyaa Dhoksi"
            : "Deebii Fakkeenyaa Ilaali"}
        </button>
        {showAnswers && (
          <div className="answer-box animated-fade-in">
            <p>
              <strong>Fakkeenya Deebii:</strong> 1. Kittaanuun; 2. Fistulaa fi
              barnoota kutuu; 3. Meeshaa qara qabuun; 4. Barsiisuu fi mirmirsuu.
            </p>
          </div>
        )}
      </section>

      <footer className="nav-buttons">
        <Link to="/boqonnaa5/5.3" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa5/5.4" className="g-btn-primary">
          Xumura →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_Hunda;
