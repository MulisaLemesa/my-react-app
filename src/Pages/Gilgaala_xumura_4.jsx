import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_Xumura_B4 = () => {
  const [selections, setSelections] = useState({});

  const handleSelect = (qId, value, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { value, isCorrect } }));
  };

  const renderFeedback = (qId) => {
    const selection = selections[qId];
    if (!selection) return null;
    return (
      <span
        className={`feedback-tag ${selection.isCorrect ? "correct" : "wrong"}`}
      >
        {selection.isCorrect ? " ✅" : " ❌"}
      </span>
    );
  };

  const matchingData = {
    items: [
      { id: "m6", term: "6. Hambaalee qabatamoo", correct: "C" },
      { id: "m7", term: "7. Turiizimii", correct: "D" },
      { id: "m8", term: "8. Industirii", correct: "B" },
      { id: "m9", term: "9. Daldala", correct: "E" },
      { id: "m10", term: "10. Hambaalee hafuuraa", correct: "A" },
    ],
    options: [
      { key: "A", text: "Amantii" },
      { key: "B", text: "Uffata oomishuu" },
      { key: "C", text: "Gamoo" },
      { key: "D", text: "Sochii yeroo boqonnaa" },
      { key: "E", text: "Gabaa qo’achuu" },
      { key: "F", text: "Hawaasa" },
    ],
  };

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1>Gilgaala Xumuraa Boqonnaa 4</h1>
        <p>Hambaalee, Turiizimii fi Industirii Afrikaa Bahaa</p>
      </header>

      {/* SECTION I: DHUGAA YKN SOBA */}
      <section className="quiz-section">
        <h3>
          I. Gaaffilee armaan gadii sirrii yoo ta’an ‘Dhugaa’ sirriimiti yoo
          ta’an immoo ‘Soba’ jechuun deebisi.
        </h3>
        {[
          {
            id: "q1",
            q: "1. Ummatni Baantuu hawaasa naannoo Keeniyaa qofatti argamudha.",
            a: "Soba",
          },
          {
            id: "q2",
            q: "2. Holqi hambaalee uumamaa keessaa tokkodha.",
            a: "Dhugaa",
          },
          { id: "q3", q: "3. Kitaabileen hambaalee hafuuraati.", a: "Soba" },
          {
            id: "q4",
            q: "4. Laggeen Afrikaa bahaa baay’een isaanii tajaajila geejjibaaf oolu.",
            a: "Soba",
          },
          {
            id: "q5",
            q: "5. Industiriin sochii diinagdee sadarkaa lammaffaati.",
            a: "Dhugaa",
          },
        ].map((item) => (
          <div key={item.id} className="question-card">
            <p>{item.q}</p>
            <div className="btn-group">
              <button
                className={`btn ${selections[item.id]?.value === "Dhugaa" ? "active" : ""}`}
                onClick={() =>
                  handleSelect(item.id, "Dhugaa", item.a === "Dhugaa")
                }
              >
                Dhugaa
              </button>
              <button
                className={`btn ${selections[item.id]?.value === "Soba" ? "active" : ""}`}
                onClick={() => handleSelect(item.id, "Soba", item.a === "Soba")}
              >
                Soba
              </button>
              {renderFeedback(item.id)}
            </div>
          </div>
        ))}
      </section>

      {/* SECTION II: MATCHING (Answer in the middle) */}
      <section className="quiz-section">
        <h3>
          II. Gaaffilee toora ‘A’ jala jiran deebii sirrii ta’e kan toora ’B’
          jala jiran wajjiin walitti firoomsi.
        </h3>
        <div className="matching-table-header">
          <span>Toora 'A'</span>
          <span></span>
          <span>Toora 'B'</span>
        </div>
        <div className="matching-grid-container">
          {matchingData.items.map((item, index) => (
            <div key={item.id} className="matching-row">
              <div className="col-a">{item.term}</div>
              <div className="col-answer">
                <select
                  className="matching-select"
                  onChange={(e) =>
                    handleSelect(
                      item.id,
                      e.target.value,
                      e.target.value === item.correct,
                    )
                  }
                  value={selections[item.id]?.value || ""}
                >
                  <option value="">-?-</option>
                  {matchingData.options.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.key}
                    </option>
                  ))}
                </select>
                {renderFeedback(item.id)}
              </div>
              <div className="col-b">
                {matchingData.options[index] &&
                  `${matchingData.options[index].key}. ${matchingData.options[index].text}`}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION III: FILANNOO */}
      <section className="quiz-section">
        <h3>
          III. Gaaffilee armaan gadii deebii sirrii ta’e filachuun deebisi.
        </h3>
        {[
          {
            id: "q11",
            q: "11. Dirreen Sheek Husseen eessatti argama?",
            opts: [
              { k: "A", t: "Taanzaaniyaa" },
              { k: "B", t: "Itoophiyaa", c: true },
              { k: "C", t: "Keeniyaa" },
              { k: "D", t: "Ugaandaa" },
            ],
          },
          {
            id: "q12",
            q: "12. Faayidaa turiizimii kan hin taane isa kami?",
            opts: [
              { k: "A", t: "Carraa hojii banuu" },
              { k: "B", t: "Bu’uuraalee misoomaa" },
              { k: "C", t: "Galiin dawwattootaa dabaluu", c: true },
              { k: "D", t: "Galiin biyyaa" },
            ],
          },
          {
            id: "q13",
            q: "13. Humni kuufamaa bishaanii Afrikaa bahaa keessatti baay’inaan:",
            opts: [
              { k: "A", t: "Jal’isiif" },
              { k: "B", t: "Humna elektiriikiif", c: true },
              { k: "C", t: "Geejjibaaf" },
              { k: "D", t: "Hunduu" },
            ],
          },
        ].map((item) => (
          <div key={item.id} className="question-card">
            <p>
              <strong>{item.q}</strong>
            </p>
            <div className="options-stack">
              {item.opts.map((o) => (
                <label key={o.k} className="radio-label">
                  <input
                    type="radio"
                    name={item.id}
                    onChange={() => handleSelect(item.id, o.k, o.c)}
                  />
                  <span className="opt-text">
                    {o.k}. {o.t}
                  </span>
                </label>
              ))}
              {renderFeedback(item.id)}
            </div>
          </div>
        ))}
      </section>

      {/* SECTION IV: ADDA BAASUU */}
      <section className="quiz-section">
        <h3>
          IV. Hambaalee armaan gadii hambaalee qabatamoofi hafuuraa jechuun adda
          baasi
        </h3>
        <div className="classification-box">
          {[
            { id: "c1", n: "1. Qooqa (afaan)", a: "Hafuuraa" },
            { id: "c2", n: "2. Holqa", a: "Qabatamaa" },
            { id: "c3", n: "3. Kitaaba", a: "Qabatamaa" },
            { id: "c4", n: "4. Gadda", a: "Hafuuraa" },
            { id: "c5", n: "5. Gammachuu", a: "Hafuuraa" },
            { id: "c6", n: "6. Uffata", a: "Qabatamaa" },
            { id: "c7", n: "7. Meeshaalee", a: "Qabatamaa" },
            { id: "c8", n: "8. Amantaa", a: "Hafuuraa" },
            { id: "c9", n: "9. Masaraa", a: "Qabatamaa" },
            { id: "c10", n: "10. Siidaawwan", a: "Qabatamaa" },
          ].map((item) => (
            <div key={item.id} className="class-row">
              <span className="item-name">{item.n}</span>
              <div className="class-btns">
                <button
                  className={`btn-sm ${selections[item.id]?.value === "Qabatamaa" ? "active" : ""}`}
                  onClick={() =>
                    handleSelect(item.id, "Qabatamaa", item.a === "Qabatamaa")
                  }
                >
                  Qabatamaa
                </button>
                <button
                  className={`btn-sm ${selections[item.id]?.value === "Hafuuraa" ? "active" : ""}`}
                  onClick={() =>
                    handleSelect(item.id, "Hafuuraa", item.a === "Hafuuraa")
                  }
                >
                  Hafuuraa
                </button>
                {renderFeedback(item.id)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/Gilgaala_4_5" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa5" className="g-btn-primary">
          Itti Aanu
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_Xumura_B4;
