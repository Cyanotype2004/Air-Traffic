import React from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';

const Home = () => {
  // ข้อมูลรูปภาพผลงานที่คุณต้องการโชว์
  const myWork = [
    {
      title: "Stadium Rental System",
      imageUrl: "https://via.placeholder.com/400x250?text=Stadium+Management", // เปลี่ยนเป็น Path รูปของคุณ
      description: "ระบบจัดการสนามกีฬาสไตล์ 3D"
    },
    {
      title: "Global Air Radar",
      imageUrl: "https://via.placeholder.com/400x250?text=Air+Radar+Project", // เปลี่ยนเป็น Path รูปของคุณ
      description: "ระบบเรดาร์ติดตามเที่ยวบินแบบ Real-time"
    }
  ];

  return (
    <div className="flex flex-col items-center min-h-screen bg-white text-center py-12 px-4">
      {/* 1. Header Section: แนะนำตัว */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-slate-800">
          สวัสดีครับ ผม <span className="text-blue-600">สรายุทธ งามเสมอ</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-md mx-auto mb-6">
          รหัสนักศึกษา 66310113 <br/>
          Full-stack Developer ผู้หลงใหลใน Data Visualization และ Air Traffic Control
        </p>
        <div className="flex justify-center gap-4">
          <Github className="cursor-pointer hover:text-blue-500" />
          <Linkedin className="cursor-pointer hover:text-blue-500" />
        </div>
      </div>

      <hr className="w-full max-w-4xl border-slate-100 mb-12" />

      {/* 2. Portfolio Section: ส่วนที่เพิ่มรูปภาพผลงาน */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-bold mb-8 text-slate-700 flex items-center justify-center gap-2">
          My Recent Work
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {myWork.map((work, index) => (
            <div key={index} className="group relative bg-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-200">
              {/* ส่วนรูปภาพ */}
              <div className="aspect-video overflow-hidden">
                <img 
                  src={work.imageUrl} 
                  alt={work.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* ส่วนข้อมูลเมื่อ Hover หรือแสดงด้านล่าง */}
              <div className="p-4 bg-white text-left">
                <h3 className="font-bold text-slate-800 flex justify-between items-center">
                  {work.title}
                  <ExternalLink size={16} className="text-blue-500" />
                </h3>
                <p className="text-sm text-slate-500">{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* ปุ่มกดไปหน้า Portfolio เต็มๆ */}
      <button 
        className="mt-12 px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
      >
        View All Projects
      </button>
    </div>
  );
};

export default Home;