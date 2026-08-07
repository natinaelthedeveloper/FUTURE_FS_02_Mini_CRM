import  { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Clock, MessageCircle } from 'lucide-react';

export default function NotesModal({ lead, isOpen, onClose, onAddNote }) {
  const [noteText, setNoteText] = useState('');

  if (!isOpen || !lead) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(lead._id, noteText);
    setNoteText('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl flex flex-col max-h-[80vh]"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageCircle size={18} className="text-indigo-500" />
                Follow-up Notes
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lead.name} ({lead.email})
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Notes Container */}
          <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1">
            {lead.notes && lead.notes.length > 0 ? (
              lead.notes.map((note, index) => (
                <div
                  key={index}
                  className="p-3.5 bg-slate-50 dark:bg-slate-900/70 rounded-xl border border-slate-200/60 dark:border-slate-700/50"
                >
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {note.text}
                  </p>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1 mt-2 font-medium">
                    <Clock size={11} />
                    {new Date(note.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500">
                No activity notes added yet for this lead.
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="flex gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
            <input
              type="text"
              placeholder="Add follow-up note..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl flex items-center justify-center transition shadow-md shadow-indigo-500/20"
            >
              <Send size={15} />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}