import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./Boqonnaa.css";
const Footer = () => (
  <footer className="lesson-footer">
    <p>
      © {new Date().getFullYear()} <strong>WALABU EDUCATION</strong> - Mirgi
      qopheessaa seeraan eegamaadha.
    </p>
  </footer>
);

const Boqonnaa3 = () => {
  return (
    <div className="chapter-page">
      <Routes>
        {/* --- 3.1: NAANNOOLEE QILLEENSA BARAMAA --- */}
        <Route
          index
          element={
            <div className="lesson-card">
              <h1>BOQONNAA 3</h1>
              <h2>QABEENYA UUMAMAA AFRIKAA BAHAA</h2>
              <h2 className="g-title">
                3.1. Naannoolee Qilleensa Baramaa Afrikaa Bahaa
              </h2>
              <h2 className="section-header">
                Garaagarummaa Qilleensa Baramaa Afrikaa Bahaa
              </h2>
              <section
                className="weather-section"
                style={{ marginBottom: "2rem" }}
              >
                <h3>Haala Qilleensaa (Weather)</h3>
                <p>
                  <strong>Haala Qilleensaa</strong> jechuun sa’aatiidhaa
                  jalqabee yeroo gabaabaafi naannoo murtaa’aa ta’e tokko
                  keessatti jijjiirama qilleensaa mul’atudha.
                </p>
                <div
                  className="example-box"
                  style={{
                    fontStyle: "italic",
                    color: "#666",
                    borderLeft: "3px solid #ccc",
                    paddingLeft: "10px",
                  }}
                >
                  Fkf. Waaree dura ni ho’a, waaree booda roobuu danda’a.
                </div>
              </section>
              <section
                className="climate-section"
                style={{ marginBottom: "2rem" }}
              >
                <h3>Qilleensa Baramaa (Climate)</h3>
                <p>
                  <strong>Qilleensa Baramaa</strong> jechuun immoo haala
                  qilleensaa bakka tokko jiddu galeessaan elementoonni
                  qilleensaa osoo hin jijjiiramiin haala wal fakkaataa ta’een
                  yeroo dheeraaf turudha.
                </p>
              </section>
              <section
                className="context-section"
                style={{
                  backgroundColor: "#f9f9f9",
                  padding: "15px",
                  borderRadius: "8px",
                }}
              >
                <p>
                  Haalli qilleensaafi qilleensi baramaa elementoota wal
                  fakkaatan qabaatanis
                  <strong> dheerina yerootiin</strong> garaagarummaa qabu.
                  Garaagarummaan kunis Afrikaan bahaa naannoolee qilleensa
                  baramaa adda addaa akka qabaatu taasiseera.
                </p>

                <p style={{ fontWeight: "bold", marginTop: "10px" }}>
                  Isaan keessaa gurguddooni:
                </p>
              </section>
              <div className="climate-grid">
                {/* A. Naannoo Mudhii Lafaa */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#1a5276",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                    }}
                  >
                    A. Naannoo Qilleensa Baramaa Jiidhaa Ho’aa Mudhii Lafaa
                  </h3>
                  {/* Location Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Afrikaa bahaatti 5º Kaabaafi Kibba mudhii lafaa naannoo{" "}
                    <strong>Haroo Viktooriyaatti</strong> argama. Haroon
                    Viktooriyaa garuu, guutummaatti amala haala qilleensa
                    baramaa naannoo kanaa hin mul’isu. Sababni isaas hangi rooba
                    isaa waggaa guutuu 1500mm yoo ta’u, hangi teempireechara
                    isaa immoo waggaatti jiddu-galeessaan 23°C dha.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#f0f7f9",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#2471a3" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>Rooba waggaa guutuu 2000mm argata.</li>
                      <li>Hangi faca’insa roobaa waggaa guutuu wal qixadha.</li>
                      <li>
                        Hanga teempireecharaa guddaa qaba, innis waggatti
                        jiddu-galeessaan 27°C ta’a.
                      </li>
                      <li>Dhiibbaan qilleensaa xiqqaadha.</li>
                      <li>
                        Garaagarummaan teempireecharaa ji’oota waggaa jidduu
                        jiru xiqqaadha.
                      </li>
                      <li>
                        Gosti roobaa naannoo kanatti argamu{" "}
                        <strong>Rooba Hurkaa (Convectional Rainfall)</strong>{" "}
                        jedhama.
                      </li>
                    </ul>
                  </div>
                </section>
                {/* B. Naannoo Jiidhaa Gogaa */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                    marginTop: "20px",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#d35400",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                    }}
                  >
                    B. Naannoo Qilleensa Baramaa Jiidhaa Gogaa (Tropical
                    Savanna)
                  </h3>
                  {/* Narrative Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Naannoo teempireecharaa ho’aatti yoo argame iyyuu sababa
                    olka’iinsa lafaa irraa kan ka’e, hangi ho’a naannoo kanaa
                    jiddu-galeessa akka ta’u godheera. Naannoo qilleensa baramaa
                    jiidhaa irraa waan fagaatuuf waqtii roobaafi gogaa qaba.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#fef5e7",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#a04000" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>Waggaa guutuu hanga roobaa wal qixa qaba.</li>
                      <li>
                        Jiddu-galeessaan rooba waggaatti 1000mm - 1500mm argata.
                      </li>
                      <li>Ho’a jiddu-galeessaan waggaatti 25°C - 27°C qaba.</li>
                      <li>
                        Garaagarummaan hanga ho’aa ji’oota waggaa jidduu jiru
                        5°C - 10°C ta’a.
                      </li>
                      <li>Waqtii roobaafi gogaa ifatti addaan ba’e qaba.</li>
                    </ul>
                  </div>
                </section>
                {/* C. Naannoo Gogaa Ho'aa */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                    marginTop: "20px",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#c0392b",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                    }}
                  >
                    C. Naannoo Qilleensa Baramaa Gogaa Ho’aa (Hot
                    Arid/Semi-Desert)
                  </h3>

                  {/* Narrative Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Naannoo qilleensa baramaa jiidhaa irraa fagaachaa waan
                    deemuuf hangi roobaa waggaatti argatu xiqqaachaa yoo deemu
                    hangi ho’aa isaa immoo dabalaa adeema.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#fdf2e9",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#922b21" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>
                        Rooba waggaatti jiddu-galeessaan 760mm - 1000mm argata.
                      </li>
                      <li>
                        Rooba waggaa guutuu hin qabu; yeroo goginsaa dheeraa
                        qaba.
                      </li>
                      <li>Ho’a jiddu-galeessaan waggaatti 30°C ol qaba.</li>
                      <li>
                        Garaagarummaan hanga ho’aa ji’oota waggaa jidduu jiru
                        10°C - 15°C ta’a.
                      </li>
                      <li>Dhiibbaa qilleensaa xiqqaa qaba.</li>
                    </ul>
                  </div>
                </section>
                {/* D. Naannoo Gammoojjii */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                    marginTop: "20px",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#7e5109",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                    }}
                  >
                    D. Naannoo Qilleensa Baramaa Gammoojjiifi Gammoojjii Ho’aa
                    (Desert and Arid)
                  </h3>

                  {/* Narrative Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Naannoo lafa dakee biyyoota Afrikaa bahaatti argama.
                    Keessumaayyuu naannoo lafa gammoojjii qorraa kaaba Keeniyaa,
                    kibba Keeniyaa, Ugaandaa, jiddu-galeessa Taanzaaniyaafi
                    Dhiha sulula qiinxamaa guddichaa bakka haroowwan Joorjiifi
                    Idiwaarditti argama.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#fef9e7",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#7d6608" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>Rooba xiqqaa waggaatti 250mm - 760mm qaba.</li>
                      <li>
                        Hanga ho’aa guddaa jiddu-galeessaan 35°C - 38°C qaba.
                      </li>
                      <li>
                        Garaagarummaan hanga ho’aa guyyaa 20°C ta’a (Diurnal
                        temperature range).
                      </li>
                      <li>
                        Roobni naannoo kanaa amansiisaa miti (Rainfall is
                        unreliable).
                      </li>
                    </ul>
                  </div>
                </section>
              </div>
              <div
                className="img-wrapper"
                style={{ textAlign: "center", margin: "20px 0" }}
              >
                <img
                  src="/qilleensa_baramaa_afrikaa.png"
                  alt="Fakkii 3.1: Naannoolee Qilleensa Baramaa Afrikaa Bahaa"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
                <p>
                  <em>
                    Fakkii 3.1: Naannoolee Qilleensa Baramaa Afrikaa Bahaa
                  </em>
                </p>
              </div>
              {/* --- Dabalata 3.1: Baddaa fi Qarqara Galaanaa --- */}
              <div className="climate-grid">
                {/* E. Naannoo Qilleensa Baramaa Baddaa */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                    marginTop: "20px",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#2980b9",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                      borderLeft: "5px solid #3498db",
                      paddingLeft: "10px",
                    }}
                  >
                    E. Naannoo Qilleensa Baramaa Baddaa (Highland/Cold Climate)
                  </h3>
                  {/* Narrative Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Naannoo gaarreen gurguddoo Afrikaa bahaatti kan argamudha.
                    Gaarreen naannoo qilleensa baramaa kana keessatti argaman
                    kan akka gaarreen{" "}
                    <strong>
                      Kilimanjaaroo, Keeniyaa, Elgoon, Ruwoomzooriifi kkf.
                    </strong>{" "}
                    fa’i.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#ebf5fb",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#21618c" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>
                        <strong>Cabbii (Snow):</strong> Fiixee gaarreen ol
                        ka’iinsa 4800m olii irratti mul’ata.
                      </li>
                      <li>Hanga ho’aa xiqqaa (low temperature) qaba.</li>
                      <li>
                        Gosa roobaa garaagaraatu bakka kanatti beekama (e.g.,
                        Orographic rainfall).
                      </li>
                      <li>
                        Hangi roobaa fiixee gaarreen gurguddaarratti xiqqaachaa
                        adeema.
                      </li>
                      <li>
                        Hangi dhiibbaa qilleensaa (air pressure) xiqqaadha.
                      </li>
                    </ul>
                  </div>
                </section>

                {/* F. Naannoo Qarqara Galaanaa */}
                <section
                  className="climate-detail-section"
                  style={{
                    padding: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                    marginTop: "20px",
                  }}
                >
                  {/* Title */}
                  <h3
                    style={{
                      color: "#d4ac0d",
                      fontSize: "1.5rem",
                      marginBottom: "15px",
                      borderLeft: "5px solid #f1c40f",
                      paddingLeft: "10px",
                    }}
                  >
                    F. Naannoo Qilleensa Baramaa Ho’aa Qarqara Galaanaa (Coastal
                    Tropical Climate)
                  </h3>

                  {/* Narrative Context */}
                  <p style={{ lineHeight: "1.6", color: "#333" }}>
                    Naannoo biyyoota qarqara Galaanaa jiran irratti mul’ata.
                    Bubbeen naannoo kanaa
                    <strong> bubbee moonsoon</strong> jedhamuun beekama. Bubbeen
                    kun hanga roobaafi ho’aa naannoo kanaa irratti dhiibbaa
                    guddaa qaba.
                  </p>
                  {/* Characteristics List */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "15px",
                      backgroundColor: "#fef9e7",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#9a7d0a" }}>
                      Amaloota Naannoo Kanaa:
                    </h4>
                    <ul
                      style={{
                        listStyleType: "disc",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>
                        Bubbee qaama bishaaniirraa (Indian Ocean) ka’etu naannoo
                        kanaaf rooba kenna.
                      </li>
                      <li>
                        Hangi ho’aa guddaa ta’ullee, bubbeen jiidhinsa qabu
                        galaanarraa bubbisu hanga ho’aa madaalamaa (moderate)
                        akka ta’u godheera.
                      </li>
                      <li>
                        Rooba waggaatti jiddu-galeessaan 1000mm - 1800mm argata.
                      </li>
                      <li>Guutummaatti hanga ho’aa guddaa qaba.</li>
                    </ul>
                  </div>
                </section>
              </div>
              {/* Image Section for Altitudinal Zonation */}
              <div
                className="img-wrapper"
                style={{ textAlign: "center", margin: "30px 0" }}
              >
                <img
                  src="/altitudinal_zones.png"
                  alt="Fakkii 3.2: Jijjiirama qilleensaa olka'iinsa lafaa wajjin"
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
                <p
                  className="image-caption"
                  style={{ marginTop: "10px", fontWeight: "500" }}
                >
                  Fakkii 3.2: Jijjiirama qilleensaa fi biqiltootaa olka'iinsa
                  lafaa wajjin (Zonation)
                </p>
              </div>
              {/* --- AMALOOTA FI QABIYYEE QILLEENSAA --- */}
              <div className="info-box">
                <h2 className="section-header">
                  Amaloota Haala Qilleensaafi Qilleensa Baramaa
                </h2>
                <p>
                  Garaagarummaan isaanii inni guddaan <strong>Yeroo</strong>{" "}
                  (duration) fi <strong>Bakka</strong> (area) isaan haguugani
                  dha.
                </p>

                <table
                  className="comparison-table"
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    margin: "15px 0",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#3498db", color: "white" }}>
                      <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Amala
                      </th>
                      <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Haala Qilleensaa (Weather)
                      </th>
                      <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Qilleensa Baramaa (Climate)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        <strong>Yeroo</strong>
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Yeroo gabaabaa (Sa'aatii - Guyyaa muraasa)
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Yeroo dheeraa (Waggaa 30 ol)
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        <strong>Bal'ina Bakkaa</strong>
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Bakka murtaa'aa (Small area)
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        Bakka bal'aa (Large region)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* --- ELEMENTOOTA (QABIYYEE) --- */}
              <h2 className="section-header">
                Qabiyyee (Elementoota) Qilleensaa
              </h2>
              <div
                className="elements-list"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "15px",
                  margin: "20px 0",
                }}
              >
                <div
                  className="element-card"
                  style={{
                    background: "#f1f8ff",
                    padding: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <h4>🌡️ Tempireechara</h4>
                  <p>Safara hamma ho’aa ykn qorraa naannoo tokkoo.</p>
                </div>
                <div
                  className="element-card"
                  style={{
                    background: "#f1f8ff",
                    padding: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <h4>🌧️ Rooba</h4>
                  <p>Hurka bishaanii duumessa irraa gara dacheetti bu’u.</p>
                </div>
                <div
                  className="element-card"
                  style={{
                    background: "#f1f8ff",
                    padding: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <h4>💨 Bubbee</h4>
                  <p>
                    Sochii qilleensaa dhiibbaa guddaa irraa gara dhiibbaa
                    xiqqaatti bubbisu.
                  </p>
                </div>
                <div
                  className="element-card"
                  style={{
                    background: "#f1f8ff",
                    padding: "15px",
                    borderRadius: "8px",
                  }}
                >
                  <h4>💧 Jiidhinsa</h4>
                  <p>Bishaan bifa hurkaatiin (gas) qilleensa keessa jiru.</p>
                </div>
              </div>

              {/* --- TOO'ATTOOTA --- */}
              <div
                className="controllers-box"
                style={{
                  background: "#fff3cd",
                  padding: "20px",
                  borderRadius: "10px",
                  borderLeft: "5px solid #ffc107",
                }}
              >
                <h2 className="section-header">
                  Wantoota Qilleensa Baramaa Too’atan
                </h2>
                <p>
                  Wantoonni qabiyyee qilleensaa akka dabalu, xiqqaatu ykn
                  dhabamu taasisan:
                </p>

                <ul style={{ lineHeight: "1.8" }}>
                  <li>
                    <strong>Dagalee lafaa (Latitude):</strong> Fageenya sarara
                    mudhii lafaa irraa qabnu.
                  </li>
                  <li>
                    <strong>Ol ka’iinsa lafaa (Altitude):</strong> Tabba ykn
                    gaara irratti qilleensi ni qorra.
                  </li>
                  <li>
                    <strong>Fageenya bishaanii:</strong> Naannoon galaanatti
                    dhihoo jiru madaalawaa dha.
                  </li>
                </ul>
              </div>
              <div className="nav-buttons">
                <Link to="/3.1" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_3_1" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 3.2: GOSOOTA QABEENYA UUMAMAA --- */}
        <Route
          path="3.2"
          element={
            <div className="lesson-card">
              <section>
                <h2>3.2. Gosoota Qabeenya Uumamaa Afrikaa Bahaa</h2>
                <p>
                  <span class="highlight">Qabeenya uumamaa</span> jechuun
                  qabeenya lubbu-qabeeyyiifi lubbu-dhabeeyyii hojiin namaa osoo
                  itti hin dabalamin uumamaan lafarratti argaman jechuudha.
                </p>
                <ul>
                  <li>
                    <strong>Fakkeenya:</strong> Biyyee, bishaan, albuudotaa,
                    bineensota bosonaa, biqilootaa, gaarreen, madda anniisaa fi
                    kkf.
                  </li>
                </ul>
              </section>
              <section>
                <h2>3.3. Gosoota Gurguddoo Biyyee Afrikaa Bahaa</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Gosa Biyyee</th>
                      <th>Amaloota fi Tajaajila</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Niitoosolsii</strong>
                      </td>
                      <td>
                        Biyyee bal’inaan qonnaaf fayyadu; midhaan adda addaa
                        oomishuuf gargaara.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Akriisolsii</strong>
                      </td>
                      <td>
                        Sababa dhiqama biyyeen, biyyee{" "}
                        <span class="highlight">asiidaawaa</span> ta’edha.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Veertiisolsii</strong>
                      </td>
                      <td>
                        Biyyee gabbataa ta’us, amala{" "}
                        <span class="highlight">suphee</span> waan qabuuf lafa
                        dheedichaa qofaf tajaajila.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Zeroosolsii & kkf</strong>
                      </td>
                      <td>
                        Qonnaaf hin oolan; dheedichaaf oolu. Soloneetiziin
                        ruuzii oomishuuf tajaajiluu danda’a.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </section>
              <section className="category-section">
                <h2>Sababa Dhiqama Biyyee Afrikaa Bahaa</h2>
                <p>
                  Afrikaa bahaa keessatti wantoonni dhiqama biyyeef sababa ta’an
                  bakka gurguddaa lamatti qoodamu.
                </p>
                <p>
                  Isaanis: Kan <strong> A. Gocha namaa fi B.Uumamaati</strong>
                </p>
                <h3 className="human-header">A. Gocha Namaa</h3>
                <p>Gochaawwan namaa dhiqama biyyeef sababa ta’an:</p>

                <div className="cause-list">
                  <div className="cause-item">
                    <strong>1. Baay’achuu Ummataafi Ciramuu Bosonaa</strong>
                    <p>
                      Dabalaa deemuu baay’ina ummataatiin lafti qonnaa
                      xiqqaachaa waan deemuuf bosona ciruun ykn gubuun lafa
                      qonnaa babal’ifata. Kanaan lafti qullaa hafee dhiqamaaf
                      saaxilama. Akkasumas ijaarsaaf, meeshaalee manaafi karaa
                      baasuuf bosonni ni cirama.
                    </p>
                    <img
                      src="/bosona.png" // Replace with your actual image path
                      className="exam-img"
                      style={{
                        width: "160%",
                        maxWidth: "800px",
                        borderRadius: "10px",
                      }}
                    />
                  </div>
                  <div className="cause-item">
                    <strong>2. Bakka Tokko Deddeebisanii Qotuu</strong>
                    <p>
                      Irra deddeebisanii qotuun gabbinni biyyee akka dhumaa
                      deemu taasisuun lafa dhiqama biyyeef saaxila.
                    </p>
                  </div>

                  <div className="cause-item">
                    <strong>3. Lafa Tokko Deddeebisanii Dheechisuu</strong>
                    <p>
                      Hanga lafti danda’uutiin ol horii irratti bobbaasuun
                      margaafi baala fixanii biyyeetti waan baasaniif, osoo hin
                      boqochiisin dheechisuun dhiqamaaf nama saaxila.
                    </p>
                    <img
                      src="/ded.png" // Replace with your actual image path
                      className="exam-img"
                      style={{
                        width: "160%",
                        maxWidth: "800px",
                        borderRadius: "10px",
                      }}
                    />
                  </div>
                  <div className="cause-item">
                    <strong>
                      4. Irraan Gadee Qotuufi Bo’oo Maasii Keessa Jiru Irraan
                      Gadee Baasuu
                    </strong>
                    <p>
                      Gochi kun haala salphaatiin biyyeen lolaaf akka saaxilamu
                      godha.
                    </p>
                  </div>
                </div>
              </section>

              {/* SECTION B: UUMAMA */}
              <section className="category-section">
                <h3 className="nature-header">B. Uumama</h3>
                <p>Gochaan uumamaa dhiqama biyyeef sababa ta’an:</p>

                <div className="cause-list">
                  <div className="cause-item">
                    <strong>1. Teessuma Lafaa</strong>
                    <p>
                      Naannoo lafa olka’aatti waqtiilee Gannaafi Arfaasaatti
                      rooba guddaa waan argataniif, lolaan bishaan yaa’u humnaan
                      biyyee bubuqqisee deema.
                    </p>
                  </div>

                  <div className="cause-item">
                    <strong>2. Bubbee</strong>
                    <p>
                      Humni kun keessumattuu gammoojjiitti biyyee bakka tokkoo
                      haree fuudhuun bakka biraatti kuusa.
                    </p>
                  </div>

                  <div className="cause-item">
                    <strong>3. Cabbii Sigigaatu</strong>
                    <p>
                      Gochaan kun naannoo gaarreen cabbiitiin uffifamanitti
                      dhiqama biyyeetiif sababa ta'a.
                    </p>
                  </div>
                </div>
              </section>

              <div className="nav-buttons">
                <Link to="3.2" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_3_1" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 3.4: QABEENYA BISHAANII AFRIKAA BAHAA --- */}
        <Route
          path="3.4"
          element={
            <div className="lesson-card">
              <h1 className="g-title">3.4. Qabeenya Bishaanii Afrikaa Bahaa</h1>
              <section>
                <h3>
                  Itti Fayyadamaafi Bu’a Qabeessummaa Qabeenya Bishaan Afrikaa
                  Bahaa
                </h3>
                <p>
                  Qabeenya bishaanii fayyadamuun madda misoomaa yookiin faayidaa
                  garaagaraaf mijeessuu keessatti bu’aa inni hawaasaaf guddina
                  diinagdee keessatti gumaachu xiyyeeffannoon itti yaadamuu
                  qaba. Haal-dureewwan barbaachisoo ta'an:
                </p>
                <ul>
                  <li>
                    Qabeenyi bishaanii madaala isaa eeggateen hojiirra ooluu
                    qaba.
                  </li>
                  <li>
                    Qorannoo gaggeessuun qabeenya bio-orratti miidhaa akka hin
                    qaqqabsiifne gochuu.
                  </li>
                  <li>
                    Faayidaan isaa ummata bakka sana jiraatu hunda kan hammate
                    ta’uu qaba.
                  </li>
                  <li>
                    Bishaan dhugaatiifi tajaajila biroof oolu qulqulluu ta’uu
                    qaba.
                  </li>
                  <li>
                    Dhangala’aan magaalaa fi warshaalee akka bishaaniifi
                    qabeenya uumamaa hin faalletti too’atamuu qabu.
                  </li>
                  <li>
                    Bu’uuraalee misoomaa bishaan irraa hojjetaman yeroo yeroon
                    hordofuufi suphuun barbaachisaadha.
                  </li>
                </ul>
              </section>

              <section>
                <h3>Barbaachisummaa Qabeenya Bishaanii Afrikaa Bahaa</h3>
                <p>
                  Bishaan jireenya dhala namaa keessatti hedduu barbaachisaadha.
                  Faayidaan bishaan guddina diinagdee Afrikaa bahaa keessatti
                  qabu gurguddoon:
                </p>

                <ul>
                  <li>
                    <strong>Geejjiba:</strong> Laggeenii fi haroowwan irratti.
                  </li>
                  <li>
                    <strong>Qotiisa Jallisii:</strong> Midhaan oomishuuf.
                  </li>
                  <li>
                    <strong>Horsiisa Qurxummii:</strong> Madda nyaataa ta'uun.
                  </li>
                  <li>
                    <strong>Madda Humna Elektirikaa:</strong> Industrii fi
                    manneenii.
                  </li>
                  <li>
                    <strong>Too’ataa Madaallii Uumamaa:</strong> Naannoo
                    jireenya lubbu-qabeeyyiifi bakka bashannanaa ta'uun.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Rakkoolee Haala Fayyadama Bishaanii</h3>
                <p>
                  Afrikaan bahaa biyyoota madda bishaanii jedhamanii haa
                  beekaman malee, itti fayyadamuurratti rakkoolee hedduu qabu.
                  Rakkooleen kunneenis sababa armaan gadiif ta’a:
                </p>
                <ul>
                  <li>
                    Faca’insi roobaa bakka hundatti wal qixxee ta’uu dhabuu.
                  </li>
                  <li>Ciramuu bosonaafi dhiqamuu biyyee.</li>
                  <li>
                    Bishaan bakka argamurraa teknooloojiifi qabeenya ittiin
                    warra hin qabneef geessisan dhabuu.
                  </li>
                  <li>
                    Laggeen baay’een lafa olka’oorraa waan yaa’aniif tajaajila
                    geejjibaaf ooluu dhabuu.
                  </li>
                  <li>
                    Bishaan lafa olka’aarraa maddu gara lafa diriiraatti fiduun
                    jal’isiif oolchuu dhabuu.
                  </li>
                  <li>
                    Harama biyyeefi balfa gogaafi xuraawaa warshaalee keessaa
                    bahuun faalamuu.
                  </li>
                  <li>Hurka guddaadhaan hangi bishaanii hir’achaa deemuu.</li>
                  <li>Bishaan dachee jalaa itti fayyadamuu dhabuu.</li>
                  <li>Biyyoota ollaa waliin walii galtee dhabuu fa’i.</li>
                </ul>
              </section>
              <section>
                <h3>
                  Gosoota Qaama Bishaana’oo Afrikaa Bahaa Keessatti Argaman
                </h3>
                <p>
                  Afrikaan bahaa qabeenya bishaanii hedduu qabaachuu irraa kan
                  ka’e naannoo madda bishaanii jedhamti. Gosoonni qabeenya
                  bishaan Afrikaa bahaa gurguddoon:
                </p>
                <ul>
                  <li>
                    <strong>Laggeen:</strong> Kan akka Abbayyaa, Waabee-Shabalee
                    fi kkf.
                  </li>
                  <li>
                    <strong>Haroowwan:</strong> Kan akka Hara Viktooriyaa,
                    Taanganikaa fi kkf.
                  </li>
                  <li>
                    <strong>Kanneen biroo:</strong> Burqaa, bishaan boollaafi
                    bishaan lafa jalaa.
                  </li>
                </ul>
              </section>
              <section>
                <h2>Gosoota Haroowwaan Afrikaa Bahaa</h2>
                <p>
                  Haroowwan Afrikaa bahaa keessatti argaman akkaataa uumama
                  isaanii irratti hundaa’uun bakka gurguddoo sadiitti qoodamu.
                  Isaanis:Haroowwan biyyoota Afrikaa bahaa keessatti argaman
                  gurguddoon gabatee armaan gadii keessatti ibsamaniiru.
                </p>
                <img
                  src="/haro.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h2>Faayidaa Haroowwan Dinagdee Keessatti Qaban</h2>
                <p>
                  Haroowwaan madda turiizimii, qurxummii horsiisuufi tajaajila
                  biroof bakka filatamaa ta’uun waan fayyadaniif guddina
                  dinagdee biyyaa keessatti iddoo guddaa qabu.
                </p>

                <h3>1. Horsiisa Qurxummii (Aquaculture)</h3>
                <p>
                  Ummanni Afrikaa bahaa qurxummii horsiisuun nyaataafi foon isaa
                  saamsanii gurguruun akka madda galiitti itti fayyadamu.
                  Qurxummii haala ammayyaawaa ta’een haroowwan uumamaafi
                  nam-tolchee keessatti horsiisuun wanta barbaachiseef:
                </p>
                <ul>
                  <li>
                    Sanyiin qurxummii uumamaan jiran akka lafa irraa hin badne
                    ittisuuf.
                  </li>
                  <li>
                    Nyaata gahaa fi madda pirootinii hawaasaaf dhiyeessuuf.
                  </li>
                  <li>
                    Gabaa biyya keessaa fi alaatti dhiyeessuun galii argachuuf.
                  </li>
                </ul>

                <h3>2. Turiizimii fi Madda Galii</h3>
                <p>
                  Haroowwan naannoo bashannanaafi turiizimii waan ta'aniif,
                  hoteelotaafi dhaabbilee tajaajila adda addaa kennan
                  babal'isuun madda hojii fi galii uumu.
                </p>
              </section>

              <section>
                <h2>Faayidaa Haroowwan Aadaa Keessatti Qaban</h2>
                <p>
                  Haroowwaan bakka kabaja aadaa, bashannanaafi turiizimiif
                  mijataa ta’aniidha. Handhuura gabbina aadaa ta'uun tajaajilu.
                </p>

                <ul>
                  <li>
                    <strong>Madda Miidhaginaa:</strong> Hoteelli naannoo
                    haroowwaniitti ijaaraman meeshaalee aadaa ibsaniin waan
                    faayamaniif aadaa naannoo sanaa ni calaqqisu.
                  </li>
                  <li>
                    <strong>Agarsiisa Aadaa:</strong> Bakka namoonni uffata
                    aadaa uffachuun aadaa isaanii itti agarsiifatanii fi itti
                    wal-baraniidha.
                  </li>
                  <li>
                    <strong>Sirna Kabaja Ayyaanaa:</strong> Haroowwan bakka
                    sirni amantaa fi aadaa gurguddoon itti raawwatamuudha.
                    <em>
                      Fkf: Ummanni Oromoo waggaa waggaan uffata aadaan
                      miidhaganii ayyaana Irreechaa Hora Finfinneefi Hora
                      Bishooftuutti ni kabaju.
                    </em>
                  </li>
                </ul>
                <img
                  src="/irrecha.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h2>
                  Wantoota Itti Fayyadama Haroowwan Afrikaa Bahaa Daangeessan
                </h2>
                <p>
                  Faayidaan haroowwan Afrikaa bahaa wantoota hedduun kan
                  daangeffamedha. Isaan keessaa gurguddoon:
                </p>
                <ul>
                  <li>
                    <strong>Qulqullina dhabuu qaama bishaanichaa:</strong>{" "}
                    Biyyee, kosii, wantoota xuraawaafi keemikaala warshaa
                    keessaa bahaniin yoo faalamudha.
                  </li>
                  <li>
                    <strong>Hurka (Evaporation):</strong> Bakka ho’aa ta’etti
                    humnaa ol ho’uun bishaan hurkee hir’achuu.
                  </li>
                  <li>
                    <strong>Gadi fageenya qaama bishaanichaa:</strong> Haroowwan
                    garii gadi fageenya guddaa waan qabaniif oksijinii gahaa hin
                    qaban.
                    <em>
                      Fkf: Harri Viiktooriyaa fageenya 35m gaditti oksijinii
                      waan hin qabneef lubbu-qabeeyyiin keessa jiraachuu hin
                      danda’ani.
                    </em>
                  </li>

                  <li>
                    <strong>Qabiyyee Soogiddaa:</strong> Haroowwaan tokko tokko
                    soogidda waan of keessaa qabaniif faayidaan isaanii
                    (dhugaatiifis ta'e qonnaaf) ni daangeffama.
                    <em>
                      Fkf: Hara Asallee (Affaar) fi Hara Abbee (Jibuutii).
                    </em>
                  </li>
                </ul>
              </section>
              <section>
                <h2>Gosoota Laggeen Afrikaa Bahaa</h2>
                <p>
                  Afrikaan bahaa laggeen gurguddoofi beekamoo kan faayidaalee
                  hedduuf oolan of keessaa qabdi. Laggeen kun Afrikaa bahaa qofa
                  keessatti kan hafan osoo hin taane biyya ollaa keessa darbuun
                  Galaanaafi Garbatti makamu.
                </p>

                <ul>
                  <li>
                    <strong>Maddafi Yaa'a:</strong> Laggeen maddaafi yaa’a
                    mataasaanii kan qabanidha. Laggeen naannoo lafa olka’aafi
                    haroowwan keessaa maddu.
                  </li>
                  <li>
                    <strong>Kallattii Yaa'aa:</strong> Teessuma lafaa isaan irra
                    yaa’an irratti hundaa’uun kallattiin yaa’aa laggeenii adda
                    adda akka ta’u taasiseera.
                  </li>
                </ul>
                <p>
                  Gosoota Laggeen Afrika bahaa gabatee armaan gadii keessatti
                  tarreeffamaniiru.{" "}
                </p>
                <img
                  src="/lagg.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h2>Walitti Makamaa fi Dheerinna Laggeenii</h2>
                <ul>
                  <li>
                    <strong>Laga Naayil:</strong> Laga Abbayyaafi laga Naayil
                    adiin Kaartuum keessatti erga walitti makamanii booda laga
                    Naayil jedhamu.
                    <p>
                      {" "}
                      <strong>Lagni Naayil</strong> fageenya dheeraa deemuun
                      laggeen addunyaa hunda ni caala.
                    </p>
                  </li>
                  <li>
                    <strong>Laga Gannaalee:</strong> Laga Daawaatti dabalamuun
                    maqaa Juubaa jedhamuun Garba Guddaa Hindii seena.
                  </li>
                </ul>
              </section>
              <section>
                <h2>Faayidaa Laggeen Afrikaa Bahaa</h2>
                <p>
                  Bishaan guddina diinagdee biyya tokkoo keessatti gahee olaanaa
                  qaba. Faayidaan bishaan guddina diinagdee Afrikaa bahaa
                  keessatti qabu kanneen armaan gadiiti.
                </p>
                <h3>Geejjibaaf</h3>
                <p>
                  Akkuma gabatee 3.2 armaan olitti ilaalle laggeen Afrikaa bahaa
                  gara Galaanaafi Garbaatti seenuun faayidaa geejjibaaf (buufata
                  dooniif) oolu. Dooniin gosa geejjibaa kamiyyuu caalaa
                  meeshaalee ulfaatoofi baay’ee al tokkoon gatii salphaan fe’ee
                  kan geejjibsiisu waan ta’eef biyyoonni Afrikaa bahaa
                  meeshaalee biyya alaatti gurguraaf erguufiis ta’ee alaa
                  bitanii galchuuf buufataalee dooniitti baldhinaan fayyadamu.
                </p>
                <img
                  src="/doni.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3> Qotiisa Jallisiif</h3>
                <p>
                  Sagantaa midhaan nyaataan of danda’uu keessatti oomisha ol
                  guddisuuf qotiisa jallisii babal’isuun murteessaadha. Afrikaa
                  Bahaa keessatti faayidaan isaa akka armaan gadiitti ibsama:
                </p>
                <ul>
                  <li>
                    <strong>Naannoo Gaaziraa (Sudaan):</strong> Naannoo gidduu
                    laggeen Naayil Adiifi Abbayyaatti argamudha. Biyyeen
                    gabbataan laggeen Itoophiyaatiin haramee achitti kuufamuun
                    midhaan gosa hedduu oomishuuf gargaara.
                  </li>

                  <li>
                    <strong>Laga Hawaas:</strong> Itoophiyaa keessatti yaa'a
                    isaa hunda keessatti tajaajila jallisii kenna:
                    <ul>
                      <li>
                        <em>Yaa'a olii:</em> Shonkoora (aalaa) warshaa sukkaraa
                        Wanjiif.
                      </li>
                      <li>
                        <em>Yaa'a giddu-galeessaa:</em> Kuduraa, muduraa fi
                        aalaa warshaa sukkaraa Matahaaraaf.
                      </li>
                      <li>
                        <em>Yaa'a dhumaa:</em> Affaar keessatti oomisha jirbiif.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Laggeen biroo:</strong> Lagni Finca’aa aalaa warshaa
                    shukkaraa Fincaa’aaf, akkasumas piroojektoonni jallisii
                    Dhidheessaa irratti gaggeeffamaa jiru.
                  </li>
                </ul>
              </section>

              <section>
                <h3> Madda Humna Elektirikiif</h3>
                <p>
                  Laggeen Afrikaa bahaa, keessattuu kanneen gaarreen irraa ka’an
                  humna guddaan gadi yaa’an humna elektirikii maddisiisuuf haala
                  mijaa’aa uumu.
                </p>

                <h3>Hidhoota Gurguddoo Itoophiyaa Keessatti Ijaaraman:</h3>
                <ol>
                  <li>
                    <strong>Laga Abbayyaa:</strong> Hidha Haaromsaa (GERD),
                    Xiis-Abbaay fi Xaanaa Balas.
                  </li>
                  <li>
                    <strong>Laga Gibee:</strong> Hidha Gibee 1ffaa, 2ffaa fi
                    3ffaa.
                  </li>
                  <li>
                    <strong>Laga Hawaas:</strong> Hidha Qooqaa.
                  </li>
                  <li>
                    <strong>Laga Waabii Shaballee:</strong> Hidha Malkaa
                    Waakkannaa.
                  </li>
                  <li>
                    <strong>Laga Takazee:</strong> Hidha Takazee.
                  </li>
                  <li>
                    <strong>Laggeen biroo:</strong> Hidha Fincaa’aa, Amartii fi
                    Nashee.
                  </li>
                </ol>

                <p>
                  Hidhoota kanneen babal’isuun humna elektirikii biyya keessatti
                  barbaachisu guuttachuufi gabaa biyyoota ollaatiif dhiyeessuuf
                  ni fayyada.
                </p>
              </section>
              <section>
                <h2>Deebii Gocha 3.2</h2>

                <h3>
                  1. Faayidaan biyyoonni Afrikaa bahaa qaama bishaana’oo irraa
                  argatan maal fa’i?
                </h3>
                <p>
                  Biyyoonni Afrikaa Bahaa qaamman bishaana'oo (Laggeen,
                  Haroowwanii fi Galaana) irraa faayidaalee baay'ee argatu.
                  Isaan keessaa gurguddoon:
                </p>
                <ul>
                  <li>
                    <strong>Madda Nyaataa:</strong> Qurxummii gosa adda addaa
                    haroowwanii fi galaana keessaa qabuun nyaataaf oolchu.
                  </li>
                  <li>
                    <strong>Geejjiba:</strong> Meeshaalee gurguddoo fi ulfaatoo
                    ta'an dooniidhaan gatii salphaan fe'anii daldala alaa fi
                    keessaa gaggeessuuf.
                  </li>
                  <li>
                    <strong>Albuuda:</strong> Haroowwan tokko tokko keessaa
                    soogidda (salt) fi albuudota biroo argatu. Fkf: Hara
                    Magaadii fi Hara Asal.
                  </li>
                  <li>
                    <strong>Turiizimii:</strong> Miidhagina uumamaa bishaaniitti
                    fayyadamanii turiistota hawwachuun galii argatu.
                  </li>
                </ul>

                <h3>
                  2. Bishaan guddina diinagdeefi hawaasummaa keessatti faayidaa
                  akkamii qaba?
                </h3>
                <p>
                  Bishaan utubaa guddina biyya tokkooti. Faayidaan isaa bakka
                  gurguddoo lamatti qoodama:
                </p>

                <h4>A. Faayidaa Diinagdee (Economic Benefits):</h4>
                <ul>
                  <li>
                    <strong>Madda Humna Elektirikii:</strong> Hidhoota laggeen
                    irratti ijaaruun humna elektirikii industirii fi manneenii
                    maddisiisuu.
                  </li>
                  <li>
                    <strong>Qotiisa Jallisii:</strong> Waqtii gannaa qofa osoo
                    hin taane, waggaa guutuu bishaaniin midhaan, kuduraa fi
                    muduraa oomishuun nyaataan of danda’uu.
                  </li>
                  <li>
                    <strong>Madda Hojii:</strong> Horsiisa qurxummii, turiizimii
                    fi hoteelota naannoo bishaaniitti ijaaraman keessatti
                    ummataaf carraa hojii uuma.
                  </li>
                </ul>

                <h4>B. Faayidaa Hawaasummaa (Social Benefits):</h4>
                <ul>
                  <li>
                    <strong>Tajaajila Dhugaatii:</strong> Qulqullina bishaan
                    dhugaatii eeguun fayyummaa hawaasaa mirkaneessuu.
                  </li>
                  <li>
                    <strong>Kabaja Aadaa:</strong> Sirna aadaa fi amantaa adda
                    addaa irratti itti fayyadamuu. Fkf: Ayyaana Irreechaa.
                  </li>
                  <li>
                    <strong>Bashannana:</strong> Namoonni sammuu isaanii
                    boqochiisuuf bakka bishaan jiru deemuun bohaaru.
                  </li>
                </ul>
              </section>
              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/Gilgaala_3_2" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_3_3" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 3.5: BINEENSOTA BOSONAA AFRIKAA BAHAA --- */}
        <Route
          path="3.5"
          element={
            <div className="lesson-card">
              <h2>3.5. Qabeenya Albuudaa Afrikaa Bahaa</h2>
              <section>
                <h3>Gosoota Qabeenya Albuudaa Biyyoota Afrikaa Bahaa</h3>
                <p>
                  Naannoon Afrikaa bahaa akka addunyaatti gosoota albuudaan
                  badhaatuudha. Albuudota heddumminaan argaman keessaa
                  albuudonni beekamoon biyyoota Afrikaa bahaa irra caalaa
                  keessatti baay’inaan argaman kanneen armaan gadiiti. Isaanis:
                </p>

                <ul>
                  <li>
                    <strong>Warqii (Gold)</strong>
                  </li>
                  <li>
                    <strong>Gaasii Uumamaa (Natural Gas)</strong>
                  </li>
                  <li>
                    <strong>Dhagaa Booralee (Limestone)</strong>
                  </li>
                  <li>
                    <strong>Dhagaa Cirrachaa (Sandstone)</strong>
                  </li>
                  <li>
                    <strong>Jipsamii (Gypsum)</strong>
                  </li>
                  <li>
                    <strong>Biyyee Suphee (Clay)</strong>
                  </li>
                </ul>
                <img
                  src="/albuuda.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h2>Qabeenya Albuudaa Karaa Sirriin Itti Fayyadamuu Dhiisuu</h2>
                <p>
                  Qabeenyi albuudaa guddina dinagdeefi aadaa keessatti faayidaa
                  qabeessa waan ta’eef qusannaan itti fayyadamuun
                  barbaachisaadha. Haata’uu malee sababa rakkoolee armaan gadiin
                  qabeenyi albuudaa qisaasa’aa jira:
                </p>

                <ul>
                  <li>
                    <strong>Dandeettii fi Teknooloojii:</strong> Namoonni
                    albuuda baasan dandeettii gahaa dhabuu fi meeshaaleen ittiin
                    albuuda baasan ammayyaawaa ta’uu dhabuu.
                  </li>
                  <li>
                    <strong>Hirmaannaa Hawaasaa:</strong> Mootummaanis ta’e,
                    dhaabbanni miti mootummaa albuuda baasuurratti bobba’an
                    hawaasa naannoo sanaa hirmaachisuufi beenyaa kaffaluu
                    dhabuu. Kunis ummanni naannoo sanaa qabeenyichaaf eegumsa
                    akka hin taasifne godha.
                  </li>
                  <li>
                    <strong>Xiyyeeffannoo Misoomaa:</strong> Bu’uuraaleen
                    misoomaa kanneen akka karaa fi ijaarsa dhaabbataa yeroo
                    taasifnu qabeenya albuudaaf xiyyeeffannoo gochuu dhiisuu.
                  </li>
                  <li>
                    <strong>Haphachuu Maddaa:</strong> Albuuda irra deddeebiin
                    baasuun maddi albuudaa akka haphatuufi dhumu taasisuu.
                  </li>
                  <li>
                    <strong>Balaawwan fi Miidhaa:</strong> Bakka albuunni
                    bahutti miidhaa adda addaaf saaxilamuu.
                    <em>
                      Fakkeenyaaf: Bakka albuudni qotamu jiguun hojjetoota
                      miidhuu.
                    </em>
                  </li>
                </ul>
              </section>
              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/boqonnaa3/3.4" className="g-btn-secondary">
                  {" "}
                  ← Duubatti{" "}
                </Link>
                <Link to="/Gilgaala_3_5" className="g-btn-primary">
                  {" "}
                  Itti Aanu →{" "}
                </Link>
              </div>
            </div>
          }
        />
        {/* --- 3.6: MADDEEN HUMNAA AFRIKAA BAHAA (Gulaallii 1.4) --- */}
        <Route
          path="3.6"
          element={
            <div className="lesson-card quiz-container">
              <h2>3.6. Gosoota Bineensota Bosonaa Afrikaa Bahaa</h2>
              <section>
                <p>
                  Gosniifi baay’inni bineensota bosonaa naannoo Afrikaa bahaa
                  haala teessuma lafaa, qilleensa baramaafi facaatii biqiloota
                  uumamaa irratti hundaa’a. Bineensonni kunneen akkaataa
                  jireenya isaaniitti bakka gurguddootti qoodamu:
                </p>

                <h3> Bineensota Naannoo Bosonaa (Forest Animals)</h3>
                <p>
                  Bineensonni kun haala salphaan mukarra gara mukaatti utaalan,
                  keessa deemuu danda’an, lafarra kan loo’aniifi qaama bishaanii
                  keessa kan jiraataniidha.
                </p>

                <ul>
                  <li>
                    <strong>Mukarra kanneen jiraatan:</strong> Jaldeessa,
                    qamalee, weennii fi kkf.
                  </li>
                  <li>
                    <strong>Bishaan keessa:</strong> Qurxummii, naacha, roobii.
                  </li>
                  <li>
                    <strong>Lafarra kan loo'an:</strong> Bofa, jawwee fi kkf.
                  </li>
                </ul>

                <h3> Bineensota Naannoo Lafa Margaa (Savannah Animals)</h3>
                <p>
                  Bineensonni bosonaa qaamaan baay’ee gurguddoo ykn hoosiftoonni
                  marga dheedan naannoo lafa margaa bal'aa keessa jiraatu.
                </p>

                <h4>Naannoo Bineensonni Kun Baay'inaan Itti Argaman:</h4>
                <ul>
                  <li>
                    <strong>Taanzaaniyaa:</strong> Lafti diriiraan Serengeetii.
                  </li>
                  <li>
                    <strong>Yugaandaa:</strong> Naannoo kibba Yugaandaa.
                  </li>
                  <li>
                    <strong>Itoophiyaa:</strong> Lafti jiddu-galeessa
                    Itoophiyaa.
                  </li>
                  <li>
                    <strong>Sudaan:</strong> Lafti biyyee suphee uwwifame.
                  </li>
                </ul>

                <h4>Fakkeenya Bineensotaa:</h4>
                <p>
                  Naannoo lafa margaa kanatti bineensota akka{" "}
                  <strong>
                    arbaa, gafarsaa, hardiidoo, waraabessaafi sattawwaa
                  </strong>{" "}
                  fa’atu jiraata.
                </p>
              </section>
              <section>
                <h2>
                  Sababoota Gurguddoo Faca’insaafi Garaagarummaa Bineensota
                  Bosonaa
                </h2>
                <p>
                  Wantoonni faca’iinsafi garaagarummaa bineensota bosonaa
                  irratti murteessoo ta’an bakka gurguddaa lamatti qoodamu.
                  Isaanis: <strong>Haallan Uumamaa</strong> fi{" "}
                  <strong>Sochii Namaati</strong>.
                </p>

                <h3>1. Haallan Uumamaa</h3>
                <p>
                  Haallan uumamaa faca’insa bineensotaa irratti dhiibbaa guddaa
                  uuman qilleensa baramaa, garaagarummaa olka’iinsa lafaafi
                  facaatii biqilootaati.
                </p>
                <ul>
                  <li>
                    <strong>Jijjiirama Qilleensaa:</strong> Jijjiirama qilleensa
                    baramaa yeroo yeroon mul’atuun jireenya bineensotaa irratti
                    rakkoon ni uumama.
                  </li>
                  <li>
                    <strong>Godansa (Migration):</strong> Waqtii caamaa roobni
                    dhabamee margi yoo gogu, bineensonni kallattii jiidhinsi
                    argamutti socho’u.
                    <em>
                      Fakkeenya: Paarkii Maasaayi Maraa keessatti bineensonni
                      nyaataafi bishaan barbaacha bakka tokkoo gara biraatti
                      godanu.
                    </em>
                  </li>
                </ul>

                <h3>2. Gocha Namaa</h3>
                <p>
                  Sochiin namaa jireenya bineensota bosonaa irratti dhiibbaa
                  hamaa geessisaa jira.
                </p>

                <ul>
                  <li>
                    <strong>Manca'iinsa Bosonaa:</strong> Qabeenya bosonaa
                    mancaasuun gara lafa qotiisaatti yookiin lafa dheedichaatti
                    jijjiiruu.
                  </li>
                  <li>
                    <strong>Iddoo Jireenyaa Dhabuu:</strong> Bineensonni bakka
                    jireenyaafi nyaata dhabanii akka dhuman, baqatanii akka
                    badan yookiin sanyiin isaanii akka dhumatu taasisa.
                  </li>
                </ul>

                <blockquote>
                  <strong>Gabaabsun:</strong> Sababoonni gurguddoon faca’insaafi
                  garaagarummaa bineensota Afrikaa bahaa murteessan{" "}
                  <strong>
                    Teessuma lafaa, qilleensa baramaafi biqilootadha
                  </strong>
                  .
                </blockquote>
              </section>
              <Footer />
              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/Gilgaala_3_4" className="g-btn-secondary">
                  {" "}
                  ← Duubatti{" "}
                </Link>
                <Link to="/Gilgaala_3_5" className="g-btn-primary">
                  {" "}
                  Itti Aanu →{" "}
                </Link>
              </div>
            </div>
          }
        />
        <Route
          path="3.7"
          element={
            <div className="lesson-card quiz-container">
              <section>
                <h2>3.7. Uwwisa Gurguddoo Biqiloota Afrikaa Bahaa</h2>
                <p>
                  Haalli teessuma lafaafi qilleensa baramaa yeroo ilaalamu,
                  gosti biqilootaa biyyoota Afrikaa bahaa keessatti argaman
                  bakka 3tti qoodamu. Isaanis:
                  <strong> Bosona, Lafa Margaafi Lafa Miciree</strong> fa’i.
                </p>

                <h3>1. Bosona</h3>
                <p>
                  Akkaata faca’insa qilleensa baramaa biyyoota Afrikaa bahaatti
                  naannoo qilleensa baramaa jiidhaa mudhii lafaatti argama.
                  Bosonni naannoo kanaa akka bosona mudhii lafaa yabbuufi
                  walxaxaa ta’uu baatus, lafa pilaatoo rooba fooyya’aa qabu
                  irratti biqila.
                </p>

                <ul>
                  <li>
                    <strong>Iddoowwan:</strong> Naannoo hara Viktooriyaa, lafa
                    olka’aa jiddu-galeessa Itoophiyaafi lafa pilaatoo Sudaan
                    kibbaa.
                  </li>
                  <li>
                    <strong>Amala:</strong> Bosona rukkina hin qabneefi baala
                    harcaafatoo ta’an qabu.
                  </li>
                </ul>

                <h3>2. Lafa Margaa</h3>
                <p>
                  Naannoo qilleensa baramaa jiidhaa ho’aatti argama. Mudhii
                  lafaarraa fagaachaa deemameen hangi roobaa waan xiqqaatuuf
                  biqiltoonni naannoo kanatti argaman mukkeen gurguddoo marga
                  dhedheeraatin walmakanidha.
                </p>

                <ul>
                  <li>
                    <strong>Lafa Marga Dhugaa:</strong> Marga muka baay’ee of
                    keessaa hin qabneedha.
                  </li>
                  <li>
                    <strong>Qarqara Lagaa:</strong> Naannoo lafti bishaan qabu
                    hordofuun (qarqara lagaa) mukkeen gurguddoon ni argamu.
                  </li>
                </ul>

                <h3>3. Lafa Miciree</h3>
                <p>
                  Lafa miciree qoraatta’oo ta’aniin uwwiffamee argamuudha. Hammi
                  roobaa waggaa baay’ee gadi aanaa (100mm hin caalle) yoo ta’u,
                  hammi ho’aa olaanaadha.
                </p>
                <ul>
                  <li>
                    <strong>Fakkeenya:</strong> Jiddu-galeessi hamma ho’aa ji’a
                    Adoolessaa naannoo kanatti <strong>35°C</strong> ol ta’a.
                  </li>
                  <li>
                    <strong>Iddoowwan:</strong> Kaaba Sudaan, qarqara Galaana
                    Diimaafi Galoo Galaana Eden.
                  </li>
                </ul>

                <hr />

                <h3>Baay'ina Sanyii Biqilootaa Biyyootaan (EAC Data)</h3>
                <table className="content-table">
                  <thead>
                    <tr>
                      <th>Biyya</th>
                      <th>Baay'ina Sanyii Biqilootaa</th>
                      <th>Uwwisa Bosonaa / Hubannoo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Taanzaaniyaa</strong>
                      </td>
                      <td>11,000</td>
                      <td>Baay'ina sanyiitiin hunda caalti.</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Itoophiyaa</strong>
                      </td>
                      <td>6,500 - 6,700</td>
                      <td>Sanyii biqilootaa hedduu qabdi.</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Ruwaandaa</strong>
                      </td>
                      <td>5,793</td>
                      <td>Sanyii biqilootaa gurguddoo qabdi.</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Ugaandaa</strong>
                      </td>
                      <td>5,000</td>
                      <td>Naannoo Hara Viktooriyaatti dhihaatti.</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Burundii</strong>
                      </td>
                      <td>2,500</td>
                      <td>6.7% (Hektaara 172,000) bosonaan uwwifameera.</td>
                    </tr>
                  </tbody>
                </table>
              </section>
              <section>
                <h2>Hamma Manca’insa Bosonaa Afrikaa Bahaa</h2>
                <p>
                  Naannoo Afrikaa bahaa keessatti baay’inni ummataa saffisa
                  guddaan yeroo dabalaa adeemu, fedhiiwwan isaa guuttachuuf
                  qabeenya uumamaa saffisa guddaan mancaasa. Fakkeenyaaf:
                  nyaata, mana jireenyaafi uffata argachuuf dhiibbaa uuma.
                </p>

                <h3>Sababoota Manca'iinsa Bosonaa Saffisiisan:</h3>
                <ul>
                  <li>
                    <strong>Fedhii Mana Jireenyaa:</strong> Manni ijaaruuf lafti
                    mana itti ijaaraniifi mukti ittiin ijaaran dabalataan
                    barbaachisuu isaa.
                  </li>
                  <li>
                    <strong>Fedhii Nyaataa:</strong> Midhaan dabalataa oomishuuf
                    lafti dabalataan qotamee oomisha argamsiisuu waan qabuuf
                    bosoonni ni qotamu.
                  </li>
                  <li>
                    <strong>Qotiisa fi Horsiisa Aadaa:</strong> Qotiisni mala
                    aadaatiin gaggeeffamu lafa qotamaa jiru irratti oomisha
                    dabaluuf osoo hin taane, lafa haaraa (bosona) argachuu
                    irratti xiyyeeffata.
                  </li>
                </ul>

                <h3>Dhiibbaa Dinagdee fi Hawaasummaa:</h3>
                <p>
                  Saffisni mancaatii bosonaa kun irra caalaatti kan mul’atan
                  biyyoota guddina dinagdeetiin sadarkaa gadaanaa irratti
                  argaman keessatti. Naannoon Afrikaa bahaa biyyoota kanaan
                  ramadama.
                </p>

                <blockquote>
                  <strong>Hubachiisa:</strong> Adeemsi oomisha dabaluuf lafa
                  haaraa qotuu kun, bosona dur naannoo Afrikaa bahaa uwwisee
                  ture akka manca’u taasiseera. Kunis jireenya bineensotaafi
                  qindoomina uumamaa irratti miidhaa guddaa geessisa.
                </blockquote>
              </section>
              <Footer />
              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/Gilgaala_3_5" className="g-btn-secondary">
                  {" "}
                  ← Duubatti{" "}
                </Link>
                <Link to="/Gilgaala_3_6" className="g-btn-primary">
                  {" "}
                  Itti Aanu →{" "}
                </Link>
              </div>
            </div>
          }
        />
        {/* --- GILGAALA XUMURAA BOQONNAA 3 --- */}
        <Route
          path="3.8"
          element={
            <div className="lesson-card quiz-container">
              <section>
                <h2>
                  3.8. Sirnaan Itti Fayyadamuufi Eegumsa Qabeenya Uumamaa
                  Afrikaa Bahaa
                </h2>

                <h3>
                  A. Sirnaan Itti Faayyadamuu Qabeenya Uumamaa Afrikaa Bahaa
                </h3>
                <p>
                  Sirnaan itti fayyadamuu qabeenya uumamaa Afrikaa bahaa irratti
                  dhaabbanni{" "}
                  <strong>
                    ‘United States Agency for International Development’ (USAID)
                  </strong>{" "}
                  biyya Keeniyaa keessatti hojjetuufi dhaabbanni{" "}
                  <strong>‘East African Community’ (EAC)</strong> waliigaltee
                  kaa’aniiru. Isaanis:
                </p>

                <ul>
                  <li>
                    Murtoo eegumsa qabeenyaa, beekumsa, dandeettiifi ragaarratti
                    hundaa’e kennuu.
                  </li>
                  <li>Ijaarsa dandeettii waa’ee qabeenya uumamaa kennuu.</li>
                  <li>Adamoo seeraan alaafi daldala bineensotaa dhorkuu.</li>
                  <li>
                    Imaammataafi tarsiimoo waa’ee qabeenya uumamaaf ba’e irratti
                    walii galteen hojjechuu.
                  </li>
                  <li>
                    Faayidaa bineensonni bosonaa karaa daawwannaan diinagdee
                    irratti qaban barsiisuu.
                  </li>
                </ul>

                <h4>To’annaa Albuudaa Ilaalchisee (2012)</h4>
                <p>
                  Eegumsaafi to’annaan qabeenya uumamaa itti fufiinsa akka
                  qabaatuuf to’annaa albuudaa ilaalchisee, bara 2012tti
                  qabxiiwwan kanneen baasan:
                </p>
                <ul>
                  <li>
                    Itti fayyadamni isaanii bu’aa qabeessaafi itti fufiinsa akka
                    qabaatu.
                  </li>
                  <li>
                    Albuuda baasuurratti imaammata wal fakkaataa qabaachuufi
                    too’achuu.
                  </li>
                  <li>
                    Albuudichi guddina hawaasa Afrikaa bahaaf akka ooluufi hojii
                    dhabdummaa naannoo sanaa akka hir’isu gochuu.
                  </li>
                  <li>
                    Bu’aan irraa argamu guddaa akka ta’u gochuufi waliin itti
                    fayyadamuu.
                  </li>
                  <li>
                    Sadarkaa qulqullina albuudotaa dabaluun gatii guddaa akka
                    baasu taasisuu.
                  </li>
                </ul>
              </section>
              <section>
                <h2>B. Eegumsa Qabeenya Uumamaa Afrikaa Bahaa</h2>
                <p>
                  Qabeenya uumamaa kan jedhaman kan uumamaan argaman kan akka
                  biqilootaa, bineensotaa, biyyee, bishaan, albuudaa fi ifa
                  aduuti.
                </p>

                <table className="content-table">
                  <thead>
                    <tr>
                      <th>Yaada (Concept)</th>
                      <th>Hiika Isaa</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Kunuunsa (Conservation)</strong>
                      </td>
                      <td>
                        Qabeenya uumamaa sirnaan itti fayyadamuu qusannaadhaan
                        har’aas fayyadamnee dhaloota boruuf qusachuu jechuudha.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Eegumsa (Preservation)</strong>
                      </td>
                      <td>
                        Qabeenya uumamaafi nam-tolchee jiran osoo itti hin
                        fayyadamiiniifi hin miidhiin kunuunsuun dhaloota dhufuuf
                        tursiisuudha.
                      </td>
                    </tr>
                  </tbody>
                </table>

                <h3>Kunuunsuu Dhabuu fi Miidhaa Isaa</h3>
                <ul>
                  <li>
                    <strong>Bosona Ciruufi Gubuu:</strong> Qonnaaf, qubannaaf,
                    ijaarsaaf, qoraaniifi cileef bosona mancaasuu.
                  </li>
                  <li>
                    <strong>Humnaa ol Dheechisuu:</strong> Horii dandeettii
                    lafaa ol itti bobbaasuun biyyeen lolaafi bubbeen akka haramu
                    taasisa.
                  </li>
                </ul>

                <h3>Tarkaanfiiwwan Kunuunsa Qabeenya Uumamaa</h3>
                <ul>
                  <li>Biqiloota haaraa dhaabuu fi kan manca'e bakka buusuu.</li>
                  <li>
                    Madda anniisaa haaroomfamuu danda’an (humna aduu,
                    qilleensaa) fayyadamuu.
                  </li>
                  <li>
                    Bishaan akka hin faalamne eeguu fi bishaan roobaa kuusuun
                    itti fayyadamuu.
                  </li>
                  <li>
                    Adamoo seeraan alaafi albuuda seeraan ala baasuu dhorkuu.
                  </li>
                  <li>
                    Baay’ina ummataa to’achuu fi imaammata qabeenya uumamaa
                    baasuu.
                  </li>
                </ul>

                <hr />

                <h3>Beekumsa Xabboo fi Gahee Aadaa</h3>
                <p>
                  Aadaa ummata Afrikaa bahaa keessatti qabeenyi uumamaa iddoo
                  guddaa qaba. Aadaan namoonni naannoo isaanii akka hin
                  mancaasne gumaacha guddaa qaba:
                </p>
                <ul>
                  <li>
                    <strong>Odaa (Ummata Oromo):</strong> Odaa jala ta’anii
                    gumaa araarsu, murtii kennu. Odaa muruun akka dhowwaatti
                    ilaalama.
                  </li>
                  <li>
                    <strong>Bineensota:</strong> Bineensota akka leencaa,
                    qeerransaafi gafarsaa akka mootii bineensotaatti kabajuu.
                  </li>
                  <li>
                    <strong>Turiizimii:</strong> Miidhagina bineensotaafi
                    biqilootaa daawwachuuf turiistoonni dhufuun galii olaanaa
                    argamsiisu (Fkf: Keeniyaafi Taanzaaniyaa).
                  </li>
                </ul>

                <blockquote>
                  <strong>Gudunfaa:</strong> Galii turiizimii irraa argamuun
                  paarkonni bineensotaa ijaaraman eegumsa qabeenya uumamaaf
                  gumaacha waan qabaniif, hundi keenya waliin ta'uun eeguu
                  qabna.
                </blockquote>
              </section>
              <div className="nav-buttons">
                <Link to="/Gilgaala_3_6" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_3_7" className="g-btn-primary">
                  Gilgaala_3_7 →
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

export default Boqonnaa3;
