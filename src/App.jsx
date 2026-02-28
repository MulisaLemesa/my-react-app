import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
// Import your Page components
import Boqonnaa1 from "./Pages/Boqonnaa1";
// Change this line
import Gilgaala_1_1 from "./Pages/Gilgaala_1_1";
import Gilgaala_1_2 from "./Pages/Gilgaala_1_2";
import Gilgaala_1_3 from "./Pages/Gilgaala_1_3";
import Gilgaala_1_4 from "./Pages/Gilgaala_1_4";
import Gilgaala_1_5 from "./Pages/Gilgaala_1_5";
import Boqonnaa2 from "./Pages/Boqonnaa2";
import Gilgaala_2_1 from "./Pages/Gilgaala_2_1";
import Gilgaala_2_2 from "./Pages/Gilgaala_2_2";
import Gilgaala_2_3 from "./Pages/Gilgaala_2_3";
import Gilgaala_2_4 from "./Pages/Gilgaala_2_4";
import Gilgaala_2_5 from "./Pages/Gilgaala_2_5";
import Gilgaala_2_6 from "./Pages/Gilgaala_2_6";
import Gilgaala_2_7 from "./Pages/Gilgaala_2_7";
import Gilgaala_xumura from "./Pages/Gilgaala_xumura";
import Boqonnaa3 from "./Pages/Boqonnaa3";
import Gilgaala_3_1 from "./Pages/Gilgaala_3_1";
import Gilgaala_3_2 from "./Pages/Gilgaala_3_2";
import Gilgaala_3_3 from "./Pages/Gilgaala_3_3";
import Gilgaala_3_4 from "./Pages/Gilgaala_3_4";
import Gilgaala_3_5 from "./Pages/Gilgaala_3_5";
import Gilgaala_3_6 from "./Pages/Gilgaala_3_6";
import Gilgaala_3_7 from "./Pages/Gilgaala_3_7";
import Gilgaala_xumura_3 from "./Pages/Gilgaala_xumura_3";
import Boqonnaa4 from "./Pages/Boqonnaa4";
import Gilgaala_4_1 from "./Pages/Gilgaala_4_1";
import Gilgaala_4_2 from "./Pages/Gilgaala_4_2";
import Gilgaala_4_3 from "./Pages/Gilgaala_4_3";
import Gilgaala_4_4 from "./Pages/Gilgaala_4_4";
import Gilgaala_4_5 from "./Pages/Gilgaala_4_5";
import Gilgaala_xumura_4 from "./Pages/Gilgaala_xumura_4";
import Boqonnaa5 from "./Pages/Boqonnaa5";
// Change this line
import Gilgaala_5_1 from "./Pages/Gilgaala_5_1";
import Gilgaala_5_2 from "./Pages/Gilgaala_5_2";
import Gilgaala_5_3 from "./Pages/Gilgaala_5_3";
import Gilgaala_5_4 from "./Pages/Gilgaala_5_4";
import Gilgaala_Boqonnaa_5 from "./Pages/Gilgaala_Boqonnaa_5";
import Exam from "./Pages/Qormaata_2017"; // 1. IMPORT YOUR EXAM COMPONENT

