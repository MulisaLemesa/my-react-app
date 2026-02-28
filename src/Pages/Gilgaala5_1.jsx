import React, { useState } from "react";

const Gilgaala_1_2 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  // I. Dhugaa yookiin Soba
  const trueFalseQuestions = [
    {
      id: "tf1_2_1",
      text: "1. Garbi Hindii Afrikaa bahaatiif karaa bahaatiin argama.",
      correct: "Dhugaa",
    },
    {
      id: "tf1_2_2",
      text: "2. Keeniyaafi Taanzaaniyaan biyyoota daangaa waliin qabanidha.",
      correct: "Dhugaa",
    },
    {
      id: "tf1_2_3",
      text: "3. Sudaan kibbaa biyya karaa dhihaa Itoophiyaan daangeeffamtuudha.",
      correct: "Dhugaa",
    },
  ];

  // II. Filannoo
  const multipleChoiceQuestions = [
    {
      id: "mc1_2_1",
      text: "1. Biyyoota Afrikaa bahaa keessaa Galaana Diimaan kan daangeeffaman kamfa'i?",
      options: [
        { key: "A", text: "Ertiraafi Jibuutii", isCorrect: true },
        { key: "B", text: "Keeniyaafi Somaaliyaa", isCorrect: false },
        { key: "C", text: "Itoophiyaafi Ugaandaa", isCorrect: false },
        { key: "D", text: "Taanzaaniyaafi Ruwaandaa", isCorrect: false },
      ],
    },
    {
      id: "mc1_2_2",
      text: "2. Biyyoota Afrikaa bahaa keessaa biyyoota bishaan qabaniin hin daangeeffamne (land locked) kan ta'an kamfa'i?",
      options: [
        {
          key: "A",
          text: "Itoophiyaa, Ugaandaa, Ruwaandaafi Buruundii",
          isCorrect: true,
        },
        {
          key: "B",
          text: "Somaaliyaa, Keeniyaa, Taanzaaniyaafi Jibuutii",
          isCorrect: false,
        },
        {
          key: "C",
          text: "Ertiraa, Sudaan, Sudaan Kibbaafi Keeniyaa",
          isCorrect: false,
        },
        { key: "D", text: "Deebiin hin jiru", isCorrect: false },
      ],
    },
    {
      id: "mc1_2_3",
      text: "3. Biyyi karaa Kaaba-baha Itoophiyaan daangeessitu kam?",
      options: [
        { key: "A", text: "Keeniyaa", isCorrect: false },
        { key: "B", text: "Jibuutii", isCorrect: true },
        { key: "C", text: "Sudaan", isCorrect: false },
        { key: "D", text: "Somaaliyaa", isCorrect: false },
      ],
    },
  ];

  // III. Deebii Gabaabaa
  const shortAnswerQuestions = [
    {
      id: "sa1_2_1",
      q: "1. Qaamman bishaana’oo Afrikaa bahaa daangeessan lamaan tarreessi.",
      ans: "Garba Hindii (Indian Ocean) fi Galaana Diimaa (Red Sea).",
    },
    {
      id: "sa1_2_2",
      q: "2. Biyyoota gaanfa Afrikaa jedhaman keessatti ramadaman tarreessi.",
      ans: "Itoophiyaa, Eertiraa, Jibuutiifi Somaaliyaa.",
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
        style={{ color: "#38a169", marginLeft: "10px", fontWeight: "bold" }}
      >
        ✅ Sirrii!
      </span>
    ) : (
      <span
        style={{ color: "#e53e3e", marginLeft: "10px", fontWeight: "bold" }}
      >
        ❌ Dogoggora
      </span>
    );
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "20px auto",
        backgroundColor: "#f7fafc",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        fontFamily: "sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#2c5282",
          borderBottom: "4px solid #2c5282",
          paddingBottom: "15px",
        }}
      >
        Gilgaala 1.2: Haala Argama Afrikaa Bahaa
      </h1>

      {/* SECTION I */}
      <section
        style={{
          marginTop: "30px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ color: "#2b6cb0" }}>
          I. Barreessaa armaan gadii 'Dhugaa' yookiin 'Soba' jechuun deebisi
        </h3>
        {trueFalseQuestions.map((q) => (
          <div
            key={q.id}
            style={{
              margin: "15px 0",
              padding: "10px",
              borderBottom: "1px solid #edf2f7",
            }}
          >
            <p style={{ fontSize: "1.1rem" }}>{q.text}</p>
            {["Dhugaa", "Soba"].map((opt) => (
              <label
                key={opt}
                style={{
                  marginRight: "20px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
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
      <section
        style={{
          marginTop: "30px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ color: "#2b6cb0" }}>II. Filannoo sirrii ta’e filadhu</h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} style={{ margin: "20px 0" }}>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{q.text}</p>
            {q.options.map((opt) => (
              <div
                key={opt.key}
                style={{ margin: "8px 0", paddingLeft: "10px" }}
              >
                <label style={{ cursor: "pointer" }}>
                  <input
                    type="radio"
                    name={q.id}
                    checked={selections[q.id]?.val === opt.key}
                    onChange={() => handleSelect(q.id, opt.key, opt.isCorrect)}
                  />{" "}
                  <strong>{opt.key}.</strong> {opt.text}
                </label>
              </div>
            ))}
            {renderFeedback(q.id)}
          </div>
        ))}
      </section>

      {/* SECTION III */}
      <section
        style={{
          marginTop: "30px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ color: "#2b6cb0" }}>III. Deebii gabaabaa kenni</h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} style={{ marginBottom: "25px" }}>
            <p style={{ fontSize: "1.1rem", fontWeight: "600" }}>{item.q}</p>
            <textarea
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #cbd5e0",
                marginBottom: "10px",
              }}
              rows="2"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                backgroundColor: "#4299e1",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Sirrii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div
                style={{
                  backgroundColor: "#f0fff4",
                  padding: "15px",
                  marginTop: "10px",
                  borderLeft: "5px solid #38a169",
                  color: "#22543d",
                }}
              >
                <strong>Deebii:</strong> {item.ans}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default Gilgaala_1_2;
