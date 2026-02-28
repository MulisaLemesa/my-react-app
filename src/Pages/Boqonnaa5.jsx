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

const Boqonnaa5 = () => {
  return (
    <div className="chapter-page">
      <Routes>
        {/* --- 5.1: HIV/AIDS --- */}
        <Route
          index
          element={
            <div className="lesson-card">
              <h1>BOQONNAA 5</h1>
              <h2 className="g-title">
                5.1. HIV/AIDS Biyyoota Afrikaa Bahaa Keessatti
              </h2>
              <section className="intro-section">
                <p>
                  <strong>AIDS</strong>’n gabaajeen kan barreeffame yoo ta’u,
                  innis Afaan Ingliziin{" "}
                  <em>‘Acquired Immuno Deficiency Syndrome’</em> jedhama.
                  <strong> ‘Immuno-deficiency’</strong> jechuunis dandeettii
                  qaamni keenya dhukkuba of irraa ittisuu dadhabuu jechuudha.
                </p>
                <p>
                  <strong>‘Immunity’</strong> jechuun dandeettii uumamaa qaamni
                  keenya weerara baakteeriyaa, vaayiraasiifi dhukkuboota biroof
                  akka hin saaxilamneef ittisuun fayyummaa namaa eegudha.
                </p>
              </section>
              [Image of the HIV virus structure]
              <section className="how-it-works">
                <h3>HIV’n Akkamiin Dhukkuba Nama Qabsiisa?</h3>
                <ul>
                  <li>
                    Qabsiistuun dhukkuba kanaa vaayirasii <strong>HIV</strong>{" "}
                    jedhamudha.
                  </li>
                  <li>
                    HIVn dirra seelota dhiiga adii irratti maxxanee seelii
                    keessa seenuun, amala seelii sana fakkaatee pirootiinii
                    mataa isaa uummata.
                  </li>
                  <li>
                    Pirootiiniin oomishame kun seelii keessatti HIV haaraatti
                    ijaarama.
                  </li>
                  <li>
                    HIVn haaraan kun seeliirraa cituun seelii biroo weerara; kun
                    immoo hubaatii seelotaa fida.
                  </li>
                </ul>
              </section>
              <section className="impact-section">
                <h3>Dhiibbaa HIV/AIDS Afrikaa Bahaa Keessatti</h3>
                <p>
                  Gabaasni Baankii Addunyaa (2002) akka ibsutti, HIV/AIDSn irra
                  caalaatti kan hubaa jiru biyyoota Afrikaa gammoojjii Sahaaraa
                  gadii ti.
                </p>

                <div className="data-box">
                  <strong>Ragaalee Murteessoo:</strong>
                  <ul>
                    <li>
                      Namoota qabaman keessaa walakkaa ol kanneen ta’an
                      dargaggoota (waggaa 15-24).
                    </li>
                    <li>
                      Itoophiyaan biyyoota dhukkuba kanaan baay’ee miidhaman
                      keessaa ishee tokkoodha.
                    </li>
                    <li>
                      Lakkoofsi daa’imman abbaa fi haadha malee hafanii
                      Itoophiyaatti:
                      <ul>
                        <li>Bara 2001: Miliyoona 1.2</li>
                        <li>Bara 2014: Miliyoona 2.5</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </section>
              <div className="info-box">
                <strong>Ittisa:</strong> Of-eeggannoo gochuu, qoricha (ART)
                hordofuu fi qorannoo dhiigaa taasisuun barbaachisaadha.
              </div>
              <section className="impact-development">
                <h3>Dhiibbaa HIV/AIDS Misooma Irratti Qabu</h3>
                <ul>
                  <li>
                    Akka biyyaatti qusannaafi inveestimantii jiru ni xiqqeessa.
                  </li>
                  <li>Baasii seektara fayyaa ol kaasa.</li>
                  <li>
                    Oomishtummaa hir’isuun galii biyyattiin argattu ni
                    xiqqeessa.
                  </li>
                  <li>Daa’imman maatii malee hambisa.</li>
                  <li>
                    Hirmaannaa barattootaa manneen barnootaa keessatti ni
                    xiqqeessa.
                  </li>
                </ul>
              </section>
              <section className="symptoms-section">
                <h3>
                  Mallattoowwan Gurguddoon Nama HIV/AIDS qabame Irratti Mul’atu
                </h3>
                <ul>
                  <li>Yeroo gara yerootti ho’i qaamaa dabalaa deemuu</li>
                  <li>Dafqi halkan namatti heddummaachuu</li>
                  <li>Of dadhabuu, humna dhabuu</li>
                  <li>Ulfaatinni qaamaa ariitiin hir’achuu</li>
                  <li>Garaa kaasaan yeroo dheeraa qunnamuu fa’a</li>
                </ul>
              </section>
              <section className="transmission-section">
                <h3>Karaalee Dhukkubni HIV/AIDS Ittiin Daddarbu</h3>
                <ul>
                  <li>
                    Meeshaalee dhiiga HIV faalameen dhiiga dabarsuu, baqaqsanii
                    hodhuu, ilkaan buqqisuu, qoricha dhiiga keessatti dabarsuu
                  </li>
                  <li>
                    Nama vaayirasii HIV’n qabamee irraa dhiiga fudhachuu yookiin
                    waltuttuqiin.
                  </li>
                  <li>Walqunnamtii saalaa daangaa hin qabne raawwachuun</li>
                  <li>Wantoota qara qaban waliin fayyadamuun</li>
                  <li>
                    Haadharraa gara daa’imaatti: Gadameessa keessatti karaa
                    hidda handhuuraa, yeroo da’umsaafi harma hoosisuun
                  </li>
                </ul>
              </section>
              <section className="prevention-section">
                <h3>Akkaataa Ittiin HIV/AIDS Ittifamuu Danda’u</h3>
                <p>
                  HIV/AIDS ittisuu keessatti ga’ee guddaa kan qabu jijjiirama
                  amalaa hawaasichaafi namni dhuunfaan horachuu qabuu dha. Kana
                  jechuun:
                </p>
                <ul>
                  <li>
                    Jireenya ofii keessatti amala gochaalee saalaan walqabatan
                    irratti jijjiiramuu
                  </li>
                  <li>
                    Tamsa’ina HIV/AIDS dhaabuu fi cabsuu keessatti maal na
                    galchee dhiisuu
                  </li>
                  <li>
                    Balaan HIV/AIDSn dhufu walxaxaa ta’uu isaa hubachuu,
                    hubachiisuu, hojiin agarsiisuu.
                  </li>
                  <li>
                    Dhiiga nama vaayirasii HIV’n qabamee (dhiiga hin qoratamne)
                    fudhaachuu yookiin tuttuquu irraa of qusachu.
                  </li>
                  <li>Meeshaalee qara qaban waliin itti faayyadamuu dhiisuu</li>
                  <li>
                    Haadhooliin HIV qaban yoo ulfaa’an gara mana yaalaatti
                    deemuun daa’ima isaaniif of eeggannoo gochuu
                  </li>
                  <li>
                    Gaa’ela dura saal-qunnamtii raawwachuurraa of quusachufi
                    kkfa’adha
                  </li>
                </ul>
              </section>
              <div className="nav-buttons">
                <Link to="/5.1" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_5_1" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />
        {/* --- 5.2: ITTI FAYYADAMA QORICHA KEEMIKAALAA --- */}
        <Route
          path="5.2"
          element={
            <div className="lesson-card">
              <section className="definition-section">
                <h1>
                  5.2. Magaalaa Keenyaa Keessatti Itti Fayyadama Qorichaafi
                  Keemikaalaa
                </h1>
                <p>
                  <strong>Qoricha/Keemikaala:</strong> Jechuun keemikaala ta’ee
                  qaama namaafi qaamoota sirna hargansuu irratti miidhaa
                  geessisanidha. Haata’u malee, qorichoonnii qorannoo
                  labiraatooriin qoratamanii faayidaaf oolaniis ni jiru.
                </p>
                <p>
                  Qorichoonni qorannoon ala fudhataman qorichoota araada namatti
                  qabsiisaniifi sammuu namaa hadoochan jedhamuun beekamu.
                </p>
              </section>

              <section className="impact-section">
                <p>
                  Qoricha hin eeyyamamne fayyadamuudhaan, namoonni dandeettii
                  isaanii akka hin dhugoomsine /humna keessa isaanii guutummaan
                  akka hin mul’isne kan isaan ittisuufi guddina hawaasaafis
                  gufuu ta’an jiru.
                </p>
                <blockquote>
                  Gabaabumatti qorichaawwan kunniin, fayyadamtoota, maatii,
                  ummataafi hawaasa irratti rakkoo hamaa kan geessisanidha.
                </blockquote>
              </section>

              <section className="types-section">
                <h3>
                  Gosoota Qorichoota /Keemikaalota Sammuu Namaa Hadoochanii
                </h3>
                <p>Gosoonni keemikaalaa beekamoon kanneen arman gadiiti:</p>
                <ol>
                  <li>Jimaa (Caatii)</li>
                  <li>Tamboofi dhugaatii alkoolii</li>
                  <li>Hashiishii</li>
                  <li>Kookeeyin</li>
                  <li>Heeroyiin</li>
                  <li>Seedatibees</li>
                  <li>Kanaabiis</li>
                </ol>
              </section>

              <section className="local-context">
                <p>
                  Kanneen keessaa akka <strong>magaalaa Finfinneetti</strong>{" "}
                  hedduu beekamoo kan ta’an jimaa, tamboo xuuxuu, dhugaatii
                  alkoolii, hashiishiifi kanaabiisii yommuu ta’u kanneen biroos
                  darbee darbee ni jira.
                </p>
              </section>
              <section className="khat-information">
                <h3>Jimaan / caatiin/</h3>
                <ul>
                  <li>
                    Akkaataa dhaabbata fayyaa addunyaatti (WHO) qorichooti jaboo
                    (Hard Drugs) jalatti ramadama.
                  </li>
                  <li>
                    Keemikaala ‘Kaatoonii’ sammuu garmalee dadammaqsu/ kakaasuu/
                    of keessaa qaba.
                  </li>
                  <li>
                    Magaalaa keenya keessatti bal’inaan itti fayyadamni isaa
                    sadarkaa guddaa irratti argama.
                  </li>
                </ul>
              </section>

              <section className="substance-abuse-impact">
                <h3>
                  Tamboo Xuuxuufi Dhugaatii Alkoolii Dhuguudhaan Miidhaa Dhufu
                </h3>
                <ul>
                  <li>
                    Nyaata hamma barbaadamu gad-nyaachuu/ hirdhina nyaataa/.
                  </li>
                  <li>Dhukkuba kaansarii sombaa fida.</li>
                  <li>Dhibeewwan sombaa.</li>
                  <li>Dhukkuba onnee fida.</li>
                  <li>Dhukkubaa istirookii (sammuu).</li>
                  <li>Rakkoo Ulaa gadaamessaa irraatti rakkoo fidu.</li>
                  <li>Dhaaba rajiijii, garaachaa fi kkfa’adha.</li>
                  <li>Deddeebi’anii dhukkuba sammuun dararamuu.</li>
                  <li>Balaa HIVfi dhibee qaama saalaaf saaxilamuu.</li>
                  <li>Dhibee tiruu (dhukkuba tiruu/ hepatitisi B fi C).</li>
                </ul>
              </section>
              <section className="drug-usage-reasons">
                <h3>
                  Namoonni Maaliif Qoricha/ Keemikaala hin Eeyyamamne Fayyadamu?
                </h3>
                <p>Sababoota gurguddoo namoonni tamboo xuuxuu itti jalqaban:</p>
                <ul>
                  <li>
                    Akka furmaataatti godhanii fudhachuu (Dhiphina sammuufi
                    aariif).
                  </li>
                  <li>
                    Mallattoo ga’eessummaa of danda’uu, bilisummaa sammuufi
                    ammayyummaatti ilaaluudhaan.
                  </li>
                  <li>Dhiibbaa hiriyyootafi maatii.</li>
                </ul>
              </section>

              <section className="physical-harm">
                <h3>
                  Miidhaa Waliigalaa Qorichootafi Keemikaala Seeraan
                  Dhorkamaniity
                </h3>
                <h4>1. Miidhaa qaamaa:</h4>
                <ul>
                  <li>Jeequmsa sammuu irratti miidhaa guddaa fidu.</li>
                  <li>Dhukkuba qaamaa fi haala hojii qaamaa dadhabsiisuu.</li>
                  <li>Jeequmsa hirribaa namatti fiduu.</li>
                  <li>
                    Dandeettii waa adda baasuu, hubannoo, xiyyeeffannaa fi
                    fedhii qaama ofii to’achuu irratti rakkoo fiduu.
                  </li>
                  <li>
                    Sammuu hadoocha (Fknf tamboo, alkooliifi keemikaala biroo).
                  </li>
                </ul>
                <h4>2. Miidhaa hawasummaa:</h4>
                <ul>
                  <li>Aadaa/duudhaa/, haala jireenyaafi dinagdee hubuu.</li>
                  <li>Sirna baruufi barsiisuuf gufuu ta’uu.</li>
                  <li>
                    Hawaasa keessatti walitti bu’iinsa ykn wal dhabdee uumuu.
                  </li>
                  <li>
                    Yakkoota garaagaraa dalaguu- yaalii of ykn nama biroo
                    ajjeesuu.
                  </li>
                </ul>
              </section>
              <section className="reduction-strategies">
                <h3>
                  Karaa Ittiin Miidhaa Keemikaalaafi Qoricha Seeraan Alaa Irraa
                  Dhufu Hir’isan
                </h3>
                <p>
                  Fayyadamni qoricha seeraa alaa guddina/ babal’ina/
                  magaalootaa, industiriifi baay’ina ummataa waliin dabalaa
                  deema. Finfinnee keessatti rakkoon kun bifa weeraraan
                  tatamsa’uun abdi boriirra balaa uumaa jira. Kana hambisuuf
                  qaamni mootummaa, miti-mootummaa, hawaasni, manneetiin
                  barnootaa fi maatiin hariiroo cimsuun irratti duuluu qabu.
                </p>
              </section>
              {/* SECTION 6: Group Activity */}
              <section
                style={{
                  padding: "20px",
                  backgroundColor: "#ebf8ff",
                  borderRadius: "8px",
                  border: "2px solid #3182ce",
                }}
              >
                <h2 style={{ color: "#2c5282" }}>Gocha 5.1 (Group Activity)</h2>
                <p style={{ fontWeight: "bold" }}>Gaaffii Marii:</p>
                <p>
                  Magaala keessa jiraattutti waa’ee qoricha ykn keemikaala
                  sammuu namaa hadoochaniifi miidhaa biroo geessisan irratti
                  mari’adhaa.
                </p>
              </section>
              <div className="nav-buttons">
                <Link to="/boqonnaa5/5.2" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_5_2" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 5.3: BARMAATILEE MIIDHAA GEESSISAN --- */}
        <Route
          path="5.3"
          element={
            <div className="lesson-card">
              <h2 className="section-header">
                5.3. Magaalaa Keenya Keessatti Barmaatilee Miidhaa Geessisan
              </h2>
              <section className="general-impact">
                <p>
                  Itoophiyaa keessatti barmaatileen miidhaa fidaniifi dhibeewwan
                  adda addaaf nama saaxilan baadiyyaafi magaalaa biyya keenyaa
                  keessatti ijjoollee, dubartootaafi daa’ immaan baay’ee kan
                  miidheefi hanga barnoota isaanii addaan kutuutti (dhaabuutti)
                  kan geessisedha.
                </p>
                <p>
                  Kana maalees miidhaa hawaasaa, dinaagdeefi rakkoo xiin-sammuu
                  namaa irratti miidhaa hagana hin jedhamne kan geessisedha.
                </p>
              </section>

              <section className="harmful-practices-list">
                <h3>
                  Barmaatileen dubartootaafi daa’immaanirratti miidhaa geessisan
                </h3>
                <p>
                  Hedduu yoo ta’an illee isaan keessaa muraasni kanneen armaan
                  gadiiti:
                </p>
                <ol>
                  <li>Umrii malee heerumsiisuu</li>
                  <li>Kittaana Dubaraa</li>
                  <li>Butii</li>
                  <li>Ilkaan daa’immaanii gubuufi’i.fi</li>
                </ol>
              </section>

              <section className="early-marriage-impact">
                <h3>1. Umrii malee heerumsiisuu (gaa’ ela ijoollummaa)</h3>
                <p>
                  Rakkoowwan daa’imummaan heerumuun wal qabatan baay’ee ta’uu ni
                  danda’u. Isaan keessaa muraasni:
                </p>
                <ul>
                  <li>Carraa barnoota shamarranii gubuu</li>
                  <li>Hirkattummaa dubartootaa fiduu (babal’isuu)</li>
                  <li>Yeroo da’umsaa dhiigni garmalee dhangala’uu</li>
                  <li>Mirga daa’immanii ykn shamarranii sarbuu</li>
                  <li>Dhukkuboota adda addaaf saaxiluu</li>
                  <li>Abbaa manaa hiikuu</li>
                  <li>Dinagdee biyyaa irraatti miidhaa fiduufi kkf fa’a</li>
                </ul>
              </section>
              <section style={{ marginBottom: "30px" }}>
                <h3>2. Kittaana shamarranii (Dhaqna qabaa)</h3>
                <p>Miidhaawwan qaamaa shamarran kittaanuun dhufan:</p>
                <ul>
                  <li>Dhangala’uu dhiigaa</li>
                  <li>
                    Qaamni saalaa madaa’uudhaan fincaan to’achuu dadhabuufi
                    dahuumsarratti rakkoo fiduu
                  </li>
                  <li>Dhukkuba akka HIVf saaxilamuufi kk fa’adha</li>
                </ul>
              </section>
              <section style={{ marginBottom: "30px" }}>
                <h3>3. Butii</h3>
                <p>
                  <strong>Miidhaa Qaamaa:</strong> Dhiiguu yookiin madaa’uu,
                  du’a shamarranii fiduu, hir’ina qaamaafi kkfa’adha.
                </p>
                <p>
                  <strong>Miidhaa Xiin-sammuu:</strong> Gadi aantummaan of
                  ilaaluu, dhiira hunda jibbuu, gammachuu dhabuu fi kkfa’a.
                </p>
                <p>
                  <strong>Miidhaa Hawaasummaa:</strong> Caarraa barnootaafi
                  hojii dhabuu, karoora malee da’umsaaf saaxilamuu, baballachuu
                  yakkaafi sarbamuu mirga namummaa.
                </p>
              </section>
              <section style={{ marginBottom: "30px" }}>
                <h3>4. Ilkaan daa’immaanii gubuu</h3>
                <p>
                  Ilkaan daa’immanii gubuun miidhaa dhukkuba ilkaaniifi
                  dhukkuboota biraaf isaan saaxila. Barattoonni, abbootiin
                  gadaa, abbootiin amantiifi jarsooleen biyyaa barmaatilee
                  miidhaa daa’immaniifi shamarran irratti fidan dhaabuurratti
                  hojjachuun murteessaadha.
                </p>
              </section>
              <div className="nav-buttons">
                <Link to="/boqonnaa5/5.3" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_5_3" className="g-btn-primary">
                  Itti Aanu →
                </Link>
              </div>
              <Footer />
            </div>
          }
        />

        {/* --- 5.4: HONGEEFI BEELA --- */}
        <Route
          path="5.4"
          element={
            <div className="lesson-card">
              <h2 className="section-header">5.4. Hongeefi Beela</h2>
              <section
                style={{
                  marginBottom: "30px",
                  borderBottom: "2px solid #ddd",
                  paddingBottom: "20px",
                }}
              >
                <h2 style={{ color: "#2c3e50" }}>
                  5.4.1 Hiikkaa Hongee fi Beelaa
                </h2>

                <div style={{ marginBottom: "20px" }}>
                  <p>
                    <strong>Hongeen</strong> hanqina roobatiin kan dhufu yommuu
                    ta’u, kunis yeroo roobni waqtii itti eegamu bira darbee
                    dheerachuun jiidhinsi dhabamee hammi ho’aa dabaluun
                    dhufudha.
                  </p>
                  <p>Karaa biratin hongeen laggeenfi lafti margaa goguudha.</p>
                  <p>
                    Kun immoo beelaan dhumuu beeyiladootaafi bineensota bosonaa
                    fida. Sababa kanaan dhalli namaas beela hamaaf saaxilamuun
                    naannoo ykn magaalaa keessa jiraatan gadhiisanii godaanu.
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: "#fdf2f2",
                    padding: "15px",
                    borderRadius: "8px",
                    border: "1px solid #f8d7da",
                    marginBottom: "20px",
                  }}
                >
                  <p>
                    <strong>Walumaagalatti beela jechuun:</strong> Sababa hongee
                    irraa kan ka’e namoonni, beeyiladoonnifi bineensonni waan
                    nyaataniifi dhugan dhabanii naannoo jiraatan irraa
                    godaanuufi lubbuun isaanii darbuu jechuudha.
                  </p>
                  <p
                    style={{
                      fontStyle: "italic",
                      color: "#c0392b",
                      marginTop: "10px",
                    }}
                  >
                    Fkf: Hongee bara 2021fi 2022 Itoophiyaa naannoo Oroomiyaa
                    keessatti mul’atan.
                  </p>
                </div>

                {/* Fakkii Hongee fi Miidhaa Isaa */}
                <div style={{ textAlign: "left", marginTop: "20px" }}>
                  <img
                    src="/hongee.png"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#666",
                      marginTop: "5px",
                    }}
                  ></p>
                </div>
              </section>
              <div
                style={{
                  padding: "20px",
                  fontFamily: "Arial, sans-serif",
                  color: "#333",
                  lineHeight: "1.6",
                }}
              >
                {/* SECTION 5.4.2: Sababaafi Miidhaa Hongee Afrikaa Bahaa */}
                <section
                  style={{
                    marginBottom: "30px",
                    borderBottom: "2px solid #ddd",
                    paddingBottom: "20px",
                  }}
                >
                  <h2 style={{ color: "#2c3e50" }}>
                    5.4.2 Sababaafi Miidhaa Hongee Afrikaa Bahaa
                  </h2>

                  <p>
                    Sababni hongee inni tokko jeeqamuu madaala uumamaati. Kunis
                    namoonni fedhii isaanii guuttachuuf jecha yeroo gara
                    yerootti biqiloota ciruun ykn maancaasuun dhimma
                    garaagaraatiif itti fayyadamu.
                  </p>

                  <div
                    style={{
                      backgroundColor: "#f0f4f8",
                      padding: "15px",
                      borderRadius: "8px",
                      marginTop: "15px",
                    }}
                  >
                    <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
                      Haallan manca’insa qabeenya uumamaa bosonaatiif sababa
                      ta’an keessaa fedhiin ummataa dabaluu:
                    </p>
                    <ul style={{ listStyleType: "none", paddingLeft: "10px" }}>
                      <li>► Fedhii muka qoraaniif</li>
                      <li>► Ijaarsa adda addaaf</li>
                      <li>► Babaldhifannaa lafa qotiisaf</li>
                      <li>
                        ► Bakka mana jireenyaaf jecha bosona ciruufi gubuu fi
                        kkfa’adha
                      </li>
                    </ul>
                  </div>
                </section>

                {/* SECTION: Miidhaa fi Jijjiirama Qilleensaa */}
                <section style={{ marginBottom: "30px" }}>
                  <p>
                    Gochaawwan qabeenya bosonaa mancaasuun raawwaatu kun immoo
                    jijjiirama haala qilleensa baramaa, haramee baduu biyyee
                    gabbataafi madaallii dhabuu naannoo uumamaaf sababa
                    guddaadha.
                  </p>

                  <p style={{ marginTop: "15px" }}>
                    Kunis akka Afrikaa bahaatti haphachuu bosonaa, hir’ina
                    roobaafi dabalaa dhufuu teempireecharaa uumuun jijjiirama
                    qilleensa baramaa naannoo Afrikaa bahaa keessatti yeroo
                    ammaa bal’inaan mul’achaa jiruuf sababa ta’eera.
                  </p>
                </section>

                {/* SECTION: Saaxilamummaa Hawaasaa */}
                <section
                  style={{
                    backgroundColor: "#fff5f5",
                    padding: "20px",
                    borderRadius: "8px",
                    border: "1px solid #feb2b2",
                  }}
                >
                  <p>
                    Haalli jireenya ummata Afrikaa bahaa horsiisee bulaafi
                    qotiisa qotuu irratti kan hundaa’e ta’ee heddumminaan rooba
                    uumamaa irratti waan hundaa’eef hammi roobaa hir’achuufi
                    teempirecharri ol ka’uun hawaasa naannoo kanaa balaa
                    hongeefi beelaaf saaxila.
                  </p>
                </section>
              </div>
              {/* SECTION: Rakkoollee Hongeefi Beelaan Dhufan */}
              <section
                style={{
                  backgroundColor: "#fff7ed",
                  padding: "20px",
                  borderRadius: "10px",
                }}
              >
                <h2 style={{ color: "#c2410c" }}>
                  Rakkoollee Hongee fi Beelaan Dhufan
                </h2>
                <ul>
                  <li>Rooba walitti fufaa ta’e dhabuu.</li>
                  <li>
                    Adda citiinsa haala jireenyaa Fkf: Oomisha qonnaa, daldala,
                    barnootaafi faca’iinsa maatii.
                  </li>
                  <li>Gatiin nyaataafi dhugaatii dabaluu.</li>
                  <li>Walitti bu’insa ummataa.</li>
                  <li>Dhumaatiifi godaansa lubbu-qabeeyyii baay’isuu.</li>
                  <li>Miidhaa diinagdee biyyaafi kkfa’a.</li>
                </ul>
                <p style={{ fontWeight: "bold", marginTop: "15px" }}>
                  Kanaafuu dhalli namaa qabeenya uumamaatti yoo sirnaan kan hin
                  fayyadamne ta’e hongeefi beelaaf waan saaxilamuuf qabeenya
                  uumamaa kunuunsuufi sirnaan itti fayyadamuu qabna.
                </p>
              </section>
              <div
                style={{
                  padding: "20px",
                  fontFamily: "Arial, sans-serif",
                  color: "#333",
                  lineHeight: "1.6",
                }}
              >
                {/* SECTION 5.4.3: Afrikaa Bahaa Keessatti Bakka Hongeen Itti Baay’atu */}
                <section
                  style={{
                    marginBottom: "40px",
                    borderBottom: "2px solid #eee",
                    paddingBottom: "20px",
                  }}
                >
                  <h2 style={{ color: "#c2410c" }}>
                    5.4.3 Afrikaa Bahaa Keessatti Bakka Hongeen Itti Baay’atu
                  </h2>
                  <p>
                    Afrikaa bahaa keessatti naannoon lafa dakee amala gammoojjii
                    ho’aa kan qabatedha. Akkasumas gara naannoo lafa baddaattis
                    saffisa guddaan babal’achaa jira. Rakkoon babal’chuu
                    gammoojjummaa immoo manca’uu bosonaati.
                  </p>

                  <p>
                    Irra caalaatti biyyootni hongeen miidhaman ykn saaxilaman
                    biyyoota Afrikaa bahaa keessatti argamanidha. Fakkenyaaf:
                    Somaaliyaa, Itoophiyaa, Jibuutiifi Ugaandaa fa’adha.
                    Biyyoota kanas ciramuu ykn manca’uu bosonaa irraa kan ka’e
                    yeroo adda addaatti jijjiramni qilleensa baramaa isaan
                    mudatee jira.
                  </p>
                  <p>
                    Jijjiiramuun qilleensa baramaa immoo haphachuu ykn dhabamuu
                    hanga roobaafi dabaluu hanga ho’aaf sababa ta’ee jira. Kana
                    irraa kan ka’e yeroo adda addaatti biyyootni kuni hongee fi
                    beelaan saaxilamaniiru. Biyyoota kana keessatti namoonni
                    rakkoo hanqina midhaan nyaataa, bishaan dhugaatii fi kkf
                    saaxilamu. Akkasumas, hanqina lafa margaa dheedichaaf oolan
                    dhabanii beeyiladootni fi bineensootni beelaafi godaansaaf
                    saaxilamu.
                  </p>
                </section>

                {/* SECTION 5.4.4: Maloota Ittisa Hongee Afrikaa bahaa */}
                <section style={{ marginBottom: "40px" }}>
                  <h2 style={{ color: "#15803d" }}>
                    5.4.4 Maloota Ittisa Hongee Afrikaa bahaa
                  </h2>
                  <p>
                    Naannoon Afrikaa bahaa biyyoota guddina diinagdeetiin
                    sadarkaa guddachaa jiran irratti argamanidha. Hawaasni
                    naannoo kana keessatti argaman haalli jireenya isaanii
                    qonnaafi horii horsiisuu mala aadaa irratti hundaa’e waan
                    ta’eef haala kunuunsa qabeenya uumamaa beekumsa xabboo
                    (beekumsa naannoo jireenyaa) irratti hundaa’e fayyadamuun
                    qabeenya qaban kunuunsuun itti fayyadamuu qabu.
                  </p>

                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "20px",
                      borderRadius: "10px",
                      borderLeft: "5px solid #22c55e",
                      marginBottom: "20px",
                    }}
                  >
                    <p>
                      Kana jechuun rakkoo hongeen dhufan hir’isuuf ykn ittisuuf
                      qabeenya uumamaatti sirnaan fayyadamuufi eegumsa
                      barbaachisaa ta’e gochuudha. Walumaagalatti dhalli namaa
                      rakkoo biqiloota uumamaa ciruun ofitti fide kana kan furuu
                      danda’u isuma ta’uu isaa beekuu qaba. Biqiloota uumamaan
                      yeroo ammaa jiran eeguufi haaraas dhaabuun kunuunsuun akka
                      guddatan kan taasifamu yoo ta’e rakkoo babal’ina hongeen
                      dhufu kana furuun ni danda’ama.
                    </p>
                  </div>

                  <h3 style={{ color: "#166534" }}>
                    Faayidaalee biqiloota eeguufi kunuunsuu:
                  </h3>
                  <ul style={{ marginBottom: "20px" }}>
                    <li>
                      Bineensonni bosonaa jireenya mijataa jiraachuun wal horuu.
                    </li>
                    <li>Gabbina biyyee eeguu.</li>
                    <li>Qilleensa qulqulluu argachuu.</li>
                    <li>Madda turiizimii ta’uun galii argamsiisuu.</li>
                    <li>Madaala uumamaa eeguufikk fa’i.</li>
                  </ul>

                  <h3 style={{ color: "#991b1b" }}>
                    Furmaata naannoo hongeefi beelaaf saaxilameef taasifamuu
                    qabu:
                  </h3>
                  <p>
                    Midhaan nyaataa, bishaan, uffataafi bakka dawoo mijeessuu.
                    Fkf:
                  </p>
                  <ul>
                    <li>Bishaan jiru kunuunsuu,</li>
                    <li>Lafa jalaa bishaan qotanii baasuu,</li>
                    <li>
                      Bakka bishaan itti kuufamu duraanii haaroomsuufi haaraa
                      qopheessuu,
                    </li>
                    <li>
                      Haroowwan naannootti argaman haalaan kunuunsuufi kk fa’a.
                    </li>
                  </ul>

                  <p
                    style={{
                      fontStyle: "italic",
                      marginTop: "20px",
                      borderTop: "1px dashed #ccc",
                      paddingTop: "10px",
                    }}
                  >
                    Akka Afrikaa bahaatti dhaabbanni hojii akkasii hojjetan kan
                    akka ‘Warder Emergency Response Program’ (WERP) fi
                    ‘Sustainable Humanitarian Assistance Program for Ethiopia’
                    (SHAPE) yoo jiraatan illee ga’aa waan hin taaneef dhaabbanni
                    biroon hundaa’uufi hojii...
                  </p>
                </section>
              </div>
              <div className="nav-buttons">
                <Link to="/boqonnaa5/5.3" className="g-btn-secondary">
                  ← Duubatti
                </Link>
                <Link to="/Gilgaala_5_4" className="g-btn-primary">
                  Itti Aanu→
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

export default Boqonnaa5;
