import React, { useState } from 'react';
import Navbar from './component/Navbar';
import Home from './component/Home';
import Portfolio from './component/Portfolio';
import Contact from './component/Contact';
import AirTrafficMap from './component/AirTrafficMap';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'portfolio': return <Portfolio />;
      case 'contact': return <Contact />;
      case 'airtraffic': return <AirTrafficMap />;
      default: return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} />
      
      <main style={{ minHeight: '80vh' }}>
        {renderPage()}
      </main>

      <footer style={styles.footer}>
        {/* แก้ไขชื่อของคุณสรายุทธให้เป็นข้อความปกติ เพื่อไม่ให้เกิด Error RegExp */}
        © 2026 Sarayuth Ngamsamer - Air Traffic Portfolio Project
      </footer>
    </div>
  );
}

const styles = {
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: '#666',
    borderTop: '1px solid #eee',
    marginTop: '40px'
  }
};

export default App;