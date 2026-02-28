import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const QUIZ_DATA = {
  trueFalse: [
    {
      id: "tf1",
      text: "1. Qorichi qorannoon ala fudhataman balaaf nama hin saaxilu.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Rakkoo xiin-sammuun walqabatanii shamarran irratti dhufan keessaa tokko gaa’ela ho’aa dhabudha.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Dhiibbaa HIV/AIDS’n misooma irratti fidu keessaa tokko oomishtummaa hir’isuun galii biyyaa xiqqeessudha.",
      correct: "Dhugaa",
    },
    {
      id: "tf4",
      text: "4. Hongeen jeeqamuu madaala uumamaan dhufa.",
      correct: "Dhugaa",
    },
    {
      id: "tf5",
      text: "5. Mancaatiin bosonaa jijjiiramuu qilleensa baramaaf sababa hin ta’u.",
      correct: "Soba",
    },
  ],
  matching: {
    items: [
      { id: "m1", term: "1. Hongee", correct: "B" },
      { id: "m2", term: "2. Qoricha ykn keemikaala", correct: "F" },
      { id: "m3", term: "3. Gaa’ela ijoollummaa", correct: "A" },
      { id: "m4", term: "4. HIV/AIDS", correct: "D" },
      { id: "m5", term: "5. Tamboo xuuxuu", correct: "C" },
    ],
    options: [
      { key: "A", text: "Barmaatilee miidhaa fidan" },
      { key: "B", text: "Cirama bosonaa" },
      { key: "C", text: "Dhukkuba sombaaf nama saaxila" },
      { key: "D", text: "Wantoota qara qabaniin daddarba" },
      { key: "E", text: "Wajjiin nyaachun daddarba." },
      { key: "F", text: "Wantoota Araada namatti fida." },
    ],
  },
  multipleChoice: [
    {
      id: "mc1",
      q: "1. Haallan manca’insa bosonaatiif sababa ta’an kami?",
      options: [
        "A. Babaldhifannaa lafa qonnaa",
        "B. Qoraaniifi cilee",
        "C. Ijaarsa manaa",
        "D. Hunduu deebii ni ta’u.",
      ],
      correct: "D",
    },
    {
      id: "mc2",
      q: "2. Kanneen armaan gadii keessaa tokko rakkoo hongeen dinagdee irratti fidudha.",
      options: [
        "A. Rakkoo miidhaan nyaataa",
        "B. Jireenya bineensotaaf mijachuu",
        "C. Dinagdee guddisuu",
        "D. Hunduu deebiidha",
      ],
      correct: "A",
    },
    {
      id: "mc3",
      q: "3. Guddina dinagdee hawaasaa keessatti rakkoon qorichi araada nama qabsiisu fidu maali?",
      options: [
        "A. Dhukkuboota garagaraaf saaxiluu",
        "B. Yakka garaagaraa dalaguu",
        "C. Rakkoo qabeenyaa fidu.",
        "D. Hundii deebiidha.",
      ],
      correct: "D",
    },
    {
      id: "mc4",
      q: "4. Kanneen armaan gadii keessaa tokko sababa miidhaa tamboo xuuxuun dhufa.",
      options: [
        "A. Dhukkuba sammuu",
        "B. Dhukkuba HIV/AIDS",
        "C. Dhukkubaa onnee",
        "D. Hunda",
      ],
      correct: "C",
    },
    {
      id: "mc5",
      q: "5. Rakkoolee jijjiiramuu qilleensa baramaa naannoo Afrikaa bahaa keessatti uumamaa jiruuf sababa kan ta’e kami?",
      options: [
        "A. Dabalaa dhufuu ho’aa",
        "B. Ciramuu bosonaa",
        "C. Goginsa laggeenii",
        "D. Hunda",
      ],
      correct: "B",
    },
    {
      id: "mc6",
      q: "6. Namni tokko dhukkuba ‘HIV/AIDS’n qabamuun isaa akkamitti beekama?",
      options: [
        "A. Huqqina qaama isaa ilaaluun",
        "B. Qorannoo dhiigaa gaggeessuun",
        "C. Fuula isaa ilaaluun",
        "D. Hunduu deebiidha.",
      ],
      correct: "B",
    },
    {
      id: "mc7",
      q: "7. Faayidaan biqiloota dhaabuufi kunuunsuu maali?",
      options: [
        "A. Gabbina biyyee eega",
        "B. Jijjiirama qilleensa baramaa to’achuuf",
        "C. Madaala uumamaa eeguu",
        "D. Hundi deeb idha.",
      ],
      correct: "D",
    },
    {
      id: "mc8",
      q: "8. Namoota ‘HIV/AIDS’ wajjiin jiraataniif akkamitti gargaarsa taasisuun danda’ama?",
      options: [
        "A. Gorsa barbaachisu kennuun",
        "B. Kunuunsaa fi tajaajila kennuun",
        "C. Namoota dhibamaniif jaalala kennuu",
        "D. Hundinuu deebii dha.",
      ],
      correct: "D",
    },
    {
      id: "mc9",
      q: "9. ‘HIV/AIDS’irraa of-eeggannoo gochuuf dargaggoonni mala isa kam fayyadamuu qabu?",
      options: [
        "A. Meeshaa qara qabu waliin fayyadamuu",
        "B. Wal-qunnamtii saalaa raawwachuu dhiisuu.",
        "C. Dhiibbaa hiriyootaa irraa bilisa ta’uu dhabuu",
        "D. A fi B deebii dha.",
      ],
      correct: "D",
    },
    {
      id: "mc10",
      q: "10. ‘HIV/AIDS’n eenyuun miidhuu danda’a?",
      options: [
        "A. Shamarran qofa",
        "B. Dargaggoota qofa",
        "C. Namoota hunda",
        "D. Biyyaa keenyaa keessatti hin baay’atu.",
      ],
      correct: "C",
    },
    {
      id: "mc11",
      q: "11. ‘HIV/AIDS’ ittisuun ga’ee eenyuutii?",
      options: [
        "A. Hawaasa hunda",
        "B. Qaamolee mootummaa qofa",
        "C. Dargaggootaa qofa",
        "D. Deebiin hin kennamne.",
      ],
      correct: "A",
    },
    {
      id: "mc12",
      q: "12. Sababiin namoonni baay’een qoricha araada nama qabsiisu fudhataniif maali?",
      options: [
        "A. Dhiphina sammuuafi aarii irraa kan ka’e",
        "B. Akka ammayyummaatti ilaaluun",
        "C. Dhiibbaa hiriyootaan",
        "D. Hunduu deebiidha",
      ],
      correct: "D",
    },
  ],
};

