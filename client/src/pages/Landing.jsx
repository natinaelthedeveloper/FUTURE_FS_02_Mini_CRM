import { ArrowRight, ShieldCheck, Users, BarChart2, Sun, Moon } from 'lucide-react';

export default function Landing({ onGetStarted, theme, setTheme }) {
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#0C0A09] text-stone-900 dark:text-stone-100 flex flex-col justify-between p-6 transition-colors duration-200">
      
      {/* Top Navbar */}
      <nav className="max-w-7xl w-full mx-auto flex justify-between items-center py-4">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <div className="w-8 h-8 rounded-xl bg-amber-700 dark:bg-amber-600 text-white flex items-center justify-center text-xs font-black">
            CRM
          </div>
          <span>MiniCRM</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-xl transition cursor-pointer"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={onGetStarted}
            className="px-4 py-2 text-xs font-semibold bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 rounded-xl transition cursor-pointer"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="max-w-4xl mx-auto text-center space-y-6 py-12">
        <span className="px-3 py-1 text-[11px] font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-800 rounded-full inline-block">
          Lead Management Simplified
        </span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Manage your client leads with complete control.
        </h1>

        <p className="text-stone-600 dark:text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
          Track incoming prospects, log call notes, update status pipelines, and convert client interactions into successful deals.
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 dark:bg-amber-600 hover:bg-amber-800 dark:hover:bg-amber-500 text-white text-xs font-semibold rounded-xl shadow-lg hover:shadow-amber-600/20 transition cursor-pointer"
          >
            Get Started
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 text-left">
          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl space-y-2">
            <div className="p-2 bg-stone-100 dark:bg-stone-800 w-fit rounded-lg text-amber-600 dark:text-amber-500">
              <Users size={18} />
            </div>
            <h3 className="text-xs font-bold">Organize Leads</h3>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              Keep records of every incoming inquiry and contact source in one place.
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl space-y-2">
            <div className="p-2 bg-stone-100 dark:bg-stone-800 w-fit rounded-lg text-amber-600 dark:text-amber-500">
              <BarChart2 size={18} />
            </div>
            <h3 className="text-xs font-bold">Track Status</h3>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              Move leads smoothly through New, Contacted, Converted, or Lost statuses.
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-[#171514] border border-stone-200 dark:border-stone-800 rounded-2xl space-y-2">
            <div className="p-2 bg-stone-100 dark:bg-stone-800 w-fit rounded-lg text-amber-600 dark:text-amber-500">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-xs font-bold">Secure Access</h3>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              JWT-protected authentication ensuring your pipeline data stays private.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-[11px] text-stone-400 py-4">
        © {new Date().getFullYear()} Natinael Asfaw. All rights reserved.
      </footer>
    </div>
  );
}