const Home = () => (
  <div style={{ padding: "20px" }}>
    <div
      style={{
        height: "300px",
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1000&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "15px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        marginBottom: "30px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem" }}>Baga Nagaan Dhuftan!</h1>
      <p>WALABU ELEARNING</p>
    </div>

    <div
      style={{
        backgroundColor: "#f0f7ff",
        padding: "25px",
        borderRadius: "10px",
        borderLeft: "6px solid #007bff",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#0056b3" }}>📌 Hubachiisa (Note)</h3>
      <p style={{ color: "#333", lineHeight: "1.6" }}>
        Boqonnaawwan barnootaa gama bitaa (sidebar) jiran fayyadamuun barachuu
        jalqabuu dandeessu. Yeroo barnoota tokko xumurtan, mallattoo{" "}
        <strong>(✓)</strong> ofumaan ni mul'ata.
      </p>
    </div>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        {/* Navigation Routes */}
        <Route
          path="about"
          element={
            <div style={{ padding: "20px" }}>
              <h1>Kaayyoon Keenya</h1>
            </div>
          }
        />
        <Route
          path="contact"
          element={
            <div style={{ padding: "20px" }}>
              <h1>Nu Quunnamaa</h1>
            </div>
          }
        />
        <Route
          path="services"
          element={
            <div style={{ padding: "20px" }}>
              <h1>Tajaajila Keenya</h1>
            </div>
          }
        />
        <Route
          path="login"
          element={
            <div style={{ padding: "20px" }}>
              <h1>Galiinsa</h1>
            </div>
          }
        />
        {/* All Lesson Routes */}
        <Route path="boqonnaa1/*" element={<Boqonnaa1 />} />
        // 2. In your Routes section, it should look like this:
        {/* In App.jsx */}
        <Route path="Gilgaala_1_1" element={<Gilgaala_1_1 />} />
        <Route path="Gilgaala_1_2" element={<Gilgaala_1_2 />} />
        <Route path="Gilgaala_1_3" element={<Gilgaala_1_3 />} />
        <Route path="Gilgaala_1_4" element={<Gilgaala_1_4 />} />
        <Route path="Gilgaala_1_5" element={<Gilgaala_1_5 />} />
        <Route path="boqonnaa2/*" element={<Boqonnaa2 />} />
        <Route path="Gilgaala_2_1" element={<Gilgaala_2_1 />} />
        <Route path="Gilgaala_2_2" element={<Gilgaala_2_2 />} />
        <Route path="Gilgaala_2_3" element={<Gilgaala_2_3 />} />
        <Route path="Gilgaala_2_4" element={<Gilgaala_2_4 />} />
        <Route path="Gilgaala_2_5" element={<Gilgaala_2_5 />} />
        <Route path="Gilgaala_2_6" element={<Gilgaala_2_6 />} />
        <Route path="Gilgaala_2_7" element={<Gilgaala_2_7 />} />
        <Route path="Gilgaala_xumura" element={<Gilgaala_xumura />} />
        <Route path="boqonnaa3/*" element={<Boqonnaa3 />} />
        <Route path="Gilgaala_3_1" element={<Gilgaala_3_1 />} />
        <Route path="Gilgaala_3_2" element={<Gilgaala_3_2 />} />
        <Route path="Gilgaala_3_3" element={<Gilgaala_3_3 />} />
        <Route path="Gilgaala_3_4" element={<Gilgaala_3_4 />} />
        <Route path="Gilgaala_3_5" element={<Gilgaala_3_5 />} />
        <Route path="Gilgaala_3_6" element={<Gilgaala_3_6 />} />
        <Route path="Gilgaala_3_7" element={<Gilgaala_3_7 />} />
        <Route path="Gilgaala_xumura_3" element={<Gilgaala_xumura_3 />} />
        <Route path="boqonnaa4/*" element={<Boqonnaa4 />} />
        <Route path="Gilgaala_4_1" element={<Gilgaala_4_1 />} />
        <Route path="Gilgaala_4_2" element={<Gilgaala_4_2 />} />
        <Route path="Gilgaala_4_3" element={<Gilgaala_4_3 />} />
        <Route path="Gilgaala_4_4" element={<Gilgaala_4_4 />} />
        <Route path="Gilgaala_4_5" element={<Gilgaala_4_5 />} />
        <Route path="Gilgaala_xumura_4" element={<Gilgaala_xumura_4 />} />
        <Route path="boqonnaa5/*" element={<Boqonnaa5 />} />
        <Route path="Gilgaala_5_1" element={<Gilgaala_5_1 />} />
        <Route path="Gilgaala_5_2" element={<Gilgaala_5_2 />} />
        <Route path="Gilgaala_5_3" element={<Gilgaala_5_3 />} />
        <Route path="Gilgaala_5_4" element={<Gilgaala_5_4 />} />
        <Route path="/Gilgaala_Boqonnaa_5" element={<Gilgaala_Boqonnaa_5 />} />
        {/* 2. THE EXAM ROUTE - MAKE SURE THIS PATH MATCHES YOUR LINK */}
        <Route path="exam" element={<Exam />} />
      </Route>
    </Routes>
  );
}

export default App;
