import React, { useState } from "react";

const Gilgaala_1_5 = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  // I. Dhugaa yookiin Soba
  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Naannoo Afrikaa bahaa keessatti biyyoota kudhan qofaatu argama.",
      correct: "Soba",
    },
    {
      id: "tf2",
      text: "2. Sarara gadeen kallattii bahaa gara dhihaatti kan sararamanidha.",
      correct: "Soba",
    }, // Kaabaa-Kibbaatti sararamu
    {
      id: "tf3",
      text: "3. Sarara dagaleen kallattii bahaa fi dhihatti hanga 180º qofaa safaru.",
      correct: "Soba",
    }, // Dagaleen Kaaba-Kibba safara
    {
      id: "tf4",
      text: "4. Waaree dura (WD) jechuun dheerina yeroo walakkaa guyyaa irraa kaasee hanga walakkaa halkaniitti agarsiisa.",
      correct: "Soba",
    }, // Kun Waaree Booda (WB) dha
  ];

  // II. Filannoo
  const multipleChoiceQuestions = [
    {
      id: "mc1",
      text: "1. Naaannoolee Afrikaa keessaa kan naannoo Afrikaa bahaa waliin daangaa hin qabne kami?",
      options: [
        { key: "A", text: "Naannoo Afrikaa dhihaa", isCorrect: true },
        { key: "B", text: "Naannoo Afrikaa kibbaa", isCorrect: false },
        { key: "C", text: "Naannoo Afrikaa kaabaa", isCorrect: false },
        { key: "D", text: "Naannoo Afrikaa jiddu-galeessaa", isCorrect: false },
      ],
    },
    {
      id: "mc2",
      text: "2. Magaalonni handhuura buufata doonii fi magaalaa guddaa biyyaa ta’anii tajaajilaa jiran:",
      options: [
        { key: "A", text: "Jibuutii, Moqaadishoo", isCorrect: true },
        { key: "B", text: "Kaartuum, Kampaalaa", isCorrect: false },
        { key: "C", text: "Finfinnee, Asmaraa", isCorrect: false },
        { key: "D", text: "Kigaalii, Naayiroobii", isCorrect: false },
      ],
    },
    {
      id: "mc3",
      text: "3. Sararri yaadaa dagalee 0º tiin kaartaa irratti mul’atu maal jedhama?",
      options: [
        { key: "A", text: "Sarara kaansarii", isCorrect: false },
        { key: "B", text: "Sarara kaappirikoornii", isCorrect: false },
        { key: "C", text: "Giriinwichii Guddicha", isCorrect: false },
        { key: "D", text: "Mudhii lafaa", isCorrect: true },
      ],
    },
    {
      id: "mc4",
      text: "4. Mudhii lafaa irraa gara Kaabaatti 90° bakki fagaatee argamu maal jedhama?",
      options: [
        { key: "A", text: "Bantii kibbaa", isCorrect: false },
        { key: "B", text: "Bantii kaabaa", isCorrect: true },
        { key: "C", text: "Mudhii lafaa", isCorrect: false },
        { key: "D", text: "Bantii bahaa", isCorrect: false },
      ],
    },
    {
      id: "mc5",
      text: "5. Biyyi naannoo Afrikaa bahaa Garba guddaa Hindii wajjiin daangaa dheeraa qabdu kami?",
      options: [
        { key: "A", text: "Somaaliyaa", isCorrect: true },
        { key: "B", text: "Keeniyaa", isCorrect: false },
        { key: "C", text: "Taanzaaniyaa", isCorrect: false },
        { key: "D", text: "Jibuutii", isCorrect: false },
      ],
    },
    {
      id: "mc6",
      text: "6. Meeshaan qaama lafaa bal’aa bakka bu’ee waraqaa irratti agarsiisu maal jedhama?",
      options: [
        { key: "A", text: "Kaartaa", isCorrect: true },
        { key: "B", text: "Pilaanii", isCorrect: false },
        { key: "C", text: "Fakkii", isCorrect: false },
        { key: "D", text: "Suura", isCorrect: false },
      ],
    },
    {
      id: "mc7",
      text: "7. Karaa iskeeliin kaartaa ittiin barreeffamu keessaa kan mara laalummaa qabu:",
      options: [
        { key: "A", text: "Iskeelii himaa", isCorrect: false },
        { key: "B", text: "Iskeelii giraafii", isCorrect: false },
        { key: "C", text: "Iskeelii firaakshinaa", isCorrect: false },
        { key: "D", text: "Hunduu deebiidha", isCorrect: true },
      ],
    },
    {
      id: "mc8",
      text: "8. Reeshoon dheerina kaartaa irraa fi fageenya lafa irraa jidduu jiru maal jedhama?",
      options: [
        { key: "A", text: "Iskeelii kaartaa", isCorrect: true },
        { key: "B", text: "Mallattoo kaartaa", isCorrect: false },
        { key: "C", text: "Ibsa handaara kaartaa", isCorrect: false },
        { key: "D", text: "Mata duree kaartaa", isCorrect: false },
      ],
    },
  ];

  // III. Short Answers with Calculations
  const shortAnswerQuestions = [
    {
      id: "sa1",
      q: "1. Maloota argamni ittiin ibsamu lameen barreessi.",
      ans: "Argama Sirrii (Absolute Location) fi Argama Bir-qabaa (Relative Location).",
    },
    {
      id: "sa2",
      q: "2. Sarara kaartaa 20cm ta’u yoo iskeeliin isaa 1:200,000 ta’e fageenyi lafarraa hagam?",
      ans: "Fageenya lafaa = 20cm * 200,000 = 4,000,000cm = 40km.",
    },
    {
      id: "sa3",
      q: "3. Iskeelii 1:200,000 irratti; Reektaangiliin 10cm x 5cm lafa irratti baldhinni isaa hagam?",
      ans: "Dheerina: 10cm = 20km, Dalga: 5cm = 10km. Baldhina = 20km * 10km = 200km².",
    },
    {
      id: "sa4",
      q: "4. London (0°) irratti 4:00 WD yoo ta'e, Finfinnee (45° Baha) irratti sa'atiin meeqa?",
      ans: "Garaagarummaa: 45° / 15° = sa'aatii 3. Finfinneen baha waan ta'eef: 4:00 + 3:00 = 7:00 WD.",
    },
  ];

  const handleSelect = (qId, val, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { val, isCorrect } }));
  };

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "20px auto",
        backgroundColor: "#fdfdfd",
        borderRadius: "12px",
        border: "2px solid #2d3748",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#2d3748",
          textDecoration: "underline",
        }}
      >
        Gilgaala Xumuraa Boqonnaa 1
      </h1>

      <section style={{ marginTop: "30px" }}>
        <h3 style={{ color: "#2b6cb0" }}>I. Dhugaa yookiin Soba</h3>
        {trueFalseQuestions.map((q) => (
          <div key={q.id} style={{ marginBottom: "10px" }}>
            <p>{q.text}</p>
            {["Dhugaa", "Soba"].map((opt) => (
              <label key={opt} style={{ marginRight: "15px" }}>
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleSelect(q.id, opt, opt === q.correct)}
                />{" "}
                {opt}
              </label>
            ))}
            {selections[q.id] && (
              <span
                style={{
                  color: selections[q.id].isCorrect ? "green" : "red",
                  fontWeight: "bold",
                }}
              >
                {" "}
                {selections[q.id].isCorrect ? "✓" : "✗"}
              </span>
            )}
          </div>
        ))}
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3 style={{ color: "#2b6cb0" }}>II. Filannoo</h3>
        {multipleChoiceQuestions.map((q) => (
          <div
            key={q.id}
            style={{
              marginBottom: "20px",
              padding: "10px",
              backgroundColor: "#f7fafc",
            }}
          >
            <p style={{ fontWeight: "bold" }}>{q.text}</p>
            {q.options.map((opt) => (
              <label
                key={opt.key}
                style={{ display: "block", margin: "5px 0" }}
              >
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleSelect(q.id, opt.key, opt.isCorrect)}
                />{" "}
                {opt.key}. {opt.text}
              </label>
            ))}
            {selections[q.id] && (
              <p
                style={{ color: selections[q.id].isCorrect ? "green" : "red" }}
              >
                {selections[q.id].isCorrect
                  ? "Deebii Sirrii!"
                  : "Deebii Dogoggora!"}
              </p>
            )}
          </div>
        ))}
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3 style={{ color: "#2b6cb0" }}>III. Deebii Gabaabaa</h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} style={{ marginBottom: "15px" }}>
            <p>{item.q}</p>
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                backgroundColor: "#4a5568",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
              }}
            >
              {showAnswers[item.id] ? "Dhoksi" : "Deebii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <p
                style={{
                  marginTop: "10px",
                  color: "#2c5282",
                  fontWeight: "bold",
                }}
              >
                Deebii: {item.ans}
              </p>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default Gilgaala_1_5;
