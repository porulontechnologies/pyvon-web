const express = require('express');
const router = express.Router();
const supabase = require('../lib/supabase');
const { requireAdmin } = require('../middleware/auth');

// GET all content for a specific page (public)
router.get('/:page', async (req, res) => {
  const { page } = req.params;

  const { data, error } = await supabase
    .from('page_contents')
    .select('section_key, content')
    .eq('page_name', page);

  if (error) return res.status(500).json({ error: error.message });

  // Transform to key-value map for easy frontend use
  const contentMap = {};
  (data || []).forEach(row => {
    contentMap[row.section_key] = row.content;
  });

  res.json(contentMap);
});

// GET all pages list (admin)
router.get('/', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('page_contents')
    .select('page_name, section_key, updated_at')
    .order('page_name');

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// PUT upsert content for a page section (admin)
router.put('/:page/:section', requireAdmin, async (req, res) => {
  const { page, section } = req.params;
  const { content } = req.body;

  const { data, error } = await supabase
    .from('page_contents')
    .upsert(
      {
        page_name: page,
        section_key: section,
        content,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'page_name,section_key' }
    )
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// PUT bulk update all sections for a page (admin)
router.put('/:page', requireAdmin, async (req, res) => {
  const { page } = req.params;
  const { sections } = req.body; // Array of { section_key, content }

  const rows = sections.map(s => ({
    page_name: page,
    section_key: s.section_key,
    content: s.content,
    updated_at: new Date().toISOString(),
  }));

  const { data, error } = await supabase
    .from('page_contents')
    .upsert(rows, { onConflict: 'page_name,section_key' })
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

module.exports = router;
