import { useEffect, useState } from 'react';
import { Target, Eye, Users } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../lib/defaultContent';
import PageLoader from '../components/PageLoader';

export default function About() {
  const { getPageContent } = useContent();
  const [content, setContent] = useState(defaultContent.about);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPageContent('about').then(c => { setContent(c); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const { hero, story, mission, vision, values, team_heading, team } = content;

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-primary-900 text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{hero.title}</h1>
          <p className="text-xl text-gray-300">{hero.subtitle}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="section-heading mb-6">{story.heading}</h2>
            <p className="text-gray-500 text-lg leading-relaxed">{story.body}</p>
          </div>
          <div className="space-y-6">
            <div className="card border-l-4 border-primary-600">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6 text-primary-600" />
                <h3 className="font-bold text-gray-900">{mission.heading}</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{mission.body}</p>
            </div>
            <div className="card border-l-4 border-volt-500">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="w-6 h-6 text-volt-600" />
                <h3 className="font-bold text-gray-900">{vision.heading}</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{vision.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(values || []).map((v, i) => (
              <div key={i} className="card text-center">
                <div className="w-10 h-10 bg-primary-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-lg">{i + 1}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <Users className="w-7 h-7 text-primary-600" />
            <h2 className="section-heading">{team_heading}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(team || []).map((member, i) => (
              <div key={i} className="card text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-primary-600 text-sm font-medium mt-0.5">{member.role}</p>
                <p className="text-gray-500 text-sm mt-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
