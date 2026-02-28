import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const GilgaalaXumuraa_B3 = () => {
  const [selections, setSelections] = useState({});
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  // I. Dhugaa ykn Soba Data
  const tfQuestions = [
    {
      id: "tf1",
      text: "1. Qabeenyi uumamaa qabeenya harka namaatiin hojjetamedha.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Galaanniifi Garbi qabeenya bishaan qulqulluu tajaajila dhugaatiif oolanidha.",
      correct: "Soba",
    },
    {
      id: "tf3",
      text: "3. Bishaan haroo keessaa kuufama yeroo dheeraarraa kan ka’e ni soogiddaa’a.",
      correct: "Dhugaa",
    },
    {
      id: "tf4",
      text: "4. Biyyeen suphee gosa biyyee haala qilleensa baramaa kamiyyuu keessatti qonnaaf tajaajiludha.",
      correct: "Soba",
    },
    {
      id: "tf5",
      text: "5. Qilleensi baramaa haala qilleensaa yeroo dheeraadhaaf naannoo tokkotti mul’atudha.",
      correct: "Dhugaa",
    },
  ];

  // II. Filannoo Data
  const mcQuestions = [
    {
      id: "q1",
      text: "1. Amala qilleensa baramaa naannoo gammoojjiifi gammoojjii ho’aa kan hin taane kami?",
      options: [
        "A. Hangi rooba waggaa xiqqaa ta’uu",
        "B. Hanga ho’aa guddaa qabaachuu",
        "C. Gosti biqilootaa baala harcaafatoo ta’an keessatti biqiluu",
        "D. Gosti biqilootaa baala qaqalloo qaban keessatti biqiluu",
      ],
      correct: "C",
    },
    {
      id: "q2",
      text: "2. Gosa biyyee armaan gadii keessaa bal’inaan qotamuufi midhaan oomishuuf kan gargaaru:",
      options: [
        "A. Niitoosolsii",
        "B. Vertiisolsii",
        "C. Solonchakii",
        "D. Regoosolsii",
      ],
      correct: "A",
    },
    {
      id: "q3",
      text: "3. Qaama bishaana’oo armaan gadii keessaa biyyoota Afrikaa bahaa kan hin daangessine isa kami?",
      options: [
        "A. Garba guddaa Hindii",
        "B. Garba guddaa Atilaantikii",
        "C. Galaana Diimaa",
        "D. Galoo Galaana Eden",
      ],
      correct: "B",
    },
    {
      id: "q4",
      text: "4. Lagni Afrikaa bahaa Yaa’a isaa hunda keessatti tajaajila guddaa kennu kami?",
      options: [
        "A. Laga Waabii shabalee",
        "B. Laga Gannaalee",
        "C. Laga Hawaas",
        "D. Laga Baaroo",
      ],
      correct: "D",
    },
    {
      id: "q5",
      text: "5. Haroon Afrikaa bahaa addunyaa keessatti dheerinaan tokkoffaa, bal’inaan immoo Afrikaa keessaa lammaffaa ta’e kami?",
      options: [
        "A. Viktooriyaa",
        "B. Xaanaa",
        "C. Taanganikaa",
        "D. Turkaanaa",
      ],
      correct: "C",
    },
    {
      id: "q6",
      text: "6. Bineensota armaan gadii keessaa bineensi naannoo bosona roobaatti argamu isa kamii?",
      options: [
        "A. Qamalee, Weennii, Jaldeessa",
        "B. Waraabessa, Gafarsa, Sattawwaa",
        "C. Arba, Qamalee, Weennii",
        "D. Sattawwaa, Jeedala diimtuu",
      ],
      correct: "A",
    },
    {
      id: "q7",
      text: "7. Kan armaan gadii keessaa amala qilleensaa naannoo qarqara Galaanaa kan ta’e?",
      options: [
        "A. Naannoo qarqara Galaanaatti goginsa uumuu.",
        "B. Naannoon qarqara Galaanaarraa fagaatan hanga ho’aa guddaa qabaachuu",
        "C. Handhuura ardichaa caalaa nannoon qarqara Galaanaa hanga ho’aa guddaa qabaachuu",
        "D. Lafti naannoo qarqara Galaanaa, sababa bubbee qarqara Galaanaatiin yeroo hunda rooba kan argatan ta’uu",
      ],
      correct: "D",
    },
    {
      id: "q8",
      text: "8. Itti fayyadamuu qabeenya uumamaa keessatti kanneen armaan gadii keessaa kamtu sirriidha.",
      options: [
        "A. Itti fayyadama qabeenya uumamaarratti imaammata baafachuu",
        "B. Waa’ee itti fayyadama qabeenya uumamaarratti barumsa gahaa laachuu",
        "C. Qabeenya uumamaa kunuunsa tokko malee itti fayyadamuu",
        "D. A fi B’n deebiidha.",
      ],
      correct: "D",
    },
    {
      id: "q9",
      text: "9. Kan armaan gadii keessa qabiyyee qilleensa baramaa kan ta’e kami?",
      options: [
        "A. Teempireechara",
        "B. Olka’insa lafaa",
        "C. Dagalee lafaa",
        "D. Dambalii Garbaa",
      ],
      correct: "A",
    },
  ];

  const handleSelect = (id, val) =>
    setSelections((prev) => ({ ...prev, [id]: val }));

  return (
    <div
      className="quiz-container"
      style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}
    >
      <header
        className="quiz-header"
        style={{
          textAlign: "center",
          borderBottom: "2px solid #3498db",
          marginBottom: "30px",
        }}
      >
        <h1 className="quiz-title">Gilgaala Xumuraa Boqonnaa 3</h1>
      </header>

      {/* SECTION I */}
      <section className="quiz-section">
        <h3>
          I. Himoonni armaan gadii sirrii yoo ta’an ‘Dhugaa’ dogoggora yoo ta’an
          immoo ‘Soba’ jedhii deebisi.
        </h3>
        {tfQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{
              marginBottom: "15px",
              padding: "10px",
              backgroundColor: "#f9f9f9",
            }}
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
                  color: selections[q.id] === q.correct ? "green" : "red",
                }}
              >
                {selections[q.id] === q.correct ? "✅" : "❌"}
              </span>
            )}
          </div>
        ))}
      </section>

      {/* SECTION II */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h3>
          II. Gaaffilee armaan gadii deebii sirrii ta’e filachuun deebisi.
        </h3>
        {mcQuestions.map((q) => (
          <div
            key={q.id}
            className="question-card"
            style={{
              marginBottom: "20px",
              padding: "15px",
              border: "1px solid #ddd",
            }}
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
                  color: selections[q.id] === q.correct ? "green" : "red",
                  fontWeight: "bold",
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

      {/* SECTION III */}
      <section className="quiz-section" style={{ marginTop: "40px" }}>
        <h3>III. Gaaffilee armaan gadiif deebii gabaabaa kenni</h3>
        <div
          className="question-card"
          style={{ padding: "20px", backgroundColor: "#f0f7ff" }}
        >
          <ol>
            <li>
              Maloota sirnaan itti fayyadamuu qabeenya uumamaa sadii barreessi.
            </li>
            <li>Faayidaalee qaamman bishaanaa’oo Afrikaa bahaa tarreessi.</li>
            <li>To’attoota qilleensa baramaa tarreessi.</li>
            <li>
              Garaagarrummaa qilleensa baramaafi haala qilleensaa adda baasii
              ibsi.
            </li>
          </ol>
          <button
            onClick={() => setShowShortAnswers(!showShortAnswers)}
            className="g-btn-primary"
          >
            {showShortAnswers ? "Deebii Dhoksi" : "Deebii Ilaali"}
          </button>
          {showShortAnswers && (
            <div
              style={{
                marginTop: "20px",
                borderLeft: "4px solid #2ecc71",
                paddingLeft: "15px",
              }}
            >
              <p>
                <strong>Deebii 1:</strong> Kunuunsa, eegumsa, fi seeraan itti
                fayyadamuu.
              </p>
              <p>
                <strong>Deebii 2:</strong> Geejjiba, tuuriizimii, nyaata
                (qurxummii), fi jallisii.
                <strong>Deebii 3:</strong> Dagalee lafaa (Latitude), Olka'iinsa
                lafaa, fi dhiheenya Galaanaa.
              </p>
              <p>
                <strong>Deebii 4:</strong> Haalli qilleensaa yeroo gabaabaa
                (guyyaa) yoo ta'u, Qilleensi baramaa garuu giddu-galeessa yeroo
                dheeraati (waggaa 30+).
              </p>
            </div>
          )}
        </div>
      </section>

      <footer
        style={{
          textDecoration: "none",
          padding: "10px",
          background: "#95a5a6",
          color: "#fff",
          borderRadius: "5px",
        }}
      >
        <Link to="/boqonnaa3/3.8" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link
          to="/boqonnaa4"
          className="g-btn-primary"
          style={{
            extDecoration: "none",
            padding: "10px",
            background: "#3498db",
            color: "#fff",
            borderRadius: "5px",
          }}
        >
          Boqonnaa 4 Itti Aani →
        </Link>
      </footer>
    </div>
  );
};

export default GilgaalaXumuraa_B3;