const Gilgaala_Boqonnaa_5 = () => {
  const [answers, setAnswers] = useState({});

  const handleSelect = (id, value, isCorrect) => {
    setAnswers((prev) => ({ ...prev, [id]: { value, isCorrect } }));
  };

  const renderFeedback = (id) => {
    if (!answers[id]) return null;
    return answers[id].isCorrect ? (
      <span className="feedback-sirrii">✅ Sirrii!</span>
    ) : (
      <span className="feedback-soba">❌ Dogoggora</span>
    );
  };

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <header className="quiz-header">
          <h2>Gilgaala Xumuraa Boqonnaa 5</h2>
        </header>

        {/* I. TRUE/FALSE */}
        <section className="quiz-section">
          <h3 className="section-title">I. Dhugaa yookiin Soba</h3>
          {QUIZ_DATA.trueFalse.map((item) => (
            <div key={item.id} className="question-item">
              <p>{item.text}</p>
              <div className="options-grid">
                {["Dhugaa", "Soba"].map((val) => (
                  <label key={val} className="radio-option">
                    <input
                      type="radio"
                      name={item.id}
                      onChange={() =>
                        handleSelect(item.id, val, val === item.correct)
                      }
                      checked={answers[item.id]?.value === val}
                    />
                    {val}
                  </label>
                ))}
              </div>
              {renderFeedback(item.id)}
            </div>
          ))}
        </section>

        {/* II. MATCHING */}
        <section className="quiz-section">
          <h3 className="section-title">II. Firoomsi (Matching)</h3>
          <div
            className="matching-row"
            style={{ display: "flex", flexWrap: "wrap" }}
          >
            <div style={{ flex: 1, minWidth: "300px" }}>
              {QUIZ_DATA.matching.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    marginBottom: "15px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span style={{ minWidth: "150px" }}>{item.term}</span>
                  <select
                    className="matching-select"
                    onChange={(e) =>
                      handleSelect(
                        item.id,
                        e.target.value,
                        e.target.value === item.correct,
                      )
                    }
                    value={answers[item.id]?.value || ""}
                  >
                    <option value="">--</option>
                    {["A", "B", "C", "D", "E", "F"].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {renderFeedback(item.id)}
                </div>
              ))}
            </div>
            <div
              className="legend-box"
              style={{
                flex: 1,
                minWidth: "300px",
                padding: "10px",
                backgroundColor: "#f9f9f9",
                borderRadius: "8px",
              }}
            >
              {QUIZ_DATA.matching.options.map((opt) => (
                <p key={opt.key} style={{ margin: "5px 0" }}>
                  <strong>{opt.key}.</strong> {opt.text}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* III. MULTIPLE CHOICE */}
        <section className="quiz-section">
          <h3 className="section-title">III. Filannoo (Multiple Choice)</h3>
          {QUIZ_DATA.multipleChoice.map((item) => (
            <div key={item.id} className="question-item">
              <p>
                <strong>{item.q}</strong>
              </p>
              <div className="options-grid">
                {item.options.map((opt) => {
                  const key = opt.split(".")[0];
                  return (
                    <label key={key} className="radio-option">
                      <input
                        type="radio"
                        name={item.id}
                        onChange={() =>
                          handleSelect(item.id, key, key === item.correct)
                        }
                        checked={answers[item.id]?.value === key}
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
              {renderFeedback(item.id)}
            </div>
          ))}
        </section>

        <footer
          className="nav-buttons"
          style={{ marginTop: "30px", display: "flex", gap: "20px" }}
        >
          <Link to="/boqonnaa5/5.4" className="g-btn-secondary">
            ← Duubatti
          </Link>
          <Link to="/Exam" className="g-btn-primary">
            Qormaata Bara 2017 →
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default Gilgaala_Boqonnaa_5;
