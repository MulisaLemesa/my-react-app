import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_2_1 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Dhiigni adiin jarmii qaama keenya seene kan mancaasudha.",
      correct: "Dhugaa",
    },
    {
      id: "tf2",
      text: "2. Oksijiinii qaama keenya keessa kan geejjiban dhiiga diimaadha.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Ujummoon dhiiga deebistuun dhiiga oksijiinii qabu baata.",
      correct: "Soba", // Akka waliigalaatti dhiiga oksijiinii hin qabne (CO2 qabu) deebifti
    },
    {
      id: "tf4",
      text: "4. Gosoonni dhiigaa Pilaazmaa fi seelota dhiigaatti qoodamu.",
      correct: "Dhugaa",
    },
  ];

  const multipleChoiceQuestions = [
    {
      id: "mc1",
      text: "1. Faayidaa dhiigaa kan hin taane kami?",
      options: [
        {
          key: "A",
          text: "Qaama keenya irraa dhukkuba adda addaa eega.",
          isCorrect: false,
        },
        {
          key: "B",
          text: "Oksijinii qaama keenya keessa raabsa.",
          isCorrect: false,
        },
        {
          key: "C",
          text: "Dhangaalee qaama keenyaaf geejjiba.",
          isCorrect: false,
        },
        { key: "D", text: "Deebiin hin kennamne.", isCorrect: true },
      ],
    },
    {
      id: "mc2",
      text: "2. Seelonni dhiigaa dhukkuba adda addaa nama irraa dhorkan kami?",
      options: [
        { key: "A", text: "Dhiiga adii.", isCorrect: true },
        { key: "B", text: "Dhiiga diimaa.", isCorrect: false },
        { key: "C", text: "Pilaatileetota.", isCorrect: false },
        { key: "D", text: "B fi C deebii dha.", isCorrect: false },
      ],
    },
    {
      id: "mc3",
      text: "3. Sirni marsaa dhiigaa maal fa’a of keessatti qabata?",
      options: [
        {
          key: "A",
          text: "Kalee, garaachafi ujummoolee dhiigaa.",
          isCorrect: false,
        },
        {
          key: "B",
          text: "Kalee, mar’immaan furdaafi ujummoolee dhiigaa.",
          isCorrect: false,
        },
        {
          key: "C",
          text: "Dhiiga, onnee fi ujummoolee dhiigaa.",
          isCorrect: true,
        },
        {
          key: "D",
          text: "Dhiiga, ujummoo soorataa fi dhiiga raabsituu dha.",
          isCorrect: false,
        },
      ],
    },
    {
      id: "mc4",
      text: "4. Onneen namaa kutaalee gurguddoo meeqa qaba?",
      options: [
        { key: "A", text: "Lama", isCorrect: false },
        { key: "B", text: "Sadii", isCorrect: false },
        { key: "C", text: "Afur (Kutaalee 4)", isCorrect: true }, // Hubachiisa: Kutaalee 4 (2 Atria, 2 Ventricles)
        { key: "D", text: "Tokko", isCorrect: false },
      ],
    },
  ];

  const shortAnswerQuestions = [
    {
      id: "sa1",
      q: "1. Faayidaa dhiigaa tarreessi.",
      ans: "1. Oksijiinii fi niraata (food nutrients) raabsuu. 2. Atirii (CO2) qaama keessaa baasuu. 3. Dhukkuba irraa ittisuu (Dhiiga Adii). 4. Ho’a qaamaa madaaluu.",
    },
    {
      id: "sa2",
      q: "2. Qaama keenya keessatti dalagaan onnee maal akka ta’e ibsi.",
      ans: "Dalagaan onnee inni guddaan dhiiga bifa rukkuttaa (pumping) tiin qaama hunda keessa akka naanna’u gochuudha.",
    },
    {
      id: "sa3",
      q: "3. Seelonni dhiigaa bakka meeqatti qoodamu? Eenyu fa’i?",
      ans: "Seelonni dhiigaa bakka sadiitti qoodamu. Isaanis: Dhiiga Diimaa (RBC), Dhiiga Adii (WBC) fi Pilaatileetota (Platelets).",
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
      <h1 className="quiz-title">Gilgaala 2.1</h1>

      {/* SECTION I */}
      <section>
        <h3 className="section-title">
          I.Himoota armaan gadii sirrii yoo ta’an “Dhugaa” yoo sirrii hintaane
          “Soba” jechuun deebisi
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
          II. Gaaffilee armaan gadiitiif deebii sirrii ta’e filadhu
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

      {/* SECTION III */}
      <section>
        <h3 className="section-title">
          III. Gaaffiwwan armaan gaditiif deebii quubsaa kenni
        </h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} className="question-card">
            <p>{item.q}</p>
            <textarea
              style={{
                width: "100%",
                borderRadius: "5px",
                padding: "10px",
                border: "1px solid #ccc",
              }}
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                backgroundColor: "#4A90E2",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div
                className="ans-box"
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  backgroundColor: "#f0f8ff",
                  borderLeft: "5px solid #4A90E2",
                }}
              >
                <strong>Deebii:</strong> {item.ans}
              </div>
            )}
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
        <Link to="/boqonnaa2" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa2/2.2" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_2_1;
