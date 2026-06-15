const express = require('express');
const router = express.Router();
const supabase = require('../lib/supabase');

// POST submit contact form
router.post('/', async (req, res) => {
  const { name, email, phone, company, message, subject } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  const { error } = await supabase.from('contact_submissions').insert({
    name,
    email,
    phone: phone || null,
    company: company || null,
    subject: subject || 'General Inquiry',
    message,
  });

  if (error) return res.status(500).json({ error: 'Failed to submit. Please try again.' });

  res.json({ success: true, message: 'Your message has been received. We will get back to you within 24 hours.' });
});

// GET all contact submissions (admin)
const { requireAdmin } = require('../middleware/auth');
router.get('/', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

module.exports = router;
