
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-black text-slate-900 mb-8">خدماتنا العلاجية</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            نقدم مجموعة شاملة من خدمات طب الأسنان التي تدمج أحدث التقنيات لضمان راحتكم وصحتكم الدائمة.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className={`flex flex-col gap-10 items-center group ${index % 2 === 1 ? 'md:flex-col' : ''}`}
              >
                <div className="w-full overflow-hidden rounded-[2.5rem] shadow-2xl aspect-[16/10] relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-10">
                    <h3 className="text-white text-4xl font-black font-serif">{service.title}</h3>
                  </div>
                </div>
                <div className="w-full space-y-8 text-right px-4">
                  <div className="w-20 h-20 bg-teal-50 text-teal-600 rounded-3xl flex items-center justify-center mr-0 ml-auto shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
                    <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                      <path d={service.svgPath} />
                    </svg>
                  </div>
                  <h3 className="hidden md:block text-5xl font-serif font-black text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 text-2xl leading-relaxed font-medium">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['نتائج مضمونة وطبيعية', 'تقنيات رقمية حديثة', 'عناية فائقة وبدون ألم', 'ضمان الجودة العالية'].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-700 font-bold bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <i className="fa-solid fa-check-circle text-teal-500 ml-3"></i> {item}
                      </div>
                    ))}
                  </div>
                  <div className="pt-6">
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center gap-3 bg-teal-600 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl shadow-teal-600/20 hover:bg-teal-700 hover:-translate-x-2 transition-all"
                    >
                      احجز موعداً لهذا العلاج <i className="fa-solid fa-calendar-plus mr-4"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="text-right">
              <h2 className="text-5xl md:text-6xl font-serif font-black mb-10 leading-tight">لماذا تختار عيادتنا؟</h2>
              <div className="space-y-10">
                {[
                  { title: "خبرة طبية واسعة", desc: "يتمتع الدكتور شقر رضوان بخبرة كبيرة في طب الأسنان التجميلي والجراحي." },
                  { title: "راحة تامة للمريض", desc: "تم تصميم غرف العلاج لتقليل القلق وتوفير أقصى درجات الراحة والهدوء." },
                  { title: "تجهيزات عالية التقنية", desc: "نستخدم أحدث الأجهزة الرقمية لضمان تشخيص دقيق وعلاجات فعالة وسريعة." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 flex-row-reverse group">
                    <div className="flex-shrink-0 w-16 h-16 bg-teal-500/20 border-2 border-teal-500/30 rounded-3xl flex items-center justify-center text-teal-400 font-black text-2xl group-hover:bg-teal-500 group-hover:text-white transition-all">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-3 text-white">{item.title}</h4>
                      <p className="text-slate-400 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-first lg:order-last">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-800">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                  alt="Equipment" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-teal-600 rounded-[3rem] -z-10 animate-pulse opacity-50"></div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-400 rounded-full -z-10 blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
