import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// 1. แก้ไข CSS เพื่อให้แผนที่แสดงผลเต็มพื้นที่และไม่เป็นสีขาว
const mapContainerStyles = `
  .leaflet-container {
    width: 100%;
    height: 100%;
    background-color: #1a202c !important;
  }
`;

const planeSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#48bb78" width="30" height="30">
    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
  </svg>
`;

const airplaneIcon = new L.DivIcon({
  html: planeSvg,
  className: 'custom-plane-icon',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -15],
});

const AirTrafficMap = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // 1. ใส่ข้อมูล Username และ Password ของคุณที่นี่
  const AUTH_USERNAME = 'ArcanaEden'; 
  const AUTH_PASSWORD = 'T+pazolite9011';

  const fetchFlightData = async () => {
    try {
      // 2. สร้าง Header สำหรับการยืนยันตัวตน (Basic Auth)
      const headers = new Headers();
      headers.set('Authorization', 'Basic ' + btoa(AUTH_USERNAME + ":" + AUTH_PASSWORD));

      const response = await fetch('https://opensky-network.org/api/states/all', {
        method: 'GET',
        headers: headers,
      });
      
      if (!response.ok) {
        throw new Error('API Error');
      }

      const data = await response.json();
      
      if (data && data.states) {
        const activeFlights = data.states
          .filter(f => f[6] !== null && f[5] !== null)
          .slice(0, 150) // เมื่อ Login แล้วจะดึงข้อมูลได้มากขึ้นและเร็วขึ้น
          .map(f => ({
            id: String(f[0]), 
            callsign: f[1] ? String(f[1]).trim() : 'N/A',
            origin_country: String(f[2]),
            longitude: Number(f[5]),
            latitude: Number(f[6]),
            velocity: f[9] ? String((f[9] * 3.6).toFixed(0)) : '0',
            altitude: f[7] ? String(f[7].toFixed(0)) : '0',
          }));
        setFlights(activeFlights);
        setError(false);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlightData();
    // เมื่อ Login แล้ว คุณสามารถลดเวลา Interval เหลือ 15-20 วินาทีได้ครับ
    const interval = setInterval(fetchFlightData, 20000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'relative', height: '900px', width: '100%', backgroundColor: '#1a202c' }}>
      <style>{mapContainerStyles}</style>
      
      {loading && (
        <div style={styles.loader}>กำลังเชื่อมต่อสัญญาณเรดาร์...</div>
      )}

      {error && !loading && (
        <div style={styles.errorBox}>ไม่สามารถดึงข้อมูลได้ชั่วคราว (API Limit)</div>
      )}
      
      <MapContainer 
        center={[20, 0]} // เริ่มต้นที่บริเวณเอเชียตะวันออกเฉียงใต้
        zoom={3} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CartoDB'
        />

        {flights.map((flight) => (
          <Marker 
            key={flight.id}
            position={[flight.latitude, flight.longitude]} 
            icon={airplaneIcon}
          >
            <Popup>
              <div style={styles.popup}>
                <h4 style={{ margin: '0 0 5px 0', color: '#48bb78' }}>
                  Flight: {flight.callsign}
                </h4>
                <p><b>Origin:</b> {flight.origin_country}</p>
                <p><b>Speed:</b> {flight.velocity} km/h</p>
                <p><b>Altitude:</b> {flight.altitude} m</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <div style={styles.badge}>
        Live Status: {flights.length} Aircrafts Detected
      </div>
    </div>
  );
};

const styles = {
  loader: {
    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
    zIndex: 1000, backgroundColor: 'rgba(0,0,0,0.8)', color: '#48bb78',
    padding: '10px 20px', borderRadius: '20px', fontSize: '12px', border: '1px solid #48bb78'
  },
  errorBox: {
    position: 'absolute', top: 20, right: 20, zIndex: 1000,
    backgroundColor: '#e53e3e', color: 'white', padding: '10px', borderRadius: '5px', fontSize: '12px'
  },
  popup: { fontSize: '14px', lineHeight: '1.4', color: '#333' },
  badge: {
    position: 'absolute', bottom: 20, left: 20, zIndex: 1000,
    backgroundColor: '#1a202c', color: '#48bb78', padding: '8px 12px',
    borderRadius: '8px', fontWeight: 'bold', border: '1px solid #48bb78', fontSize: '12px'
  }
};

export default AirTrafficMap;