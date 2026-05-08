import React from 'react';
import { Leaf, Sparkles, TrendingUp } from 'lucide-react';

const Header = ({ weekSaved }) => {
  return (
    <header className="px-6 pt-8 pb-6 border-b border-emerald-900/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 border border-emerald-600/40 flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-emerald-50">
                FreshSave <span className="text-emerald-400">v3</span>
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Pro
              </span>
            </div>
            <p className="text-sm text-emerald-200/60 mt-0.5">Smart food waste prevention</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/60 border border-emerald-700/40">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <div className="text-sm">
            <span className="text-emerald-200/70">This week </span>
            <span className="font-semibold text-emerald-300">€{weekSaved.toFixed(2)} saved</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
