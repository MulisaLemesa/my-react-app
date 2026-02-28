import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gilgaala.css";

const Gilgaala_2_3 = () => {
  const [showAnswers, setShowAnswers] = useState({});

  const shortAnswerQuestions = [
    {
      id: "sa1",
      q: "1. Qilleensii maal maal of keessaa qaba?",
      ans: "Qilleensi makoo (mixture) gaasota adda addaa, hurka bishaanii, dhukkee fi jarmiilee adda addaa of keessaa qaba.",
    },
    {
      id: "sa2",
      q: "2. Hamma qabiyyee gaasotaa qilleensa keessatti argamanii dhibbeentaadhaan tarreessi.",
      ans: "Gaasota gurguddoo qilleensa keessatti argaman: Naayitiroojinii (78%), Oksijiinii (21%), Argoon (0.9%), Kaarboon-daayooksaayidii (0.03%) fi gaasota biroo (0.07%).",
    },
  ];

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Gilgaala 2.3</h1>

      <section>
        <h3 className="section-title">
          Gaaffilee armaan gadiif deebii sirrii ta’e kenni.
        </h3>
        {shortAnswerQuestions.map((item) => (
          <div key={item.id} className="question-card">
            <p>
              <strong>{item.q}</strong>
            </p>
            <textarea
              style={{
                width: "100%",
                borderRadius: "8px",
                padding: "10px",
                border: "1px solid #ccc",
                marginBottom: "10px",
              }}
              rows="3"
              placeholder="Deebii kee asitti barreessi..."
            />
            <button
              onClick={() => toggleAnswer(item.id)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#e67e22",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {showAnswers[item.id] ? "Deebii Dhoksi" : "Deebii Ilaali"}
            </button>
            {showAnswers[item.id] && (
              <div
                className="ans-box"
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  background: "#fdf2e9",
                  borderLeft: "4px solid #e67e22",
                }}
              >
                <p>
                  <em>{item.ans}</em>
                </p>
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
        <Link to="/boqonnaa2/2.3" className="g-btn-secondary">
          Duubatti
        </Link>
        <Link to="/boqonnaa2/2.4" className="g-btn-primary">
          Itti Aanu
        </Link>
      </div>
    </div>
  );
};

export default Gilgaala_2_3;
