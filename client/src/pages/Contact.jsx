import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useContent } from '../context/ContentContext';
import { contactApi } from '../lib/api';
import { defaultContent } from '../lib/defaultContent';
import PageLoader from '../components/PageLoader';

const INITIAL_FORM = { name: '', email: '', phone: '', company: '', subject: '', message: '' };

export default function Contact() {
  const { getPageContent } = useContent();
  const [content, setContent] = useState(defaultContent.contact);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getPageContent('contact').then(c => { setContent(c); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const { hero, info } = content;

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactApi.submit(form);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      toast.success('Message sent! We\'ll be in touch within 24 hours.');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-primary-900 text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{hero.title}</h1>
          <p className="text-xl text-gray-300">{hero.subtitle}</p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          {/* Info panel */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
            {[
              { Icon: Mail, label: 'Email', value: info.email, href: `mailto:${info.email}` },
              { Icon: Phone, label: 'Phone', value: info.phone, href: `tel:${info.phone}` },
              { Icon: MapPin, label: 'Address', value: info.address },
              { Icon: Clock, label: 'Hours', value: info.hours },
            ].map(({ Icon, label, value, href }, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">{label}</p>
                  {href ? (
                    <a href={href} className="text-gray-800 hover:text-primary-600 transition-colors whitespace-pre-line">{value}</a>
                  ) : (
                    <p className="text-gray-800 whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="card flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="w-16 h-16 text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Received!</h3>
                <p className="text-gray-500 mb-6">Our team will get back to you within one business day.</p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card space-y-5">
                <h2 className="text-xl font-bold text-gray-900">Send us a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required className="input-field" placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="label">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required className="input-field" placeholder="john@company.com" />
                  </div>
                  <div>
                    <label className="label">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="label">Company</label>
                    <input name="company" value={form.company} onChange={handleChange} className="input-field" placeholder="Your Company" />
                  </div>
                </div>
                <div>
                  <label className="label">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} className="input-field">
                    <option value="">Select a topic…</option>
                    <option>General Inquiry</option>
                    <option>Product Demo Request</option>
                    <option>Technical Support</option>
                    <option>Partnership Opportunity</option>
                    <option>Pricing & Procurement</option>
                  </select>
                </div>
                <div>
                  <label className="label">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="input-field resize-none" placeholder="Tell us about your project or question…" />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                  {submitting ? 'Sending…' : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
