import { Link } from 'react-router-dom';
import { FileText, MessageSquare, ArrowRight, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const PAGES = [
  { name: 'Home', path: 'home', desc: 'Hero, stats, services overview, CTA banner' },
  { name: 'About', path: 'about', desc: 'Story, mission, vision, team members' },
  { name: 'Services', path: 'services', desc: 'Product tiers, pricing, add-on services' },
  { name: 'Technology', path: 'technology', desc: 'Tech pillars, platform specifications' },
  { name: 'Contact', path: 'contact', desc: 'Contact info, hero section' },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
        <p className="text-gray-500 mt-1">{user?.email} · Pyvon Tech CMS</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { icon: FileText, label: 'Editable Pages', value: '5', color: 'bg-primary-100 text-primary-700' },
          { icon: Zap, label: 'Sections per Page', value: '3-7', color: 'bg-yellow-100 text-yellow-700' },
          { icon: MessageSquare, label: 'Contact Submissions', value: 'Live', color: 'bg-blue-100 text-blue-700' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Page list */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Edit Page Content</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {PAGES.map(page => (
          <div key={page.path} className="bg-white rounded-xl shadow-sm p-5 flex items-start gap-4 group hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900">{page.name} Page</h3>
              <p className="text-sm text-gray-500 mt-0.5">{page.desc}</p>
              <Link
                to={`/admin/edit/${page.path}`}
                className="inline-flex items-center gap-1 text-sm text-primary-600 font-medium mt-3 hover:gap-2 transition-all"
              >
                Edit Content <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link to="/admin/messages" className="inline-flex items-center gap-2 bg-white rounded-xl shadow-sm px-5 py-4 text-primary-700 font-medium hover:shadow-md transition-shadow">
          <MessageSquare className="w-5 h-5" />
          View Contact Form Submissions
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </div>
  );
}
