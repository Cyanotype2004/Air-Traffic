import React, { useState } from 'react';

const Contact = () => {
  // สร้าง State สำหรับเก็บข้อมูลฟอร์ม
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // ในอนาคตคุณสามารถเชื่อมต่อกับ EmailJS หรือ API เพื่อส่งเมลจริงได้
    alert(`ขอบคุณคุณ ${formData.name} ที่ติดต่อมา! ผมจะรีบตอบกลับที่ ${formData.email} ครับ`);
    setFormData({ name: '', email: '', message: '' }); // ล้างฟอร์ม
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Contact Me</h2>
      <p style={styles.subHeader}>หากคุณสนใจร่วมงานหรือสอบถามข้อมูลเพิ่มเติม สามารถติดต่อผมได้ผ่านช่องทางด้านล่างครับ</p>

      <div style={styles.contentGrid}>
        {/* ส่วนที่ 1: ข้อมูลการติดต่อ */}
        <div style={styles.infoSection}>
          <div style={styles.infoCard}>
            <h3>📍 ที่อยู่</h3>
            <p>กรุงเทพมหานคร, ประเทศไทย</p>
          </div>
          <div style={styles.infoCard}>
            <h3>📧 อีเมล</h3>
            <p>yourname@email.com</p>
          </div>
          <div style={styles.infoCard}>
            <h3>📱 เบอร์โทรศัพท์</h3>
            <p>08x-xxx-xxxx</p>
          </div>
        </div>

        {/* ส่วนที่ 2: ฟอร์มส่งข้อความ */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label>ชื่อของคุณ</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label>อีเมล</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label>ข้อความ</label>
            <textarea 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              required 
              style={{...styles.input, height: '120px'}}
            />
          </div>
          <button type="submit" style={styles.submitBtn}>ส่งข้อความ</button>
        </form>
      </div>
    </div>
  );
};

// สไตล์แบบง่าย (Inline Styles)
const styles = {
  container: { padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' },
  header: { fontSize: '32px', marginBottom: '10px', color: '#1a202c', textAlign: 'center' },
  subHeader: { textAlign: 'center', color: '#666', marginBottom: '40px' },
  contentGrid: { display: 'flex', gap: '40px', flexWrap: 'wrap' },
  infoSection: { flex: '1', minWidth: '300px' },
  infoCard: { marginBottom: '20px', padding: '15px', borderLeft: '4px solid #3182ce', backgroundColor: '#f7fafc' },
  form: { flex: '1.5', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #cbd5e0', fontSize: '16px' },
  submitBtn: { 
    padding: '12px', 
    backgroundColor: '#3182ce', 
    color: 'white', 
    border: 'none', 
    borderRadius: '5px', 
    cursor: 'pointer', 
    fontSize: '18px',
    transition: 'background 0.3s'
  }
};

export default Contact;