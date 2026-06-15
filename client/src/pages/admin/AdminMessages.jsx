import { useEffect, useState } from 'react';
import { MessageSquare, RefreshCw, Mail, Phone, Building2, Clock } from 'lucide-react';
import { contactApi } from '../../lib/api';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contactApi.getAll();
      setMessages(data);
    } catch {
      setError('Failed to load messages. Ensure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary-600" />
          <h1 className="text-2xl font-bold text-gray-900">Contact Submissions</h1>
        </div>
        <button onClick={load} disabled={loading} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      {loading && !error && (
        <p className="text-gray-400 text-sm">Loading messages…</p>
      )}

      {!loading && messages.length === 0 && !error && (
        <div className="text-center py-16 text-gray-400">
          <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <p>No contact submissions yet.</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            onClick={() => setSelected(selected?.id === msg.id ? null : msg)}
            className="bg-white rounded-xl shadow-sm p-5 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{msg.name}</h3>
                <p className="text-sm text-primary-600 font-medium">{msg.subject || 'General Inquiry'}</p>
              </div>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(msg.created_at).toLocaleDateString()}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{msg.email}</span>
              {msg.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{msg.phone}</span>}
              {msg.company && <span className="flex items-center gap-1"><Building2 className="w-3 h-3" />{msg.company}</span>}
            </div>

            {selected?.id === msg.id ? (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-700 whitespace-pre-line">{msg.message}</p>
                <a href={`mailto:${msg.email}`} className="inline-flex items-center gap-1 mt-3 text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors">
                  <Mail className="w-4 h-4" /> Reply via email
                </a>
              </div>
            ) : (
              <p className="text-sm text-gray-400 truncate">{msg.message}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
