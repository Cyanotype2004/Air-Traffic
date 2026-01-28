import React from 'react';

const Navbar = ({ setCurrentPage }) => {
  return (
    <nav style={styles.nav}>
      <h2 style={{ color: '#48bb78', margin: 0 }}>Radar System</h2>
      <div>
        <button onClick={() => setCurrentPage('home')} style={styles.btn}>Home</button>
        <button onClick={() => setCurrentPage('portfolio')} style={styles.btn}>Portfolio</button>
        <button onClick={() => setCurrentPage('airtraffic')} style={styles.btnActive}>Live Radar</button>
        <button onClick={() => setCurrentPage('contact')} style={styles.btn}>Contact</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '1rem 2rem', 
    backgroundColor: '#1a202c', 
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  btn: { background: 'none', border: 'none', color: 'white', marginLeft: '1.5rem', cursor: 'pointer' },
  btnActive: { 
    background: '#48bb78', 
    border: 'none', 
    color: 'white', 
    marginLeft: '1.5rem', 
    cursor: 'pointer',
    padding: '5px 15px',
    borderRadius: '5px',
    fontWeight: 'bold'
  }
};

export default Navbar;