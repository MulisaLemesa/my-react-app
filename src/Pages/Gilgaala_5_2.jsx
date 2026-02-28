import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_5_2 = () => {
  const [showAnswers, setShowAnswers] = useState(false);

  const toggleAnswers = () => {
    setShowAnswers(!showAnswers);
  };

  const questions = [
    {
      id: 1,
      q: "1. Qorichootni sirna hargansuu namaafi sammuu namaa irratti miidhaa fidan maal fa’i?",
      a: "Sirna hargansuu irratti: Ujummoo qilleensaa iitessuun (bronchitis) fi somba irratti dhibee fidu. Sammuu irratti: Ergaa narvii jallisuu, dandeettii madaallii qaamaa balleessuu fi araada suuseffamaa fiduu fa'i.",
    },
    {
      id: 2,
      q: "2. Tamboo xuuxuun dhukkubaa akkaamiif nama saaxila?",
      a: "Dhukkuboota akka kaansarii sombaa, dhukkuba onnee, stroke (hafuura xiqqee), fi dhibee hargansuu ciccitaa (emphysema) tiif nama saaxila.",
    },
    {
      id: 3,
      q: "3. Rakkoollee hawaasa keessatti qorichoota ykn keemikaala araada namatti fidan fayyadamuun fidu tarreessi.",
      a: "Hiyyummaa, maatii diiguu, yakka babal'isuu, barnoota addaan kutuu, fi walitti bu'iinsa hawaasaa fida.",
    },
  ];

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h1 className="quiz-title">Gilgaala 5.2</h1>
      </header>
      <div className="questions-wrapper">
        <p>Gaaffilee armaan gadiif deebii gabaabaa kenni.</p>
        {questions.map((item) => (
          <div key={item.id} className="question-card">
            <p className="question-text">{item.q}</p>
            <textarea
              className="answer-input"
              placeholder="Deebii kee asitti barreessi..."
            ></textarea>

            {showAnswers && (
              <div className="answer-box">
                <span className="answer-label">Deebii Sirrii:</span>
                <p>{item.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <footer
        className="nav-buttons"
        style={{ marginTop: "30px", display: "flex", gap: "20px" }}
      >
        <Link to="/boqonnaa5/5.2" className="g-btn-secondary">
          ← Duubatti
        </Link>
        <Link to="/boqonnaa5/5.3" className="g-btn-primary">
          Itti Aanu →
        </Link>
      </footer>
    </div>
  );
};

export default Gilgaala_5_2;
