import { useState, useEffect, useCallback } from 'react';
import { 
  Users, Search, Filter, Trash2, Plus, CheckCircle2, 
  Clock, X, MessageSquare, PhoneCall, FileText, Sun, Moon, LogOut, User as UserIcon
} from 'lucide-react';
import { getLeads, createLead, updateLeadStatus, deleteLead, addLeadNote, getMe } from '../services/api';

export default function Dashboard({ theme, setTheme, onLogout }) {
  const [leads, setLeads] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newLead, setNewLead] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    source: 'Website',
    initialNote: '' 
  });

  const [activeLeadForNote, setActiveLeadForNote] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [viewNotesLead, setViewNotesLead] = useState(null);

  // Fetch logged-in admin profile
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const { data } = await getMe();
        setUser(data);
      } catch (err) {
        console.error('Failed to load user profile:', err);
      }
    };
    fetchUserProfile();
  }, []);

  // Fetch leads
  const fetchLeads = useCallback(async () => {
    try {
      const { data } = await getLeads();
      setLeads(data);
    } catch (err) {
      console.error('Error fetching leads:', err);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const handleCreateLead = async (e) => {
    e.preventDefault();
    try {
      const { data: savedLead } = await createLead({
        name: newLead.name,
        email: newLead.email,
        phone: newLead.phone,
        source: newLead.source
      });

      if (newLead.initialNote.trim()) {
        await addLeadNote(savedLead._id, newLead.initialNote);
      }

      setNewLead({ name: '', email: '', phone: '', source: 'Website', initialNote: '' });
      setIsModalOpen(false);
      fetchLeads();
    } catch (err) {
      console.error('Failed to create lead:', err);
    }
  };

  const handleAddNoteSubmit = async (e) => {
    e.preventDefault();
    if (!noteText.trim() || !activeLeadForNote) return;

    try {
      const { data: updatedLead } = await addLeadNote(activeLeadForNote._id, noteText);
      
      setLeads((prev) =>
        prev.map((lead) => (lead._id === updatedLead._id ? updatedLead : lead))
      );

      setNoteText('');
      setActiveLeadForNote(null);
    } catch (err) {
      console.error('Failed to add note:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateLeadStatus(id, newStatus);
      setLeads((prev) =>
        prev.map((l) => (l._id === id ? { ...l, status: newStatus } : l))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#0C0A09] text-stone-900 dark:text-stone-100 transition-colors duration-200">
      
      {/* Navbar with Logo, Theme Switcher & Registered Person Info */}
      <nav className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171514] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-base tracking-tight">
            <div className="w-8 h-8 rounded-xl bg-amber-700 dark:bg-amber-600 text-white flex items-center justify-center text-xs font-black shadow-md">
              CRM
            </div>
            <span className="text-stone-900 dark:text-stone-100">MiniCRM</span>
          </div>

          {/* User Info & Actions */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition cursor-pointer"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Registered Person Profile Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-stone-100 dark:bg-stone-800/80 rounded-xl border border-stone-200 dark:border-stone-700/60">
              <div className="w-6 h-6 rounded-lg bg-amber-700/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold text-xs">
                {user?.name ? user.name.charAt(0).toUpperCase() : <UserIcon size={14} />}
              </div>
              <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                {user?.name || 'Admin User'}
              </span>
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition cursor-pointer"
              title="Logout"
            >
              <LogOut size={18} />
            </button>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Leads Dashboard
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Monitor incoming client submissions and track status progression.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white text-xs font-semibold rounded-xl shadow-md transition cursor-pointer"
          >
            <Plus size={16} />
            Add Lead
          </button>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-xl">
              <Users size={20} />
            </div>
            <div>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">Total Leads</span>
              <p className="text-xl font-bold text-stone-900 dark:text-stone-100">{leads.length}</p>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 rounded-xl">
              <Clock size={20} />
            </div>
            <div>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">New Leads</span>
              <p className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {leads.filter((l) => l.status === 'New').length}
              </p>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 rounded-xl">
              <PhoneCall size={20} />
            </div>
            <div>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">Contacted</span>
              <p className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {leads.filter((l) => l.status === 'Contacted').length}
              </p>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-xl">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">Converted</span>
              <p className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {leads.filter((l) => l.status === 'Converted').length}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white dark:bg-[#171514] p-3 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter size={15} className="text-stone-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-stone-50 dark:bg-[#0C0A09] border-b border-stone-200 dark:border-stone-800 text-stone-500 dark:text-stone-400 font-semibold">
                <th className="p-3.5 pl-4">Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Phone</th>
                <th className="p-3.5">Source</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Notes</th>
                <th className="p-3.5 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800/60">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/30 transition">
                    <td className="p-3.5 pl-4 font-semibold text-stone-900 dark:text-stone-100">{lead.name}</td>
                    <td className="p-3.5 text-stone-500 dark:text-stone-400">{lead.email}</td>
                    <td className="p-3.5 text-stone-500 dark:text-stone-400">{lead.phone || '-'}</td>
                    <td className="p-3.5 text-stone-500 dark:text-stone-400">{lead.source || 'Website'}</td>
                    <td className="p-3.5">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                        className="bg-stone-100 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-lg px-2.5 py-1 text-xs font-medium text-stone-800 dark:text-stone-200 focus:outline-none cursor-pointer"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Converted">Converted</option>
                        <option value="Lost">Lost</option>
                      </select>
                    </td>
                    <td className="p-3.5 text-stone-500 dark:text-stone-400">
                      <button
                        onClick={() => setViewNotesLead(lead)}
                        className="inline-flex items-center gap-1 hover:text-amber-600 cursor-pointer"
                      >
                        <FileText size={14} />
                        <span>{lead.notes ? lead.notes.length : 0} note(s)</span>
                      </button>
                    </td>
                    <td className="p-3.5 pr-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {lead.status !== 'Contacted' && (
                          <button
                            onClick={() => handleStatusChange(lead._id, 'Contacted')}
                            className="px-2 py-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-lg transition"
                            title="Mark as Contacted"
                          >
                            Mark Contacted
                          </button>
                        )}

                        <button
                          onClick={() => setActiveLeadForNote(lead)}
                          className="p-1.5 text-stone-400 hover:text-amber-600 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/40 transition"
                          title="Add Note"
                        >
                          <MessageSquare size={15} />
                        </button>

                        <button
                          onClick={() => handleDeleteLead(lead._id)}
                          className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                          title="Delete Lead"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-stone-400">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Add Lead Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">Add New Lead</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateLead} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={newLead.email}
                    onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Phone</label>
                  <input
                    type="text"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Source</label>
                  <select
                    value={newLead.source}
                    onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600 cursor-pointer"
                  >
                    <option value="Website">Website</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Referral">Referral</option>
                    <option value="Cold Call">Cold Call</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Initial Note (Optional)</label>
                  <textarea
                    rows="3"
                    placeholder="Enter notes about lead details, requirement, or meeting..."
                    value={newLead.initialNote}
                    onChange={(e) => setNewLead({ ...newLead, initialNote: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-amber-700 dark:bg-amber-600 hover:bg-amber-800 dark:hover:bg-amber-500 text-white rounded-xl shadow-md transition"
                  >
                    Save Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Note Modal */}
        {activeLeadForNote && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  Add Note for {activeLeadForNote.name}
                </h2>
                <button onClick={() => setActiveLeadForNote(null)} className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddNoteSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">Note Content</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Type follow-up note here..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveLeadForNote(null)}
                    className="px-4 py-2 text-xs font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-amber-700 dark:bg-amber-600 hover:bg-amber-800 dark:hover:bg-amber-500 text-white rounded-xl shadow-md transition"
                  >
                    Add Note
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Notes History Modal */}
        {viewNotesLead && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  Notes for {viewNotesLead.name}
                </h2>
                <button onClick={() => setViewNotesLead(null)} className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {viewNotesLead.notes && viewNotesLead.notes.length > 0 ? (
                  viewNotesLead.notes.map((note, index) => (
                    <div key={index} className="p-3 bg-stone-50 dark:bg-[#0C0A09] border border-stone-200 dark:border-stone-800 rounded-xl space-y-1">
                      <p className="text-xs text-stone-800 dark:text-stone-200">{note.text}</p>
                      <span className="text-[10px] text-stone-400 block">
                        {new Date(note.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-stone-400 text-center py-4">No notes recorded yet.</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setViewNotesLead(null)}
                  className="px-4 py-2 text-xs font-semibold bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-xl transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}