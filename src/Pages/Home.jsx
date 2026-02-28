const Home = () => {
  return (
    <div className="home-page" style={{ padding: "20px" }}>
      {/* 1. HERO VISUAL (Keep your previous hero here) */}

      {/* 2. ADVANCED SCIENTIFIC MOTIVATION BOX */}
      <div
        className="motivation-architecture"
        style={{
          background: "linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%)",
          padding: "35px",
          borderRadius: "16px",
          borderLeft: "8px solid #0056b3",
          boxShadow: "0 10px 30px rgba(0,86,179,0.1)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background Decorative Element (Neural Link Concept) */}
        <div
          style={{
            position: "absolute",
            right: "-20px",
            top: "-20px",
            fontSize: "10rem",
            color: "rgba(0,86,179,0.03)",
            pointerEvents: "none",
          }}
        >
          🧬
        </div>

        {/* SCIENTIFIC MOTIVATION HEADING */}
        <h3
          style={{
            marginTop: 0,
            color: "#0056b3",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "1.5rem",
            fontWeight: "800",
            letterSpacing: "-0.5px",
          }}
        >
          <span style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}>
            🧠
          </span>
          Fiziyoolojii Milkaa'inaa: Ijaarsa Beekumsaa
        </h3>

        {/* MOTIVATIONAL PARAGRAPH */}
        <div style={{ marginBottom: "25px" }}>
          <p
            style={{
              color: "#1a2a3a",
              lineHeight: "1.9",
              fontSize: "1.1rem",
              fontWeight: "500",
            }}
          >
            "Akka saayinsii{" "}
            <strong style={{ color: "#0056b3" }}>Neuroplasticity</strong>-tti,
            yeroo ati waa haaraa barattu neetworkiin 'synapses' sammuu kee
            keessatti bal'ata. Kun ijaarsa masaraa beekumsaa ti. Tarkaanfiin ati
            har'a asirratti fudhattu dandeettii sammuu kee qaruun boruuf akka
            hawaasa tajaajiltuuf qophii si taasisa."
          </p>
        </div>

        {/* ACTIONABLE ARCHITECTURE */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            padding: "20px",
            backgroundColor: "rgba(255,255,255,0.6)",
            borderRadius: "10px",
            border: "1px solid #d1e3f8",
          }}
        >
          <div>
            <h4
              style={{
                margin: "0 0 5px 0",
                color: "#0056b3",
                fontSize: "0.9rem",
              }}
            >
              📍 Adeemsa (Process)
            </h4>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#555" }}>
              Caasaa <strong>Hierarchy</strong> gama bitaa jiruun beekumsa kee
              ijaari.
            </p>
          </div>
          <div>
            <h4
              style={{
                margin: "0 0 5px 0",
                color: "#2ecc71",
                fontSize: "0.9rem",
              }}
            >
              ✅ Mirkaneessa (Validation)
            </h4>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#555" }}>
              Mallattoon <strong>(✓)</strong> milkaa'ina 'Neural Pathway' haaraa
              sitti agarsiisa.
            </p>
          </div>
        </div>

        <p
          style={{
            marginTop: "20px",
            fontSize: "0.9rem",
            color: "#777",
            fontStyle: "italic",
            textAlign: "center",
          }}
        >
          "Barachuun ijaarsa sammuuti; ijaarsi sun ammoo bilisummaa dha."
        </p>
      </div>
    </div>
  );
};
