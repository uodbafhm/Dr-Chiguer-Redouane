
import React from 'react';
import { Link } from 'react-router-dom';
import { DOCTOR_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
          {/* Doctor Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-teal-400 leading-tight">
              {DOCTOR_INFO.name}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              عيادة أسنان متميزة في تطوان تقدم خدمات طبية وتجميلية وفق أعلى المعايير لضمان ابتسامة مشرقة وصحية.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href={DOCTOR_INFO.instagram} target="_blank" rel="noopener noreferrer" className="bg-slate-800 p-3 rounded-full hover:bg-teal-600 transition-colors">
                <i className="fa-brands fa-instagram text-xl"></i>
              </a>
              <a href={DOCTOR_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="bg-slate-800 p-3 rounded-full hover:bg-teal-600 transition-colors">
                <i className="fa-solid fa-location-dot text-xl"></i>
              </a>
              <a href={`tel:${DOCTOR_INFO.phone}`} className="bg-slate-800 p-3 rounded-full hover:bg-teal-600 transition-colors">
                <i className="fa-solid fa-phone text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">روابط سريعة</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-teal-400 transition-colors flex items-center justify-end"> الرئيسية <i className="fa-solid fa-chevron-left text-[10px] ml-2"></i></Link></li>
              <li><Link to="/services" className="hover:text-teal-400 transition-colors flex items-center justify-end"> خدماتنا <i className="fa-solid fa-chevron-left text-[10px] ml-2"></i></Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors flex items-center justify-end"> حجز موعد <i className="fa-solid fa-chevron-left text-[10px] ml-2"></i></Link></li>
              <li><a href={DOCTOR_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors flex items-center justify-end"> موقعنا <i className="fa-solid fa-chevron-left text-[10px] ml-2"></i></a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">اتصل بنا</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start justify-end">
                <span dir="ltr">{DOCTOR_INFO.phone}</span>
                <i className="fa-solid fa-phone text-teal-400 mt-1 ml-3"></i>
              </li>
              <li className="flex items-start justify-end">
                <span dir="ltr">{DOCTOR_INFO.whatsapp}</span>
                <i className="fa-brands fa-whatsapp text-teal-400 mt-1 ml-3"></i>
              </li>
              <li className="flex items-start justify-end">
                <span>{DOCTOR_INFO.address}</span>
                <i className="fa-solid fa-location-dot text-teal-400 mt-1 ml-3"></i>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">أوقات العمل</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-1"><span>الإثنين - الجمعة</span> <span>09:00 - 18:00</span></li>
              <li className="flex justify-between border-b border-slate-800 pb-1"><span>السبت</span> <span>09:00 - 13:00</span></li>
              <li className="flex justify-between pb-1"><span>الأحد</span> <span className="text-rose-400 font-bold">مغلق</span></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-4">
          <p dir="rtl">© {new Date().getFullYear()} {DOCTOR_INFO.name}. جميع الحقوق محفوظة.</p>
          <div className="flex space-x-6 space-x-reverse">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
