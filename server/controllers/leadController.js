import Lead from '../models/Lead.js';

// Get all leads belonging exclusively to the logged-in user
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch leads', error: err.message });
  }
};

// Create a new lead tied directly to the logged-in user
export const createLead = async (req, res) => {
  try {
    const { name, email, phone, source } = req.body;

    const newLead = new Lead({
      name,
      email,
      phone,
      source,
      user: req.user.id
    });

    const savedLead = await newLead.save();
    res.status(201).json(savedLead);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create lead', error: err.message });
  }
};

// Update lead status (restricted to lead owner)
export const updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const lead = await Lead.findOne({ _id: req.params.id, user: req.user.id });

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found or unauthorized' });
    }

    lead.status = status;
    await lead.save();
    res.status(200).json(lead);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update lead status', error: err.message });
  }
};

// Delete a lead (restricted to lead owner)
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found or unauthorized' });
    }

    res.status(200).json({ message: 'Lead deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete lead', error: err.message });
  }
};

// Add a follow-up note to a lead (restricted to lead owner)
export const addLeadNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Note text is required' });
    }

    const lead = await Lead.findOne({ _id: req.params.id, user: req.user.id });

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found or unauthorized' });
    }

    lead.notes = lead.notes || [];
    lead.notes.push({ text: text.trim(), createdAt: new Date() });
    await lead.save();

    res.status(200).json(lead);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add note', error: err.message });
  }
};