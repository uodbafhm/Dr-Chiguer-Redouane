
import React, { useState } from 'react';
import { DOCTOR_INFO, SERVICES } from '../constants';
import { AppointmentData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentData>({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message in Arabic
    const message = `مرحباً د. شقر رضوان، أود حجز موعد في عيادتكم.

👤 *الاسم الكامل:* ${formData.fullName}
📞 *الهاتف:* ${formData.phone}
📧 *البريد:* ${formData.email}
🦷 *الخدمة:* ${formData.service || 'غير محدد'}
📅 *التاريخ:* ${formData.date}
⏰ *الوقت:* ${formData.time}

شكراً جزيلاً لتأكيد التوافر.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${DOCTOR_INFO.whatsappFormatted}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-900 mb-6">حجز موعد جديد</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            املأ النموذج أدناه لإرسال طلبك مباشرة إلى الطبيب عبر واتساب. سنقوم بالرد عليك لتأكيد الموعد في أقرب وقت.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* Form Side */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-100 -mt-32 relative z-20 text-right">
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">
                بيانات الموعد
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">الاسم الكامل</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none text-right"
                    placeholder="أدخل اسمك الكامل..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">رقم الهاتف</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none text-right"
                      placeholder="06 XX XX XX XX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">البريد الإلكتروني</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none text-right"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">الخدمة المطلوبة</label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none appearance-none text-right"
                  >
                    <option value="">اختر نوع الخدمة...</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">تاريخ الموعد</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">الوقت المفضل</label>
                    <input
                      type="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-teal-500 transition-all outline-none text-right"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-5 rounded-xl font-bold text-xl shadow-xl shadow-teal-600/30 hover:bg-teal-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                   إرسال عبر واتساب <i className="fa-brands fa-whatsapp text-2xl ml-2"></i>
                </button>
                <p className="text-center text-slate-400 text-xs">
                  عند النقر، سيتم فتح تطبيق واتساب لإتمام عملية الحجز.
                </p>
              </form>
            </div>

            {/* Info Side */}
            <div className="space-y-12 text-right">
              <div>
                <h3 className="text-3xl font-serif font-bold text-slate-900 mb-6">معلومات التواصل</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-6 group flex-row-reverse">
                    <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <i className="fa-solid fa-phone text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">اتصل بنا</h4>
                      <p className="text-slate-500 text-lg tracking-wider" dir="ltr">{DOCTOR_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group flex-row-reverse">
                    <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <i className="fa-brands fa-whatsapp text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">واتساب</h4>
                      <p className="text-slate-500 text-lg tracking-wider" dir="ltr">{DOCTOR_INFO.whatsapp}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group flex-row-reverse">
                    <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <i className="fa-solid fa-location-dot text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">موقع العيادة</h4>
                      <p className="text-slate-500 text-lg">{DOCTOR_INFO.address}</p>
                      <a href={DOCTOR_INFO.mapsLink} target="_blank" className="text-teal-600 font-bold text-sm mt-2 block hover:underline">فتح في خرائط جوجل</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="rounded-3xl overflow-hidden shadow-xl h-80 border-4 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d415366.0815404573!2d-5.966279110937446!3d35.57721909999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b43c925b23cd3%3A0x55f439598c40cfda!2sDoctor%20Chiguer%20Redouane%20-%20Dentist!5e0!3m2!1sen!2sma!4v1769639681254!5m2!1sen!2sma" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Reviews Highlight */}
              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between border border-slate-200">
                <div className="flex items-center gap-4 flex-row-reverse">
                  <div className="bg-teal-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                    4.9
                  </div>
                  <div className="text-right">
                    <div className="flex text-amber-400 text-xs justify-end">
                      {[1, 2, 3, 4, 5].map(i => <i key={i} className="fa-solid fa-star"></i>)}
                    </div>
                    <p className="text-sm font-bold text-slate-900">متوسط {DOCTOR_INFO.reviewsCount} تقييم حقيقي</p>
                  </div>
                </div>
                <i className="fa-brands fa-google text-2xl text-slate-300"></i>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
