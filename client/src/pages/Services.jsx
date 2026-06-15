import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../lib/defaultContent';
import PageLoader from '../components/PageLoader';

export default function Services() {
  const { getPageContent } = useContent();
  const [content, setContent] = useState(defaultContent.services);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent('services').then(c => { setContent(c); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const { hero, products, addons_heading, addons } = content;

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-primary-900 text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{hero.title}</h1>
          <p className="text-xl text-gray-300">{hero.subtitle}</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-4">Choose Your Plan</h2>
          <p className="section-subheading text-center mx-auto mb-16">
            Every plan includes our cloud dashboard, OTA updates, and email support.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {(products || []).map((product, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 relative ${
                  product.highlight
                    ? 'bg-primary-600 text-white shadow-2xl shadow-primary-200 scale-105'
                    : 'bg-white shadow-md'
                }`}
              >
                {product.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-volt-500 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Most Popular
                    </span>
                  </div>
                )}
                <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${product.highlight ? 'text-primary-200' : 'text-primary-600'}`}>
                  {product.tag}
                </div>
                <h3 className={`text-2xl font-bold mb-1 ${product.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {product.title}
                </h3>
                <p className={`text-3xl font-extrabold my-4 ${product.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {product.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {(product.features || []).map((f, j) => (
                    <li key={j} className={`flex items-start gap-2 text-sm ${product.highlight ? 'text-primary-100' : 'text-gray-600'}`}>
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${product.highlight ? 'text-primary-200' : 'text-primary-600'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center w-full py-3 rounded-xl font-semibold transition-all ${
                    product.highlight
                      ? 'bg-white text-primary-700 hover:bg-primary-50'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-4">{addons_heading}</h2>
          <p className="text-gray-500 text-lg mb-12">Enhance any plan with specialist services.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(addons || []).map((addon, i) => (
              <div key={i} className="card flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <ArrowRight className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{addon.title}</h3>
                  <p className="text-gray-500 text-sm">{addon.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600 text-white text-center px-4">
        <h2 className="text-3xl font-bold mb-4">Not sure which plan fits?</h2>
        <p className="text-primary-100 mb-8">Talk to our engineers — we'll recommend the right solution for your application.</p>
        <Link to="/contact" className="btn-outline-white px-10 py-4 text-base">
          Book a Free Consultation <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
