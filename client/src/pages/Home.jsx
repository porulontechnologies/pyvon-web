import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Battery, Activity, Zap, Shield, Settings, Wifi, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../lib/defaultContent';
import PageLoader from '../components/PageLoader';

const ICON_MAP = { Battery, Activity, Zap, Shield, Settings, Wifi };

export default function Home() {
  const { getPageContent } = useContent();
  const [content, setContent] = useState(defaultContent.home);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent('home').then(c => { setContent(c); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const { hero, stats, services, why_points, services_heading, services_subheading, why_heading, cta_heading, cta_subheading, cta_button } = content;

  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #22a36c 0%, transparent 50%), radial-gradient(circle at 75% 75%, #eab308 0%, transparent 50%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {hero.badge && (
            <span className="inline-flex items-center gap-2 bg-primary-600/20 text-primary-300 border border-primary-500/30 px-4 py-1.5 rounded-full text-sm font-medium mb-8 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-primary-400 pulse-green" />
              {hero.badge}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up">
            {hero.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 animate-fade-in-up">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link to="/services" className="btn-primary text-base px-8 py-4">
              {hero.cta_primary} <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-outline-white text-base px-8 py-4">
              {hero.cta_secondary}
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 animate-bounce">
          <span className="text-xs">Scroll</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {(stats || []).map((s, i) => (
            <div key={i}>
              <p className="text-3xl md:text-4xl font-extrabold">{s.value}</p>
              <p className="text-primary-100 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{services_heading}</h2>
            <p className="section-subheading mx-auto">{services_subheading}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(services || []).map((s, i) => {
              const Icon = ICON_MAP[s.icon] || Zap;
              return (
                <div key={i} className="card group hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                    <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Pyvon Tech ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="section-heading mb-8">{why_heading}</h2>
            <ul className="space-y-6">
              {(why_points || []).map((pt, i) => (
                <li key={i} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">{pt.title}</h4>
                    <p className="text-gray-500 text-sm mt-1">{pt.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-secondary mt-8 inline-flex">
              Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Visual */}
          <div className="relative hidden md:block">
            <div className="w-full aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shadow-2xl">
              <div className="text-center text-white p-8">
                <Battery className="w-20 h-20 mx-auto mb-4 opacity-90" />
                <p className="text-2xl font-bold">Smart BMS</p>
                <p className="text-primary-200 mt-2">Real-time intelligence<br />for every cell</p>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-volt-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 bg-gradient-to-r from-primary-700 to-primary-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{cta_heading}</h2>
          <p className="text-primary-200 text-lg mb-8">{cta_subheading}</p>
          <Link to="/contact" className="btn-outline-white text-base px-10 py-4">
            {cta_button} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
