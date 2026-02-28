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

const Boqonnaa4 = () => {
  return (
    <div className="chapter-page">
      <Routes>
        {/* --- : HAWAASA FI BIYYOOTA --- */}
        <Route
          index
          element={
            <div className="lesson-card">
              <h1>BOQONNAA 4</h1>
              <h2 className="g-title">
                HAWAASA NAANNOO AFRIKAA BAHAATTI ARGAMUU
              </h2>

              <section className="content-section">
                <p>
                  <strong>Hawaasa</strong> jechuun ummata biyya tokko keessa
                  jiraatu ta’ee, mootummaa mataasaa kan qabu jechuudha.
                  <p>
                    Hawaasni naannoo Afrikaa bahaatti argaman gosa afaanii fi
                    dhalootaan bakka gurguddaa afuritti qoodamu:
                  </p>
                </p>
                <ul className="info-list">
                  <li>
                    <strong>Baantuu:</strong> Keeniyaa, Taanzaaniyaa, Ugaandaa,
                    Ruwaandaa fi Buruundii keessa jiraata.
                  </li>
                  <li>
                    <strong>Seemii fi Haam/Kuush:</strong> Ertiraa, Itoophiyaa,
                    Jibuutii, Somaaliyaa, Sudaanii fi Keeniyaa keessa jiraatu.
                  </li>
                  <li>
                    <strong>Naayilootikii:</strong> Naannoo daangaa Itoophiyaafi
                    Sudaan keessa jiraatu.
                  </li>
                </ul>
              </section>
              <section className="content-section">
                <h3>Biyyoota Afrikaa Bahaatti Argaman</h3>
                <p>
                  Naannoon kun kaaba Sudaan irraa eegalee hanga kibba
                  Taanzaaniyaattiifi dhiha Sudaanii ka’ee hanga fiixee baha
                  Somaaliyaatti qabatee kan argamudha.
                </p>
                <p>Biyyoonni kunis:</p>
                {/* Applied the external CSS class for three-column layout */}
                <div className="country-grid-container">
                  <ul className="column-list">
                    <li>Itoophiyaa</li>
                    <li>Buruundii</li>
                    <li>Ertiraa</li>
                    <li>Keeniyaa</li>
                  </ul>
                  <ul className="column-list">
                    <li>Ruwaandaa</li>
                    <li>Somaaliyaa</li>
                    <li>Sudaan</li>
                    <li>Taanzaaniyaa</li>
                  </ul>
                  <ul className="column-list">
                    <li> Ugaandaa</li>
                    <li>Suudaan Kibbaa</li>
                    <li>Jibuutii</li>
                  </ul>
                </div>
              </section>
              <img
                src="/kaartaa.png"
                alt="Fakkii 4.1 Kaartaa Faca'insa Afrikaa Bahaa"
              />
              <div className="nav-buttons" style={{ marginTop: "20px" }}>
                <Link to="/" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="4.1" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        <Route
          path="4.1"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.1. Biyyoota Afrikaa Bahaatti Argaman
              </h2>
              <section className="content-section">
                <div
                  className="activity-box"
                  style={{
                    backgroundColor: "#eef7ff",
                    padding: "15px",
                    borderRadius: "8px",
                    marginBottom: "20px",
                    borderLeft: "5px solid #007bff",
                  }}
                >
                  <h4 style={{ margin: "0 0 10px 0" }}>Gocha 4.2 (Deebii)</h4>
                  <p>
                    <strong>Gaaffii:</strong> Biyyoonni Afrikaa bahaa eenyu
                    fa’i?
                  </p>
                  <p>
                    <strong>Deebii:</strong> Biyyoonni Afrikaa Bahaa kanneen
                    armaan gadii ti:
                  </p>
                  <p>
                    <em>
                      Itoophiyaa, Buruundii, Ertiraa, Keeniyaa, Ruwaandaa,
                      Somaaliyaa, Sudaan, Taanzaaniyaa, Ugaandaa, Suudaan kibbaa
                      fi Jibuutii.
                    </em>
                  </p>
                </div>
                <p>
                  Naannoon kun kaaba Sudaan irraa eegalee hanga kibba
                  Taanzaaniyaattiifi dhiha Sudaanii ka’ee hanga fiixee baha
                  Somaaliyaatti qabatee kan argamudha. Biyyoonni kunis:
                </p>
                <div className="country-grid-container">
                  <ul className="column-list">
                    <li>Itoophiyaa</li>
                    <li>Buruundii</li>
                    <li>Ertiraa</li>
                    <li>Keeniyaa</li>
                  </ul>
                  <ul className="column-list">
                    <li>Ruwaandaa</li>
                    <li>Somaaliyaa</li>
                    <li>Sudaan</li>
                    <li>Taanzaaniyaa</li>
                  </ul>
                  <ul className="column-list">
                    <li>Ugaandaa</li>
                    <li>Suudaan Kibbaa</li>
                    <li>Jibuutii</li>
                  </ul>
                </div>
              </section>
              <div className="nav-buttons" style={{ marginTop: "20px" }}>
                <Link to="/boqonnaa4" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/Gilgaala_4_1" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 4.2: BAAY'INA UMMATAA --- */}
        <Route
          path="4.2"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.2. Baay’ina Ummata Biyyoota Afrikaa Bahaa
              </h2>

              <section className="content-section">
                <p>
                  Biyyoota Afrikaa bahaa keessaa biyyi{" "}
                  <strong>bal’ina lafaa guddaa</strong> qabduufi
                  <strong> baay’ina ummataa olaanaa</strong> qabdu{" "}
                  <strong>Itoophiyadha</strong>.
                </p>

                {/* --- FULL DATA TABLE --- */}
                <div className="table-container">
                  <h4 className="table-title">
                    Gabatee 4.1: Bal’inaafi Baay’ina Biyyoota Afrikaa Bahaa
                  </h4>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Lakk</th>
                        <th>Maqaa Biyyaa</th>
                        <th>Bal’ina lafaa (km²)</th>
                        <th>Baay’ina Ummataa (Miliyoona)</th>
                        <th>Heddummina (km²)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>Buruundii</td>
                        <td>27,834</td>
                        <td>11,890,784</td>
                        <td>427</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>Ertiraa</td>
                        <td>117,598</td>
                        <td>3,546,421</td>
                        <td>30</td>
                      </tr>
                      <tr>
                        <td>3</td>
                        <td>Itoophiyaa</td>
                        <td>1,106,000</td>
                        <td>114,963,588</td>
                        <td>104</td>
                      </tr>
                      <tr>
                        <td>4</td>
                        <td>Jibuutii</td>
                        <td>23,200</td>
                        <td>988,000</td>
                        <td>43</td>
                      </tr>
                      <tr>
                        <td>5</td>
                        <td>Keeniyaa</td>
                        <td>580,367</td>
                        <td>53,771,296</td>
                        <td>93</td>
                      </tr>
                      <tr>
                        <td>6</td>
                        <td>Ruwaandaa</td>
                        <td>26,338</td>
                        <td>12,952,218</td>
                        <td>492</td>
                      </tr>
                      <tr>
                        <td>7</td>
                        <td>Somaaliyaa</td>
                        <td>637,655</td>
                        <td>15,893,955</td>
                        <td>25</td>
                      </tr>
                      <tr>
                        <td>8</td>
                        <td>Sudaan</td>
                        <td>1,886,000</td>
                        <td>43,976,000</td>
                        <td>23</td>
                      </tr>
                      <tr>
                        <td>9</td>
                        <td>Sudaan Kibbaa</td>
                        <td>644,329</td>
                        <td>11,193,725</td>
                        <td>17</td>
                      </tr>
                      <tr>
                        <td>10</td>
                        <td>Taanzaaniyaa</td>
                        <td>945,087</td>
                        <td>59,734,218</td>
                        <td>63</td>
                      </tr>
                      <tr>
                        <td>11</td>
                        <td>Ugaandaa</td>
                        <td>241,037</td>
                        <td>45,741,007</td>
                        <td>190</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="source-cite">[Source: Gabatee 4.1]</p>
                </div>

                <hr className="section-divider" />

                {/* --- FACTORS INFLUENCING POPULATION --- */}
                <div className="factors-section">
                  <h3>Sababoota Faca’insi Ummataa Wal-faana Hin Taaneef</h3>
                  <p>
                    Afrikaa bahaa keessatti faca’insi ummataa biyyoota hunda
                    keessatti walfakkaataa miti. Sababoonni dhiibbaa irra gahan
                    kanneen armaan gadiiti:
                  </p>

                  <ul className="factors-list">
                    <li>
                      <strong>Haala Qilleensa Baramaa:</strong> Namoonni naannoo
                      qilleensa jireenyaaf mijaa'aa ta'e keessa jiraachuu
                      barbaadu. Naannoolee ho'aa, gogaa, yookiin bubbeen miidhaa
                      geessisu keessatti ummanni baay'inaan hin argamu.
                    </li>
                    <li>
                      <strong>Haala Teessuma Lafaa:</strong> Naannoolee lafa
                      diriiraa, pilaatoo, fi sulullan jireenya ummataafi hojii
                      qonnaaf mijaa'oo waan ta'aniif ummanni baay'inaan keessa
                      qubata.
                    </li>
                    <li>
                      <strong>Biyyee fi Biqiloota:</strong> Naannooleen biyyee
                      gabbataafi biqiloota adda addaa qaban hojii qotiisaaf
                      mijaa'oo waan ta'aniif ummanni baay'inaan keessa jiraata.
                    </li>
                    <li>
                      <strong>Albuuda:</strong> Naannoolee qabeenyi albuudaa
                      baay’inaan keessatti argamu irratti ummanni heddumminaan
                      qubatee argama.
                    </li>
                  </ul>
                </div>
              </section>

              <div className="nav-buttons">
                <Link to="/boqonnaa4/4.2" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/Gilgaala_4_2" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 4.3: BAKKEEWWAN HAMBAALEE --- */}
        <Route
          path="4.3"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.3. Bakkeewwan Hambaalee Afrikaa Bahaa
              </h2>

              <section className="content-section">
                <p>
                  <strong>Hambaalee</strong> jechuun qabiyyeewwan aadaafi seenaa
                  ummata tokkoo ta’ee, uumamaan kan jiraniifi kan harki namaa
                  hojjete, dhalootarraa dhalootatti darbaniidha. Isaanis ijaarsa
                  adda addaa, amantii, qooqa, meeshaalee aadaa fi wantoota
                  uumamaan jiran (Fkf. masaraa, holqaa) fa'i.
                </p>

                <div className="classification-box">
                  <h3>Ramaddii Hambaalee</h3>
                  <p>Hambaaleen aadaa fi seenaa bakka lamatti qoodamu:</p>

                  <div className="heritage-grid">
                    <div className="heritage-type">
                      <h4>1. Hambaalee Hafuuraa</h4>
                      <p>
                        Hambaalee raawwii isaanii qofaan beekaman malee ijaan
                        arguufi harkaan qaqqabachuu hin dandeenyedha.
                      </p>
                      <ul>
                        <li>Haala gammachuu fi gaddi itti ibsamu</li>
                        <li>Amantii fi Afaan (qooqa)</li>
                        <li>Jaalalaafi jibba</li>
                      </ul>
                    </div>

                    <div className="heritage-type">
                      <h4>2. Hambaalee Qabatamoo</h4>
                      <p>
                        Wantoota ijaan arginuufi harkaan qaqqabachuu
                        dandeenyudha.
                      </p>
                      <div className="tag-container">
                        <span>Uffata</span> <span>Masaraa</span>{" "}
                        <span>Siidaalee</span>
                        <span>Holqa</span> <span>Laggeen</span>{" "}
                        <span>Haroowwan</span>
                        <span>Meeshaalee Qonnaa</span> <span>Gamoowwan</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p style={{ marginTop: "20px" }}>
                  Biyyoonni Afrikaa bahaa hambaalee hedduu qabaatanis, ulaagaa{" "}
                  <strong>UNESCO</strong> guutuudhaan kan galmaa’an{" "}
                  <strong>jaha (6)</strong> qofaadha. Hambaaleen kunniin
                  sululaa, gaarreen, ogummaafi bu’uuraalee misoomaa keessaatti
                  argamu.
                </p>
                <div className="table-container">
                  <h4 className="table-title">
                    Gabatee 4.2: Hambaalee Beekamoo Biyyoota Afrikaa Bahaa
                  </h4>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Lakk.</th>
                        <th>Maqaa Hambaalee</th>
                        <th>Biyya itti argaman</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>Paarkii Biyyoolessaa Sibiiloyii</td>
                        <td>Keeniyaa</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>Yaa’a Hawaas isa gadii</td>
                        <td>Itoophiyaa</td>
                      </tr>
                      <tr>
                        <td>3</td>
                        <td>Baataskaana Laallibalaa</td>
                        <td>Itoophiyaa</td>
                      </tr>
                      <tr>
                        <td>4</td>
                        <td>Fort-Jiisesii</td>
                        <td>Keeniyaa</td>
                      </tr>
                      <tr>
                        <td>5</td>
                        <td>Soongoo Minaaraa</td>
                        <td>Taanzaaniyaa</td>
                      </tr>
                      <tr>
                        <td>6</td>
                        <td>Bakka awwaalcha Kaasubii</td>
                        <td>Ugaandaa</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section>
                <h2>QAROOMINA NUUBIYAAFI AKSUM DURII</h2>
                <p>
                  Uummatoota naannoo Baha Afrikaa jiraachaa turan keessaa
                  qaroominaan sadarkaa olaanaa irra kanneen gahan keessaa
                  Nuubiyaa fi Aksum isaan gurguddoodha.
                </p>

                <h3>Qaroomina Nuubiyaa Durii</h3>
                <p>
                  Nuubiyaan yaa’a laga Naayil hordofee mootummaa Kibba Misir fi
                  Kaaba Sudaan ammaa keessatti kan argamtu ture. Qaroominni kun
                  Dh.K.D bara 5,000 keessa akka eegalame ni dubbatama.
                </p>

                <h3>Hariiroo Misir fi Nuubiyaa</h3>
                <ul>
                  <li>
                    <strong>Baballachuu Misir:</strong> Bara giddu-galeessa
                    mootummaa ishee (Dh.K.D 2040-1640) Misir daandii daldalaa
                    to'achuuf gara Nuubiyaatti baballatte.
                  </li>
                  <li>
                    <strong>Guddisa Nuubiyaa:</strong> Nuubiyaan (Kush) humna
                    horachuun Dh.K.D. bara 750 keessa Misiiriin weerartee
                    to’achuu dandeesseetti.
                  </li>
                  <li>
                    <strong>Dhiibbaa Assiriyaanotaa:</strong> Nuubiyaanonni
                    Assiriyaanotaan dhiibamanii Misir keessaa bahuun gara
                    kibbaatti deebi’aniiru.
                  </li>
                </ul>

                <h3>Mootummaa Kush fi Meero’ee</h3>
                <p>
                  Maqaan Nuubiyaa inni biroon <strong>Kush</strong> jedhama.
                  Mootummaan kun magaalaawwan gurguddoo armaan gadii
                  hundeessaniiru:
                </p>
                <table className="content-table">
                  <thead>
                    <tr>
                      <th>Magaalaa</th>
                      <th>Ibsa Ishee</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Naapaataa</strong>
                      </td>
                      <td>Teessoo mootummaa Kush ishee duraa ture.</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Meero’ee</strong>
                      </td>
                      <td>
                        Booda gara kibbaatti siquun magaalatti haaraa fi guddoo
                        hundeeffame.
                      </td>
                    </tr>
                  </tbody>
                </table>

                <blockquote>
                  <strong>Hubachiisa:</strong> Nuubiyaan oomisha sibiilaa fi
                  ijaarsa piraamidootaan qaroomina beekamaa naannoo Naayil
                  keessatti ijaarrattee turte.
                </blockquote>
              </section>
              <section className="content-section">
                <h3>Qaroomina Aksum Durii</h3>
                <p>
                  Mootummaan Aksum mootummaa yeroo dheeraaf Kaaba Itoophiyaatti
                  beekamtuu, hojii daldalaafi dabareewwaniin baayyee
                  beekamtuudha. Mootummaan kun amantii Kiristiyaanaa fudhachuuf
                  Itoophiyaa keessatti ishii jalqabaati.
                </p>
                <div className="highlight-box">
                  <h4>Mootolii fi Daldala Aksum</h4>
                  <ul>
                    <li>
                      <strong>Zoskaalees:</strong> Mootii Aksum isa jalqabaati.
                    </li>
                    <li>
                      <strong>Izaanaa:</strong> Mootii jarraa 4ffaa keessa yeroo
                      jalqabaaf amantii Kiristaanaa fudhateedha.
                    </li>
                    <li>
                      <strong>Aduuliis:</strong> Buufata daldalaa biyyoota heddu
                      walqunnamsiisu ta’uun Aksumiif haala mija’aa uumee ture.
                    </li>
                  </ul>
                  <p>
                    Aksum Hindiifi biyyoota Meediterraniyaa wajjin walqunnamtii
                    daldalaa bal’aa qabaachaa turte.
                  </p>
                </div>

                <h4>Kufaatii Aksum</h4>
                <p>
                  Aksum sababa dhiibbaa biyya alaatiin naannoo Galaana Diimaa
                  irratti raawwatamee fi fincila biyya keessaa irratti ka’een
                  kufuu dandeesseetti. Weeraramuun naannoo Galaana Diimaa
                  daldalli Aksum akka kufu taasiseera.
                </p>
              </section>

              <section className="content-section">
                <h3>Bakkeewwan Hambaalee Aadaafi Seenaa Itoophiyaa</h3>
                <p>Itoophiyaan bakkeewwan hambaalee armaan gadii qabdi:</p>

                <div className="country-grid-container">
                  <ul className="column-list">
                    <li>Siidaa Aksuum</li>
                    <li>Dallaa Jagol</li>
                    <li>Masaraa Abbaa Jifaar</li>
                    <li>Masaraa Kumsaa Moroodaa</li>
                    <li>Masaraa Faasilidas</li>
                  </ul>
                  <ul className="column-list">
                    <li> Dirree Sheek Husseen</li>
                    <li> Holqa Soof Umar</li>
                    <li>Finca’aa Soorii fi Abbayya</li>
                    <li>Haroowwan sulula qiinxamaa</li>
                    <li>Daagaa Koonsoo</li>
                  </ul>
                  <ul className="column-list">
                    <li>Dirree waraanaa Imbaaboo</li>
                    <li>Dachee laavaa Matahaaraa</li>
                    <li>Volkaanoo Ertaallee</li>
                    <li>Malkaa Qunxurree</li>
                  </ul>
                </div>
              </section>
              <img
                src="/hamba.png"
                alt="Fakkii 1.3 bakkeewwan hambaalee Afrikaa bahaa"
              />
              <div className="nav-buttons">
                <Link to="/boqonnaa4/4.3" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/Gilgaala_4_3" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        <Route
          path="4.4"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.4. Barbaachisummaa Diinagdee Hambaalee Afrikaa Bahaa
              </h2>

              <section className="content-section">
                <p>
                  Hambaaleen aadaafi seenaa madda turiizimii ta’anii tajaajiluu
                  kan danda’an naannoo argaman keessatti seenaafi aadaa ummataa
                  kan ibsan yoo ta’anidha. Kunis kan danda'amu eegumsaafi
                  kunuunsi gahaan yoo godhameefidha.
                </p>

                <div
                  className="info-box"
                  style={{ borderLeft: "5px solid #f39c12" }}
                >
                  <h4>Faayidaa Hambaalee:</h4>
                  <ul>
                    <li>
                      Sadarkaa qaroomaa fi haala jireenyaa ummanni keessa darbe
                      ibsu.
                    </li>
                    <li>Madda galii dinagdee (Turiizimii) ta'u.</li>
                    <li>
                      Madaallii qilleensaa eeguuf gargaaru (qabeenya uumamaa).
                    </li>
                    <li>
                      Bineensonni akka balaaf hin saaxilamneefi biyyeen akka hin
                      miidhamne taasisa.
                    </li>
                  </ul>
                </div>

                <p>
                  Eegumsaafi kunuunsa hambaalee seenaa keessaatti mootummaa,
                  ummanniifi kanneen isaan ilaallatu hundi gahee guddaa qabu.
                </p>
              </section>

              <section className="content-section">
                <h3>Gosa Hambaalee</h3>
                <div className="heritage-grid">
                  <div className="heritage-type">
                    <h4>Harka namaan hojjetamanii fi </h4>
                    <p>Wantootni ilma namaan hojjetaman:</p>
                    <ul>
                      <li>Masaraa moototaa</li>
                      <li>Manneen waaqeeffannaa</li>
                      <li>Bakka awwaalchaa</li>
                      <li>Siidaawwan</li>
                      <li>Qarshiifi daagaa</li>
                    </ul>
                  </div>

                  <div className="heritage-type">
                    <h4>Hambaalee Uumamaa</h4>
                    <p>Wantoota uumamaan jiran:</p>
                    <ul>
                      <li>Holqa</li>
                      <li>Laggeen</li>
                      <li>Haroowwan</li>
                      <li>Biqilootaa fi bineensota bosonaa</li>
                    </ul>
                  </div>
                </div>
              </section>
              <section className="content-section">
                <p>
                  Hambaaleen aadaafi seenaa madda turiizimii ta’anii tajaajiluu
                  kan danda’an naannoo argaman keessatti seenaafi aadaa ummataa
                  kan ibsan yoo ta’anidha. Kunis kan danda'amu eegumsaafi
                  kunuunsi gahaan yoo godhameefidha.
                </p>

                <div
                  className="info-box"
                  style={{
                    borderLeft: "5px solid #f39c12",
                    backgroundColor: "#fffcf5",
                    padding: "15px",
                  }}
                >
                  <h4>Faayidaa Hambaalee:</h4>
                  <ul>
                    <li>
                      Sadarkaa qaroomaa fi haala jireenyaa ummanni keessa darbe
                      ibsu.
                    </li>
                    <li>Madda galii dinagdee (Turiizimii) ta'u.</li>
                    <li>
                      Eegumsi qabeenya uumamaa madaallii qilleensaa akka eegamu
                      taasisa.
                    </li>
                    <li>
                      Bineensonni akka balaaf hin saaxilamneefi biyyeen lolaafi
                      qilleensaan akka hin miidhamne gargaara.
                    </li>
                  </ul>
                </div>

                <p style={{ marginTop: "15px" }}>
                  Eegumsaafi kunuunsa hambaalee seenaa keessaatti mootummaa,
                  ummanniifi kanneen isaan ilaallatu hundi gahee guddaa qabu.
                </p>
              </section>
              <div className="nav-buttons">
                <Link to="/boqonnaa4/4.3" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/Gilgaala_4_4" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        <Route
          path="4.5"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.5. Taateewwan Hambaalee Biyyoota Afrikaa Bahaa Hir’isan
              </h2>

              <section className="content-section">
                <p>
                  Hambaaleen aadaafi seenaa madda eenyummaa fi dinagdee yoo
                  ta'anillee, sababoota adda addaan miidhamaa fi hir'achaa jiru.
                  Taateewwan hambaalee kanneen hir'isan bakka gurguddaa lamatti
                  qooduun ilaaluun ni danda'ama.
                </p>

                <div className="threats-container">
                  <div className="threat-category">
                    <h3>1. Taateewwan Uumamaa</h3>
                    <p>Gochaawwan harka namaa malee uumamaan raawwataman:</p>
                    <ul className="info-list">
                      <li>
                        <strong>Lolaa fi Rooba cimaa:</strong> Siidaawwan fi
                        gamoowwan durii dhiquun yookiin diiguun hir'isuu
                        danda'u.
                      </li>
                      <li>
                        <strong>Sosocho'a Lafaa:</strong> Ijaarsaawwan seenaa
                        irratti baqaqaa uumuun akka diigaman taasisa.
                      </li>
                      <li>
                        <strong>Hoolloo fi Qilleensa:</strong> Miidhaa suuta
                        suutaa (erosion) geessisuun bifa hambaalee jijjiiru.
                      </li>
                    </ul>
                  </div>

                  <div className="threat-category">
                    <h3>2. Taateewwan Gocha Namaa</h3>
                    <p>Sababa sochiilee ilmi namaa taasisuun kan dhufan:</p>
                    <ul className="info-list">
                      <li>
                        <strong>Waraana:</strong> Naannoo waraanni jiruutti
                        hambaaleen ni barbadaa'u yookiin ni saamamu.
                      </li>
                      <li>
                        <strong>Ijaarsa Misoomaa:</strong> Karaa, gamoowwan fi
                        pirojeektonni haaraa yoo ijaaraman hambaaleen durii
                        diigamuu danda'u.
                      </li>
                      <li>
                        <strong>Hanna fi Saama:</strong> Meeshaaleen seenaa
                        gurgurtaaf jecha jiddun saamamanii biyyaa baafamu.
                      </li>
                      <li>
                        <strong>Kunuunsa Dhabuu:</strong> Bakkeewwan hambaalee
                        yoo hin qulqulleeffamneefi hin suphamne dhangala'aa fi
                        xuraawaan ni barbadaa'u.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="content-section">
                <div
                  className="activity-box"
                  style={{
                    borderLeft: "5px solid #e74c3c",
                    backgroundColor: "#fff5f5",
                  }}
                >
                  <h4>Gocha Marii</h4>
                  <p>
                    Hambaalee naannoo keesanitti argaman hir'ina irraa baraaruuf
                    gaheen keessan maali? Hiriyoota keessan waliin mari'adhaa.
                  </p>
                </div>
              </section>
              <h2 className="section-header">
                Sochiilee Dinagdee Gurguddoo Biyyoota Afrikaa Bahaa
              </h2>

              <section className="content-section">
                <p>
                  Sochiilee dinagdee bakka gurguddaa saditti qooduun ilaaluu ni
                  dandeenya. Isaanis:
                </p>
                <ul className="info-list">
                  <li>
                    <strong>Sochiilee dinagdee sadarkaa duraa:</strong> Qabeenya
                    uumamaa irratti kan hundaa’aniidha.
                  </li>
                  <li>
                    <strong>Sochiilee dinagdee sadarkaa lammafaa:</strong>{" "}
                    Oomishoota sadarkaa duraa gara meeshaalee biraatti
                    jijjiiruudha.
                  </li>
                  <li>
                    <strong>Sochiilee dinagdee sadarkaa sadaffaa:</strong>{" "}
                    Sochiilee tajaajilaa (Service sector) jedhamu.
                  </li>
                </ul>
              </section>

              <section className="content-section">
                <div
                  className="activity-box"
                  style={{
                    borderLeft: "5px solid #6f42c1",
                    backgroundColor: "#f8f0ff",
                  }}
                >
                  <h4>Gocha 4.1</h4>
                  <p>
                    Hiriyoota kee waliin yaadota armaan gadii irratti
                    mari’adhaa:
                  </p>
                  <ol>
                    <li>
                      Sochii dinagdee sadarkaa duraa, sadarkaa lammaffaafi
                      sadaffaa jechuun adda baasuun fakkeenya kennuun irratti
                      mari’adhaa.
                    </li>
                    <li>
                      Dinagdee sochiilee tajaajilaa kan jedhamu sochiilee
                      dinagdee sadarkaa kam jalatti ramadam?
                    </li>
                  </ol>

                  <div
                    className="answer-box"
                    style={{
                      marginTop: "15px",
                      borderTop: "1px dashed #6f42c1",
                      paddingTop: "10px",
                    }}
                  >
                    <p>
                      <strong>Deebii Gaaffii 2ffaa:</strong> Sochiilee
                      tajaajilaa kan jedhaman{" "}
                      <strong>Sochiilee Dinagdee Sadarkaa Sadaffaa</strong>{" "}
                      jalatti ramadamu.
                    </p>
                  </div>
                </div>
              </section>
              <section className="content-section">
                <h3>i. Sochiilee Dinagdee Sadarkaa Duraa</h3>
                <p>
                  Kanneen jedhaman: Qonna, Qurxummii kiyyeessuu, qabeenya
                  bosonaafi albuuda baasuu fa’a.
                </p>
                <div className="sub-section">
                  <h4>Qurxummii Kiyyeessuu</h4>
                  <p>
                    Taanzaaniyaa fi Ugaandaan gama kanaan fakkeenya gaariidha.
                  </p>
                  <h4>Qabeenya Bosonaa</h4>
                  <p>
                    Keeniyaa, Mozaambiik, Taanzaaniyaa fi Ugaandaan qabeenya
                    kanaan beekamoodha.
                  </p>
                </div>
              </section>
              <section className="content-section">
                <h3>ii. Sochiilee Dinagdee Sadarkaa Lammaffaa (Industirii)</h3>
                <p>
                  Maanuufaakcheriingiin meeshaalee dheedhii (qonnaa, albuuda)
                  gara meeshaalee qulqullinaafi gatii qabanitti jijjiirudha.
                </p>
                <div className="process-box">
                  <p>
                    <strong>Fakkeenyota:</strong>
                  </p>
                  <ul>
                    <li>Qamadii &rarr; Daakuu &rarr; Daabboo/Paastaa</li>
                    <li>Garbuu &rarr; Biiraa</li>
                    <li>Jirbii &rarr; Uffata</li>
                  </ul>
                </div>
                <p>
                  Industiriin GDP biyyoota Afrikaa bahaa keessatti qonnatti
                  aanee sadarkaa sadaffaarra jira.
                </p>
              </section>
              <div className="industry-types">
                <h4>Gosti industirii beekamoon Afrikaa bahaa:</h4>
                <ol>
                  <li>
                    <strong>Industirii Nyaataafi Dhugaatii:</strong> Meeshaalee
                    dheedhii qonnarraa argaman gara faayidaa dabalataatti
                    jijjiiruu.
                  </li>
                  <li>
                    <strong>Industirii Uffataa:</strong> Jirbii fi qaaccaa
                    fayyadamuudhaan uffata oomishuu.
                  </li>
                  <li>
                    <strong>Industirii Gogaa (Kal’oo):</strong> Gogaa horii
                    gaanfaa, re’eefi hoolaarraa meeshaalee oomishuu.
                  </li>
                  <li>
                    <strong>Industirii Mukaafi Bu’aa Isaa:</strong> Qabeenya
                    biqilootaa naannoo jiru irraa meeshaalee adda addaa
                    hojjechuu.
                  </li>
                  <li>
                    <strong>Industirii Qoricha Oomishuu:</strong> Fkn:
                    peenisiliiniin fungasii irraa oomishama.
                  </li>
                </ol>
              </div>
              <p style={{ marginTop: "10px" }}>
                Bara 2016-2018, Jibuutiin (19%) fi Itoophiyaan (18% bara 2018)
                guddina industiriin milkaa’aniiru.
              </p>
              <h2 className="section-header">
                iii. Sochiilee Dinagdee Sadarkaa Sadaffaa
              </h2>

              <section className="content-section">
                <p>
                  Sochiilee dinagdee sadarkaa sadaffaa kan jedhaman{" "}
                  <strong>dinagdee sochiilee tajaajilaa</strong> jedhamee
                  beekama. Sochiilee kanneen keessaa daldalafi turizimii
                  fudhachuun ilaaluu ni dandeenya.
                </p>

                <div
                  className="service-sector-box"
                  style={{
                    borderLeft: "5px solid #28a745",
                    padding: "15px",
                    backgroundColor: "#f4fff6",
                  }}
                >
                  <h4>Tajaajiloota Gurguddoo:</h4>
                  <ul className="info-list">
                    <li>
                      <strong>Daldala:</strong> Meeshaalee oomishaman
                      mamiltootaan gahuu.
                    </li>
                    <li>
                      <strong>Turizimii:</strong> Madda galii guddaa biyyoota
                      Afrikaa Bahaati.
                    </li>
                    <li>
                      <strong>Tajaajila Hawaasaa:</strong> Hoteelaa, manneen
                      ciisichaa, fi manneen rifeensaa.
                    </li>
                    <li>
                      <strong>Misooma Bu’uuraa:</strong> Daandii, humna ibsaa,
                      bilbilaa fi bishaan qulqulluu.
                    </li>
                  </ul>
                </div>

                <div
                  className="impact-note"
                  style={{ marginTop: "20px", fontStyle: "italic" }}
                >
                  <p>
                    Hambaaleen naannoo jiran tajaajiloota akka hoteelaa fi bakka
                    ciisichaa hojjechiisuun ummataaf carraa hojii bal'aa uumu.
                  </p>
                </div>
              </section>
              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/boqonnaa4/4.4" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/boqonnaa4/4.6" className="g-btn-primary">
                  4.6 &rarr;
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 4.6 & 4.7: DINAGDEE FI TURIIZIMII --- */}
        <Route
          path="4.6"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                4.6. Bakkeewwan Beekamoo Turiizimii Afrikaa Bahaa
              </h2>

              <section className="content-section">
                <p>
                  Naannoon Afrikaa bahaa hambaalee aadaafi uumamaa hedduu qaba.
                  Hambaaleen kunniin madda galii turiizimii ta’uun guddina
                  dinagdee biyyoota naannichaaf gahee guddaa taphatu.
                </p>

                <div className="heritage-table">
                  <h4>Gabatee 4.2 Hambaalee beekamoo biyyoota Afrikaa bahaa</h4>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Lakk.</th>
                        <th>Maqaa Hambaalee</th>
                        <th>Biyya itti argaman</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>Paarkii Biyyooleessaa Sibiiloyii</td>
                        <td>Keeniyaa</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>Yaa’a Hawaas isa gadii</td>
                        <td>Itoophiyaa</td>
                      </tr>
                      <tr>
                        <td>3</td>
                        <td>Baataskaana Laallibalaa</td>
                        <td>Itoophiyaa</td>
                      </tr>
                      <tr>
                        <td>4</td>
                        <td>Fort-Jiisesii</td>
                        <td>Keeniyaa</td>
                      </tr>
                      <tr>
                        <td>5</td>
                        <td>Soongoo Minaaraa</td>
                        <td>Taanzaaniyaa</td>
                      </tr>
                      <tr>
                        <td>6</td>
                        <td>Bakka awwaalcha Kaasubii</td>
                        <td>Ugaandaa</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Faayidaa Bakkeewwan Turiizimii</h3>
                <ul className="info-list">
                  <li>
                    Mootummaafi ummata naannoo jiraniif madda galii ta’anii
                    tajaajilu.
                  </li>
                  <li>
                    Hawaasa naannootiif tajaajiloota akka hoteelaa, bakka
                    ciisichaa, fi manneen rifeensaa irratti carraa hojii uumu.
                  </li>
                  <li>
                    Misooma bu’uuraalee kan akka daandii, humna ibsaa, toora
                    bilbilaa, fi bishaan qulqulluu akka babal’atan godhu.
                  </li>
                  <li>
                    Qabeenyi uumamaa, bineensonni bosonaa, fi biqiloonni akka
                    eegumsa argatan gargaaru.
                  </li>
                </ul>

                <div
                  className="warning-box"
                  style={{
                    borderLeft: "5px solid #dc3545",
                    padding: "10px",
                    backgroundColor: "#fff5f5",
                  }}
                >
                  <p>
                    <strong>Hubachiisa:</strong> Bakkeewwan hambaalee kunniin
                    ijaarsa bu’uuraalee misoomaa harka hin qabneen, faalama
                    naannootiin, fi kunuunsa gahaa dhabuun miidhamuu danda’u.
                  </p>
                </div>
              </section>
              <section className="content-section">
                <p>
                  Biyyoota Afrikaa bahaa keessatti sochiin dinagdee guddaan
                  qonna ta’uyyuu, sochiin tajaajilaa (dinagdee sadarkaa
                  sadaffaa) bakka guddaa qaba. Dameen kun qonnatti aanee humna
                  guddaan dabalaa jira.
                </p>

                <div className="service-stats-box">
                  <h4>Gumaacha Damee Turiizimii (Fkn. 2019):</h4>
                  <ul>
                    <li>
                      <strong>Itoophiyaa:</strong> Turistoota 812,000; Galii
                      Doolaara Ameerikaa biliyoona 3.55.
                    </li>
                    <li>
                      <strong>Taanzaaniyaa:</strong> 10.7% galii biyyaa Doolaara
                      Ameerikaatiin.
                    </li>
                    <li>
                      <strong>Keeniyaa:</strong> 10.3% galii biyyaa Doolaara
                      Ameerikaatiin.
                    </li>
                  </ul>
                </div>

                <div className="service-list-container">
                  <h4>Dameewwan Tajaajilaa Gurguddoo:</h4>
                  <div className="tag-container">
                    <span>Daldala</span> <span>Turiizimii</span>{" "}
                    <span>Geejjiba</span>
                    <span>Barnoota</span> <span>Fayyaa</span>{" "}
                    <span>Hoteela</span>
                  </div>
                </div>

                <p style={{ marginTop: "20px" }}>
                  Walumaa galatti, biyyoonni akka{" "}
                  <strong>
                    Taanzaaniyaa, Keeniyaa, Ugaandaa fi Itoophiyaa
                  </strong>{" "}
                  gama kanaan warra caalmaa qabaniidha.
                </p>
              </section>
              <div className="nav-buttons">
                <Link to="/boqonnaa4/4.5" className="g-btn-secondary">
                  &larr; Duubatti
                </Link>
                <Link to="/boqonnaa4/gilgaala" className="g-btn-primary">
                  Itti Aanu &rarr;
                </Link>
              </div>
            </div>
          }
        />
        {/* --- GILGAALA XUMURAA --- */}
        <Route
          path="gilgaala"
          element={
            <div className="lesson-card">
              <h2 className="section-header">Gilgaala Xumuraa Boqonnaa 4</h2>
              <div className="quiz-section" style={{ textAlign: "left" }}>
                <h3>I. Dhugaa yookaan Soba</h3>
                <ol>
                  <li>
                    Ummatni Baantuu hawaasa naannoo Keeniyaa qofatti argamudha.
                    (<strong>Soba</strong> - Taanzaaniyaa fi Ugaandaas ni
                    dabalata)
                  </li>
                  <li>
                    Holqi hambaalee uumamaa keessaa tokkodha. (
                    <strong>Dhugaa</strong>)
                  </li>
                </ol>

                <h3 style={{ marginTop: "20px" }}>II. Walitti Firoomsi</h3>
                <p>
                  6. Hambaalee qabatamoo &rarr; <strong>C. Gamoo</strong>
                </p>
                <p>
                  7. Turiizimii &rarr; <strong>D. Sochii yeroo boqonnaa</strong>
                </p>
                <p>
                  8. Industirii &rarr; <strong>B. Uffata oomishuu</strong>
                </p>

                <h3 style={{ marginTop: "20px" }}>III. Filannoo</h3>
                <p>
                  <strong>11. Dirreen Sheek Husseen eessatti argama?</strong>
                </p>
                <p>
                  Deebii: <strong>B. Itoophiyaa</strong>
                </p>
              </div>

              <div className="nav-buttons" style={{ marginTop: "30px" }}>
                <Link to="/boqonnaa4/4.6" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/boqonnaa5" className="g-btn-primary">
                  Boqonnaa 5 →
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

export default Boqonnaa4;
