export default function Header() {
  return (
    <header style={{ background: 'Green', color: 'White', padding: '1rem' }}>
     <div><p> Baga Nagaa Gara Barnoota Keenya Dhuftan!  Websiten Keenyaa Afaan Oromoon Barnoota Saayinsii Barsiisuudha.</p></div>;
     <button 
              onClick={() => alert('Gara qabiyyee Deemuuf')}
              style={{ gap: '20px' ,amarginTop: '1rem', padding: '10px 20px', cursor: 'pointer' }}
            >
             Home
            </button>
             <button 
              onClick={() => alert('Waahee Keenyaa Baruuf')}
              sstyle={{ gap: '20px' ,amarginTop: '1rem', padding: '10px 20px', cursor: 'pointer' }}
            >
             About
            </button>  
            <button 
              onClick={() => alert('Nuu Qunnamuuf')}
              style={{ gap: '20px' ,amarginTop: '1rem', padding: '10px 20px', cursor: 'pointer' }}
            >
             Contact
            </button>  
            <button 
              onClick={() => alert('Tajaajila Keenyaa Aragchuuf')}
              style={{ marginTop: '1rem', padding: '10px 20px', cursor: 'pointer' }}
            >
             Services
            </button>  
    </header>
  );
}