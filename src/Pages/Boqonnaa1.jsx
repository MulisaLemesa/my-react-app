import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import sararaDagalee from "../assets/sarara_dagalee.png";
import koordineetii_addunyaa from "../assets/koordineetii_addunyaa.png";
import "./Boqonnaa.css";
// --- Internal Footer Component ---
const Footer = () => <footer className="lesson-footer"></footer>;
const Boqonnaa1 = () => {
  return (
    <div className="chapter-page">
      <Routes>
        {/* --- 1.1 PAGE --- */}
        <Route
          index
          element={
            <div className="lesson-card">
              <h1 className="g-title">BOQONNAA 1</h1>
              <h2 className="g-title">ARGAMA AFRIKAA BAHAA</h2>
              <h2 className="g-title">
                {" "}
                1.1. Argama Bir-Qabaafi Sirrii Afrikaa Bahaa{" "}
              </h2>
              <p>
                <strong>Argama</strong> jechuun bakka wanti tokko, naannoon
                tokko yookiin biyyi tokko itti argamu jechuudha.
              </p>
              <p>Argamni maloota gurguddoo lamaan ibsama.</p>
              <ol>
                <li>
                  <strong>Argama Bir-qabaa:</strong>
                </li>
                <li>
                  <strong>Argama Sirrii:</strong>
                </li>
              </ol>
              <h3>1.1.1 Argama Bir-qabaa Afrikaa Bahaa</h3>
              <p>
                <strong>Argama bir-qabaa </strong>jechuun argama bakka, naannoo,
                biyyaafi wanti tokko itti argamu wantoota beekamoofi biyyoota
                naannootti argamanitti fayyadamuun argama isaanii wal bira
                qabuun argama isa tokkoo ibsuudha.
              </p>
              <p>
                Afrikaan bahaa qaamman bishaana’oo gurguddoo fi biyyoota ollaa
                hedduun kan dangeffamteedha. Haalli argama ishee wantoota kanaan
                wal bira qabamee yeroo ibsamu:
              </p>

              <div className="info-box">
                <h3>Qaamman Bishaana’oo Afrikaan Bahaa Dangeessan:</h3>
                <ul>
                  <li>Garba guddaa Hindii</li>
                  <li>Galoo Galaana Edenii fi </li>
                  <li>Galaana Diimaadha</li>
                </ul>
                <h3>Biyyoonni Afrikaan Bahaa Dangesssan:</h3>
                <ul className="country-list">
                  <li>Masir (Egypt)</li>
                  <li>Liibiyaa</li>
                  <li>Afrikaa jidduu galeessaa</li>
                  <li>Chaad</li>
                  <li>Rippaabilikii Afrikaa jidduu galeessaa</li>
                  <li>Dimokiraatikii Rippaabilikii Koongoo</li>
                  <li>Zaambiiyaa</li>
                  <li>Maalaawii fi Mozaambik</li>
                </ul>
              </div>
              <div className="answer-section" style={{ marginTop: "15px" }}>
                <h3>Gocha: 1.1 hojii garee</h3>
                <p>1. Argama Afrikaa bahaa argama bir-qabaatiin ibsaa.</p>
                <details
                  style={{
                    border: "1px solid #007bff",
                    borderRadius: "5px",
                    padding: "10px",
                    backgroundColor: "#f0f7ff",
                  }}
                >
                  <summary
                    style={{
                      fontWeight: "bold",
                      cursor: "pointer",
                      color: "#007bff",
                    }}
                  >
                    Deebii Sirrii Ilaaluuf as cuqaasi
                  </summary>
                  <div
                    style={{
                      marginTop: "10px",
                      borderTop: "1px dotted #007bff",
                      paddingTop: "10px",
                    }}
                  >
                    <strong>1. Qaamman Bishaanaa:</strong>
                    <ul style={{ margin: "5px 0" }}>
                      <li>Garba Hindii (Bahaan)</li>
                      <li>
                        Galoo Galaana Edenii fi Galaana Diimaa (Kaaba-Bahaan)
                      </li>
                    </ul>

                    <strong>2. Biyyoota Dangeessan:</strong>
                    <ul style={{ margin: "5px 0" }}>
                      <li>Kaabaan: Masir fi Liibiyaa</li>
                      <li>
                        Dhihaan: Chaad, Rippaabilikii Afrikaa Giddu-galeessaa,
                        fi DR Koongoo
                      </li>
                      <li>Kibbaan: Zaambiyaa, Maalaawii, fi Mozaambiik</li>
                    </ul>
                  </div>
                </details>
              </div>
              <div className="lesson-card">
                <h3 className="title-border">
                  1.1.2 Argama Sirrii Afrikaa Bahaa
                </h3>
                <p>
                  <strong>Argamni sirrii</strong> argama waan tokkoo yookiin
                  biyya tokkoo sarara <strong>dagaleefi gadeetti</strong>{" "}
                  fayyadamuun bakka inni itti argamu ibsuu jechuudha.
                </p>

                <div
                  className="info-box"
                  style={{
                    backgroundColor: "#eef9f1",
                    padding: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <p>
                    <strong>
                      Argamni sirrii kanneen armaan gadii kanaa safarama:
                    </strong>
                  </p>
                  <ul style={{ listStyleType: "square" }}>
                    <li>Digirii (°)</li>
                    <li>Daqiiqaa (')</li>
                    <li>Seekoondii (")</li>
                  </ul>
                </div>

                <h4 style={{ color: "#2c3e50", marginTop: "20px" }}>
                  Argama Sirriin Afrikaan Bahaa:
                </h4>
                <div
                  style={{
                    borderLeft: "4px solid #28a745",
                    paddingLeft: "15px",
                    margin: "10px 0",
                  }}
                >
                  <p>
                    🌍 <strong>Sarara Dagalee:</strong> 18° Kaabaa hanga 27°
                    Kibbaa
                  </p>
                  <p>
                    📍 <strong>Sarara Gadee:</strong> 22° Bahaa hanga 51°28'
                    Bahaa
                  </p>
                </div>
              </div>
              <div className="lesson-card">
                <h2 className="title-border">A. Sarara Dagalee (Latitude)</h2>
                <p>
                  <strong>Sarara dagalee</strong> jechuun kofa 0° mudhii
                  lafaarraa kaasee hanga 90° bantii Kaabaa yookiin Kibbaatti
                  jiru agarsiisuudha.
                </p>

                <p>
                  Sarara dagalee keessaa beekamoon sarara{" "}
                  <strong>Mudhii lafaa (0°)</strong>, sarara{" "}
                  <strong>Kaansarii (23 ½° Kaaba)</strong> fi sarara
                  <strong> Kaappiriikoornii (23 ½° Kibbaa)</strong> fa’a.
                </p>

                <ul style={{ listStyleType: "none", paddingLeft: "10px" }}>
                  <li>
                    🔹 <strong>Sararri Kaansarii:</strong> sarara yaadaa, Kaaba
                    mudhii lafaatti argamudha.
                  </li>
                  <li>
                    🔹 <strong>Sararri Kaapirikoornii:</strong> sarara yaadaa,
                    kibba mudhii lafaatti argamudha.
                  </li>
                </ul>

                <h3
                  style={{
                    borderBottom: "1px solid #ddd",
                    paddingBottom: "5px",
                  }}
                >
                  Sararri Mudhii lafaa
                </h3>
                <ul style={{ paddingLeft: "20px" }}>
                  <li>Dagalee 0° irratti argama.</li>
                  <li>
                    Kaartaa yookiin giloobiirratti qaama lafaa heemisfeera
                    Kaabaafi Kibbaatti qoodudha.
                  </li>
                  <li>
                    Fageenya gara bantiileetti Kaabaafi Kibba argamu safaruuf
                    akka ka’uumsaatti tajaajila.
                  </li>
                  <li>
                    Fageenyi Mudhii lafaa irraa hanga Bantii Kaabaattis ta’ee
                    hanga Bantii Kibbaatti jiru 90° ta’a.
                  </li>
                  <li>
                    Sarara dagalee keessaa isa dheeraa yookiin korboo guddaadha.
                  </li>
                </ul>
                <div
                  style={{
                    backgroundColor: "#f0f7ff",
                    padding: "10px",
                    borderRadius: "5px",
                    marginTop: "10px",
                  }}
                >
                  <p>
                    🌍 <strong>Heemisfeera Kaabaa:</strong> Qaama lafaa mudhii
                    lafaarraa gara Kaabaatti argamudha.
                  </p>
                  <p>
                    🌍 <strong>Heemisfeera Kibbaa:</strong> Qaama lafaa mudhii
                    lafaarraa gara Kibbaatti argamudha.
                  </p>
                </div>
              </div>
              <section style={{ padding: "10px 0" }}>
                <div>
                  {/* Barreeffama (Text moved to top) */}
                  <div style={{ width: "100%" }}>
                    <h3>Amaloota Sarara Dagalee</h3>
                    <ul>
                      <li style={{ marginBottom: "5px" }}>
                        Giloobii ykn kaartaarratti fageenyi isaan gidduu jiru
                        wal-qixa.
                      </li>
                      <li style={{ marginBottom: "5px" }}>
                        Sarara wal tarree ykn sarara wal hin tuqnee dha.
                      </li>
                      <li style={{ marginBottom: "5px" }}>
                        Bahaa gara dhihaatti wal tarree sararamanii argamu.
                      </li>
                      <li style={{ marginBottom: "5px" }}>
                        Giloobiirratti mudhii lafaatii hanga bantiileetti
                        dheerinni isaanii gabaabbachaa deema.
                      </li>
                      <li>
                        Dheerinni sarara dagalee kaartaa irratti wal qixadha.
                      </li>
                    </ul>
                  </div>

                  {/* Fakkii (Image moved below and maximized) */}
                  <div style={{ width: "150%", textAlign: "left" }}>
                    <img src="/sarara_dagalee.png" alt="Sarara Dagalee" />
                    <p></p>
                  </div>
                </div>
              </section>
              <div className="lesson-card">
                <h2 className="title-border">B. Sarara Gadee (Longitude)</h2>
                <p>
                  <strong>Sararri gadee</strong> bantii Kaabaa irraa gara bantii
                  Kibbaatti kan sararamu yoo ta’u qabxiilee fageenya wal
                  fakkaataa qaban hunda wal qunnamsiisuun kan sararamuudha.
                </p>
                <p>
                  Sarara gadee keessaa kan akka ka’umsaatti tajaajilu
                  <strong> meeriidiyaanii guddicha (0°)</strong> jedhama.
                </p>

                <h3>Sarara Meeriidiyaanii Guddichi (Greenwich Meridian)</h3>
                <ul>
                  <li>
                    Fageenyi sarara kanarraa gara Bahaafi Dhihaatti jiru wal
                    qixa (180°).
                  </li>
                  <li>
                    Fageenyi walii galaa Bahaa hanga Dhihaa 360°addaan fagaata.
                  </li>
                  <li>
                    Biyya Gaanaa (Akraa) keessaafi biyya Ingiliizii (London)
                    keessa qaxxaamura.
                  </li>
                  <li>
                    Qaama lafaa Bahaa-dhihatti bakka gurguddoo wal qixa ta’an
                    lamatti qooda.
                  </li>
                  <li>Gadee 0° irratti argama.</li>
                </ul>
              </div>
              <section style={{ padding: "10px 0" }}>
                <div>
                  {/* Barreeffama Ol-aanaa (Text now on top) */}
                  <div style={{ width: "100%" }}>
                    <h3>Amaloota Sarara Gadee</h3>
                    <ul>
                      <li style={{ marginBottom: "8px" }}>
                        Kaartaa ykn giloobiirratti Kaabaa gara Kibbaatti ykn
                        faallaa kanaa sararamu.
                      </li>
                      <li style={{ marginBottom: "8px" }}>
                        Giloobiirratti bantiileerratti (Poles) wal tuqu.
                      </li>
                      <li style={{ marginBottom: "8px" }}>
                        Kaartaa irratti wal tarree ykn wal hin tuqan.
                      </li>
                      <li style={{ marginBottom: "8px" }}>
                        Dheerinni isaanii wal qixadha.
                      </li>
                      <li>
                        Meeriidiyaanii guddicharraa kallattii lamaanittiyyuu
                        hanga 180° fagaatu.
                      </li>
                    </ul>
                  </div>
                  {/* Fakkii Jalaa (Image now on bottom) */}
                  <div style={{ textAlign: "left" }}>
                    <img
                      src="/sarara_gadee.png"
                      alt="Fakkii 1.2 Sarara Gadee"
                      style={{
                        width: "400%",
                        maxWidth: "600px", // Increased size since it has more room now
                        borderRadius: "40px",
                        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                      }}
                    />
                  </div>
                </div>
              </section>
              <div className="lesson-card">
                <h3 className="g-title">Koordineetii Addunyaa</h3>
                <p>
                  <strong>Koordineetii Addunyaa:</strong> Qindoomina dagalee fi
                  gadeetti fayyadamuun argama bakka tokkoo kan ibsudha.
                </p>

                <div className="info-box">
                  <h4 className="section-header">Heemisfeerota Addunyaa</h4>
                  <ul>
                    <li>
                      <strong>Heemisfeera Bahaa:</strong> Qaama lafaa
                      meeridiyaanii guddicharraa gara Bahaatti argamudha.
                    </li>
                    <li>
                      <strong>Heemisfeera Dhihaa:</strong> Qaama lafaa
                      meeridiyaanii guddicharraa gara Dhihaatti argamudha.
                    </li>
                  </ul>
                </div>
              </div>
              <div className="lesson-card">
                <h2 className="g-title">Gocha 1.2: Argama Bakkaa Barbaaduu</h2>

                {/* The Reference Image (Fakkii 1.3) */}
                <div style={{ textAlign: "left", marginBottom: "20px" }}>
                  <img
                    src="/koordineetii_addunyaa.png"
                    alt="Fakkii 1.3: koordineetii_addunyaa"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
                {/* Example Box */}
                <div className="info-box">
                  <p>
                    <strong>Fakkeenya:</strong> Argama qubee ‘R’ ykn Biyya ‘R’
                    kaartaa armaan oliirraa barbaadi.
                  </p>
                  <p>
                    <strong>Deebii:</strong> Qubeen ‘R’ ykn Biyyi ‘R’ 20° Kibbaa
                    fi 45° Dhihatti argama.
                  </p>
                </div>

                {/* Active Exercise */}
                <div
                  className="exam-question-box"
                  style={{
                    border: "1px solid #ccc",
                    padding: "20px",
                    borderRadius: "10px",
                  }}
                >
                  <h4 className="section-header">Gocha 1.2</h4>
                  <p className="question-text">
                    Argama qubee ‘O’ ykn Biyya ‘O’ Fakkii 1.3 irratti
                    hundaa’uudhaan barbaadi.
                  </p>

                  <div className="input-group" style={{ marginTop: "15px" }}>
                    <input
                      type="text"
                      placeholder="Deebii kee asitti barreessi..."
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px",
                      }}
                    />
                  </div>

                  <details
                    style={{
                      marginTop: "15px",
                      cursor: "pointer",
                      backgroundColor: "#f9f9f9",
                      padding: "10px",
                      borderRadius: "5px",
                    }}
                  >
                    <summary style={{ fontWeight: "bold", color: "#2c3e50" }}>
                      Deebii Sirrii Ilaali (Cuqaasi)
                    </summary>
                    <div
                      style={{
                        marginTop: "10px",
                        padding: "10px",
                        borderTop: "1px solid #ddd",
                      }}
                    >
                      <p style={{ color: "#28a745", fontWeight: "bold" }}>
                        Deebii:
                      </p>
                      <p>
                        Qubeen 'O' bakka sararri dalgaa (Latitude) **0°** fi
                        sararri gadi dhaabbataa (Longitude) **0°** itti wal
                        qaxxaamuran irratti argama. (Kunis naannoo Galaana
                        Giinii - Gulf of Guinea jedhamuudha).
                      </p>
                    </div>
                  </details>
                </div>
              </div>
              <div className="lesson-card">
                <h2 className="g-title">Shallaggii Yeroo Biyya 'A' fi 'B'</h2>

                <div className="info-box">
                  <p>
                    <strong>Gaaffii:</strong> Biyyi ‘A’ (30° Baha) sa’aatii 3:00
                    WD yoo ta’e, Biyya ‘B’ (75° Baha) irratti sa'aatiin meeqa
                    ta'a?
                  </p>
                </div>

                <h3 className="section-header">Tarkaanfiiwwan Shallaggii:</h3>

                <div className="curriculum-list">
                  {/* Step 1: Degree Difference */}
                  <p>
                    <strong>
                      Tarkaanfii 1: Garaagarummaa Digrii Barbaaduu:
                    </strong>{" "}
                    Biyyoonni lamaan kallattii tokko (Baha) waan ta'aniif ni
                    hir'isna:
                    <br />
                    <span className="math-text">
                      75&deg; - 30&deg; = 45&deg;
                    </span>
                  </p>

                  {/* Step 2: Hour Calculation with Fraction */}
                  <p>
                    <strong>
                      Tarkaanfii 2: Garaagarummaa Sa'aatii Shallaguu:
                    </strong>{" "}
                    Digrii argame 15&deg;f qooduun sa'aatitti jijjiirra:
                    <br />
                    <div className="calculation-step">
                      <div className="math-row-linear">
                        <span className="math-text">
                          45&deg; / 15&deg; = 3:00 (Sa'aatii sadii)
                        </span>
                      </div>
                    </div>
                  </p>

                  {/* Step 3: Final Time Addition */}
                  <p>
                    <strong>3. Sa'aatii Dhumaa Adda Baasuu:</strong> Biyyi 'B'
                    gara Bahaatti waan argamuuf, sa'aatii 'A' irratti ni
                    ida'ama:
                    <br />
                    <span className="math-text">
                      3:00 + 3:00 = <strong>6:00 WD</strong>
                    </span>
                  </p>
                </div>
                <div
                  className="exam-question-box"
                  style={{
                    border: "1px solid #2c3e50",
                    padding: "20px",
                    borderRadius: "10px",
                    marginBottom: "20px",
                  }}
                >
                  <h3 style={{ marginTop: 0 }}>Gocha 1.3</h3>
                  <p>
                    Burtukaana wal qixa ta’e lama fudhachuun tokkoo isaa dalga
                    wal qixatti muruun sararran <strong>Dagalee</strong>{" "}
                    ilaaluuf yaali. Kan lammataa immoo irraa gadee bakka wal
                    qixa ta’anitti muruun sararran <strong>Gadee</strong>{" "}
                    ilaali. Gocha kana irraa maal hubatte?
                  </p>

                  <details
                    style={{
                      border: "1px solid #e67e22",
                      borderRadius: "5px",
                      padding: "10px",
                      backgroundColor: "#fff4e6",
                    }}
                  >
                    <summary
                      style={{
                        fontWeight: "bold",
                        cursor: "pointer",
                        color: "#d35400",
                      }}
                    >
                      Deebii fi Hubannoo Ilaali
                    </summary>
                    <div
                      style={{
                        marginTop: "10px",
                        borderTop: "1px dotted #e67e22",
                        paddingTop: "10px",
                        lineHeight: "1.6",
                      }}
                    >
                      <strong>Hubannoo:</strong> Gocha kana irraa akka
                      hubatamuutti, burtukaanni dalga murame sun sararoota
                      <strong> Dagalee (Latitudes)</strong> kanneen bahaa
                      dhihaatti sararaman bakka bu'a. Burtukaanni irraa gadee
                      murame immoo sararoota <strong>Gadee (Longitudes)</strong>{" "}
                      kanneen kaabaa kibbatti gadi sararaman bakka bu'a.
                      Sararoonni kunniin lamaan bakka wal qaxxaamuranitti argama
                      iddoo tokkoo adda baasuuf nu gargaaru.
                    </div>
                  </details>
                </div>
                <div className="image-container"></div>
              </div>
              <div className="nav-buttons">
                <Link to="/1.1" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_1_1" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 1.2 PAGE --- */}
        <Route
          path="1.2"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                1.2. Argama Afrikaa Bahaa Kaartaarratti Daangaa Biyyoota
                Afrikaafi Qaamman Bishaana’oon Wal-Bira Qabuun Ibsuu
              </h2>
              <div className="lesson-card" style={{ marginBottom: "20px" }}>
                <div
                  className="lesson-card-content"
                  style={{ padding: "10px" }}
                >
                  <p>
                    Biyyoonni Afrikaa bahaa lakkoofsaan <strong>11</strong>{" "}
                    yommuu ta’an, isaanis biyyoota Afrikaa bahaa biroofi
                    biyyoota gaanfa Afrikaatti argaman kan walitti qabatedha.
                  </p>

                  <p>
                    Afrikaan bahaa kallattii bahaafi Kaaba bahaan qaama
                    bishaana’oon daangeeffamtee jirti. Biyyoota Afrikaa biroo
                    ollaa isaaniitti argamaniifi qaamman bishaana’oo waliin
                    daangaan qaban haala armaan gadiin ibsameera:
                  </p>

                  <h3>Biyyoota fi Daangaa Qaama Bishaanii</h3>
                  <ul>
                    <li>
                      <strong>Keeniyaafi Somaaliyaa:</strong> Garba guddaa
                      Hindii waliin daangaa qabu.
                    </li>
                    <li>
                      <strong>Ertiraa:</strong> Galaana diimaa waliin daangaa
                      qabdi.
                    </li>
                    <li>
                      <strong>Jibuutii:</strong> Galaana dimaafi Galoo Galaana
                      Edeniin daangeeffamti.
                    </li>
                    <li>
                      <strong>Sudaan:</strong> Masir (Egypt), Liibiyaa, Chaad,
                      Rippaabilikii Afrikaa jiddu-galeessaafi Galaana diimaa
                      waliin daangaa qabdi.
                    </li>
                    <li>
                      <strong>Sudaan Kibbaa:</strong> Rippaabilikii Afrikaa
                      jiddu-galeessaafi dimookiraatikii Rippaabilikii Koongoo
                      waliin daangaa qabdi.
                    </li>
                    <li>
                      <strong>Taanzaaniyaa:</strong> Zaambiiyaa, Maalaawiifi
                      Garba guddaa Hindii waliin daangaa qabdi.
                    </li>
                    <li>
                      <strong>Ugaandaa, Ruwaandaafi Buruundii:</strong>{" "}
                      Dimookiraatikii Rippaabilikii Koongoo waliin daangaa qabu.
                    </li>
                    <li style={{ color: "#d9534f", fontWeight: "bold" }}>
                      Hubachiisa: Biyyi Itoophiyaa biyyoota ollaa Afrikaa bahaa
                      ta’an kamiyyuu waliin daangaa bishaanii hin qabdu.
                    </li>
                  </ul>

                  {/* --- Bakka Fakkii (Image Section) --- */}
                  <div
                    className="image-container"
                    style={{ textAlign: "center", marginTop: "20px" }}
                  >
                    <img
                      src="/afrikaa.png"
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                      }}
                    />
                    <p
                      style={{
                        fontStyle: "italic",
                        fontSize: "0.85rem",
                        color: "#666",
                      }}
                    ></p>
                    <div
                      className="exam-question-box"
                      style={{
                        border: "1px solid #2c3e50",
                        padding: "20px",
                        borderRadius: "10px",
                        backgroundColor: "#fff",
                      }}
                    >
                      <h4
                        className="section-header"
                        style={{
                          color: "#2c3e50",
                          borderBottom: "2px solid #27ae60",
                          paddingBottom: "5px",
                        }}
                      >
                        Gocha 1.4: Hojii Garee
                      </h4>
                      <p className="question-text">
                        <strong>
                          Gaaffiilee armaan gadii gareen mari’achuun ibsi:
                        </strong>
                      </p>

                      <ol>
                        <li>
                          Waa’ee daangaa biyyoota Afrikaa bahaa (fakkii 1.4)
                          kanaa olii irraa ilaaluun ibsi.
                        </li>
                        <li>
                          Biyyoota Afrikaa bahaa 11 kaartaa armaan olii irraa
                          tarreessi.
                        </li>
                      </ol>

                      {/* Bakka barataan deebii itti barreessu */}
                      <div
                        className="input-group"
                        style={{ marginTop: "15px" }}
                      >
                        <textarea
                          placeholder="Yaada garee keessanii asitti barreessaa..."
                          style={{
                            width: "100%",
                            height: "100px",
                            borderRadius: "5px",
                            padding: "10px",
                            border: "1px solid #ccc",
                          }}
                        />
                      </div>

                      {/* Deebii Dhokate (Details Section) */}
                      <details
                        style={{
                          marginTop: "20px",
                          backgroundColor: "#eef9f1",
                          padding: "15px",
                          borderRadius: "8px",
                          border: "1px solid #27ae60",
                          cursor: "pointer",
                        }}
                      >
                        <summary
                          style={{ fontWeight: "bold", color: "#27ae60" }}
                        >
                          Deebii Sirrii Ilaalaa
                        </summary>

                        <div style={{ marginTop: "12px", lineHeight: "1.7" }}>
                          <strong>Deebii 1 (Ibsa Daangaa):</strong>
                          <br />
                          Biyyoonni Afrikaa Bahaa hedduun isaanii daangaa qaama
                          bishaanii (Garba Hindii, Galaana Diimaa fi Galoo
                          Galaana Edenii) qabu. Fakkeenyaaf, Somaaliyaa fi
                          Keeniyaan bahaan Garba Hindii dangeeffamu. Haa ta'u
                          malee, biyyoonni akka Itoophiyaa, Sudaan Kibbaa,
                          Yugaandaa, Ruwaandaa fi Buruundii daangaa bishaanii
                          (galaanaa) hin qaban; isaan kun biyyoota dalootaan
                          marfaman (Landlocked) jedhamu.
                          <br />
                          <br />
                          <strong>Deebii 2 (Biyyoota 11):</strong>
                          <br />
                          Biyyoonni Afrikaa Bahaa kaartaa irratti argaman
                          kunneen:
                          <ul style={{ columnCount: 2, marginTop: "10px" }}>
                            <li>Itoophiyaa</li>
                            <li>Ertiraa</li>
                            <li>Jibuutii</li>
                            <li>Somaaliyaa</li>
                            <li>Sudaan</li>
                            <li>Sudaan Kibbaa</li>
                            <li>Keeniyaa</li>
                            <li>Yugaandaa</li>
                            <li>Taanzaaniyaa</li>
                            <li>Ruwaandaa</li>
                            <li>Buruundii</li>
                          </ul>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
                <div
                  className="project-container"
                  style={{
                    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
                    maxWidth: "850px",
                    margin: "20px auto",
                  }}
                >
                  <div
                    className="main-card"
                    style={{
                      border: "2px solid #2c3e50",
                      padding: "25px",
                      borderRadius: "15px",
                      backgroundColor: "#ffffff",
                      boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                    }}
                  >
                    <h2
                      style={{
                        color: "#2c3e50",
                        textAlign: "center",
                        borderBottom: "3px solid #e67e22",
                        paddingBottom: "10px",
                      }}
                    >
                      Hojii Piroojektii 1.1
                    </h2>
                    <p>
                      Faayidaa fi Miidhaa Argama Afrikaa Bahaa Ibsuu
                      <p>Gochaan kun kanneen armaan gadii irratti hundaa’a</p>
                    </p>
                    {/* --- Gaaffii 1 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          1. Biyyoonni Afrikaa bahaa keessaa balbala doonii
                          qaban eenyu fa’i?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Biyyoonni Afrikaa Bahaa dangeeffama bishaanii qaban
                          hundi balbala doonii ni qabu. Isaanis:{" "}
                          <strong>
                            Somaaliyaa, Keeniyaa, Taanzaaniyaa, Ertiraa,
                            Jibuutii fi Sudaan
                          </strong>{" "}
                          dha.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 2 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          2. Faayidaan balbala doonii qabaachuu maali?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Balballi doonii daldala alaafi keessaaf baay'ee
                          murteessaa dha. Biyyoonni kunniin oomisha isaanii gara
                          biyya alaatti erguufi meeshaalee akka boba'aa fi
                          makiinaa karaa salphaa fi baasii xiqqaan galchuuf itti
                          tajaajilamu. Akkasumas, tajaajila doonii irraa galii
                          qaraxaa guddaa argatu.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 3 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          3. Miidhaa warra balbala doonii hin qabnee akkamiin
                          ibsita?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Biyyoonni galaana hin qabne (landlocked) miidhaa sadii
                          qabu:
                          <ul style={{ marginTop: "5px" }}>
                            <li>
                              <strong>Baasii dabalataa:</strong> Doonii dhabuu
                              isaaniitiif biyya biraatti kireeffachuu ykn qaraxa
                              kaffaluuf dirqamu.
                            </li>
                            <li>
                              <strong>Dhibbee Siyaasaa:</strong> Biyyi doonii
                              qabu sun yoo hariiroo gaarii dhabe, daldalli biyya
                              sanaa ni danqama.
                            </li>
                            <li>
                              <strong>Turtii Meeshaa:</strong> Meeshaan hanga
                              buufata doonii irraa karaa lafaa dhufee gubatu
                              yeroo dheeraa fudhata.
                            </li>
                          </ul>
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 4 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          4. Biyyootni argama tarsiimoo Afrikaa bahaa waliin
                          qaban biyyoota kami?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Biyyoonni argama tarsiimoo (strategic location) qaban
                          kanneen naannoo{" "}
                          <strong>
                            Galaana Diimaa, Galoo Galaana Edenii fi Garba Hindii
                          </strong>{" "}
                          irratti argamaniidha. Isaanis:{" "}
                          <strong>
                            Jibuutii, Somaaliyaa, Ertiraa, fi Keeniyaa
                          </strong>{" "}
                          dha.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 5 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          5. Faayidaan argama tarsiimoo qabaachuu maali?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Faayidaan isaa daldala addunyaa keessatti qooda guddaa
                          qabaachuu, galii buufata doonii irraa argamu
                          guddifachuu, fi meeshaalee alaa galan karaa gabaabaa
                          fi salphaan argachuudha.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 6 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          6. Miidhaan argama tarsiimoo dhabuu maali?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Biyyoonni argama kana hin qabne baasii geejjibaa
                          dabalataa kaffaluuf dirqamu, daldalli isaanii biyyoota
                          ollaa irratti hirkata, akkasumas meeshaaleen alaa
                          galan yeroo dheeraa fudhatu.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 7 --- */}
                    <div
                      style={{
                        marginBottom: "25px",
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          7. Gaarreen akka Kilimanjaaroo, Keeniyaa fi kkf
                          Afrikaa bahaa keessatti argamu. Faayidaan argama
                          gaarreen kanaa maali?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          [Image of Mount Kilimanjaro peak] Gaarreen kunneen
                          madda bishaanii fi burqituu ta’uun tajaajilu, hawwata
                          turizimii ta’uun galii biyyaa dabalu, akkasumas
                          madaala qilleensaa eeguuf gargaaru.
                        </div>
                      </details>
                    </div>

                    {/* --- Gaaffii 8 --- */}
                    <div
                      style={{
                        padding: "15px",
                        backgroundColor: "#f9f9f9",
                        borderRadius: "8px",
                      }}
                    >
                      <p style={{ fontSize: "1.1rem" }}>
                        <strong>
                          8. Faayidaan Afrikaan bahaa Sulula qiinxamaarraa
                          argattu jiraa? Yoo jiraate maal fa’i?
                        </strong>
                      </p>
                      <details style={{ cursor: "pointer" }}>
                        <summary
                          style={{ color: "#e67e22", fontWeight: "bold" }}
                        >
                          Deebii Ilaali
                        </summary>
                        <div
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderLeft: "4px solid #e67e22",
                            backgroundColor: "#fff",
                          }}
                        >
                          Eeyyee, Afrikaan Bahaa sulula qiinxamaa irraa faayidaa
                          hedduu argatti:
                          <ul style={{ marginTop: "5px" }}>
                            <li>
                              Harawwan madda qurxummii fi bishaan jallisii ta’an
                              qabaachuu.
                            </li>
                            <li>
                              Anniisaa ho’a lafa keessaa (geothermal energy)
                              maddisiisuu.
                            </li>
                            <li>
                              Bakka hawwata turizimii ta’uun galii argamsiisuu.
                            </li>
                          </ul>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
              </div>
              <div className="nav-buttons">
                <Link to="/1.2" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_1_2" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 1.3 PAGE --- */}
        <Route
          path="1.3"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                1.3. Kallattii Argama Biyyoota Afrikaa Bahaa
              </h2>
              <p>
                <strong>Kallattii </strong> jechuun agarsiistuu argama magaalaan
                yookiin biyyi tokko kallattii kamitti akka argamu kan nutti
                agarsiisudha.
              </p>
              <h3> Kallattiiwwan hangafoota arfan </h3>
              <ul>
                <li>Kaaba</li>
                <li>Baha</li>
                <li>Kibbaa fi </li>
                <li>
                  Dhihatti fayyadamuun argama Afrikaa bahaa ibsuu ni dandeenya
                </li>
              </ul>
              <p>
                Kallattiiwwan hangafoonni walumaagalatti tuqaalee kallattiiwwan
                agarsiisanidha.
              </p>
              <p>Akkasumaas qoqqooddiiwwan kallattii hangafootaa ni jiru.</p>
              <h4>Afrikaa bahaa kallattiin yeroo ibsinu:</h4>
              <ul>
                <li>
                  <strong>Karaa kaabaan- </strong>Masir(Egypt)fi Liibiyaa,{" "}
                </li>
                <li>
                  <strong> Karaa Kaaba bahaan </strong>Galaana diimaa,{" "}
                </li>
                <li>
                  <strong>karaa Bahaan- </strong>Garba guddaa Hindii, Galoo
                  Galaana Edeniifi Galaana diimaa,{" "}
                </li>
                <li>
                  <strong>Karaa Kibbaa Bahaan- </strong>Garba guddaa
                  Hindii,{" "}
                </li>
                <li>
                  <strong>Karaa Kibbaa- </strong>Zaambiyaa, Maalaawiifi
                  Mozaambikii,{" "}
                </li>
                <li>
                  <strong>Karaa Dhihaa- </strong>Afrikaa jidduu galeessaa,
                  Chaadiifi Dimokiratikii Rippaabilikii Koongoon daangeffamtee
                  argamti.{" "}
                </li>
                <li>
                  <strong>Karaa Kibba bahaan- </strong>Masir(Egypt)fi
                  Liibiyaa,{" "}
                </li>
              </ul>
              <div style={{ textAlign: "left", marginBottom: "20px" }}>
                <img
                  src="/kallattii.png"
                  alt="Fakkii 1.5: kallattiiwwan hangafoota fi qoodama isaanii"
                  style={{
                    width: "100%",
                    maxWidth: "650px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                  }}
                />
              </div>
              <div className="nav-buttons">
                <Link to="/boqonnaa1/1.3" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_1_3" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 1.4 PAGE --- */}
        <Route
          path="1.4"
          element={
            <div className="lesson-card">
              <h2 className="section-header">1.4. Kaartaa Kaasuu</h2>
              <div className="lesson-card">
                <h2 className="section-header">
                  1.4. Hiika Kaartaafi Odeeffannoo Handaara Kaartaa
                </h2>

                <div className="lesson-card">
                  <h2 className="title-border">Hiika Kaartaa</h2>
                  <p>
                    <strong>Kaartaan</strong> meeshaa qaama guutuu yookiin
                    gar-tokkee lafaa bakka bu’uun akka haala salphaan hubatamuun
                    danda’amutti gad xiqqeeffamee akka waan samii (waaqa) irraa
                    gad ilaalamuutti waraqaa diriiraa irratti kan kaafamudha.
                  </p>
                  <p>
                    Kaartaa kaasuun odeeffannoo handaara kaartaa gargaaramuun
                    kaartaa dubbisuufi fageenya shallaguun ni danda’ama
                  </p>
                  <div
                    className="marginal-info-container"
                    style={{
                      fontFamily: "Segoe UI, sans-serif",
                      maxWidth: "850px",
                      margin: "20px auto",
                    }}
                  >
                    {/* --- Header Section --- */}
                    <div
                      className="info-header"
                      style={{
                        backgroundColor: "#2c3e50",
                        color: "white",
                        padding: "20px",
                        borderRadius: "12px 12px 0 0",
                        textAlign: "center",
                      }}
                    >
                      <h2 style={{ margin: 0 }}>
                        Odeeffannoo Handaara Kaartaa (Marginal Information)
                      </h2>
                      <p style={{ opacity: 0.9, marginTop: "5px" }}>
                        Kaartaa tokko sirriitti dubbisuufi hubachuuf
                        odeeffannoowwan murteessoo dha.
                      </p>
                    </div>

                    {/* --- Content Card --- */}
                    <div
                      className="info-body"
                      style={{
                        border: "1px solid #ddd",
                        padding: "25px",
                        borderRadius: "0 0 12px 12px",
                        backgroundColor: "#fdfdfd",
                        lineHeight: "1.8",
                      }}
                    >
                      {/* 1. Mata Duree */}
                      <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#e67e22", marginBottom: "5px" }}>
                          1. Mata Duree Kaartichaa
                        </h4>
                        <p style={{ margin: 0 }}>
                          Akkuma namni maqaa qabu, kaartaan kamiyyuu kaayyoo
                          itti qophaa’e irratti hundaa’uun maqaa adda ta’e qaba.
                          <strong> Fakkeenya:</strong>{" "}
                          <i>
                            "Kaartaa faca’iinsa qilleensa baramaa Afrikaa
                            Bahaa."
                          </i>
                        </p>
                      </div>

                      {/* 2. Bara fi Bakka Maxxansaa */}
                      <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#e67e22", marginBottom: "5px" }}>
                          2. Baraafi Bakka Kaartichi Itti Maxxanfame
                        </h4>
                        <p style={{ margin: 0 }}>
                          Kun kaartichi ammayyaafi kan durii ta’uu isaa adda
                          baasee agarsiisuuf gargaara. Odeeffannoon kun
                          odeeffannoon kaartaa irratti dhiyaate yeroo ammaa
                          waliin deemuun isaa mirkaneessuuf baay'ee
                          barbaachisadha.
                        </p>
                      </div>

                      {/* 3. Mallattoolee fi Furtuu */}
                      <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#e67e22", marginBottom: "5px" }}>
                          3. Mallattooleefi Fakkiiwwan (Furtuu Kaartaa)
                        </h4>
                        <p style={{ margin: 0 }}>
                          Mallattoowwaniifi fakkiiwwan kunneen akka{" "}
                          <strong>luga (afaan)</strong> kaartichaatti tajaajilu.
                          Hiikni isaaniis handaara kaartaa irratti{" "}
                          <strong>Furtuu (Legend)</strong> jalatti barreeffamu.
                        </p>

                        <blockquote
                          style={{
                            borderLeft: "4px solid #e67e22",
                            paddingLeft: "15px",
                            fontStyle: "italic",
                            backgroundColor: "#fff9f4",
                            padding: "10px",
                            marginTop: "10px",
                          }}
                        >
                          "Mallattoowwan kunniin hamma danda’ametti sadarkaa
                          addunyaatti walii galtee kan qaban yoo ta’an, namni
                          kaartaa hojjatus mallattoolee naannoo sana ibsan uumee
                          itti fayyadamuu ni danda’u."
                        </blockquote>
                      </div>
                      <h4 style={{ color: "#27ae60", marginTop: 0 }}>
                        4. Iskeelii Kaartaa
                      </h4>

                      <p style={{ lineHeight: "1.7" }}>
                        Iskeeliin kaartaa akkuma fakkiileefi mallattoowwanii
                        odeeffannoo handaara kaartaas ta’ee, hariiroo qaamni
                        lafaa bal’aan waraqaa xiqqaarratti ittiin kaafamudha.
                      </p>
                      {/* --- Interactive Summary --- */}
                      <details
                        style={{
                          marginTop: "25px",
                          border: "1px solid #e67e22",
                          borderRadius: "8px",
                          padding: "10px",
                          backgroundColor: "#fff",
                        }}
                      >
                        <summary
                          style={{
                            fontWeight: "bold",
                            color: "#e67e22",
                            cursor: "pointer",
                          }}
                        >
                          Hubachiisa Dabalataa
                        </summary>
                        <ul style={{ marginTop: "10px" }}>
                          <li>
                            Odeeffannoon handaaraa dubbistoonni kaartaa akka
                            dogoggora malee odeeffannoo fudhatan gargaara.
                          </li>
                          <li>
                            Furtuun (Legend) kaartaa irratti wantoota kaartaa
                            keessatti fakkiin ykn halluun bakka bu'an hundaaf
                            hiika kenna.
                          </li>
                        </ul>
                      </details>
                    </div>
                  </div>

                  <h3 className="title-border" style={{ marginTop: "20px" }}>
                    Iskeelii Kaartaa
                  </h3>
                  <p>
                    Iskeeliin kaartaa reeshoo fageenya kaartaa irraafi fageenya
                    lafarraati. Kana shallaguuf foormulaa armaan gadii
                    fayyadamna:
                  </p>

                  <div>
                    <p style={{ fontSize: "1.2em", fontWeight: "bold" }}>
                      Iskeelii kaartaa = Fageenya kaartarraa / Fageenya lafaraa
                    </p>
                    <p>Fkf: 5cm / (20km x 100,000) = 1:400,000</p>
                  </div>

                  <h3>Iskeeliin Kaartaa Karaa Sadiin Ibsama:</h3>
                  <ul style={{ paddingLeft: "20px", lineHeight: "1.6" }}>
                    <li>
                      <strong>i. Iskeelii Himaa (Statement Scale):</strong>{" "}
                      Iskeelii jechaan ibsamu ta’ee kan safartoo ofirraa
                      qabudha. Fkf: 1cm: 4km. Kana jechuun sararri kaartaa
                      irratti 1cm dheeratu lafarratti 4km bakka bu’a.
                    </li>
                    <li>
                      <strong>
                        ii. Iskeelii Firaakishinaa (Representative Fraction):
                      </strong>{" "}
                      Iskeelii firaakishinaanfi reeshoon ibsamudha. Fkf:
                      1/400,000 yookiin 1:400,000.
                    </li>
                  </ul>
                </div>
                <div style={{ textAlign: "left", marginBottom: "20px" }}>
                  <img
                    src="/iskel1.png"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
                <div style={{ textAlign: "left", marginBottom: "20px" }}>
                  <img
                    src="/iskel2.png"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
                <div style={{ textAlign: "left", marginBottom: "20px" }}>
                  <img
                    src="/iskel3.png"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
                <section
                  style={{
                    lineHeight: "1.8",
                    backgroundColor: "#edf2f7",
                    padding: "25px",
                    borderRadius: "10px",
                  }}
                >
                  <p>
                    Fageenya lafaa kaartaa irraa shallaguuf{" "}
                    <strong>iskeelii kaartaa</strong> fi{" "}
                    <strong>fageenyi kaartaa</strong> hamma dheeratu beekuu
                    barbaachisa.
                  </p>

                  <div
                    style={{
                      margin: "15px 0",
                      padding: "15px",
                      borderLeft: "4px solid #4a5568",
                      backgroundColor: "#fff",
                    }}
                  >
                    <p>
                      <strong>Fakkeenya:</strong> Fageenya "A" fi "B" jidduu
                      jiru shallaguuf:
                    </p>
                    <ul>
                      <li>
                        Dheerina kaartaa irraa (A hanga B): <strong>3cm</strong>{" "}
                        haa jennu.
                      </li>
                      <li>
                        Iskeelii: <strong>1:300,000</strong>.
                      </li>
                      <li>
                        Iskeeliin kun iskeelii himaatiin{" "}
                        <strong>1cm: 3km</strong> dha.
                      </li>
                    </ul>
                  </div>

                  <div
                    style={{
                      fontFamily: "monospace",
                      fontSize: "1.1rem",
                      textAlign: "center",
                      padding: "10px",
                    }}
                  >
                    1km = 100,000cm <br />
                    1cm = 3km yoo ta’e, <br />
                    3cm = ?km = <strong>9km</strong>
                  </div>
                </section>
              </div>
              <p>
                Kaartaa Afrikaa Bahaa kaasuu barachuun qabiyyee lafaa fi daangaa
                biyyootaa sirriitti hubachuuf gargaara.
              </p>

              <div className="nav-buttons">
                <Link to="/boqonnaa1/1.3" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_1_4" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 1.5 PAGE --- */}
        <Route
          path="1.5"
          element={
            <div className="lesson-card">
              <div
                style={{
                  padding: "30px",
                  maxWidth: "950px",
                  margin: "0 auto",
                  fontFamily: "'Segoe UI', Roboto, sans-serif",
                  lineHeight: "1.7",
                  color: "#2d3748",
                }}
              >
                {/* HEADER SECTION */}
                <header
                  style={{
                    borderBottom: "4px solid #3182ce",
                    marginBottom: "35px",
                    paddingBottom: "15px",
                    textAlign: "center",
                  }}
                >
                  <h1
                    style={{ color: "#2c5282", fontSize: "2.2rem", margin: 0 }}
                  >
                    1.5. GPS, Googilii Kaartaafi Googilii Lafaatti Fayyadamuu
                  </h1>
                </header>

                {/* SECTION A: GPS */}
                <section
                  style={{
                    marginBottom: "40px",
                    backgroundColor: "#ebf8ff",
                    padding: "25px",
                    borderRadius: "12px",
                    border: "1px solid #bee3f8",
                  }}
                >
                  <h2 style={{ color: "#2b6cb0", marginTop: 0 }}>
                    A. GPS (Geographical Position System)
                  </h2>
                  <p>
                    Saatalaayitoota nam-tolchee naannoo lafaatti argaman
                    fayyadamuun odeeffannoo adda addaa kanneen akka fageenyaa,
                    bal’inaa, kallattiifi argama biyyaa yookiin magaalaa tokkoo
                    agarsiisuuf fayyada.
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "25px",
                      marginTop: "20px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ flex: "1 1 400px" }}>
                      <p>
                        GPS gosa hedduu jiran keessaa kan irra caalaatti naannoo
                        keenyatti beekamu <strong>GPS harkaa</strong> dha. Innis
                        meeshaa elektirooniksii ta’ee koordineetii, dagaleefi
                        gadeerratti hundaa’uun ragaa lafarratti argamu dogongora
                        tokko malee galmeessa.
                      </p>
                      <p
                        style={{
                          backgroundColor: "#fff",
                          padding: "10px",
                          borderRadius: "8px",
                          borderLeft: "4px solid #2b6cb0",
                        }}
                      >
                        <em>Fakkeenya:</em> GPStti fayyadamuun bal’ina,
                        kallattiifi argama dallaa mana barumsa keetii baruu ni
                        dandeessa.
                      </p>
                    </div>
                    <div style={{ flex: "1 1 300px", textAlign: "center" }}>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#4a5568",
                          marginTop: "8px",
                        }}
                      >
                        Meeshaa GPS Harkaa
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION B: GOOGLE MAPS */}
                <section
                  style={{
                    marginBottom: "40px",
                    padding: "20px",
                    borderLeft: "6px solid #48bb78",
                    backgroundColor: "#f0fff4",
                  }}
                >
                  <h2 style={{ color: "#2f855a", marginTop: 0 }}>
                    B. Googilii Kaartaa (Google Maps)
                  </h2>
                  <p>
                    Bilbila sochoo’aa yookiin kompiitaratti fayyadamuun
                    appilikeeshinii isaa buufachuun magaalaan yookiin biyyi
                    tokko eessatti akka argamu ilaaluu ni dandeenya.
                  </p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(250px, 1fr))",
                      gap: "20px",
                      marginTop: "15px",
                    }}
                  >
                    <div
                      style={{
                        padding: "15px",
                        background: "#fff",
                        borderRadius: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                      }}
                    >
                      <strong>Fayidaa:</strong> Konkolaataan (fkn. Ride) iddoo
                      namoonni barbaadan geessuuf itti fayyadama.
                    </div>
                    <div
                      style={{
                        padding: "15px",
                        background: "#fff",
                        borderRadius: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                      }}
                    >
                      <strong>Fakkeenya:</strong> Biiroon barnoota magaalaa
                      Finfinnee eessatti akka argamu adda baasuuf gargaara.
                    </div>
                  </div>
                  <div style={{ marginTop: "20px", textAlign: "center" }}></div>
                </section>

                {/* SECTION C: GOOGLE EARTH */}
                <section
                  style={{
                    padding: "25px",
                    borderRadius: "12px",
                    backgroundColor: "#f7fafc",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h2 style={{ color: "#2d3748", marginTop: 0 }}>
                    C. Googilii Lafaa (Google Earth)
                  </h2>
                  <p>
                    Googiliin lafaa saatalaayitoota naannoo lafaafi hawaa keessa
                    jiranitti fayyadamuun{" "}
                    <strong>fakkii lafaa sirrii ta’e</strong> kan nu
                    agarsiisudha.
                  </p>

                  <ul style={{ paddingLeft: "20px", marginTop: "15px" }}>
                    <li style={{ marginBottom: "10px" }}>
                      Argama magaalaa yookiin biyya tokkoo fagoo jiru adda
                      baasuuf gargaara.
                    </li>
                    <li style={{ marginBottom: "10px" }}>
                      Qorannoo naannoo gaggeessuufi qabeenya uumamaa bakka
                      garaagaraa jiru adda baasuuf fayyada.
                    </li>
                  </ul>

                  <div
                    style={{
                      marginTop: "20px",
                      textAlign: "center",
                      border: "4px solid #fff",
                      borderRadius: "10px",
                      overflow: "hidden",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    }}
                  >
                    <p
                      style={{
                        padding: "10px",
                        margin: 0,
                        background: "#fff",
                        fontWeight: "bold",
                      }}
                    >
                      Fakkeenya: Afrikaa Bahaa Googilii Lafaan yoo ilaalamu
                    </p>
                  </div>
                </section>
              </div>
              <div className="nav-buttons">
                <Link to="/boqonnaa1/1.4" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/boqonnaa1/gilgaala" className="g-btn-primary">
                  Gilgaala Xumuraa →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- GILGAALA XUMURAA BOQONNAA 1 --- */}
        <Route
          path="gilgaala"
          element={
            <div className="lesson-card">
              <h2 className="section-header">Gilgaala Xumuraa Boqonnaa 1</h2>
              <div
                className="quiz-container"
                style={{ textAlign: "left", padding: "10px" }}
              >
                <h3>I. Dhugaa yookaan Soba</h3>
                <p>
                  1. Naannoo Afrikaa bahaa keessatti biyyoota kudhan qofaatu
                  argama.
                </p>
                <p>
                  2. Sarara gadeen kallattii bahaa gara dhihaatti kan
                  sararamanidha.
                </p>
                <p>
                  3. Sarara dagaleen kallattii bahaa fi dhihatti hanga 180º
                  qofaa safaru.
                </p>
                <p>
                  4. Waaree dura jechuun dheerina yeroo walakkaa guyyaa irraa
                  kaasee hanga walakkaa halkaniitti agarsiisa.
                </p>

                <h3 style={{ marginTop: "20px" }}>II. Filannoo</h3>
                <p>
                  <strong>
                    1. Naaannoolee Afrikaa keessaa kan naannoo Afrikaa bahaa
                    waliin daangaa hin qabne kami?
                  </strong>
                </p>
                <p>
                  A. Naannoo Afrikaa dhihaa &nbsp; B. Naannoo Afrikaa kibbaa
                  &nbsp; C. Naannoo Afrikaa kaabaa &nbsp; D. Naannoo Afrikaa
                  jiddu-galeessaa
                </p>

                <p>
                  <strong>
                    2. Naannoo Afrikaa bahaa keessatti magaalonni handhuura
                    buufata doonii fi magaalaa guddaa biyyaa ta’anii tajaajilaa
                    jiran:
                  </strong>
                </p>
                <p>
                  A. Jibuutii, Moqaadishoo &nbsp; B. Kaartuum Kampaalaa &nbsp;
                  C. Finfinnee, Asmaraa &nbsp; D. Kigaalii, Naayiroobii
                </p>

                <p>
                  <strong>
                    3. Sararri yaadaa dagalee 0º tiin kaartaa irratti mul’atu
                    maal jedhama?
                  </strong>
                </p>
                <p>
                  A. Sarara kaansarii &nbsp; B. Sarara kaappirikoornii &nbsp; C.
                  Giriinwichii Guddicha &nbsp; D. Mudhii lafaa
                </p>
              </div>
              <div className="nav-buttons">
                <Link to="/boqonnaa1/1.5" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/boqonnaa2" className="g-btn-primary">
                  Boqonnaa 2 →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
      </Routes>
    </div>
  );
};

export default Boqonnaa1;
