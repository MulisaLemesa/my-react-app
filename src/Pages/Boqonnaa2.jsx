import React from "react";
import { Routes, Route, Link } from "react-router-dom";
//import SirnamarsaaDhiigaaNamaa from "../assets/SirnamarsaaDhiigaaNamaa.png";
import ujummoolee_dhiigaa from "../assets/ujummoolee_dhiigaa.png";
import "./Boqonnaa.css";

const Footer = () => (
  <footer className="lesson-footer">
    <p>
      © {new Date().getFullYear()} <strong>WALABU EDUCATION</strong>
    </p>
  </footer>
);

const Boqonnaa2 = () => {
  return (
    <div className="chapter-page">
      <Routes>
        {/* --- 2.1 PAGE: SIRNA MARSAA DHIIGAA --- */}
        <Route
          index
          element={
            <div className="lesson-card">
              <h1 className="g-title">BOQONNAA 2</h1>
              <p>
                <h2 className="g-title"> MAALUMMAA SAAYINSII</h2>
                <h3>2. MAALUMMAA SAAYINSII</h3>
                <p>
                  <strong>Saayinsiin: -</strong>Dhugaa qofaa osoo hin taane
                  dhugaa jiru irratti hundaa’uun toftaalee barachuu, dandeettii
                  maloota saayinsaawaa fayyadamanii ilaalcha saayinsaawaa
                  horachuufi kkf dha.
                </p>
                <hr />
                <h2 className="g-subtitle">Amaloota addaa Saayinsii:</h2>
                <ul>
                  <li>Saayinsiin dhugaatti kan amanamudha.</li>
                  <li>Saayinsiin taatewwan mul’ataniif sababa kenna.</li>
                  <li>
                    Saayinsiin shakki yaadota gara dhugaattii nama geessan
                    fudhatama akka argatan ykn dhugummaa akka hin qabne beekuuf
                    ni gargaara.
                  </li>
                </ul>
                <hr />
                <div>
                  {/* 2.1. Sirna Marsaa Dhiigaa Section */}
                  <h2>2.1. Sirna Marsaa Dhiigaa</h2>

                  <p>
                    <strong>Sirna marsaa dhiigaa:</strong> Sirna qaamolee
                    keessaa tokko ta’ee kan dhiigni akka marsu taasisuufi
                    wantoota akka dhangaaleefi Oksijinii kutaa qaamolee keenya
                    hundaaf raabsudha. Akkasumas, wantoota xuraawaafi
                    Kaarboondaayooksaayidii seelotarraa sassaabuun qaama
                    xuraawaa dhabamsiisutti dabarsudha.
                  </p>

                  <h3>Sirni marsaa dhiigaa dalagaalee kanneen akka:</h3>
                  <ul>
                    <li>Ho’a qaama keessa tamsaasuu</li>
                    <li>
                      Qoricha ,Farra qaama alagaa fi Hormonoota naannoo qaamaa
                      hundatti raabsuu
                    </li>
                  </ul>

                  <h3>Gosa Marsaa Dhiigaa</h3>
                  <p>Marsaan dhiigaa gosa lamatu jiru:</p>
                  <ol type="i">
                    <li>
                      <strong>Marsaa dhiigaa dachaa:</strong> Dhiigni marsaa
                      tokko keessatti si’a lama onnee keessa darba.
                    </li>
                    <li>
                      <strong>Marsaa dhiigaa qeenxee:</strong> Dhiigni marsaa
                      tokko keessatti al tokko qofa onnee keessa darba.
                    </li>
                  </ol>

                  <hr />

                  {/* Tartiiba Marsaa Dhiigaa Section */}
                  <h3>Tartiiba Marsaa Dhiigaa</h3>
                  <p>
                    Dhiiga qaamarraa onnee seenaa jiru irraa yoo kaane marsaa
                    dhiigaa tartiiba armaan gadiin agarsiisuu ni dandeenya:
                  </p>

                  <p>
                    <strong>
                      OM &rarr; VM &rarr; AP &rarr; Somba &rarr; VP &rarr; OB
                      &rarr; VB &rarr; Aawortaa &rarr; Qaama
                    </strong>
                  </p>

                  <p>
                    <i>
                      <strong>
                        (OM: Onnee Mirgaa Ol, VM: Onnee Mirgaa Jala, AP: Arterii
                        Sombaa, VP: Veenii Sombaa, OB: Onnee Bittaa Ol, VB:
                        Onnee Bittaa Jala)
                      </strong>
                    </i>
                  </p>
                </div>
                Sirni marsaa dhiigaa dhiiga, onnee fi hidda dhiigaa of keessatti
                qabata. Inni guddaan dhiiga qaama hundaatti raabsuu fi oksijinii
                geessuudha.
              </p>
              [Image of the human circulatory system showing heart and blood
              vessels]
              <div className="info-box">
                <strong>Qaama Gurguddoo:</strong>
                <ul>
                  <li>Onnee (Heart): Dhiiga pampii godha.</li>
                  <li>Hidda Dhiigaa (Blood Vessels): Dhiiga dabarsu.</li>
                </ul>
              </div>
              <div
                style={{
                  fontFamily: "sans-serif",
                  padding: "20px",
                  maxWidth: "850px",
                  margin: "auto",
                }}
              >
                {/* 2.1. Sirna Marsaa Dhiigaa Section */}
                <section>
                  <p>
                    <strong>Sirna marsaa dhiigaa:</strong> Sirna qaamolee
                    keessaa tokko ta’ee kan dhiigni akka marsu taasisuufi
                    wantoota akka dhangaaleefi Oksijinii kutaa qaamolee keenya
                    hundaaf raabsudha. Akkasumas, wantoota xuraawaafi
                    Kaarboondaayooksaayidii seelotarraa sassaabuun qaama
                    xuraawaa dhabamsiisutti dabarsudha.
                  </p>

                  <h3>Dalagaalee Sirna Marsaa Dhiigaa:</h3>
                  <ul>
                    <li>Ho’a qaama keessa tamsaasuu</li>
                    <li>Qorich raabsuu</li>
                    <li>Farra qaama alagaa ittisuu</li>
                    <li>Hormonoota naannoo qaamaa hundatti raabsuu</li>
                  </ul>

                  {/* Fakkii 2.1: Reference Image */}
                  <div style={{ textAlign: "center", margin: "30px 0" }}>
                    <img
                      src="/Sirna marsaa dhiiga namaa.png"
                      alt="Fakkii 2.1: Sirna marsaa dhiiga namaa"
                      style={{
                        width: "100%",
                        maxWidth: "600px",
                        border: "1px solid #ddd",
                      }}
                    />
                    <h3>Dhiiga</h3>
                    <p>
                      Dhiigni dhangala’aa lubbuu qabeeyyii dhiiga ho’aa qaban
                      keessatti barbaachisaa ta’ee fi tajaajila adda addaa
                      raawwatudha. Innis ujummoo dhiigaa keessa dhangala’uun
                      bifa diimaa qaba.
                    </p>
                  </div>
                  <div className="blood-info-container">
                    {/* Section: Benefits of Blood */}
                    <h2 className="blood-title">Faayidaa Dhiigaa</h2>
                    <ul className="blood-list">
                      <li>
                        Oksijiniifi dhangaalenn garaagaraa gara qaama keenya
                        keessatti akka faca’u godha.
                      </li>
                      <li>
                        Wantoota xuraawaafi kaarbondayooksayidii qaama
                        keenyarraa gara qaama alatti baasutti dabarsa.
                      </li>
                      <li>
                        Qaamni keenya meeshaa qara qabaniin yoo murame, dhiigni
                        dafee itituun akka dhaabbatu godha.
                      </li>
                      <li>
                        Ho’a bakka tokkoo gara biraatti dabarsuun teempireechara
                        qaama keenyaa to’ata.
                      </li>
                      <li>Qaama keenya irraa dhukkuba adda addaa ittisa.</li>
                    </ul>
                  </div>
                  <h3> Gosoota Dhiigaa</h3>
                  <div style={{ textAlign: "center", margin: "30px 0" }}>
                    <img
                      src="/dhiiga.png"
                      alt="Fakkii 2.1: gosoota dhiiga"
                      style={{
                        width: "120%",
                        maxWidth: "800px",
                        border: "1px solid #ddd",
                      }}
                    />
                  </div>
                  <div className="blood-container">
                    {/* Human Blood Groups Section */}
                    <div className="blood-project-container">
                      {/* Section: Blood Groups */}
                      <section className="blood-groups-section">
                        <h2>Gartuulee Dhiiga Namaa</h2>
                        <p>
                          Seelonni dhiiga diimaa dirra isaaniirratti pirootinii
                          addaa qaama alagaa (antigens) jedhamu qaban
                          gargaaramuun walii isaaniifi seelii alagaa adda
                          baafatu.
                        </p>
                        <p>
                          Haalli kun namoonni garee dhiigaa garaagaraa akka
                          qabaatan taasisee jira.
                        </p>

                        <div className="component-grid">
                          <div className="component-card">
                            <h3>Qaama Alagaa (Antigens)</h3>
                            <ul>
                              <li>
                                Gosa lamatu jiru: <strong>A</strong> fi{" "}
                                <strong>B</strong>.
                              </li>
                              <li>Seelii dhiiga diimaa keessatti argamu.</li>
                            </ul>
                          </div>
                          <div className="component-card">
                            <h3>Farra Qaama Alagaa (Antibody)</h3>
                            <ul>
                              <li>
                                Gosa lamatu jiru: <strong>'a'</strong> fi{" "}
                                <strong>'b'</strong>.
                              </li>
                              <li>Pilaazimaa dhiigaa keessatti oomishamu.</li>
                            </ul>
                          </div>
                        </div>

                        <div className="blood-types-box">
                          <p>
                            Garee dhiigaa afurtu jiru:{" "}
                            <strong>A, B, AB, fi O</strong>.
                          </p>
                        </div>
                      </section>

                      {/* Section: Project Work */}
                      <section className="project-section">
                        <h2>Hojii Piroojeektii 2.1</h2>
                        <p className="project-desc">
                          Sababa, miidhaafi mala ittisa dhukkuboota dhiiga
                          waliin wal qabatan irratti gabaasa dhiyeessaa.
                        </p>

                        <div className="focus-box">
                          <h4>Hubadhu: Xiyyeeffanoo Godhaa</h4>
                          <ul>
                            <li>Aneemiyaa (Anemia)</li>
                            <li>Dhiibbaa dhiigaa (Blood Pressure)</li>
                          </ul>
                        </div>
                      </section>
                    </div>
                    <div className="circulatory-container">
                      {/* 1. FAAYIDAA DHIIGAA (LIST SECTION) */}
                      <section className="section-box">
                        <div className="header-banner">Faayidaa Dhiigaa</div>
                        <ul className="styled-list">
                          <li>
                            Oksijiniifi dhangaalenn garaagaraa gara qaama keenya
                            keessatti akka faca’u godha.
                          </li>
                          <li>
                            Wantoota xuraawaafi kaarbondayooksayidii qaama
                            keenyarraa gara qaama alatti baasutti dabarsa.
                          </li>
                          <li>
                            Qaamni keenya meeshaa qara qabaniin yoo murame,
                            dhiigni dafee itituun akka dhaabbatu godha.
                          </li>
                          <li>
                            Ho’a bakka tokkoo gara biraatti dabarsuun
                            teempireechara qaama keenyaa to’ata.
                          </li>
                          <li>
                            Qaama keenya irraa dhukkuba adda addaa ittisa.
                          </li>
                        </ul>
                      </section>

                      {/* 2. GOSOOTA DHIIGAA (TABLE SECTION) */}
                      <section className="section-box">
                        <table className="blood-table">
                          <thead>
                            <tr>
                              <th className="bg-pink" rowSpan="2">
                                Haala
                              </th>
                              <th className="bg-blue" colSpan="4">
                                Gosoota dhiigaa
                              </th>
                            </tr>
                            <tr>
                              <th className="bg-white" colSpan="3">
                                Seelii dhiigaa
                              </th>
                              <th className="bg-orange" rowSpan="2">
                                pilaazimaa dhiigaa
                              </th>
                            </tr>
                            <tr className="bg-blue-sub">
                              <th className="bg-green">Faayidaa</th>
                              <th>Dhiiga diimaa</th>
                              <th>Dhiiga adii</th>
                              <th>Pilatileetii</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="bg-green">Dagaale</td>
                              <td>
                                Oksijiniifi kaarbondaayiohsaayidii muraasa
                                geejjibuu
                              </td>
                              <td>Dhukkuba irraa nu eegu</td>
                              <td>dhiiga kantarsuu (Itichuu)</td>
                              <td>Xuraawaa dhabamsiisu</td>
                            </tr>
                          </tbody>
                        </table>
                        <p className="caption">
                          Gabatee 2.1 Gosoota dhiiga namaa
                        </p>
                      </section>

                      {/* 3. UJUMMOOLEE DHIIGAA & ONNEE (IMAGE & TEXT SECTION) */}
                      <section className="section-box">
                        <div className="yellow-box">
                          Ujummoolee dhiigaa: dhiiga raabsituu, dhiiga deebistuu
                          fi kaappiilaarii
                        </div>

                        <div className="heart-info">
                          <p>
                            Onneen maashaa qaamaa keessaa tokko ta’ee
                            kottoonfachuufi diriiruun dhiiga ujummoolee
                            dhiigaatti raabsuufi ujummoolee dhiigaarraa
                            sassaabuuf qaama gargaarudha. Onneen namaa aboottee
                            kan hin caalle yommuu ta’u, somba lamaan gidduutti
                            gara bitaatti argama.
                          </p>
                        </div>
                      </section>
                    </div>
                    {/* Blood Vessels Section */}
                    <section className="blood-vessels">
                      <h2>Ujummoolee Dhiigaa</h2>
                      <p>
                        Ujummooleen dhiigaa akkaataa dalagaa isaaniitiin bakka
                        sadiitti qoodamu:
                      </p>

                      <div className="vessel-category">
                        <h3>i. Ujummooleen dhiiga raabsan (Aarterii)</h3>
                        <ul>
                          <li>
                            Dhiiga qulqulluu onneerraa gara qaamotaatti
                            geejjibu.
                          </li>
                          <li>
                            Baqqaana furdaafi dhiibbaa dhiigaa olaanaa qabu.
                          </li>
                          <li>Saffisni yaa’uu dhiiga baatanii ariifataadha.</li>
                          <li>Qabiyyee oksijiniin badhaadhaadha.</li>
                        </ul>
                      </div>

                      <div className="vessel-category">
                        <h3>ii. Ujummoolee dhiiga deebisan (Veeyinii)</h3>
                        <ul>
                          <li>
                            Dhiiga xuraawaa qaamoleerraa gara onneetti deebisu.
                          </li>
                          <li>
                            Baqqaana haphiifi dhiibbaan dhiigaa xiqqaa qabu.
                          </li>
                          <li>Yaa’uun dhiigaa suutadha.</li>
                          <li>Kaarbondaayooksaayidiin badhaadhaadha.</li>
                        </ul>
                      </div>

                      <div className="vessel-category">
                        <h3>iii. Kaappiilaarota</h3>
                        <ul>
                          <li>
                            Dhiiga raabsituu fi dhiiga deebistuu walqabsiisu.
                          </li>
                          <li>
                            Ujummoo qaqalloo tishuu qaama keenya marsanii argamu
                            dha.
                          </li>
                          <li>
                            Dhiibbaan dhiigaa isaanii baay’ee gadi bu’aadha.
                          </li>
                        </ul>
                      </div>
                    </section>
                  </div>
                  <div
                    style={{
                      padding: "20px",
                      fontFamily: "sans-serif",
                      maxWidth: "800px",
                      margin: "0 auto",
                    }}
                  >
                    {/* Image Section */}
                    <div style={{ textAlign: "center", marginBottom: "20px" }}>
                      <img
                        src="/ujummoolee_dhiigaa.png" // Replace with your actual image path
                        alt="Fakkii 2.3: Ujummoolee dhiigaa sadan"
                        className="exam-img"
                        style={{
                          width: "100%",
                          maxWidth: "600px",
                          borderRadius: "8px",
                        }}
                      />
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#666",
                          marginTop: "5px",
                        }}
                      ></p>
                    </div>
                    {/* Content Text Section */}
                    <section>
                      <h3> Onnee</h3>
                      <p>
                        Onneen maashaa qaamaa keessaa tokko ta’ee
                        kottoonfachuufi diriiruun dhiiga ujummoolee dhiigaatti
                        raabsuufi akkasumas ujummoolee dhiigaarraa sassaabuuf
                        qaama gargaarudha.
                      </p>
                      <p>
                        Onneen namaa aboottee kan hin caalle yommuu ta’u, somba
                        lamaan gidduutti gara bitaatti argama.
                      </p>
                    </section>

                    <hr />

                    <section>
                      <h3>Kutaalee yookiin Caasaa Onnee</h3>
                      <p>Onneen kutaalee gurguddoo lama qaba. Isaanis:</p>

                      <section>
                        <h4>i. Oriikiloota (Atiriyaa)</h4>
                        <ul>
                          <li>Kutaa onnee isa gara olitti argamudha.</li>
                          <li>
                            Kutaan kun gola lama qaba. Isaanis: Oriikilii
                            bitaafi oriikilii mirgadha.
                          </li>
                        </ul>
                      </section>

                      <section>
                        <h4>ii. Ventirikiloota</h4>
                        <ul>
                          <li>Kutaa gara gadiitti argamudha.</li>
                          <li>
                            Kutaan kun gola lama qaba. Isaanis: Ventirikilii
                            bitaafi ventirikilii mirgaa jedhamu.
                          </li>
                          <li>Dhaabni isaa kan atiriyootaarra furdata.</li>
                          <li>
                            Furdinni dhaaba ventirikilii bitaa kan ventirikilii
                            mirgaa ni caala.
                          </li>
                        </ul>
                      </section>
                    </section>
                    <div style={{ textAlign: "center", marginBottom: "20px" }}>
                      <img
                        src="/onnee.png" // Replace with your actual image path
                        className="exam-img"
                        style={{
                          width: "120%",
                          maxWidth: "700px",
                          borderRadius: "8px",
                        }}
                      />
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#666",
                          marginTop: "5px",
                        }}
                      ></p>
                    </div>
                  </div>
                  <div className="group-work-container"></div>
                  <section>
                    <h3>Dalagaa Onnee</h3>
                    <p>
                      Marsaa dhiigaa keessatti ga’een onnee guddaan akka{" "}
                      <strong>pompitti</strong> tajaajiluudha. Hojiin isaa inni
                      guddaan kanneen armaan gadiiti:
                    </p>

                    <section>
                      <h4>i. Raabsuu (Distribution)</h4>
                      <ul>
                        <li>
                          Dhiiga oksijiiniin badhaadhe (Oxygenated blood)
                          ventirikilii bitaa irraa gara kutaalee qaamaa
                          hundaatti raabsuu.
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h4>
                        ii. Sassaabuu fi Qulqulleessuu (Collection &
                        Purification)
                      </h4>
                      <ul>
                        <li>
                          Dhiiga oksijiinii hin qabne (Deoxygenated blood) qaama
                          irraa sassaabuun gara oriikilii mirgaatti fiduu.
                        </li>
                        <li>
                          Dhiiga kanaan booda gara sombaatti erguun akka
                          oksijiinii argatu gochuu.
                        </li>
                      </ul>
                    </section>
                  </section>

                  <hr />

                  <section>
                    <h3> Akkaataa Onneen Itti Dalaguu</h3>
                    <ul>
                      <li>
                        <strong>Kottoonfachuu (Contraction):</strong> Yeroo
                        onneen kottoonfatu dhiiga dhiibee gara ujummoolee
                        dhiigaatti gadi lakkisa.
                      </li>
                      <li>
                        <strong>Diriiruu (Relaxation):</strong> Yeroo onneen
                        diriiru dhiiga haaraa gara keessatti simata.
                      </li>
                    </ul>
                  </section>
                </section>
              </div>
              <div className="nav-buttons">
                <Link to="/2.1" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                {/* Updated to go to Gilgaala 2.1 */}
                <Link to="/Gilgaala_2_1" className="g-btn-primary">
                  Itti Aanu (Gilgaala) →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- NEW ROUTE: GILGAALA 2.1 --- */}
        <Route
          path="gilgaala2-1"
          element={
            <div className="lesson-card">
              <h2 className="section-header">Gilgaala 2.1</h2>

              <div className="nav-buttons">
                <Link to="/boqonnaa2" className="g-btn-secondary">
                  ← Gara Barumsaatti
                </Link>
                <Link to="/boqonnaa2/2.2" className="g-btn-primary">
                  Barumsa 2.2 →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 2.2 PAGE --- */}
        <Route
          path="2.2"
          element={
            <div className="lesson-card">
              <div
                style={{
                  padding: "20px",
                  fontFamily: "Segoe UI, sans-serif",
                  maxWidth: "850px",
                  margin: "0 auto",
                  color: "#333",
                }}
              >
                {/* Mata-duree Guddaa */}
                <h2
                  style={{
                    borderBottom: "2px solid #2e7d32",
                    paddingBottom: "10px",
                    color: "#1b5e20",
                  }}
                >
                  2.2. Jijiirama Yeroo Dargaggummaa
                </h2>
                <h3>Amaloota Saala Duraa Yookiin Yeroo Dargaggummaan Duraa</h3>
                {/* Ibsa Amaloota Saala Duraa */}
                <section style={{ marginBottom: "30px", lineHeight: "1.7" }}>
                  <div
                    style={{
                      lineHeight: "1.7",
                      color: "#333",
                      marginBottom: "20px",
                    }}
                  >
                    <p>
                      Dhalli namaa yommuu dhalatu{" "}
                      <strong style={{ color: "#2e7d32" }}>
                        Amaloota Saala Duraa
                      </strong>{" "}
                      qabatee dhalata.
                    </p>

                    <ul style={{ listStyleType: "none", paddingLeft: "15px" }}>
                      <li style={{ marginBottom: "10px" }}>
                        <span style={{ fontWeight: "bold", color: "#1565c0" }}>
                          Dhiirri:
                        </span>{" "}
                        tuffee (qunxurroo), cidhaan fi qola cidhaanii qabatee
                        dhalata.
                      </li>
                      <li>
                        <span style={{ fontWeight: "bold", color: "#c2185b" }}>
                          Dubartiin:
                        </span>{" "}
                        immoo buqushaa, oovaariifi gadameessa qabattee dhalatti.
                      </li>
                    </ul>

                    <p
                      style={{
                        marginTop: "15px",
                        fontStyle: "italic",
                        borderLeft: "4px solid #ccc",
                        paddingLeft: "10px",
                      }}
                    >
                      Saalli lamaanuu yommuu dhalatan amala saala duraa
                      qabatanii dhalatu jechuudha.
                    </p>
                  </div>
                </section>
                <section>
                  <h3>Ka’umsa Jijjiirama Dargaggummaa</h3>
                  <p>
                    Jijjiiramni yeroo dargaggummaa sababa{" "}
                    <strong>hormoonota saalaatiin</strong> dhufa. Yommuu
                    amaloonni saala lammeessoon mul’achuu eegalan, dhiiraafi
                    dhalaa irratti hormoononni kun jijjiirama qaamaa fidu.
                  </p>
                </section>

                <section>
                  <h3>Wal-hormaataa fi Qophaa'ina Qaamaa</h3>
                  <p>
                    Wal-hormaata gaggeessuun kan danda’amu amaloonni saala
                    lammeessoon yoo qophaa’an qofa dha. Kunis mallattoo qaamni
                    dandeettii wal-hormaataa argachuu isaa agarsiisudha.
                  </p>
                </section>

                <section>
                  <h3> Garaagarummaa Umrii</h3>
                  <p>
                    Amaloonni saala lammeessoo kun yeroo adda addaatti mul’atu:
                  </p>
                  <ul>
                    <li>
                      <strong>Dubara irratti:</strong> Waggaa 10−13 gidduutti
                      mul’atu.
                    </li>
                    <li>
                      <strong>Dhiira irratti:</strong> Waggaa 10−15 gidduutti
                      mul’atu.
                    </li>
                  </ul>
                </section>
                {/* Fakkii Wal-bira Qabii (Biological Changes) */}
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-around",
                      flexWrap: "wrap",
                      gap: "20px",
                    }}
                  >
                    {/* Lameessoo Dhiiraa */}
                    <div
                      style={{
                        flex: "1",
                        minWidth: "300px",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px",
                        backgroundColor: "#e3f2fd",
                      }}
                    >
                      <h3 style={{ color: "#1565c0" }}>
                        Jijjiirama Baayoloojikaalawaa Dhiiraa
                      </h3>
                      <ul style={{ textAlign: "left", fontSize: "0.95rem" }}>
                        <li>Qomaafi gateettiin bal’achuu</li>
                        <li>Areeda biqilchuu</li>
                        <li>Rifeensa naannoo qaama saalaa fi bobaa</li>
                        <li>Oomishamuu sanyii kormaa (Sperm)</li>
                        <li>Furdachuu sagalee</li>
                      </ul>
                    </div>

                    {/* Lameessoo Dubaraa */}
                    <div
                      style={{
                        flex: "1",
                        minWidth: "300px",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px",
                        backgroundColor: "#fce4ec",
                      }}
                    >
                      <h3 style={{ color: "#c2185b" }}>
                        Jijjiirama Baayoloojikaalawaa Dubaraa
                      </h3>
                      <ul style={{ textAlign: "left", fontSize: "0.95rem" }}>
                        <li>Mo’oofi luqqeettuun bal’achuu</li>
                        <li>Harma baasuu</li>
                        <li>Oomishamuu hanqaaquu (Ovum)</li>
                        <li>Eegaluu marsaa laguuti (Menstruation)</li>
                        <li>Qal’achuu sagalee</li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* Hiika Jechootaa */}
                <div
                  style={{
                    backgroundColor: "#f9f9f9",
                    padding: "20px",
                    borderRadius: "8px",
                    borderLeft: "5px solid #ffa000",
                  }}
                >
                  <p>
                    <strong>Amaloota saala duraa:</strong> Amaloota yeroo
                    dhalootaa irraa kaasanii dhiiraafi dubartoota irratti
                    mul’atanidha.
                  </p>
                  <p>
                    <strong>Amaloota saala lammeessoo:</strong> Amaloota sababa
                    hormoonotaatiin yeroo dargaggummaa mul'atanidha.
                  </p>
                </div>
              </div>
              <div
                style={{
                  padding: "20px",
                  fontFamily: "sans-serif",
                  maxWidth: "800px",
                  lineHeight: "1.6",
                }}
              >
                <h3
                  style={{
                    color: "#d32f2f",
                    borderBottom: "2px solid #d32f2f",
                  }}
                >
                  Gocha 2.2: Rakkoolee Yeroo Saalfannoo (Puberty) Barattoota
                  Quunnamuu Danda’an
                </h3>

                <div style={{ marginTop: "20px" }}>
                  <p>
                    Yeroon saalfannoo yeroo jijjiirama ariifataan itti mul’atu
                    dha. Rakkoolee barattoota dhiiraa fi dubaraa quunnaman akka
                    armaan gadiitti qoqqooduun ni danda’ama:
                  </p>

                  {/* Rakkoo Waloo (Common Problems) */}
                  <div
                    style={{
                      backgroundColor: "#f5f5f5",
                      padding: "15px",
                      borderRadius: "8px",
                      marginBottom: "15px",
                    }}
                  >
                    <h4 style={{ marginTop: 0 }}>
                      1. Rakkoolee Waloo (Common to both)
                    </h4>
                    <ul>
                      <li>
                        <strong>Finniisa (Acne):</strong> Jijjiirama
                        hormooniitiin fuula irratti finniisni ba’uun dhiphina
                        fiduu danda’a.
                      </li>
                      <li>
                        <strong>Cofinoo (Body Odor):</strong> Dhimmamni (sweat)
                        qaamaa dabaluun foolii qaamaa fiduu danda’a.
                      </li>
                      <li>
                        <strong>Miira (Emotional swings):</strong> Akka tasaa
                        gadduu, aaruu ykn ofitti amanamummaan hir’achuu.
                      </li>
                    </ul>
                  </div>

                  {/* Rakkoo Dubaraa */}
                  <div
                    style={{
                      backgroundColor: "#fce4ec",
                      padding: "15px",
                      borderRadius: "8px",
                      marginBottom: "15px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#c2185b" }}>
                      2. Rakkoolee Dubaraa
                    </h4>
                    <ul>
                      <li>
                        <strong>Dhukkubbii Marsaa Laguuti:</strong> Dhukkubbii
                        garaa gadii fi mudhii yeroo laguun dhufoo.
                      </li>
                      <li>
                        <strong>Qaanii fi Sodaa:</strong> Yeroo jalqabaaf laguun
                        yommuu dhufu dhiphachuu fi barumsa irraa hafuu.
                      </li>
                      <li>
                        <strong>Harma baasuu:</strong> Qaanfachuun uffata
                        dhiphaa uffachuu dhabuu.
                      </li>
                    </ul>
                  </div>

                  {/* Rakkoo Dhiiraa */}
                  <div
                    style={{
                      backgroundColor: "#e3f2fd",
                      padding: "15px",
                      borderRadius: "8px",
                    }}
                  >
                    <h4 style={{ marginTop: 0, color: "#1565c0" }}>
                      3. Rakkoolee Dhiiraa
                    </h4>
                    <ul>
                      <li>
                        <strong>Furdachuu Sagalee:</strong> Sagaleen yeroo
                        jijjiiramu kofalchiisuu fi dubbachuuf qaanfachuu.
                      </li>
                      <li>
                        <strong>Abjuu Hirribaa (Wet dreams):</strong> Miira
                        kanaan dura hin beekneen dhiphachuu.
                      </li>
                      <li>
                        <strong>Dhibee 'Bullying':</strong> Hiriyoota ariitiin
                        guddatan irraa gorsa dogoggoraa ykn qoosatti jifaachuu.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="rh-container">
                {/* 1. Qulqullina Marsaa Laguu */}
                <section className="rh-section rh-section-menstruation">
                  <h2 className="rh-title-pink">Qulqullina Marsaa Laguu</h2>
                  <p>
                    <strong>Marsaan laguu:</strong> Xurii ji’aan qaama hormaata
                    dubartii keessaa yaa’udha. Yeroo laguu ijaarsi dhaaba
                    gadameessaa diigamee fi hanqaaquun osoo hin gabbatin hafte
                    karaa qaawwa dhiphaa morma gadameessaa keessa darbuun
                    buqushaan alatti baha.
                  </p>
                  [Image of the menstrual cycle phases and uterine lining
                  changes]
                  <div className="rh-flex-container">
                    <div className="rh-info-card">
                      <strong>Turtii Guyyootaa:</strong>
                      <br /> Guyyoota 3-7 turuu danda’a.
                    </div>
                    <div className="rh-info-card">
                      <strong>Sadarkaa Umrii:</strong>
                      <br /> Umrii ulfaa’uu dandeessu irraa hanga dhaabbatuutti.
                    </div>
                  </div>
                  <div className="rh-advice-box">
                    Laguun mallattoo fayyummaafi adeemsa uumamaa ta’uu beekuun
                    dubartoonni osoo hin dhiphatiin of qopheessuu qabu.
                  </div>
                  <h4>Meeshaalee Qulqullinaa:</h4>
                  <div className="rh-grid-items">
                    <div className="rh-grid-box">Fooxaa / Moodeesii</div>
                    <div className="rh-grid-box">Saamunaa</div>
                    <div className="rh-grid-box">Qoloo geeddaraa</div>
                    <div className="rh-grid-box">Paantii</div>
                  </div>
                </section>

                {/* 2. Dirqisiisanii Gudeeduu */}
                <section className="rh-section rh-section-assault">
                  <h2 className="rh-title-red">Dirqisiisanii Gudeeduu</h2>
                  <p>
                    Dirqisiisanii gudeeduun fedhii dubartii malee wal qunnamtii
                    saalaa irratti raawwatamudha.
                  </p>

                  <div className="rh-flex-container">
                    <div className="rh-list-red">
                      <h2>Miidhaa dirqisiisanii gudeeduu</h2>
                      <h3>Rakkoowwan Qaamaa</h3>
                      <ul>
                        <li>Qaama saalaa madeessuu</li>
                        <li>Dhibee saal-qunnamtiin daddarbu (STIs)</li>
                        <li>Dhiigni baay’een dhangala’uu</li>
                      </ul>
                    </div>

                    <div
                      style={{
                        borderLeft: "5px solid #7b1fa2",
                        paddingLeft: "15px",
                      }}
                    >
                      <h3>Rakkoowwan Xiinsammuu</h3>
                      <ul>
                        <li>Birra’achuu fi Nahuu</li>
                        <li>Ofitti amanamuummaa dhabuu</li>
                        <li>Gaddaafi aariin guutamuu</li>
                      </ul>
                    </div>
                  </div>
                </section>
              </div>
              <div className="nav-buttons">
                <Link to="/2.2" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_2_2" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        <Route
          path="2.3"
          element={
            <div className="lesson-card">
              {/* Title Header with the gradient style from the image */}
              <div
                className="rh-header-pill"
                style={{
                  background:
                    "linear-gradient(to right, #f9a8d4, #fef08a, #facc15)",
                  padding: "10px 20px",
                  borderRadius: "50px",
                  display: "inline-block",
                  marginBottom: "20px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                }}
              >
                <h2 style={{ margin: 0, color: "#333", fontSize: "2.5rem" }}>
                  2.3. Qabiyyee Qilleensa
                </h2>
              </div>
              <div
                className="rh-content-text"
                style={{ textAlign: "justify", lineHeight: "1.6" }}
              >
                <p>
                  <p>Qilleensi: makaa gaasota garaagaraati</p>
                  Qilleensi gaasota kanneen akka{" "}
                  <strong>
                    naayitiroojiinii, oksijinii, gaasota luujii,
                    kaarboondaayooksaayidii fi gaasota
                  </strong>{" "}
                  biroo hammaan baay’ee xiqqaa ta’an of keessaa qaba.
                  <p>
                    Qilleensi suudoowwan dhukkee, hurka bishaaniifi
                    baakteeriyootaas of keessaa ni qaba.
                  </p>
                </p>
                <p>
                  Gaasota kanneen keessaa baay’inaan qilleensa keessatti kan
                  argaman
                  <strong> Naayitiroojiinii fi Oksijinii dha</strong>. Hammi
                  gaasotni qilleensa keessatti ittiin argaman dhibbeentaan yoo
                  ibsamu Naayitiroojiiniin (78%), Oksijiniin (21%),
                  Kaarboondaayooksaayidiin 0.04%, Argooniin 0.9% fi Gaasonni
                  hafan biroon immoo 0.06% ta’u.
                </p>
              </div>

              {/* Visual Pie Chart Section */}
              <div style={{ textAlign: "center", margin: "40px 0" }}>
                <div
                  style={{
                    width: "300px",
                    height: "300px",
                    borderRadius: "70%",
                    background:
                      "conic-gradient(#1d4ed8 0% 78%, #ea580c 78% 79%, #67e8f9 79% 100%)",
                    margin: "0 auto",
                    border: "5px solid #fff",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                  }}
                ></div>

                <div
                  style={{
                    marginTop: "15px",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                  }}
                >
                  <div style={{ color: "#1d4ed8" }}>78% Naayitiroojiinii</div>
                  <div style={{ color: "#67e8f9" }}>21% Oksijiinii</div>
                  <div style={{ color: "#ea580c" }}>1% Gaasota biroo</div>
                </div>

                <p
                  style={{
                    fontStyle: "italic",
                    fontSize: "1.5rem",
                    color: "#666",
                    marginTop: "15px",
                  }}
                >
                  Fakkii 2.3 Paayichaartii hamma gaasotaa ruqoolee qilleensaa
                  keessatti ittiin argaman agarsiisu.
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="nav-buttons">
                <Link to="/2.3" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_2_3" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>

              {/* Page Number Footer matching image */}
              <div
                style={{
                  borderTop: "4px solid #1e3a8a",
                  marginTop: "20px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    background: "#1e3a8a",
                    color: "white",
                    padding: "2px 8px",
                    fontWeight: "bold",
                  }}
                >
                  36
                </span>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- Other Routes (2.3 - 2.7 omitted for brevity) --- */}
        <Route
          path="2.4"
          element={
            <div className="lesson-card">
              <h2>2.4. Sirna Hargansuu Namaa</h2>
              <p>
                Adeemsi qaamni keenya qilleensa oksijiniin badhaadhe gara
                keessaatti olfudhatuufi qilleensa kaarboondaayooksaayidii
                badhaadhe gara alaatti baasuu <strong>hargansuu</strong>{" "}
                jedhama.
              </p>
              <section>
                <p>
                  Hargansuun adeemsa oksijinii gara keessaatti olfudhachuufi
                  kaarboondaayooksaayidii gara alaatti baasuudha.
                </p>
              </section>

              <section>
                <h3>Caasaalee Sirna Hargansuu Namaa</h3>
                <p>
                  Sirni hargansuu namaa caasaalee adda addaa of keessaa qaba.
                  Caasaaleen kun qilleensa gara keessatti fudhachuu fi gara
                  alaatti gadi baasuuf tajaajilu.
                </p>
              </section>

              <section>
                <h3>Qaama Ijoo fi Tumsitoota</h3>
                <p>
                  Qaamni ijoon sirna hargansuu <strong>somba</strong> yommuu
                  ta’u, caasaaleen biroo isa tumsuun sirna kana ijaaru kanneen
                  armaan gadiitti ibsamanidha.
                </p>
              </section>
              <img
                src="/hargansuu.png" // Replace with your actual image path
                className="exam-img"
                style={{
                  width: "160%",
                  maxWidth: "800px",
                  borderRadius: "10px",
                }}
              />
              <section>
                <h3>Tartiiba Qilleensa Hargansuu</h3>
                <p>
                  Qilleensi hargansuu (Oksijiiniin) kallattii kanaan gadiitiin
                  gara sombaatti seena:
                </p>
                <p>
                  <strong>Funyaan/afaan</strong> → <strong>Laagaa</strong> →{" "}
                  <strong>Saanduqa sagalee</strong> →
                  <strong>Ujummoo qilleensaa</strong> →{" "}
                  <strong>Damee ujummoo qilleensaa guddaa</strong> →
                  <strong>Damee ujummoo qilleensaa xiqqaa</strong> →{" "}
                  <strong>Afuuffee qilleensaa</strong>.
                </p>
              </section>

              <section>
                <h3>Caasaalee Sirna Hargansuu</h3>

                <section>
                  <h4>i. Funyaan fi Afaan</h4>
                  <p>
                    Bakka qilleensi itti qulqullaa’u, itti ho’uufi jiidhu dha.
                  </p>
                </section>

                <section>
                  <h4>ii. Ujummoo Qilleensaa (Trachea)</h4>
                  <p>Ujummoo qilleensa gara sombaa lamaanitti geessu dha.</p>
                </section>

                <section>
                  <h4>iii. Afuuffee Qilleensaa (Alveoli)</h4>
                  <p>
                    Bakka jijjiirraan gaasotaa (Oksijiinii fi
                    Kaarboondaayooksaayidii) dhiiga keessatti raawwatamu dha.
                  </p>
                </section>
              </section>
              <img
                src="/caasaa.png" // Replace with your actual image path
                className="exam-img"
                style={{
                  width: "160%",
                  maxWidth: "800px",
                  borderRadius: "10px",
                }}
              />
              <section>
                <h3>
                  1. Ruqoolee Qilleensa Gara Keessaafi Gara Alaatti Harganamuu
                </h3>
                <p>
                  Qilleensi gara keessatti fudhatamu makaa gaasota adda addaati.
                  Gaasota gara keessaatti fudhataman keessaa soorata gubuun
                  anniisaa seelotaatiif barbaachisan kan oomishu oksijinii
                  qofadha.
                </p>
                <ul>
                  <li>
                    Yeroo hargansuu qabiyyeen oksijinii 21% gara keessaatti yoo
                    fudhatamu, gara alaatti kan bahu 16% qofadha.
                  </li>
                  <li>
                    Kaarboondaayooksaayidiin immoo xuraawaa waan ta’eef
                    qilleensa gara alaatti harganamu keessatti harka dhibbaan
                    dabalee mul’ata.
                  </li>
                </ul>
                <p>
                  Haala wal-jijjiirraa qilleensaa kana gabatee armaan gadii
                  irraa ilaalaa.
                </p>
                <img
                  src="/ruqoolee.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
                <section>
                  <h2> Deebii Hojii piroojektii 2.3</h2>
                  <h3>
                    Dhukkuboota sirna hargansuu aara tamboon dhufan
                    (Bironkaayitisii, Emfaayisemaa fi Kaanserii sombaati).
                  </h3>
                  <p>
                    Aarri tamboo keemikaalota summaa'oo ta'an heeduu of keessaa
                    qaba. Kunis caasaalee hargansuu miidhuun dhukkuboota kanaan
                    gadii fida:
                  </p>

                  <ul>
                    <li>
                      <strong>Bironkaayitisii:</strong> Dhullaa’uu ujummoo
                      qilleensaa (bronchi) yommuu ta’u, qufaa cimaafi hargansuu
                      rakkisaa fida.
                    </li>
                    <li>
                      <strong>Emfaayisemaa:</strong> Afuuffeen qilleensaa
                      (alveoli) sombaa keessatti argaman dandeettii dhiigaan
                      oksijiinii wal-jijjiiruu dhabu.
                    </li>
                    <li>
                      <strong>Kaanserii Sombaa:</strong> Seelonni sombaa haala
                      malee guddachuun dandeettii hargansuu guutummaatti diigu.
                    </li>
                  </ul>

                  <h4>Mala Ittisaa:</h4>
                  <ul>
                    <li>Tamboo xuuxuu dhiisuu.</li>
                    <li>
                      Naannoo namoonni tamboo xuuxan irraa fagaachuu (Passive
                      smoking).
                    </li>
                    <li>Hubannoo miidhaa tamboo irratti qaban babal'isuu.</li>
                  </ul>
                </section>

                <section>
                  <h3>
                    Dhukkuboonni sirna hargansuu karaa biroon dhufan (Nimooniyaa
                    (kulkuluu sombaa)), Daranyoo sombaa (TB), Asmiifi Covid-19).
                  </h3>
                  <p>
                    Dhukkuboonni kun baakteeriyaa, vaayiraasii yookiin
                    alarjiidhaan kan dhufanidha.
                  </p>

                  <ul>
                    <li>
                      <strong>Nimooniyaa (Kulkuluu Sombaa):</strong>{" "}
                      Infeekshinii sombaa keessatti bishaan yookiin xuraawaan
                      akka kuubamu godhudha.
                    </li>
                    <li>
                      <strong>Daranyoo Sombaa (TB):</strong> Baakteeriyaadhaan
                      kan dhufuufi somba miidhuun qufaa dhiiga qabu fiduu
                      danda'a.
                    </li>
                    <li>
                      <strong>Asmii:</strong> Ujummoon qilleensaa dhiphachuu
                      yommuu ta'u, kunis sababa qilleensa qulqulluu dhabuufi
                      alarjiidhaan ta'uu danda'a.
                    </li>
                    <li>
                      <strong>Covid-19:</strong> Vaayiraasii koroonaadhaan kan
                      daddarbuufi sirna hargansuu guutummaatti miidhuu
                      danda'udha.
                    </li>
                  </ul>

                  <h4>Mala Ittisaa:</h4>
                  <ul>
                    <li>Qulqullina dhuunfaa eeguufi harka dhiqachuu.</li>
                    <li>Talaallii dhukkuboota adda addaa fudhachuu.</li>
                    <li>
                      Bakka namni baay'atutti maaskii fayyadamuu (Covid-19 fi
                      TB).
                    </li>
                    <li>
                      Dhukkuboota alarjiin dhufan (Asmii) irraa of eeguuf
                      naannoo xuraawaa irraa fagaachuu.
                    </li>
                  </ul>
                </section>
              </section>
              <div className="nav-buttons">
                <Link to="/2.4" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_2_4" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
            </div>
          }
        />
        <Route
          path="2.5"
          element={
            <div className="lesson-card">
              <h2>2.5. Makaa</h2>
              <section>
                <h3>Hiika Makaa</h3>
                <p>
                  Makaan wantoota akaakuu lama yookiin lamaa ol ta’an adeemsa
                  fiizikaalaatiin walitti dabalamanidha. Naannoo keenya
                  keessatti wantootni hedduun walitti makamanii argamu.
                </p>
              </section>
              <section>
                <h3>Amaloota Makaa</h3>
                <ul>
                  <li>
                    Makaa keessatti wantootni walitti makaman hammi (reeshoon)
                    isaanii murtaawaa miti.
                  </li>
                  <li>
                    Wantootni makaa keessatti argaman amaloota isaanii qabatanii
                    turu.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Faalkaa Makootaa</h3>
                <p>
                  Makootni faalkaa jajjaboo, dhangala’oo yookiin gaasii
                  qabatanii argamuu ni danda’u.
                </p>

                <ul>
                  <li>
                    <strong>Makaa Jajjaboo:</strong> Biyyeen makaa suudoowwan
                    hamma garaagaraa qabanii fi bosbosa biqilootaati. Cirrachaa
                    fi biyyee walitti makamanis faalkaa jajjaboo qabu.
                  </li>
                  <li>
                    <strong>Makaa Dhangala’oo:</strong> Aannan makaa
                    pirootiinii, faatii, bishaan fi kaarboohaayidireetii yommuu
                    ta'u, faalkaan isaa dhangala'oodha. Bulbula ashaboo fi
                    bishaanii (bulbula ashaboo) dhangala’oodha.
                  </li>
                  <li>
                    <strong>Makaa Gaasii:</strong> Qilleensi makaa gaasota adda
                    addaati, faalkaan isaas gaasiidha.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Gosoota Makaa</h3>
                <p>Makootni bakka gurguddoo lamatti qoodamu. Isaaniis:</p>
              </section>
              <section>
                <h3>1. Makaa Gos-addee (Heterogeneous Mixture)</h3>
                <p>
                  Makaa ruqooleen isaa salphatti ijaan yookiin gargaarsa leensii
                  guddisee mul’isuutiin addaan bahanii mul’achuu danda’aniidha.
                </p>

                <p>
                  <strong>Fakkeenya:</strong>
                </p>
                <ul>
                  <li>Biyyee</li>
                  <li>Aannan</li>
                  <li>Dhiiga</li>
                  <li>Makaa cirrachaa fi ashaboo</li>
                  <li>Makaa xaafii fi qamadiee</li>
                </ul>
              </section>
              <section>
                <h3>2. Makaa Gos-tokkee (Homogeneous Mixture)</h3>
                <p>
                  Makaa ruqooleen isaa ijaan yookiin gargaarsa leensii guddisee
                  mul’isuutiin mul’achuu hin dandeenyeedha. Ruqooleen makaa
                  gos-tokkee erga walitti makamanii booda waan bifa tokko
                  qabataniif addaan baasanii beekuun hin danda’amu.
                </p>

                <p>
                  <strong>Fakkeenya:</strong>
                </p>
                <ul>
                  <li>Qilleensa</li>
                  <li>Bulbula sukkaraa</li>
                  <li>Bulbula ashaboo</li>
                </ul>
              </section>
              <section>
                <h3>
                  Yaalii 2.1: Garaagarummaa Makaa Gos-addee fi Makaa Gos-tokkee
                  Hubachuu
                </h3>
                <p>
                  <strong>Meeshaalee yaalichaaf barbaachisan:</strong> Biikarii,
                  biyyee, bishaan, ashaboo.
                </p>

                <p>
                  <strong>Adeemsa Yaalichaa:</strong>
                </p>
                <ul>
                  <li>
                    Biikarii lamatti bishaan hamma walakkaa isaanii ga’utti
                    naqi.
                  </li>
                  <li>
                    Biikarii isa tokkotti ashaboo muraasa, isa lammaffaatti
                    immoo biyyee muraasa naqiitii sochoosi.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Deebii Gaaffiilee Yaalichaa</h3>

                <section>
                  <h4>a. Garaagarummaa makoota lamaan jidduu jiru:</h4>
                  <ul>
                    <li>
                      <strong>Makaa Ashaboo fi Bishaan:</strong> Ashaboon
                      bishaan keessatti guutummaatti waan bulbulamuuf, ruqooleen
                      isaa ijaan addaan baasanii ilaaluun hin danda’amu. Inni
                      kun bifa tokko qaba.
                    </li>
                    <li>
                      <strong>Makaa Biyyee fi Bishaan:</strong> Biyyeen bishaan
                      keessatti guutummaatti waan hin bulbulamneef, suudoowwan
                      biyyee bishaan keessatti ykn gadi lixanii ijaan addaan
                      baasanii ilaaluun ni danda’ama.
                    </li>
                  </ul>
                </section>

                <section>
                  <h4>
                    b. Biikarii isa kamtu makaa gos-addee fi gos-tokkee qabate?
                  </h4>
                  <ul>
                    <li>
                      <strong>Makaa Gos-tokkee:</strong> Biikarii isa{" "}
                      <strong>ashaboo</strong> fi bishaan qabateedha. Sababni
                      isaas ruqooleen isaa erga walitti makamanii booda ijaan
                      addaan hin mul'atan.
                    </li>
                    <li>
                      <strong>Makaa Gos-addee:</strong> Biikarii isa{" "}
                      <strong>biyyee</strong> fi bishaan qabateedha. Sababni
                      isaas ruqooleen biyyee fi bishaanii salphatti addaan
                      baasanii waan mul'ataniif.
                    </li>
                  </ul>
                </section>
              </section>
              <section>
                <h3>Makoota Gargar Baasuu (Separating Mixtures)</h3>
                <p>
                  Ruqooleen makootaa amaloota fiiziikaalaa dhuunfaa isaanii
                  irratti hundaa’uun maloota adda addaatiin gargar bahuu ni
                  danda’u. Amaloonni kunniin kanneen armaan gadiiti:
                </p>
                <ul>
                  <li>Rukkina (Density)</li>
                  <li>Qabxii danfinaa (Boiling point)</li>
                  <li>Qabxii baqinaa (Melting point)</li>
                  <li>Bulbulamummaa (Solubility)</li>
                  <li>Hamma suudoowwan isaanii (Size)</li>
                </ul>
                <p>
                  Maloonni makoota gargar baasuuf tajaajilan calaluu,
                  dhimbiibuu, hurkisiisuu, distileeshinii fi kkf dha.
                </p>
              </section>
              <section>
                <h3>1. Calaluu (Decantation)</h3>
                <p>
                  Calaluun mala makaa dhangala’oo fi jajjaboo dhangala’oo
                  jalatti kuufamu adda baasuuf gargaarudha.
                </p>

                <p>
                  <strong>Fakkeenya Makoota Calaluun Addaan Bahan:</strong>
                </p>
                <ul>
                  <li>Makaa cirrachaa fi bishaanii</li>
                  <li>Makaa bunaa fi siicoo bunaa</li>
                  <li>Makaa daakuu boronquu fi bishaanii</li>
                </ul>
              </section>
              Odeeffannoo Yaalii 2.2 irratti kennite bifa kutaaleen (sections)
              qofaan akka kanaan gadiitti qindeeffameera:
              <section>
                <h3>
                  Yaalii 2.2: Makaa Daakuu Boronqii fi Bishaanii Gargar Baasuu
                </h3>
                <p>
                  <strong>Meeshaalee yaalichaaf barbaachisan:</strong> Daakuu
                  boronqii, biikarii, kokorsituu, bishaan.
                </p>

                <p>
                  <strong>Adeemsa Yaalichaa:</strong>
                </p>
                <ul>
                  <li>
                    Daakuu boronqii bishaan biikarii keessa jirutti naqii
                    sochoosi.
                  </li>
                  <li>Yeroo muraasaaf osoo hin socho’iin akka turu taasisi.</li>
                  <li>
                    Boronqii jalatti kuufamee jiru osoo hin jeeqiin suuta
                    jechuun bishaan biikarii isa biraatti irraa dhangalaasi.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Deebii Gaaffiilee Yaalichaa</h3>

                <section>
                  <h4>1. Biikarii isa duraa keessatti maaltu hafe?</h4>
                  <p>
                    Biikarii isa duraa keessatti{" "}
                    <strong>daakuu boronqii</strong> (residue) isa bishaan
                    keessatti hin bulbulaminitu hafe.
                  </p>
                </section>

                <section>
                  <h4>2. Yaalii kana irraa maal hubatte?</h4>
                  <p>
                    Yaalii kana irraa{" "}
                    <strong>mala calaluu (decantation)</strong> fayyadamuun
                    makaa jajjaboo dhangala'oo keessatti hin bulbulamneefi
                    jalatti kuufamu salphatti addaan baasuun akka danda'amu
                    hubatameera.
                  </p>
                </section>

                <section>
                  <h4>3. Malli kun mana keessatti faayidaa akkamii qaba?</h4>
                  <p>
                    Malli kun mana keessatti tajaajila hedduu qaba. Fakkeenyaaf:
                  </p>
                  <ul>
                    <li>
                      Buna yeroo danfisnu, siicoo isaa irraa buna qulqulluu
                      addaan baasuuf.
                    </li>
                    <li>
                      Midhaan (akka qamadii ykn xaafii) yeroo dhiqnu, bishaan
                      xuraawaa midhaan dhiqame irraa calalanii gadi lakkisuuf.
                    </li>
                    <li>
                      Bishaan darba qabu (muddy water) yeroo muraasaaf akka turu
                      gochuun, darba isaa jalatti kuufame irraa bishaan
                      qulqulluu addaan baasuuf.
                    </li>
                  </ul>
                </section>
              </section>
              <section>
                <h3>
                  Dhangala’oowwan Wal Keessatti Hin Bulbulamne Gargar Baasuu
                </h3>
                <p>
                  Malli calaluu dhangala’oowwan akaakuu lama ta’anii fi wal
                  keessatti bulbulamuu hin dandeenye (immiscible liquids) gargar
                  baasuufiis ni gargaara.
                </p>

                <p>
                  <strong>Fakkeenya Makootaa:</strong>
                </p>
                <ul>
                  <li>Makaa zayitii fi bishaanii.</li>
                  <li>Makaa beenzinaa fi bishaanii.</li>
                </ul>
              </section>
              <hr />
              <section>
                <h3>Akkaataa Adeemsa Calaluu</h3>
                <p>
                  Dhangala’oowwan kunniin rukkina (density) garaagaraa waan
                  qabaniif yeroo muraasaaf yoo dhiifaman baqqaana adda addaa
                  uumu:
                </p>
                <ul>
                  <li>
                    Dhangala’oon rukkina xiqqaa qabu (kan akka zayitii ykn
                    beenzinaa) bishaan irratti ol ka’ee oola.
                  </li>
                  <li>
                    Dhangala’oon rukkina guddaa qabu (bishaan) immoo gara
                    gadiitti kuufama.
                  </li>
                  <li>
                    Haala kanaan, dhangala'oo gararraa jiru suuta jechuun
                    dhangalaasanii addaan baasuun ni danda'ama.
                  </li>
                </ul>
                <img
                  src="/calaluu.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>2. Dhimbiibuu (Filtration)</h3>
                <p>
                  Dhimbiibuun mala makaa dhangala’oofi jajjaboo dhangala’oo
                  keessatti bulbulamuu hin dandeenye dhangala’icha irraa adda
                  baasuuf gargaarudha.
                </p>

                <h4>Waraqaa Dhimbiibbaa (Filter Paper)</h4>
                <ul>
                  <li>
                    Waraqaan dhimbiibbaa waraqaa lallaafaafi baay’ee cimaa
                    ta’eedha.
                  </li>
                  <li>
                    Dhangala’oo suudoowwan jajjaboo keessaa dhimbiibuun gargar
                    baasuuf fayyada.
                  </li>
                </ul>

                <p>
                  <strong>Fakkeenya:</strong> Makaa biyyeefi bishaanii waraqaa
                  dhimbiibbaafi dhulleetti (funnel) fayyadamuun garagar baasuun
                  ni danda’ama.
                </p>
              </section>
              <hr />
              <section>
                <h3>Gocha 2.5: Marii fi Ibsa</h3>
                <p>
                  <strong>Gaaffii1:</strong> Taliila bishaanii laaqii biyyee
                  irraa akkamiin gargar baasuun danda'ama?
                </p>

                <p>
                  <strong>Ibsa Deebii:</strong>
                </p>
                <ul>
                  <li>
                    Laaqii biyyee bishaan keessaa gargar baasuuf jalqaba waraqaa
                    dhimbiibbaa bifa 'koonii' uumun dhullee keessa kaayna.
                  </li>
                  <li>
                    Makaa laaqii biyyee suuta jecchuun waraqaa dhimbiibbaa
                    irratti naqna.
                  </li>
                  <li>
                    Yeroo kana bishaanichi qulqulluun (taliilli bishaanii)
                    uratoota waraqichaa keessaan dhimbiibamee gadi darba.
                  </li>
                  <li>
                    Biyyeen immoo suudoowwan isaa urata waraqaa dhimbiibbaa
                    keessaan darbuu waan hin dandeenyeef gubbaa waraqichaa
                    irratti hafa.
                  </li>
                </ul>
                <section>
                  <p>
                    <strong>Gaaffii2:</strong> Dammi Gagaa Isaa Irraa Akkamitti
                    Adda Baha?
                  </p>
                  <p>
                    <strong>Ibsa Deebii:</strong>
                  </p>
                  <p>
                    Dammi gagaa isaa irraa mala <strong>dhimbiibuutiin</strong>{" "}
                    yookiin meeshaa dhimbiibbaa (filter/strainer) fayyadamuun
                    addaan baafama. Adeemsi isaas akka kanaan gadiiti:
                  </p>

                  <ul>
                    <li>
                      Dammi jabaatee jiru (gagaan dammaa) erga buruqfamee booda,
                      meeshaa dhimbiibu (sieve/cloth) irratti naqama.
                    </li>
                    <li>
                      Dhangala'oon dammaa uratoota meeshaa dhimbiibbaa keessaan
                      dhimbiibamee gadi darba.
                    </li>
                    <li>
                      Gagaan dammaa immoo suudoowwan isaa urata meeshaa
                      dhimbiibbaa keessaan darbuu waan hin dandeenyeef gubbaa
                      irratti hafa.
                    </li>
                    <li>
                      Malli kun dhangala’oo (damma) fi jajjaboo dhangala’oo
                      keessatti hin bulbulamne (gagaa) addaan baasuuf gargaara.
                    </li>
                  </ul>
                </section>
              </section>
              <section>
                <h3>Yaalii 2.3: Makaa Biyyee fi Bishaanii Gargar Baasuuf</h3>
                <p>
                  <strong>Meeshaalee barbaachisan:</strong> Biikarii, biyyee,
                  waraqaa dhimbiibbaa, dhullee.
                </p>

                <p>
                  <strong>Adeemsa Yaalichaa:</strong>
                </p>
                <ul>
                  <li>
                    Bishaan biikariitti fudhadhuutii biyyee muraasa itti naqi.
                  </li>
                  <li>
                    Makaa bishaaniifi biyyee kana sochoostuudhaan sochoosi.
                  </li>
                  <li>
                    Makaa kana dhullee waraqaa dhimbiibbaa of keessaa qabutti
                    suuta suutaan dhangalaasi.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Deebii Gaaffii fi Hubannoo Yaalichaa</h3>

                <section>
                  <h4>1. Biyyichi bishaan keessatti bulbulamee?</h4>
                  <p>
                    Lakkii, biyyichi bishaan keessatti hin bulbulamu. Biyyee fi
                    bishaaniin makaa gos-addee (heterogeneous mixture) uumu.
                  </p>
                </section>

                <section>
                  <h4>2. Bu'aa Adeemsa Dhimbiibbaa</h4>
                  <ul>
                    <li>
                      <strong>Taliila (Filtrate):</strong> Bishaanni qulqulluun
                      urata waraqaa dhimbiibbaa keessaan dhimbiibamee biikarii
                      keessatti kuufama.
                    </li>
                    <li>
                      <strong>Hambaawwan (Residue):</strong> Suudoowwan biyyee
                      waraqaa dhimbiibbaa irratti hafu.
                    </li>
                  </ul>
                </section>
              </section>
              <section>
                <h3>Deebii Gaaffiilee Yaalii 2.3</h3>

                <section>
                  <h4>a) Hiika Ruqoolee Addaan Bahanii</h4>
                  <ul>
                    <li>
                      <strong>Hambaa (Residue):</strong> Wanti suudoo gurguddaa
                      qabuu fi waraqaa dhimbiibbaa irratti hafu (fkn: Biyyee){" "}
                      <strong>hambaa</strong> jedhama.
                    </li>
                    <li>
                      <strong>Taliila (Filtrate):</strong> Wanti dhangala’oo
                      ta’ee fi urata waraqaa dhimbiibbaa keessa darbe (fkn:
                      Bishaan qulqulluu) <strong>taliila</strong> jedhama.
                    </li>
                  </ul>
                </section>

                <section>
                  <h4>b) Hubannoo Yaalichaa</h4>
                  <ul>
                    <li>
                      <strong>Bishaan Qulqulluu Argachuu:</strong> Eeyyee, mala
                      kanaan bishaan suudoowwan jajjaboo (akka biyyee) irraa
                      qulqulluu ta’e argachuun ni danda’ama. Haata’u malee,
                      wantoota bishaan keessatti bulbulaman (akka ashaboo ykn
                      baakteeriyaa) mala kanaan addaan baasuun hin danda’amu.
                    </li>
                    <li>
                      <strong>Hubannoo Giddu-galeessaa:</strong> Yaalii kana
                      irraa malli <strong>dhimbiibuu</strong> makaa
                      dhangala’oofi jajjaboo dhangala’oo keessatti bulbulamuu
                      hin dandeenye addaan baasuuf akka fayyadu hubatameera.
                    </li>
                  </ul>
                </section>
                <img
                  src="/gaaffii.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>3. Hurkisiisuu (Evaporation)</h3>
                <p>
                  Adeemsi wanta faalkaa dhangala’ootiin argamu tokko gargaarsa
                  hoo’aatiin gara faalkaa gaasiitti jijjiiruu{" "}
                  <strong>hurkisiisuu</strong> jedhama.
                </p>
                <p>
                  Malli kun jajjaboo dhangala’aa keessatti bulbulame
                  dhangala’icha irraa gargar baasuuf gargaara. Calaluu fi
                  dhimbiibuun jajjaboo hin bulbulamne qofa addaan baasu;
                  hurkisiisuun garuu waan bulbulameef furmaata.
                </p>

                <h4>Fakkeenya Makoota Hurkisiisuun Addaan Ba’an:</h4>
                <ul>
                  <li>Makaa sukkaaraafi bishaanii.</li>
                  <li>Makaa ashaboo fi bishaanii.</li>
                </ul>
              </section>
              <section>
                <h3>Akkaataa Adeemsichaa</h3>
                <ul>
                  <li>
                    Makaa bulbulame sana hoo’a itti kennuun akka danfu
                    taasifama.
                  </li>
                  <li>
                    Dhangala’ichi (bishaan) hurkee gara qilleensatti (gaasiitti)
                    jijjiirama.
                  </li>
                  <li>
                    Jajjaboon (ashaboo ykn sukkaarri) bifa kiristaalaatiin jala
                    meeshaa sanaatti hafa.
                  </li>
                </ul>
                <img
                  src="/hurk.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h2>Hojii Pirojektii 2.5</h2>
                <h3>Seensa Piroojektii</h3>
                <p>
                  Daakuun gurraachi dhagaa baatirii keessaa argamu makaa
                  wantoota sadiiti:
                </p>
                <ul>
                  <li>
                    Daakuu cilee (Carbon powder) - Bishaan keessatti hin
                    bulbulamu.
                  </li>
                  <li>
                    Mangaaniz oksaayidii (Manganese dioxide) - Bishaan keessatti
                    hin bulbulamu.
                  </li>
                  <li>
                    Amooniyeem kilooraayidii (Ammonium chloride) - Bishaan
                    keessatti bulbulamuu danda'a.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Maloota fi Adeemsa Yaalichaa</h3>
                <p>
                  Iddattoo amooniyeem kilooraayidii qulqulluu argachuuf maloota
                  fiiziikaalaa sadii wal-faana fayyadamuu barbaachisa:
                </p>

                <h4>1. Bulbuluu (Dissolving)</h4>
                <ul>
                  <li>
                    Daakuu baatirii sana biikarii bishaan qabu keessa naquun
                    kookorsituun sochoosi.
                  </li>
                  <li>
                    Yeroo kana, amooniyeem kilooraayidiin bishaan keessatti yoo
                    bulbulamu, cilee fi mangaaniz oksaayidiin garuu osoo hin
                    bulbulamin hafu.
                  </li>
                </ul>

                <h4>2. Dhimbiibuu (Filtration)</h4>
                <ul>
                  <li>
                    Makaa bulbulame sana waraqaa dhimbiibbaa fi dhullee
                    fayyadamuun dhimbiibi.
                  </li>
                  <li>
                    <strong>Hambaawwan (Residue):</strong> Daakuun cilee fi
                    mangaaniz oksaayidiin waraqaa dhimbiibbaa irratti hafu.
                  </li>
                  <li>
                    <strong>Taliila (Filtrate):</strong> Bulbula amooniyeem
                    kilooraayidii fi bishaanii biikarii jalaatti kuufama.
                  </li>
                </ul>

                <h4>3. Hurkisiisuu (Evaporation)</h4>
                <ul>
                  <li>
                    Taliila (bulbula) argame sana meeshaa hurkisiiftuu
                    (evaporating dish) irratti naquun hoo'a itti kenni.
                  </li>
                  <li>
                    Bishaanichi hurkee yommuu dhumu, amooniyeem kilooraayidiin
                    qulqulluun bifa kiristaalaatiin jala meeshaa sanaatti hafa.
                  </li>
                </ul>
              </section>
              <section>
                <h3>Goolaba</h3>
                <p>
                  Amooniyeem kilooraayidiin bishaan keessatti bulbulamuu
                  danda'uu isaa irratti hundaa'uun, mala{" "}
                  <strong>dhimbiibbaa</strong> fi <strong>hurkisiisuu</strong>{" "}
                  walitti makuun iddattoo qulqulluu argachuun ni danda'ama.
                </p>
              </section>
              <section>
                <h3>4. Distileeshinii (Distillation)</h3>
                <p>
                  Distileeshiniin mala dhangala’oowwan wal keessatti bulbulamoo
                  ta’anii fi qabxii danfinaa adda addaa qaban ittiin gargar
                  dhilamaniidha.
                </p>

                <h4>Akkaataa Adeemsichaa:</h4>
                <ul>
                  <li>
                    Makaa dhangala'oo qabxii danfinaa garaagaraa qaban hoo'uun
                    akka danfan taasifama.
                  </li>
                  <li>
                    Dhangala'oon qabxii danfinaa gadi aanaa qabu dursee hurkuun
                    gara ujummoo qabbaneessituutti (condenser) darba.
                  </li>
                  <li>
                    Ujummoo qabbaneessituu keessatti hurki sun deebi'ee gara
                    dhangala'ootti jijjiiramuun meeshaa biraatti kuufama.
                  </li>
                  <li>
                    Dhangala'oon qabxii danfinaa ol-aanaa qabu immoo biikarii
                    isa duraa keessatti hafa.
                  </li>
                </ul>

                <p>
                  <strong>Fakkeenya:</strong> Makaa bishaaniifi alkooholi
                  (haraqee) gargar baasuuf tajaajila.
                </p>
              </section>
              <img
                src="/dist.png" // Replace with your actual image path
                className="exam-img"
                style={{
                  width: "160%",
                  maxWidth: "800px",
                  borderRadius: "10px",
                }}
              />
              <div className="nav-buttons">
                <Link to="/2.4" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/boqonnaa2/2.6" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
            </div>
          }
        />
        <Route
          path="2.6"
          element={
            <div className="lesson-card">
              <h2>2.6. Anniisaa fi Faayidaa Isaa</h2>
              <section>
                <h3>Hiika Anniisaa</h3>
                <p>
                  Anniisaa jechuun dandeettii dalagaa dalaguu wanta tokkooti.
                  <p>
                    {" "}
                    Sochii guyyaa guyyaan rawwaannu keessatti anniisaa nu
                    barbaachisa.
                  </p>
                </p>
                <ul>
                  <p>
                    <strong>Fkn barbaachisummaa anniisaa</strong>
                  </p>
                  <li>Namni tokko dalagaa dalaguuf anniisaa barbaachisa.</li>
                  <li>
                    Anniisaan qaamni namaa itti fayyadamu nyaatarraa argama.
                  </li>
                  <li>
                    Wantoonni kan akka konkolaataa, xiyyaaraafi dooniin tokko
                    sochoo’uuf boba’aa isaan barbaachisa.
                  </li>
                  <li>
                    Hammi dalagaa wanti tokko hojjechuu danda’u hamma anniisaa
                    inni qabu irratti hundaa’a.
                  </li>
                </ul>
              </section>

              <section>
                <h3>Maddoota Anniisaa</h3>
                <p>Maddoota anniisaa garaagaraatu jiru, isaanis:</p>

                <ul>
                  <li>Peetirooliyeemii (beenziniifi naafxaa).</li>
                  <li>Gaasii uumamaafi dhagaa cilee.</li>
                  <li>Bubbee.</li>
                  <li>Aduu.</li>
                  <li>Bishaan (elektirikii irraa argamu).</li>
                  <li>Cilee (muka qoraanii).</li>
                </ul>
              </section>
              <section>
                <h3>Faayidaa Anniisaa</h3>
                <p>
                  Anniisaan jiruufi jireenya ilma namaa keessatti baay’ee
                  barbaachisaadha. Anniisaan mana keenya keessatti faayidaalee
                  garaagaraatiif oola.
                </p>
              </section>

              <section>
                <h3> Mana Keessatti</h3>
                <p>Anniisaan mana keessatti dhimmoota hedduuf nu gargaara:</p>
                <ul>
                  <li>Nyaata ittiin bilcheessuufi bishaan ittiin hoo’isuuf.</li>
                  <li>Ifa argachuufi huccuu miicame goggogsuuf.</li>
                  <li>
                    Maashinoota elektirikii kan akka{" "}
                    <strong>
                      firiijii, televizyinii, kompiitaraafi istoovii
                    </strong>{" "}
                    hojjechiisuuf.
                  </li>
                </ul>
              </section>
              <section>
                <h3> Geejjiba Keessatti</h3>
                <p>
                  Anniisaan geejjiba adda addaa keessatti gahee olaanaa qaba.
                  Meeshaaleen geejjiba anniisaa boba’aatiin yookiin elektirikaan
                  socho’an:
                </p>
                <ul>
                  <li>Konkolaataa</li>
                  <li>Doonii</li>
                  <li>Xiyyaara</li>
                  <li>Baabura</li>
                </ul>
              </section>
              <section>
                <h3>Maddoota fi Faayidaa Adda Addaa</h3>
                <ul>
                  <li>
                    <strong>Ifa Aduu:</strong> Ifa aduu irraa anniisaa ifaa
                    arganna.
                  </li>
                  <li>
                    <strong>Hoo'a:</strong> Nyaata bilcheessuufi waantota
                    garagaraa hoo'isuuf qoraan, muka cileefi elektirikii irraa
                    anniisaa arganna.
                  </li>
                  <li>
                    <strong>Industirii:</strong> Anniisaan warshaalee garagaraa
                    keessatti dhimmoota adda addaatiif oola.
                  </li>
                </ul>
                <p>
                  Fknf: Konkolaataa, Doonii, Xiyyaaraafi Baaburri anniisaa
                  boba’aatiifi elektirikaan socho’u.
                </p>
              </section>
              <img
                src="/annisaa.png" // Replace with your actual image path
                className="exam-img"
                style={{
                  width: "160%",
                  maxWidth: "800px",
                  borderRadius: "10px",
                }}
              />
              <img
                src="/anniisaa.png" // Replace with your actual image path
                className="exam-img"
                style={{
                  width: "160%",
                  maxWidth: "800px",
                  borderRadius: "10px",
                }}
              />
              <div className="nav-buttons">
                <Link to="/2.4" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/boqonnaa2/2.7" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
            </div>
          }
        />
        <Route
          path="2.7"
          element={
            <div className="lesson-card">
              <section>
                <h3>Hiikkaa Maashinoota Sasalphoo</h3>
                <p>
                  Maashinoota sasalphoo jechuun karaalee yookiin tooftalee
                  dalagaa dalagnu tokko salphisuuf nu gargaaraniidha. Dalagaa
                  dalagnu tokko haala salphaa ta’een raawwachuuf maashinoota
                  sasalphootti fayyadamna.
                </p>
              </section>

              <section>
                <h3>Faayidaa Maashinoota Sasalphoo</h3>
                <p>Maashinoonni sasalphoon faayidaalee armaan gadii qabu:</p>
                <ul>
                  <li>
                    <strong>Humna Baay’isuu:</strong> Humna sochooftuu xiqqaan
                    ba’aa guddaa sochoosuuf gargaaru.{" "}
                    <em>Fkf: Bal’iinsa habalakaa.</em>
                  </li>
                  <li>
                    <strong>Saffisa Baay’isuu:</strong> Humna sochooftuu
                    fageenya gabaabaa irratti fayyadamuun ba’aa fageenya dheeraa
                    deemsisuuf nu fayyadu. <em>Fkf: Biskileetii.</em>
                  </li>
                  <li>
                    <strong>Anniisaa Jijjiiruu:</strong> Anniisaa akaakuu tokko
                    irraa gara isa biraatti jijjiiru.
                  </li>
                  <li>
                    <strong>Kallattii Humnaa Jijjiiruu:</strong> Kallattii humni
                    itti dalagaa'u jijjiiruun hojii salphisu.{" "}
                    <em>Fkf: Puulii qeenxee dhaabbataa.</em>
                  </li>
                </ul>
                Hubachiisa: Maashinoonni anniisaa hin baay’isani; anniisaa
                akaakuu tokko irraa gara isa biraatti jijjiiru qofa.
              </section>

              <section>
                <h3>Gosoota Maashinoota Sasalphoo</h3>
                <p>Maashinoonni sasalphoon akaakuuwwan jahatti qoodamu:</p>

                <ol>
                  <li>
                    <strong>Fonqolcha (Lever)</strong>
                  </li>
                  <li>
                    <strong>Puulii (Pulley)</strong>
                  </li>
                  <li>
                    <strong>Wiiliifi ulee isaa (Wheel and Axle)</strong>
                  </li>
                  <li>
                    <strong>Iskiriwuu (Screw)</strong>
                  </li>
                  <li>
                    <strong>Bal’insa habalakaa (Inclined Plane)</strong>
                  </li>
                  <li>
                    <strong>Qottoo (Wedge)</strong>
                  </li>
                </ol>
              </section>
              <section>
                <h3>1. Bal’insa Habalakaa</h3>
                <p>
                  Dirra saanqaa ykn sibiila habalakeeffame ba’aa guddaa humna
                  sochooftuu xiqqaan ol kaasuuf nu fayyadudha.
                </p>

                <p>
                  <strong>Fakkeenya:</strong>
                </p>
                <p>
                  Namootni ba’aa ulfaataa, barmeelii bishaaniin guutame
                  konkolaataa irratti fe’uuf ykn buusuuf baachuu irra
                  muka/bilookiitti hirkifatanii dhiibuun konkolaataa irratti
                  fe’u ykn buusu.
                </p>
                <img
                  src="/balina.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>2. Fonqolcha</h3>
                <ul>
                  <li>
                    Maashinii humna xiqqaa dalageessuun dalagaan salphaatti
                    ittiin dalagamudha.
                  </li>
                  <li>
                    Meeshaa kamuu kan utubduu isaa irratti walabaan naanna’uu
                    danda’udha.
                  </li>
                </ul>
              </section>

              <section>
                <h3>Qaamoolee Fonqolchaa</h3>
                <p>
                  Fonqolchi qaamoolee baay’ee barbaachisoo ta’an sadii of
                  keessaa qaba:
                </p>

                <ul>
                  <li>
                    <strong>Humna sochooftuu (Effort):</strong> Humna
                    maashinicha irratti dalageeffamu.
                  </li>
                  <li>
                    <strong>Ba’aa (Load):</strong> Wanta maashinichi sochoosu
                    ykn muree addaan baasu.
                  </li>
                  <li>
                    <strong>Utubduu (Fulcrum):</strong> Bakka fonqolchi irratti
                    hirkatee walabaan naanna’u.
                  </li>
                </ul>
                <img
                  src="/fonq.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>Akaakuu Fonqolchaa</h3>
                <p>
                  Fonqolchi bakka utubduun, ba’aanii fi humni sochooftuu itti
                  argaman irratti hundaa’uun akaakuu sadiitti qodamu.
                </p>
              </section>

              <section>
                <h3>Fonqolcha Sadarkaa Tokkoffaa</h3>
                <p>
                  Fonqolcha sadarkaa kanaa keessatti{" "}
                  <strong>utubduun jidduu humnaa fi ba’aa</strong> oola.
                </p>

                <h4>Fakkeenya Meeshaalee:</h4>
                <ul>
                  <li>
                    <strong>Qoorbii (Mashii):</strong> Bakka ijoolleen irratti
                    taphatanii fi utubduun jidduu jiru.
                  </li>
                  <li>
                    <strong>Maqasii:</strong> Bakka sibiilli lamaan walitti
                    hidhaman (utubduun) jidduu oola.
                  </li>
                  <li>
                    <strong>
                      Burruusa (Madooshaa) ittin mismaara buqqisan:
                    </strong>{" "}
                    Bakka madooshaan lafa tuquun utubduu uumu.
                  </li>
                </ul>
                <img
                  src="/fonq1.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>Fonqolcha Sadarkaa Lammaffaa</h3>
                <p>
                  Fonqolcha sadarkaa kanaa keessatti{" "}
                  <strong>ba’aan utubduufi humna sochooftuu gidduutti</strong>{" "}
                  argama.
                </p>

                <h4>Fakkeenya Meeshaalee:</h4>
                <ul>
                  <li>
                    <strong>Kaaroollaa (Wheelbarrow):</strong> Ba'aan (meeshaan
                    fe'ame) jidduu yoo oolu, wiiliin isaa akka utubduutti, harki
                    namichaa immoo akka humna sochooftuutti tajaajilu.
                  </li>
                  <li>
                    <strong>Bantuu Qaruuraa (Bottle Opener):</strong> Qalbiin
                    (ba'aan) bantuu qaruuraa jidduu gala, gama tokkoon immoo
                    qaruuraa irratti hirkata (utubduu).
                  </li>
                </ul>
                <img
                  src="/fonq2.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>Fonqolcha Sadarkaa Sadaffaa</h3>
                <p>
                  Fonqolcha sadarkaa kanaa keessatti{" "}
                  <strong>humni sochooftuu ba’aafi utubduu gidduutti</strong>{" "}
                  argama.
                </p>

                <h4>Fakkeenya Meeshaalee:</h4>
                <ul>
                  <li>
                    <strong>Sibiila Nyaataa Ittiin Qaban (Tongs):</strong> Harki
                    keenya (humni) jidduu qaba, utubduun gama tokkoon yoo ta'u,
                    nyaatni (ba'aan) gama kaaniin argama.
                  </li>
                  <li>
                    <strong>Harkaa Namaa:</strong> Ciqileen keenya akka
                    utubduutti tajaajila, humni (muscles) jidduu jira, wanti
                    harka keenyaan baannu immoo ba'aadha.
                  </li>
                  <li>
                    <strong>Manzaa (Fishing Rod):</strong> Harki tokko akka
                    utubduutti gadi qaba, harki kaan jidduun humna kenna,
                    qurxummiin ba'aadha.
                  </li>
                </ul>
                <img
                  src="/fonq3.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>3. Qottoo</h3>
                <ul>
                  <li>
                    Meeshaa qaamni isaa gama lamaaniinuu bal’insa habalakaa
                    piriizimii rektaangulaawaa ta’ee, gama lamaanuu kofa xiqqaa
                    qabudha.
                  </li>
                </ul>

                <ul>
                  <li>
                    <strong>Fkkeenya:</strong> Maashiniin kun wanta tokko akka
                    salphaatti muruuf ykn gargar baasuuf gargaara.
                  </li>
                </ul>
                <img
                  src="/qotto.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>4. Iskiriiwuu</h3>
                <ul>
                  <li>
                    Bal’insa habalakaa wanta boca siliindarii qabu irratti
                    maramedha.
                  </li>
                </ul>

                <ul>
                  <li>
                    <strong>Faayidaa:</strong> Maashiniin kun wanta tokko
                    salphaatti uruuf ykn walitti qabsiisuuf kan tajaajiludha.
                  </li>
                </ul>
                <img
                  src="/isku.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>5. Wiilii fi Ulee Isaa</h3>
                <ul>
                  <li>
                    Geengoo puulii lama kan raadiyasiin isaanii wal caalu
                    walitti maxxanfamanii siiqqee tokko irratti naanna’uudha.
                  </li>
                </ul>

                <ul>
                  <li>
                    <strong>Faayidaa:</strong> Maashiniin kun haala salphaa
                    ta’en wanta ulfaatina guddaa qabu tokko ol-baasuf ykn gadi
                    buusuuf kan nu gargaarudha.
                  </li>
                </ul>
              </section>

              <section>
                <h3>Fakkeenya Meeshaalee</h3>
                <p>
                  Maashiniin kun jireenya guyyaa guyyaa keessatti bakka
                  hedduutti tajaajila:
                </p>
                <ul>
                  <li>
                    <strong>Bantuu hulaa (Doorknob):</strong> Wiilii (bantee)
                    naannessuun ulee (axle) xiqqaatti humna guddaa dabarsa.
                  </li>
                  <li>
                    <strong>Wiilii konkolaataa (Steering wheel):</strong> Humna
                    harka keenyaa xiqqaan konkolaataa gara barbaannetti
                    naannessuuf gargaara.
                  </li>
                  <li>
                    <strong>Wiilii biskileetii:</strong> Saffisaafi humna
                    dabarsuuf tajaajila.
                  </li>
                </ul>
                <img
                  src="/wili.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>6. Puulii</h3>
                <p>Puuliin gosa lamatu jira. Isaanis:</p>
                <ul>
                  <li>a. puulii dhaabbataa qeenxeefi</li>
                  <li>b. Puulii sochootuu qeenxee</li>
                </ul>
              </section>

              <section>
                <h3>a. Puulii Dhaabbataa Qeenxee</h3>

                <ul>
                  <li>Ba’aafi humni sochooftuu wal-qixadha.</li>
                  <li>
                    Fageenyi ba’aafi humna sochooftuun adeemamu wal-qixadha.
                  </li>
                  <li>
                    <strong>Faayidaan:</strong> Faayidaan puulii dhaabbataa
                    qeenxee kallattii humnaa jijjiruu qofaadha.
                  </li>
                </ul>
                <img
                  src="/wili1.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>
              <section>
                <h3>b. Puulii Sochootuu Qeenxee</h3>

                <ul>
                  <li>
                    <strong>Humna:</strong> Humni funyoo walakkaa ba’aa ta’a.
                  </li>
                  <li>
                    <strong>Faayidaa:</strong> Faayidaan isaanii humna
                    baay’isuudha.
                  </li>
                  <li>
                    <strong>Reeshoo:</strong> Saffisni reeshoofi baay’inni fo’aa
                    utubduu wal-qixadha.
                  </li>
                </ul>
              </section>

              <section>
                <h3>Hubannoo Gabaabaa</h3>
                <p>
                  Puulii sochootuu keessatti, puuliin sun ba'aa (load) waliin
                  sochii waan raawwatuuf, humni ba'aa sana ol-kaasuuf
                  barbaachisu harka lamaan hir'ata. Kunis hojii ulfaataa humna
                  xiqqaan hojjechuuf nu gargaara.
                </p>
                <img
                  src="/wili2.png" // Replace with your actual image path
                  className="exam-img"
                  style={{
                    width: "160%",
                    maxWidth: "800px",
                    borderRadius: "10px",
                  }}
                />
              </section>

              <div className="nav-buttons">
                <Link to="/2.6" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_xumura" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
            </div>
          }
        />
        <Route
          path="gilgaala"
          element={<div className="lesson-card">...</div>}
        />
      </Routes>
    </div>
  );
};

export default Boqonnaa2;
