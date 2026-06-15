import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useContent } from '../../context/ContentContext';
import { defaultContent } from '../../lib/defaultContent';

function FieldEditor({ label, value, onChange, type = 'text', rows = 3 }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      {type === 'textarea' ? (
        <textarea
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          rows={rows}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
        />
      ) : (
        <input
          type={type}
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      )}
    </div>
  );
}

function ObjectEditor({ value, onChange, schema }) {
  const update = (key, val) => onChange({ ...value, [key]: val });
  return (
    <div className="space-y-1">
      {schema.map(field => (
        <FieldEditor
          key={field.key}
          label={field.label || field.key}
          value={value?.[field.key]}
          onChange={val => update(field.key, val)}
          type={field.type || 'text'}
          rows={field.rows}
        />
      ))}
    </div>
  );
}

function ArrayEditor({ value = [], onChange, itemSchema, newItem }) {
  const updateItem = (i, updated) => {
    const next = [...value];
    next[i] = updated;
    onChange(next);
  };
  const addItem = () => onChange([...value, { ...newItem }]);
  const removeItem = (i) => onChange(value.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      {value.map((item, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 bg-gray-50 relative">
          <button onClick={() => removeItem(i)} className="absolute top-3 right-3 text-red-400 hover:text-red-600 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
          <p className="text-xs font-bold text-gray-400 mb-3">Item {i + 1}</p>
          <ObjectEditor value={item} onChange={updated => updateItem(i, updated)} schema={itemSchema} />
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors px-1 py-1">
        <Plus className="w-4 h-4" /> Add Item
      </button>
    </div>
  );
}

// Schema definitions per page section
const PAGE_SCHEMAS = {
  home: [
    {
      key: 'hero', label: 'Hero Section', type: 'object',
      schema: [
        { key: 'badge', label: 'Badge Text' },
        { key: 'title', label: 'Main Title' },
        { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 3 },
        { key: 'cta_primary', label: 'Primary Button Text' },
        { key: 'cta_secondary', label: 'Secondary Button Text' },
      ],
    },
    {
      key: 'stats', label: 'Stats Bar', type: 'array',
      itemSchema: [{ key: 'value', label: 'Value' }, { key: 'label', label: 'Label' }],
      newItem: { value: '', label: '' },
    },
    { key: 'services_heading', label: 'Services Section Heading', type: 'simple' },
    { key: 'services_subheading', label: 'Services Section Subheading', type: 'simple' },
    {
      key: 'services', label: 'Service Cards', type: 'array',
      itemSchema: [
        { key: 'icon', label: 'Icon (Battery/Activity/Zap/Shield/Settings/Wifi)' },
        { key: 'title', label: 'Title' },
        { key: 'desc', label: 'Description', type: 'textarea', rows: 2 },
      ],
      newItem: { icon: 'Zap', title: '', desc: '' },
    },
    { key: 'why_heading', label: 'Why Pyvon Tech Heading', type: 'simple' },
    {
      key: 'why_points', label: 'Why Pyvon Tech Points', type: 'array',
      itemSchema: [{ key: 'title', label: 'Title' }, { key: 'desc', label: 'Description', type: 'textarea', rows: 2 }],
      newItem: { title: '', desc: '' },
    },
    { key: 'cta_heading', label: 'CTA Heading', type: 'simple' },
    { key: 'cta_subheading', label: 'CTA Subheading', type: 'simple' },
    { key: 'cta_button', label: 'CTA Button Text', type: 'simple' },
  ],
  about: [
    {
      key: 'hero', label: 'Hero', type: 'object',
      schema: [{ key: 'title', label: 'Title' }, { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 }],
    },
    {
      key: 'story', label: 'Our Story', type: 'object',
      schema: [{ key: 'heading', label: 'Heading' }, { key: 'body', label: 'Body', type: 'textarea', rows: 5 }],
    },
    {
      key: 'mission', label: 'Mission', type: 'object',
      schema: [{ key: 'heading', label: 'Heading' }, { key: 'body', label: 'Body', type: 'textarea', rows: 3 }],
    },
    {
      key: 'vision', label: 'Vision', type: 'object',
      schema: [{ key: 'heading', label: 'Heading' }, { key: 'body', label: 'Body', type: 'textarea', rows: 3 }],
    },
    {
      key: 'values', label: 'Company Values', type: 'array',
      itemSchema: [{ key: 'title', label: 'Title' }, { key: 'desc', label: 'Description', type: 'textarea', rows: 2 }],
      newItem: { title: '', desc: '' },
    },
    { key: 'team_heading', label: 'Team Section Heading', type: 'simple' },
    {
      key: 'team', label: 'Team Members', type: 'array',
      itemSchema: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'bio', label: 'Bio', type: 'textarea', rows: 2 }],
      newItem: { name: '', role: '', bio: '' },
    },
  ],
  services: [
    {
      key: 'hero', label: 'Hero', type: 'object',
      schema: [{ key: 'title', label: 'Title' }, { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 }],
    },
    {
      key: 'products', label: 'Product Tiers', type: 'array',
      itemSchema: [
        { key: 'title', label: 'Product Name' },
        { key: 'tag', label: 'Tag (e.g. "Up to 24 cells")' },
        { key: 'price', label: 'Price' },
      ],
      newItem: { title: '', tag: '', price: '', features: [], highlight: false },
    },
    { key: 'addons_heading', label: 'Add-ons Heading', type: 'simple' },
    {
      key: 'addons', label: 'Add-on Services', type: 'array',
      itemSchema: [{ key: 'title', label: 'Title' }, { key: 'desc', label: 'Description', type: 'textarea', rows: 2 }],
      newItem: { title: '', desc: '' },
    },
  ],
  technology: [
    {
      key: 'hero', label: 'Hero', type: 'object',
      schema: [{ key: 'title', label: 'Title' }, { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 }],
    },
    {
      key: 'pillars', label: 'Technology Pillars', type: 'array',
      itemSchema: [
        { key: 'icon', label: 'Icon (Cpu/Code2/Cloud/Lock)' },
        { key: 'heading', label: 'Heading' },
        { key: 'body', label: 'Body', type: 'textarea', rows: 3 },
      ],
      newItem: { icon: 'Cpu', heading: '', body: '' },
    },
    { key: 'specs_heading', label: 'Specs Table Heading', type: 'simple' },
    {
      key: 'specs', label: 'Specifications', type: 'array',
      itemSchema: [{ key: 'key', label: 'Parameter' }, { key: 'value', label: 'Value' }],
      newItem: { key: '', value: '' },
    },
  ],
  contact: [
    {
      key: 'hero', label: 'Hero', type: 'object',
      schema: [{ key: 'title', label: 'Title' }, { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 }],
    },
    {
      key: 'info', label: 'Contact Information', type: 'object',
      schema: [
        { key: 'email', label: 'Email Address' },
        { key: 'phone', label: 'Phone Number' },
        { key: 'address', label: 'Address', type: 'textarea', rows: 2 },
        { key: 'hours', label: 'Business Hours' },
      ],
    },
  ],
};

export default function PageEditor() {
  const { page } = useParams();
  const { getPageContent, updatePageContent } = useContent();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getPageContent(page).then(c => setData({ ...defaultContent[page], ...c }));
  }, [page]);

  const schema = PAGE_SCHEMAS[page] || [];

  const updateField = (key, val) => setData(prev => ({ ...prev, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const sections = Object.entries(data).map(([section_key, content]) => ({ section_key, content }));
      await updatePageContent(page, sections);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      toast.success('Page content saved!');
    } catch (err) {
      toast.error('Failed to save. Check your connection.');
    } finally {
      setSaving(false);
    }
  };

  if (!data) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <div className="text-gray-400">Loading editor…</div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link to="/admin" className="text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{page} Page Editor</h1>
            <p className="text-sm text-gray-400 mt-0.5">Edit and save content below. Changes go live immediately.</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
            saved ? 'bg-green-500 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : saving ? 'Saving…' : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {schema.map(section => (
          <div key={section.key} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
              <h2 className="font-semibold text-gray-800">{section.label}</h2>
            </div>
            <div className="p-5">
              {section.type === 'simple' && (
                <FieldEditor
                  label={section.label}
                  value={data[section.key]}
                  onChange={val => updateField(section.key, val)}
                  type="text"
                />
              )}
              {section.type === 'object' && (
                <ObjectEditor
                  value={data[section.key]}
                  onChange={val => updateField(section.key, val)}
                  schema={section.schema}
                />
              )}
              {section.type === 'array' && (
                <ArrayEditor
                  value={data[section.key]}
                  onChange={val => updateField(section.key, val)}
                  itemSchema={section.itemSchema}
                  newItem={section.newItem}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-xl flex items-start gap-3 text-sm text-blue-700">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
        <p>Changes are saved to Supabase and take effect immediately for all visitors. Unsaved changes are lost on navigation.</p>
      </div>
    </div>
  );
}
