
import { motion } from 'framer-motion';
import { MessageSquare, Trash2, Mail, Phone, Globe } from 'lucide-react';

const statusStyles = {
  New: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  Contacted: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Converted: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  Lost: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

export default function LeadCard({ lead, onStatusChange, onOpenNotes, onDelete }) {
  const noteCount = lead.notes ? lead.notes.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition flex flex-col justify-between"
    >
      <div>
        {/* Header: Name and Status Badge */}
        <div className="flex justify-between items-start gap-2 mb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
              {lead.name}
            </h3>
            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
              <Mail size={12} />
              <span>{lead.email}</span>
            </div>
          </div>

          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${statusStyles[lead.status] || statusStyles.New}`}>
            {lead.status}
          </span>
        </div>

        {/* Contact Details */}
        <div className="space-y-1.5 my-4 pt-3 border-t border-slate-100 dark:border-slate-700/40 text-xs text-slate-600 dark:text-slate-300">
          {lead.phone && (
            <div className="flex items-center gap-2">
              <Phone size={13} className="text-slate-400" />
              <span>{lead.phone}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Globe size={13} className="text-slate-400" />
            <span>Source: <strong className="font-medium text-slate-800 dark:text-slate-200">{lead.source || 'Website'}</strong></span>
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
        <select
          value={lead.status}
          onChange={(e) => onStatusChange(lead._id, e.target.value)}
          className="bg-slate-50 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Converted">Converted</option>
          <option value="Lost">Lost</option>
        </select>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onOpenNotes(lead)}
            className="relative p-2 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition"
            title="View & Add Notes"
          >
            <MessageSquare size={16} />
            {noteCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.2 text-[10px] font-bold bg-indigo-600 text-white rounded-full">
                {noteCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onDelete(lead._id)}
            className="p-2 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition"
            title="Delete Lead"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}