import React, { useState } from 'react';

/**
 * East Africa Geography Smart Component
 * Structured by: Paragraph, List, and Interactive Project Sections
 */
const EastAfricaSmartLesson = () => {
  // State management for interactive project answers
  const [activeQuestion, setActiveQuestion] = useState(null);

  // Data for the project questions based on Gocha 1.4 & Hojii Piroojektii 1.1
  const projectQuestions = [
    { 
      q: "Biyyoonni balbala doonii qaban eenyu fa'i?", 
      a: "Somaaliyaa, Keeniyaa, Tanzaaniyaa, Ertiraa, Jibuutii, fi Sudaan." 
    },
    { 
      q: "Faayidaan balbala doonii qabaachuu maali?", 
      a: "Daldala biyya alaa salphisuu, madda nyaataa (kallummee), fi indaasitirii geejjiba bishaanii guddisuudha." 
    },
    { 
      q: "Miidhaa warra balbala doonii hin qabnee akkamiin ibsita?", 
      a: "Baasii geejjibaa dabalataa, daldalaaf biyya ollaa irratti hirkachuu, fi buufata doonii dhabuu." 
    },
    { 
      q: "Faayidaan argama tarsiimoo qabaachuu maali?", 
      a: "Galii daldala irraa argamu, beekamtii siyaasa addunyaa, fi kireessuu deebota daldalaa." 
    }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', maxWidth: '900px', margin: '0 auto', color: '#333' }}>
      
      {/* 1. SECTION: GEOGRAPHIC CONTEXT (Paragraph Format) */}
      <div className="lesson-card" style={{ marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '20px' }}>
        <h2 style={{ color: '#2c3e50', borderLeft: '5px solid #3498db', paddingLeft: '15px' }}>
          1.3. Kallattii Argama Biyyoota Afrikaa Bahaa
        </h2>
        <p style={{ lineHeight: '1.8', fontSize: '1.1em' }}>
          Biyyoonni Afrikaa bahaa lakkoofsaan **11** yommuu ta’an, isaanis biyyoota Afrikaa bahaa biroofi biyyoota gaanfa Afrikaatti argaman kan walitti qabatedha. 
          Afrikaan bahaa kallattii bahaafi Kaaba bahaan qaama bishaana’oon daangeeffamtee jirti. 
          Biyyoonni kunniin biyyoota Afrikaa biroo ollaa isaaniitti argamaniifi qaamman bishaana’oo waliin daangaan qaban haala gadiin qindaa’aniiru.
        </p>
      </div>

      

      {/* 2. SECTION: BOUNDARY DETAILS (List Format) */}
      <div style={{ marginBottom: '30px', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        <h3 style={{ color: '#2980b9' }}>Biyyoota fi Daangaa Qaama Bishaanii</h3>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          <li style={{ padding: '8px 0', borderBottom: '1px solid #ddd' }}><strong>► Keeniyaafi Somaaliyaa:</strong> Garba guddaa Hindii.</li>
          <li style={{ padding: '8px 0', borderBottom: '1px solid #ddd' }}><strong>► Ertiraa:</strong> Galaana diimaa.</li>
          <li style={{ padding: '8px 0', borderBottom: '1px solid #ddd' }}><strong>► Jibuutii:</strong> Galaana dimaafi Galoo Galaana Eden.</li>
          <li style={{ padding: '8px 0', borderBottom: '1px solid #ddd' }}><strong>► Sudaan:</strong> Masir, Liibiyaa, Chaad, fi Galaana diimaa.</li>
          <li style={{ padding: '8px 0', borderBottom: '1px solid #ddd' }}><strong>► Sudaan Kibbaa:</strong> Rippaabilikii Afrikaa jiddu-galeessaafi DR Koongoo.</li>
          <li style={{ padding: '8px 0', color: '#e74c3c', fontWeight: 'bold' }}>※ Itoophiyaan biyyoota ollaa Afrikaa bahaa waliin daangaa bishaanii hin qabdu.</li>
        </ul>
      </div>

      {/* 3. SECTION: INTERACTIVE PROJECT (Smart Reveal Format) */}
      <div className="project-section" style={{ border: '1px solid #3498db', borderRadius: '12px', padding: '20px' }}>
        <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Hojii Piroojektii 1.1: Faayidaafi Miidhaa</h3>
        <p style={{ fontSize: '0.9em', color: '#666' }}>Gaaffii filadhu deebii isaa arguuf:</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
          {projectQuestions.map((item, index) => (
            <div key={index} style={{ border: '1px solid #e0e0e0', borderRadius: '6px' }}>
              <button 
                onClick={() => setActiveQuestion(activeQuestion === index ? null : index)}
                style={{
                  width: '100%', textAlign: 'left', padding: '12px', background: 'none', 
                  border: 'none', cursor: 'pointer', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between'
                }}
              >
                <span>{index + 1}. {item.q}</span>
                <span>{activeQuestion === index ? '▲' : '▼'}</span>
              </button>
              {activeQuestion === index && (
                <div style={{ padding: '12px', background: '#eef7fd', borderTop: '1px solid #3498db', color: '#2c3e50' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default EastAfricaSmartLesson;