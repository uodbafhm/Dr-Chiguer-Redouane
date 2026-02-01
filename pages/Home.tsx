
import React from 'react';
import { Link } from 'react-router-dom';
import { DOCTOR_INFO, SERVICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-white">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Clinic Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          {/* Refined gradient: clear on the right for text readability, fading to image on the left */}
          <div className="absolute inset-0 bg-gradient-to-l from-white via-white/95 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20 text-right">
          <div className="max-w-4xl mr-0 ml-auto">
            <span className="inline-block px-5 py-2.5 bg-teal-100/90 backdrop-blur-sm text-teal-800 text-[12px] font-semibold tracking-[0.15em] rounded-full mb-8 uppercase shadow-sm border border-teal-200">
              عيادة أسنان متميزة في تطوان
            </span>
            
            <h1 className="text-slate-900 leading-[1.3] mb-10 tracking-tight">
              <span className="text-[48px] font-semibold block">ابتسامتكم،</span>
              <span className="text-[48px] font-semibold">هي </span>
              <span className="text-[56px] font-bold text-teal-600">أولويتنا</span>
              <span className="text-[48px] font-semibold"> المطلقة.</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-700 mb-14 leading-relaxed max-w-2xl mr-0 ml-auto font-normal">
              اكتشف تجربة جديدة في رعاية الأسنان مع <strong>د. شقر رضوان</strong>. نجمع بين أحدث التقنيات الرقمية واللمسة الإنسانية لضمان أفضل النتائج لابتسامة تليق بكم.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-start items-center mb-20">
              <Link
                to="/contact"
                className="bg-teal-600 text-white px-12 py-5 rounded-2xl font-semibold text-xl shadow-2xl shadow-teal-600/40 hover:bg-teal-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 w-full sm:w-auto min-w-[240px]"
              >
                <i className="fa-solid fa-calendar-check"></i> حجز موعد
              </Link>
              <Link
                to="/services"
                className="bg-white/90 backdrop-blur-md text-slate-900 border-2 border-slate-100 px-12 py-5 rounded-2xl font-semibold text-xl hover:bg-white hover:border-teal-300 transition-all flex items-center justify-center gap-3 w-full sm:w-auto min-w-[240px] shadow-xl"
              >
                تصفح خدماتنا <i className="fa-solid fa-arrow-left"></i>
              </Link>
            </div>
            
            {/* Reviews snippet aligned to the right */}
            <div className="flex flex-col items-start gap-5 mr-0 ml-auto">
              <div className="flex text-amber-500 text-2xl">
                {[1, 2, 3, 4, 5].map(i => <i key={i} className="fa-solid fa-star"></i>)}
              </div>
              <div className="flex items-center gap-6 bg-white/70 backdrop-blur-md p-4 px-6 rounded-[2rem] border border-white/90 shadow-lg">
                <p className="text-[16px] text-slate-800 font-semibold">
                  أكثر من <strong className="text-teal-700 text-xl">{DOCTOR_INFO.reviewsCount} تقييم</strong> إيجابي على جوجل
                </p>
                <div className="flex -space-x-5 space-x-reverse">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i} 
                      src={`https://picsum.photos/seed/${i + 145}/90/90`} 
                      className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-xl" 
                      alt="User Reviewer" 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section - Perfectly Matching Screenshot */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-50 hover:shadow-2xl transition-all duration-500 text-center flex flex-col items-center">
                {/* Rounded Icon Container */}
                <div className="w-20 h-20 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-8 shadow-sm">
                  <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                    <path d={service.svgPath} />
                  </svg>
                </div>
                {/* Title and Description */}
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8 text-sm font-normal px-2">
                  {service.description}
                </p>
                {/* Learn More Link with Arrow */}
                <Link to="/services" className="text-teal-600 font-semibold flex items-center justify-center gap-2 hover:gap-3 transition-all mt-auto group">
                   اكتشف المزيد <i className="fa-solid fa-arrow-left text-sm"></i>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-20">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-16 py-4 border-2 border-teal-600 text-teal-600 rounded-full font-semibold text-lg hover:bg-teal-600 hover:text-white transition-all shadow-md"
            >
              جميع الخدمات العلاجية
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'سنة من الخبرة', value: '12+', icon: 'fa-certificate' },
              { label: 'مريض سعيد', value: '5000+', icon: 'fa-heart' },
              { label: 'علاج تخصصي', value: '20+', icon: 'fa-tooth' },
              { label: 'تقييم جوجل', value: '105', icon: 'fa-star' }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 bg-white text-teal-600 rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                  <i className={`fa-solid ${stat.icon} text-2xl`}></i>
                </div>
                <div className="text-3xl font-semibold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-teal-700 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full opacity-10">
          <i className="fa-solid fa-tooth text-[30rem] rotate-12 -translate-x-20"></i>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-semibold text-white mb-8">
            هل تحتاج إلى موعد اليوم؟
          </h2>
          <p className="text-teal-100 text-xl mb-12 max-w-2xl mx-auto font-normal">
            تواصل معنا مباشرة عبر واتساب أو اتصل بالعيادة للحصول على استشارة سريعة وفورية.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href={`https://wa.me/${DOCTOR_INFO.whatsappFormatted}`} 
              target="_blank" 
              className="bg-white text-teal-800 px-10 py-5 rounded-2xl font-semibold text-xl flex items-center justify-center gap-3 shadow-xl hover:-translate-y-1 transition-all"
            >
              <i className="fa-brands fa-whatsapp text-2xl ml-2"></i> واتساب مباشر
            </a>
            <a 
              href={`tel:${DOCTOR_INFO.phone}`} 
              className="bg-teal-800 text-white border border-teal-500/30 px-10 py-5 rounded-2xl font-semibold text-xl flex items-center justify-center gap-3 hover:bg-teal-900 transition-all"
            >
              <i className="fa-solid fa-phone ml-2"></i> اتصل بالعيادة
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
