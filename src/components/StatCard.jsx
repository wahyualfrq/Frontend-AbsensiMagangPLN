import React from 'react';

export default function StatCard({ title, count, icon, bgIconClass = 'bg-[#EBF8FF]', textIconClass = 'text-[#00A2E9]' }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
      <div>
        <p className="text-xs font-bold text-slate-400">{title}</p>
        <p className="text-3xl font-black text-slate-900 mt-1">{count}</p>
      </div>
      <div className={`w-12 h-12 rounded-2xl ${bgIconClass} ${textIconClass} flex items-center justify-center text-xl shrink-0`}>
        {icon}
      </div>
    </div>
  );
}
