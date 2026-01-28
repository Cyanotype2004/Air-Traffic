import React from 'react';
import AirTrafficMap from './AirTrafficMap';

const Portfolio = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Project Showcase</h1>
        <p style={styles.subtitle}>
          การนำเสนอข้อมูลการบินแบบ Real-time ทั่วโลก โดยใช้เทคโนโลยี React และ OpenSky Network API
        </p>
      </header>

      {/* ส่วนแสดงผลหลัก: Air Traffic Radar */}
      <section style={styles.mapSection}>
        <div style={styles.cardHeader}>
          <span style={styles.statusDot}></span>
          <h2 style={styles.cardTitle}>Global Air Traffic Radar (Live)</h2>
        </div>
        
        <div style={styles.mapWrapper}>
          {/* เรียกใช้ Component ที่เราสร้างแยกไว้ ซึ่งมีระบบไอคอน SVG และการดึงข้อมูลทั่วโลกแล้ว */}
          <AirTrafficMap />
        </div>
        
        <div style={styles.techStack}>
          <strong>Tech Stack:</strong> 
          <span style={styles.tag}>React.js</span>
          <span style={styles.tag}>Leaflet.js</span>
          <span style={styles.tag}>OpenSky API</span>
          <span style={styles.tag}>SVG Icon</span>
        </div>
      </section>

    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  title: { fontSize: '36px', color: '#1a202c', marginBottom: '10px' },
  subtitle: { fontSize: '18px', color: '#718096' },
  mapSection: {
    backgroundColor: '#fff',
    borderRadius: '15px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    marginBottom: '40px',
    border: '1px solid #e2e8f0'
  },
  cardHeader: {
    padding: '15px 20px',
    borderBottom: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#f8fafc'
  },
  statusDot: {
    height: '10px',
    width: '10px',
    backgroundColor: '#48bb78',
    borderRadius: '50%',
    display: 'inline-block',
    boxShadow: '0 0 8px #48bb78'
  },
  cardTitle: { fontSize: '20px', margin: 0, color: '#2d3748' },
  mapWrapper: {
    height: '600px', // ความสูงที่พอเหมาะสำหรับแผนที่โลก
    width: '100%'
  },
  techStack: {
    padding: '20px',
    backgroundColor: '#fff',
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  tag: {
    backgroundColor: '#edf2f7',
    padding: '5px 12px',
    borderRadius: '15px',
    fontSize: '14px',
    color: '#4a5568',
    fontWeight: '600'
  },
  otherProjects: {
    padding: '20px',
    border: '2px dashed #cbd5e0',
    borderRadius: '15px',
    textAlign: 'center'
  }
};

export default Portfolio;