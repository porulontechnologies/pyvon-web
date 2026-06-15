import { useEffect, useState } from 'react';
import { Cpu, Code2, Cloud, Lock } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../lib/defaultContent';
import PageLoader from '../components/PageLoader';

const ICON_MAP = { Cpu, Code2, Cloud, Lock };

export default function Technology() {
  const { getPageContent } = useContent();
  const [content, setContent] = useState(defaultContent.technology);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent('technology').then(c => { setContent(c); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const { hero, pillars, specs_heading, specs } = content;

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-primary-900 text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{hero.title}</h1>
          <p className="text-xl text-gray-300">{hero.subtitle}</p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(pillars || []).map((p, i) => {
              const Icon = ICON_MAP[p.icon] || Cpu;
              return (
                <div key={i} className="card group hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                    <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl mb-3">{p.heading}</h3>
                  <p className="text-gray-500 leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-12 text-center">{specs_heading}</h2>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary-600 text-white">
                  <th className="text-left px-6 py-4 font-semibold">Parameter</th>
                  <th className="text-left px-6 py-4 font-semibold">Specification</th>
                </tr>
              </thead>
              <tbody>
                {(specs || []).map((s, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 font-medium text-gray-900">{s.key}</td>
                    <td className="px-6 py-4 text-gray-600">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Architecture visual */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">System Architecture</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            From individual cells to cloud dashboards — every layer is designed to work seamlessly together.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {['Battery Cells', 'BMS Hardware', 'Edge Gateway', 'Cloud Platform', 'Dashboard'].map((layer, i, arr) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-36 h-20 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-200 text-center px-2">{layer}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-0.5 bg-primary-500" />
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
