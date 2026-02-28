import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_Xumuraa_Full = () => {
  const [selections, setSelections] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  // I. Dhugaa yookiin Soba
  const trueFalseQuestions = [
    {
      id: "tf1",
      text: "1. Dhiiga raabsituun onnee irraa gara nafa keenyatti dhiiga raabsa.",
      correct: "Dhugaa",
    },
    {
      id: "tf2",
      text: "2. Dhiigni teempireechara qaamaa to’achuuf ni gargaara.",
      correct: "Dhugaa",
    },
    {
      id: "tf3",
      text: "3. Kutaan onnee gara bitaa dhiiga xuraawaa qabata.",
      correct: "Soba",
    },
    {
      id: "tf4",
      text: "4. Dalagaan onnee dhiiga oksijiniin badhaadhe somba irraa fuudhuun gara qaamaatti raabsuudha.",
      correct: "Dhugaa",
    },
    { id: "tf5", text: "5. Qilleensi makaa gos-addeedha.", correct: "Soba" },
    {
      id: "tf6",
      text: "6. Amalootni wantoota makaa keessatti argamanii ni jijjiiramu.",
      correct: "Soba",
    },
    {
      id: "tf7",
      text: "7. Maashiniin ba’aa guddaa sochoosuuf gargaaru bal’insa habalakaati.",
      correct: "Dhugaa",
    },
  ];

  // II. Filannoo (Options fixed with .k and .t)
  const multipleChoiceQuestions = [
    {
      id: "mc1",
      text: "1. Ujummoon dhiiga xuraawaafi CO2 baatu isa kami?",
      options: [
        { k: "A", t: "Dhiiga raabsituu" },
        { k: "B", t: "Dhiiga deebistuu", isC: true },
        { k: "C", t: "Garaacha" },
      ],
    },
    {
      id: "mc2",
      text: "2. Bantuun qaruuraa lallaafaa fonqolcha sadarkaa meeqaffaa dha?",
      options: [
        { k: "A", t: "1ffaa" },
        { k: "B", t: "2ffaa", isC: true },
        { k: "C", t: "3ffaa" },
        { k: "D", t: "Hunduu deebiidha" },
      ],
    },
    {
      id: "mc3",
      text: "3. Caasaan qaama sirna hargansuu qilleensa qabbanaa’aa ho’isu kami?",
      options: [
        { k: "A", t: "Funyaan", isC: true },
        { k: "B", t: "Afaan" },
        { k: "C", t: "Somba" },
        { k: "D", t: "Afuuffee qilleensaa" },
      ],
    },
    {
      id: "mc4",
      text: "4. Caasaan qaama sirna hargansuu qilleensa qabbanaa’aa hoo’isu kami?",
      options: [
        { k: "A", t: "Funyaan", isC: true },
        { k: "B", t: "Afaan" },
        { k: "C", t: "Somba" },
        { k: "D", t: "Alvoolaayii" },
      ],
    },
    {
      id: "mc5",
      text: "5. Malli makaa ashaboofi bishaanii gargar baasuuf fayyadu kami?",
      options: [
        { k: "A", t: "Distileeshinii" },
        { k: "B", t: "Hurkisiisuu", isC: true },
        { k: "C", t: "Dhimbiibuu" },
        { k: "D", t: "Calaluu" },
      ],
    },
    {
      id: "mc6",
      text: "6. Qilleensa gara sombaatti ol fudhachuufi gadi baasuuf kan gargaaru kami?",
      options: [
        { k: "A", t: "Ujummoo qilleensaa" },
        { k: "B", t: "Funyaan" },
        { k: "C", t: "Afaan" },
        { k: "D", t: "B fi C’n deebiidha", isC: true },
      ],
    },
    {
      id: "mc7",
      text: "7. Amaloota saala lammeessoo dhiiraa kan ta'e kami?",
      options: [
        { k: "A", t: "Qomaa fi gateettiin bal’achuu", isC: true },
        { k: "B", t: "Mo’oo fi luqqeettuun bal’achuu" },
        { k: "C", t: "Oomishamuu hanqaaquu" },
        { k: "D", t: "Qallachuu sagalee" },
      ],
    },
    {
      id: "mc8",
      text: "8. Kan armaan gadii keessaa faayidaa anniisaati?",
      options: [
        { k: "A", t: "Nyaata bilcheessuuf" },
        { k: "B", t: "Mana ho’isuuf" },
        { k: "C", t: "Huccuu goggogsuuf" },
        { k: "D", t: "Hunduu deebiidha", isC: true },
      ],
    },
    {
      id: "mc9",
      text: "9. Faayidaa maashinoota sasalphoo kan ta’e kami?",
      options: [
        { k: "A", t: "Kallatti humnaa jijjiiruu" },
        { k: "B", t: "Humna baay’isuu" },
        { k: "C", t: "Saffisa baay’isuu" },
        { k: "D", t: "Hunduu deebiidha", isC: true },
      ],
    },
    {
      id: "mc10",
      text: "10. Makaa gos-addee kan ta’e kami?",
      options: [
        { k: "A", t: "Qilleensa, Bulbula ashaboo" },
        { k: "B", t: "Qilleensa, Bulbula sukkaraa" },
        { k: "C", t: "Biyyee, Aannan, Dhiiga", isC: true },
      ],
    },
    {
      id: "mc11",
      text: "11. Faayidaan seelii dhiiga diimaa:",
      options: [
        { k: "A", t: "Oksijinii geejjibuu", isC: true },
        { k: "B", t: "Dhibee ittisuu" },
        { k: "C", t: "Dhiiga kantarsuu" },
      ],
    },
  ];

  // III. Bakka Duwwaa
  const fillInBlanks = [
    {
      id: "fib1",
      q: "1. Seelonni dhiigaa ______,______fi ___________of keessatti hammata.",
      ans: "Dhiiga Diimaa, Dhiiga Adii fi Pilaatileetota.",
    },
    {
      id: "fib2",
      q: "2.____________ n dhiiga kantarsuuf gargaara.",
      ans: "Pilaatileetota",
    },
    {
      id: "fib4",
      q: "4. Ujummooleen dhiigaa sadan__________,__________fi kaappilarootadha.",
      ans: "Dhiiga raabsituu, Dhiiga deebistuu",
    },
  ];

  // IV. Ibsa Bal'aa
  const descriptiveQuestions = [
    {
      id: "q4_1",
      q: "1. Dalagaa onnee tarreessi.",
      ans: "Dhiiga dhiibuudha (Pumping). Dhiiga oksijiinii qabu gara qaamaatti, dhiiga oksijiinii hin qabne gara sombaatti dhiiba.",
    },
    {
      id: "q4_3",
      q: "3. Akkaataa makaa zayitii, cirrachaafi ashaboo gargar baasuu:",
      ans: "1. Lulunachuu (Zayitii), 2. Calaluu (Cirracha), 3. Hurkissuu (Ashaboo).",
    },
    {
      id: "q4_5",
      q: "5. Tartiiba marsaa dhiigaa (Onnee seenaa jiru irraa):",
      ans: "Qaama -> Veinii -> Onnee (Mirga) -> Somba -> Onnee (Bitaa) -> Arterii -> Qaama.",
    },
  ];

  const handleSelect = (qId, val, isCorrect) => {
    setSelections((prev) => ({ ...prev, [qId]: { val, isCorrect } }));
  };

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala Xumuraa Boqonnaa 2</h1>

      {/* Kutaa I */}
      <section className="quiz-section">
        <h3 className="section-header">
          I. Himoota armaan gadii sirrii yoo ta’e Dhugaa yoo sirrii hin taane
          Soba jechuun deebisi.
        </h3>
        {trueFalseQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p className="question-text">{q.text}</p>
            <div className="radio-options">
              {["Dhugaa", "Soba"].map((o) => (
                <label key={o} className="tf-label">
                  <input
                    type="radio"
                    name={q.id}
                    onChange={() => handleSelect(q.id, o, o === q.correct)}
                  />{" "}
                  {o}
                </label>
              ))}
              {selections[q.id] && (
                <span className="feedback-icon">
                  {selections[q.id].isCorrect ? "✅" : "❌"}
                </span>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Kutaa II */}
      <section className="quiz-section">
        <h3 className="section-header">
          II. Gaaffilee armaan gadiif deebii sirrii filachuun deebisi
        </h3>
        {multipleChoiceQuestions.map((q) => (
          <div key={q.id} className="question-card">
            <p className="question-text">
              <strong>{q.text}</strong>
            </p>
            <div className="mc-options">
              {q.options.map((opt) => (
                <label key={opt.k} className="mc-label">
                  <input
                    type="radio"
                    name={q.id}
                    className="radio-input"
                    onChange={() => handleSelect(q.id, opt.k, opt.isC)}
                  />
                  <span className="option-letter">{opt.k}.</span>
                  <span className="option-text">{opt.t}</span>
                </label>
              ))}
            </div>
            {selections[q.id] && (
              <p
                className={
                  selections[q.id].isCorrect ? "msg-success" : "msg-error"
                }
              >
                {selections[q.id].isCorrect
                  ? "✅ Deebii Sirriidha"
                  : "❌ Dogoggora"}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* Kutaa III */}
      <section className="quiz-section">
        <h3 className="section-header">
          III. Gaaffiiwwan armaan gadii bakka duwwaa guutuun deebii kenni
        </h3>
        {fillInBlanks.map((item) => (
          <div key={item.id} className="question-card">
            <p className="question-text">{item.q}</p>
            <button
              onClick={() => toggleAnswer(item.id)}
              className="btn-reveal"
            >
              Deebii Ilaali
            </button>
            {showAnswers[item.id] && <div className="ans-text">{item.ans}</div>}
          </div>
        ))}
      </section>

      {/* Kutaa IV */}
      <section className="quiz-section">
        <h3 className="section-header">
          IV. Gaaffilee armaan gadiitiif deebii sirrii kenni.
        </h3>
        {descriptiveQuestions.map((item) => (
          <div key={item.id} className="question-card">
            <p className="question-text">
              <strong>{item.q}</strong>
            </p>
            <textarea
              className="text-area"
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              className="btn-reveal secondary"
            >
              Deebii Sirrii Ilaali
            </button>
            {showAnswers[item.id] && (
              <div className="ans-text highlight">{item.ans}</div>
            )}
          </div>
        ))}
      </section>

      <div className="navigation">
        <Link to="/boqonnaa2/review" className="btn-back">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa3" className="btn-next">
          Boqonnaa 3 →
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_Xumuraa_Full;
