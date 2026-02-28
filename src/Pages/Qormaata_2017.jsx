import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Boqonnaa.css";

const Exam = () => {
  const [studentInfo, setStudentInfo] = useState({ firstName: "", phone: "" });
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(1);
  const navigate = useNavigate();

  const questions = [
    {
      id: 1,
      q: "1. Biyyoota asiin gadii keessaa karaa Kibbaa Itoophiyaa kan daangessu kami?",
      options: ["A. Sudaan", "B. Keeniyaa", "C. Somaaliyaa", "D. Jibuutii"],
      correct: "B. Keeniyaa",
    },
    {
      id: 2,
      q: "2. Mala ammayyaan kaartaa kaasuu keessatti kan tajaajilu kami?",
      options: [
        "A. Suphee",
        "B. Gogaa bineeldotaa",
        "C. Kompuutara",
        "D. Muka",
      ],
      correct: "C. Kompuutara",
    },
    {
      id: 3,
      q: "3. Kiiloomeetiri tokko meetira meeqa waliin walqixxeedha?",
      options: ["A. 10m", "B. 100m", "C. 1000m", "D. 10000m"],
      correct: "C. 1000m",
    },
    {
      id: 4,
      q: "4. Annisaan qaamni namaa sochii adda addaa gaggeessuuf itti fayyadamu madda kamirraa argama?",
      options: ["A. Baayoogaasii", "B. Elektirikii", "C. Nyaata", "D. Bubbee"],
      correct: "C. Nyaata",
    },
    {
      id: 5,
      q: "5. Akaakuuwwan qilleensa baramaa Itoophiyaa keessaa olka’insa hundaa olitti tempireechara hundaa gadi kan qabu kami?",
      options: [
        "A. Baddaa",
        "B. Baddaa diillallaa’aa",
        "C. Baddaa daree",
        "D. Gammoojjii",
      ],
      correct: "B. Baddaa diillallaa’aa",
    },
    {
      id: 6,
      q: "6. Kanneen asiin gadii keessaa beela kan ibsu kami?",
      options: [
        "A. Hammi nyaataa baay’achuu",
        "B. Aadaa nyaataa waliin qooddachuu",
        "C. Hammi roobaa iddoo tokkoo xiqqaachuu",
        "D. Hanqinni midhaan nyaataa yeroo dheeraaf jiraachuu",
      ],
      correct: "D. Hanqinni midhaan nyaataa yeroo dheeraaf jiraachuu",
    },
    {
      id: 7,
      q: "7. Kanneen armaan gadii keessaa dalagaa garaachaa kan ta’e kami?",
      options: [
        "A. Nyaata kuusuu",
        "B. Nyaata xuuxuu",
        "C. Xuraawaa gara alaatti dhabamsiisuu",
        "D. Hadhooftuu maddisiisuu",
      ],
      correct: "A. Nyaata kuusuu",
    },
    {
      id: 8,
      q: "8. Faayidaa bishaan lubbu-qabeeyyiif kennu kan hintaanne kami?",
      options: [
        "A. Dhugaatii",
        "B. Iddoo jireenyaa",
        "C. Qulqullina",
        "D. Annisaa ji’ootermalii",
      ],
      correct: "D. Annisaa ji’ootermalii",
    },
    {
      id: 9,
      q: "9. Akkaataa uumama sagalee kan ibsu kami?",
      options: [
        "A. Hollannaa wantootaa",
        "B. Dhabamuu anniisaa",
        "C. Jiidhinsa wantootaa",
        "D. Jiraachuu ho’aa",
      ],
      correct: "A. Hollannaa wantootaa",
    },
    {
      id: 10,
      q: "10. Amala haala qilleensaa Itoophiyaa kan ta’e kami?",
      options: [
        "A. Qilleensa addunyaa guutuuti",
        "B. Waggoota soddomatti jijjiirama",
        "C. Waggaatti jijjiiramuu danda’a",
        "D. Qilleensa hinjijjiiramneedha",
      ],
      correct: "B. Waggoota soddomatti jijjiirama",
    },
    {
      id: 11,
      q: "11. Gosoota biyyee keessaa guddina biqilootaaf baay’ee mijaa’aa kan ta’e kami?",
      options: [
        "A. Biyyee suphee",
        "B. Biyyee sondii",
        "C. Biyyee cirrachaa",
        "D. Dhagaa kattaa",
      ],
      correct: "B. Biyyee sondii",
    },
    {
      id: 12,
      q: "12. Itoophiyaa keessatti naannoolee waggaatti rooba guddaa argatan keessatti bosonni argamu kami?",
      options: [
        "A. Bosona mukkeen baala babal’aa",
        "B. Bosona mukkeen baala harcaafatanii",
        "C. Bosona lafa dakee",
        "D. Lafa margaa",
      ],
      correct: "A. Bosona mukkeen baala babal’aa",
    },
    {
      id: 13,
      q: "13. Gosoota bineensota bosonaa asiin gadii keessaa Itoophiyaa keessatti baay’ina sanyii ol’aanaa kan qabu kami?",
      options: [
        "A. Hoosiifoota",
        "B. Allaatota (simbirroota)",
        "C. Amfiibiyaanota",
        "D. Reppitaayiloota",
      ],
      correct: "B. Allaatota (simbirroota)",
    },
    {
      id: 14,
      q: "14. Kanneen asiin gadii keessaa hambaa aadaa kan ibsu kami?",
      options: [
        "A. qabatamaa ta’an qofaadha.",
        "B. yeroo durii tajaajilanii dhabamsiifamaniidha.",
        "C. yeroo dheeraaf baratamao ta’anii tajaajilaa turanii fi jiraniidha.",
        "D. faayida qabeessa namoonni gara fuulduraatti hojjechuuf yaadaniidha.",
      ],
      correct:
        "C. yeroo dheeraaf baratamao ta’anii tajaajilaa turanii fi jiraniidha.",
    },
    {
      id: 15,
      q: "15. Faayidaa daneessummaan aadaa qabu kan ta’e kami?",
      options: [
        "A. Kalaqa xiqqeessa",
        "B. Waljijjiirraa muuxannoo cimsa",
        "C. Dandeettii rakkoo furuu hir’isa",
        "D. Guddina ogummaa hir’isa",
      ],
      correct: "B. Waljijjiirraa muuxannoo cimsa",
    },
    {
      id: 16,
      q: "16. Kanneen asiin gadii keessaa mala qonnaa ammayyaa kan ta’e kami?",
      options: [
        "A. Qotiyyoon qotuu",
        "B. Humna namaan haamuu",
        "C. Harkaan aramuu",
        "D. Tiraaktaraan qotuu",
      ],
      correct: "D. Tiraaktaraan qotuu",
    },
    {
      id: 17,
      q: "17. Kanneen asiin gadii keessaa miidhaa HIV’n hawaasa irraan geessisu kan ibsu kami?",
      options: [
        "A. Rakkoo fayyaa qaqqabsiisa",
        "B. Diinagdee biyyaa fooyyessa",
        "C. Hawaasummaa cimsa",
        "D. Baasii yaalaaf bahu xiqqeessa",
      ],
      correct: "A. Rakkoo fayyaa qaqqabsiisa",
    },
    {
      id: 18,
      q: "18. Kanneen asiin gadii keessaa barmaatilee miidhaa geessisan keessatti kan ramadamu kami?",
      options: [
        "A. Fuduraa adda addaa nyaachuu",
        "B. Kubbaa taphachuu",
        "C. Aannan danfisanii dhuguu",
        "D. Ilkaan daa’immanii buqqisuu",
      ],
      correct: "D. Ilkaan daa’immanii buqqisuu",
    },
    {
      id: 19,
      q: "19. Kaartaa asiin gadii irraa sarara gadee irratti argama sirri Itoophiyaa kan ta’e kami?",
      image: "/q19.png",
      options: [
        "A. 3° Kaaba hanga 15° Kaaba",
        "B. 3° Kibba hanga 15° Kibba",
        "C. 33° Baha hanga 48° Baha",
        "D. 33° Kaaba hanga 48° Kaaba",
      ],
      correct: "A. 3° Kaaba hanga 15° Kaaba",
    },
    {
      id: 20,
      q: "20. Barattoonni sa’aatii lama osoo daree ta’anii baratanii daqiiqaa meeqaaf baratan?",
      options: [
        "A. Daqiiqaa 60",
        "B. Daqiiqaa 80",
        "C. Daqiiqaa 100",
        "D. Daqiiqaa 120",
      ],
      correct: "D. Daqiiqaa 120",
    },
    {
      id: 21,
      q: "21. Kaartaa Afrikaa bahaa asiin gadii irratti biyyoonni lakkoofsa 1 fi 4'n agarsiifaman eenyu fa'i?",
      image: "/q21.png",
      options: [
        "A. Itoophiyaafi Keeniyaa",
        "B. Itoophiyaafi Ugaandaa",
        "C. Itoophiyaafi Sudaan Kibbaa",
        "D. Keeniyaafi Taanzaaniyaa",
      ],
      correct: "A. Itoophiyaafi Keeniyaa",
    },
    {
      id: 22,
      q: "22. Kanneen asiin gadii keessaa hiika makaa gos-tokkee kan ta’e kami?",
      options: [
        "A. ijaan mul’achuu hindandeenye",
        "B. bifa adda addaa qabu",
        "C. leensiin mul’atu",
        "D. adda baasuun danda’amu",
      ],
      correct: "A. ijaan mul’achuu hindandeenye",
    },
    {
      id: 23,
      q: "23. Faayidaa maashinoota sasalphoo kan ta’e kami?",
      options: [
        "A. Humna baay’isuu",
        "B. Saffisa xiqqeessuu",
        "C. Annisaa eeguu",
        "D. Kallattii geddaruu",
      ],
      correct: "A. Humna baay’isuu",
    },
    {
      id: 24,
      q: "24. Kanneen asiin gadii keessaa wantoota qilleensa baramaa to’atan kami?",
      options: [
        "A. Dagalee lafaa",
        "B. Olka’iinsa lafaa",
        "C. Fageenya bishaanirraa",
        "D. Hunduu",
      ],
      correct: "D. Hunduu",
    },
    {
      id: 25,
      q: "25. Biyyee bal’inaan qonnaaf oolu kami?",
      options: [
        "A. Akrisolsii",
        "B. Niitoosolsii",
        "C. Veertisolsii",
        "D. Zeroosolsii",
      ],
      correct: "B. Niitoosolsii",
    },
    {
      id: 26,
      q: "26. Afrikaa bahaatti baay’ina uummataa sadarkaa 1ffaa kami?",
      options: [
        "A. Itoophiyaa",
        "B. Taanzaaniyaa",
        "C. Keeniyaa",
        "D. Ugaandaa",
      ],
      correct: "A. Itoophiyaa",
    },
    {
      id: 27,
      q: "27. Karaalee HIV’n ittiin daddarbu kami?",
      options: [
        "A. Meeshaalee qara qaban",
        "B. Kubbaa waliin taphachuu",
        "C. Laaqana waliin",
        "D. Harka walqabachuu",
      ],
      correct: "A. Meeshaalee qara qaban",
    },
    {
      id: 28,
      q: "28. Iskeelii 1:500,000 maaliin ibsame?",
      options: ["A. Himaa", "B. Baarii", "C. Reeshoo", "D. Giraafii"],
      correct: "C. Reeshoo",
    },
    {
      id: 29,
      q: "29. Iddoo waljijjiirraa gaasotaa kami?",
      options: [
        "A. Laagaa",
        "B. Afuuffee qilleensaa",
        "C. Ujummoo",
        "D. Damee ujummoo",
      ],
      correct: "B. Afuuffee qilleensaa",
    },
    {
      id: 30,
      q: "30. Makaa gos-addee kami?",
      options: [
        "A. Bulbula ashaboo",
        "B. Bulbula sukkaraa",
        "C. Qilleensa",
        "D. Aannan",
      ],
      correct: "D. Aannan",
    },
    {
      id: 32,
      q: "32. Kanneen asiin gadii keessaa qisaasina albuuda Afrikaa bahaaf sababa kan ta’u danda’u kami?",
      options: [
        "A. Bu’uuraaleen misoomaa gahaan jiraachuu",
        "B. Ogummaan albuuda baasuu gahaan jiraachuu",
        "C. Meeshaaleen albuuda baasuuf oolan ammayyaa ta’uu dhabuu",
        "D. Bakka albuudni bahutti uummata naannoo hirmaachisuun eegumsa taasisuu",
      ],
      correct: "C. Meeshaaleen albuuda baasuuf oolan ammayyaa ta’uu dhabuu",
    },
    {
      id: 33,
      q: "33. Faca’insa bineensota bosonaa Afrikaa bahaa irratti dhibbaa kan uumuu danda’u kami?",
      options: [
        "A. Qabeenya bosonaa kunuunsuu",
        "B. Jijjiirama qilleensa haramaa",
        "C. Biqiltoonni gahaan jiraachuu",
        "D. Roobni gahaan jiraachuu",
      ],
      correct: "B. Jijjiirama qilleensa haramaa",
    },
    {
      id: 34,
      q: "34. Taateewwan asiin gadii keessaa hambaalee biyyoota Afrikaa bahaa hir’isuu keessatti gahee kan qabu kami?",
      options: [
        "A. Kunuunsa gahaa taasisuu",
        "B. Ijaarsa bu’uuraalee misoomaa",
        "C. Daawwannaa to’annaa qabu",
        "D. Albuuda baasuu dhiisu",
      ],
      correct: "B. Ijaarsa bu’uuraalee misoomaa",
    },
    {
      id: 35,
      q: "35. Barbaachisummaa turizimii biyyoota Afrikaa bahaaf qabu kan ta’e kami?",
      options: [
        "A. Gali gadi buusuu",
        "B. Muuxannoo dhabamsiisuu",
        "C. Carraa hojii uumuu",
        "D. Artii guuddusuu",
      ],
      correct: "C. Carraa hojii uumuu",
    },
    {
      id: 36,
      q: "36. Sababa namni qorichaafi kemikaala adda addaaf saaxilamu kan hintaane kami?",
      options: [
        "A. Dhibbaa hiriyyaa",
        "B. Fayyaaf waan ooluf",
        "C. Aariif furmaata ta’a jedhanii yaaduu",
        "D. Akka ammayyummaatti ilaaluu",
      ],
      correct: "B. Fayyaaf waan ooluf",
    },
    {
      id: 37,
      q: "37. Kanneen asiin gadii keessaa midhaa hongeen dhufu kan ta’e kami?",
      options: [
        "A. Rooba gahaa argachuu",
        "B. Uummanni tasgabbaa’uu",
        "C. Godaansa uummataa",
        "D. Beelli xiqqaachuu",
      ],
      correct: "C. Godaansa uummataa",
    },
    {
      id: 38,
      q: "38. Kanneen armaan gadii keessaa sarara gadee irratti argama sirrii Afrikaa bahaa kan ta’e kami?",
      options: [
        "A. 18° Kaaba hanga 27° Kibba",
        "B. 18° Kibba hanga 27° Kibba",
        "C. 22° Baha hanga 51° 28' Baha",
        "D. 22° Dhiha hanga 51° 28' Baha",
      ],
      correct: "A. 18° Kaaba hanga 27° Kibba",
    },
    {
      id: 39,
      q: "39. Fakkii onnee asiin gadii irraa orikilii mirgaa kan agarsiisu lakkoofsa meeqa?",
      image: "/q39.png", // Ensure you save the heart image with this name in your public folder
      options: ["A. 1", "B. 2", "C. 3", "D. 4"],
      correct: "A. 1",
    },
    {
      id: 40,
      q: "40. Kanneen armaan gadii keessaa hambaalee hafuuraa keessatti kan ramadamu kami?",
      options: [
        "A. Siidaalee",
        "B. Mana waaqeffannaa",
        "C. Amantii",
        "D. Masaraa",
      ],
      correct: "C. Amantii",
    },
  ];

  const handleSelect = (qId, option) => {
    if (!submitted) {
      setAnswers({ ...answers, [qId]: option });
      setActiveQuestion(qId);
    }
  };

  const scrollToQuestion = (id) => {
    setActiveQuestion(id);
    const element = document.getElementById(`q-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const calculatePercentage = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) score++;
    });
    return Math.round((score / questions.length) * 100);
  };

  if (!isStarted) {
    return (
      <div className="chapter-page">
        <div className="lesson-card login-card">
          <h1> Dursaa maqaa kee fi Username kee galchi</h1>
          <input
            type="text"
            placeholder="Maqaa"
            value={studentInfo.firstName}
            onChange={(e) =>
              setStudentInfo({ ...studentInfo, firstName: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Username"
            value={studentInfo.phone}
            onChange={(e) =>
              setStudentInfo({ ...studentInfo, phone: e.target.value })
            }
          />
          <button className="g-btn-primary" onClick={() => setIsStarted(true)}>
            Jalqabi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-page">
      <div
        className="exam-layout"
        style={{
          display: "flex",
          gap: "20px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {/* LEFT SIDE: QUESTIONS */}
        <div className="questions-container" style={{ flex: "3" }}>
          {questions.map((item) => (
            <div
              key={item.id}
              id={`q-${item.id}`}
              className="exam-question-box"
              style={{
                padding: "20px",
                marginBottom: "20px",
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                borderLeft:
                  activeQuestion === item.id
                    ? "10px solid #1a365d"
                    : "1px solid #ddd",
              }}
              onClick={() => setActiveQuestion(item.id)}
            >
              <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{item.q}</p>

              {item.image && (
                <img
                  src={item.image}
                  alt="Question"
                  style={{
                    width: "100%",
                    maxWidth: "450px",
                    display: "block",
                    margin: "10px auto",
                    borderRadius: "8px",
                  }}
                />
              )}

              <div className="options-grid" style={{ marginTop: "15px" }}>
                {item.options.map((opt) => (
                  <label
                    key={opt}
                    style={{
                      display: "block",
                      padding: "10px",
                      border: "1px solid #eee",
                      marginBottom: "5px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor:
                        answers[item.id] === opt ? "#e2e8f0" : "transparent",
                    }}
                  >
                    <input
                      type="radio"
                      name={`q${item.id}`}
                      checked={answers[item.id] === opt}
                      onChange={() => handleSelect(item.id, opt)}
                      style={{ marginRight: "10px" }}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
          ))}

          {!submitted && (
            <button
              className="g-btn-primary"
              style={{ width: "100%", padding: "15px", fontSize: "1.2rem" }}
              onClick={() => setSubmitted(true)}
            >
              Mirkaneessi
            </button>
          )}
          {submitted && (
            <div
              className="result-card"
              style={{
                padding: "30px",
                textAlign: "center",
                backgroundColor: "#f8fafc",
                border: "2px solid #1a365d",
                borderRadius: "15px",
                marginBottom: "50px",
              }}
            >
              <h2>Bu'aa Qorumsaa</h2>
              <p
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#1a365d",
                }}
              >
                {calculatePercentage()}%
              </p>

              <div
                style={{
                  padding: "20px",
                  margin: "20px 0",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  backgroundColor:
                    calculatePercentage() >= 85
                      ? "#dcfce7"
                      : calculatePercentage() >= 75
                        ? "#dbeafe"
                        : calculatePercentage() >= 50
                          ? "#fef9c3"
                          : "#fee2e2",
                  color:
                    calculatePercentage() >= 85
                      ? "#166534"
                      : calculatePercentage() >= 75
                        ? "#1e40af"
                        : calculatePercentage() >= 50
                          ? "#854d0e"
                          : "#991b1b",
                }}
              >
                {calculatePercentage() >= 85 ? (
                  <>
                    {" "}
                    <p>🌟 Qabxii Baay'ee Ol'aanaa (Excellent!)</p>{" "}
                    <p style={{ fontSize: "0.9rem", fontWeight: "normal" }}>
                      Ati qaxheedha! Beekumsa kee kanaan itti fufi.
                    </p>{" "}
                  </>
                ) : calculatePercentage() >= 75 ? (
                  <>
                    {" "}
                    <p>👏 Qabxii Baay'ee Gaarii (Very Good!)</p>{" "}
                    <p style={{ fontSize: "0.9rem", fontWeight: "normal" }}>
                      Baay'ee gaariidha, muraasa qofa si hir'ate. Itti jabaadu!
                    </p>{" "}
                  </>
                ) : calculatePercentage() >= 50 ? (
                  <>
                    {" "}
                    <p>🆗 Qabxii Giddu-galeessaa (Good/Pass)</p>{" "}
                    <p style={{ fontSize: "0.9rem", fontWeight: "normal" }}>
                      Darbiteetta, garuu caalaatti dubbisuu qabda.
                    </p>{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    <p>⚠️ Qabxii Gadi Bu'aa (Needs Improvement)</p>{" "}
                    <p style={{ fontSize: "0.9rem", fontWeight: "normal" }}>
                      Hin dhiphatin! Irra deebi'ii dubbisi, ammas yaali.
                    </p>{" "}
                  </>
                )}
              </div>
              <button
                className="g-btn-secondary"
                onClick={() => window.location.reload()}
              >
                Irra Deebi'i Yaali
              </button>
            </div>
          )}
        </div>

        {/* RIGHT SIDE: NAVIGATION SIDEBAR */}
        <div
          className="nav-sidebar"
          style={{
            flex: "1",
            position: "sticky",
            top: "20px",
            height: "fit-content",
          }}
        >
          <div
            className="lesson-card"
            style={{ padding: "15px", textAlign: "center" }}
          >
            <h3 style={{ marginBottom: "15px" }}></h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "8px",
              }}
            >
              {questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => scrollToQuestion(q.id)}
                  style={{
                    padding: "10px 5px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold",
                    backgroundColor:
                      activeQuestion === q.id
                        ? "#1a365d"
                        : answers[q.id]
                          ? "#22c55e"
                          : "#e5e7eb",
                    color:
                      activeQuestion === q.id || answers[q.id]
                        ? "white"
                        : "#374151",
                    transition: "0.3s",
                  }}
                >
                  {q.id}
                </button>
              ))}
            </div>
            <div
              style={{
                marginTop: "20px",
                fontSize: "0.8rem",
                textAlign: "left",
              }}
            >
              <p>🔵 Gaaffii Ammaa Irraa Jirtu</p>
              <p>🟢 Kan Deebifame </p>
              <p>⚪ Kan Hin Deebifamne </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exam;
