import React from 'react';

export default function ParticipantList({ unattendedList = [] }) {
  return (
    <div className="overflow-x-auto max-h-56 overflow-y-auto pr-1">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100 text-[11px] font-extrabold text-slate-400 uppercase">
            <th className="py-2.5 px-3">Peserta</th>
            <th className="py-2.5 px-3">Divisi</th>
            <th className="py-2.5 px-3 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-xs">
          {unattendedList.length === 0 ? (
            <tr>
              <td colSpan={3} className="py-4 text-center text-slate-400 font-semibold">
                Seluruh peserta telah melakukan absensi.
              </td>
            </tr>
          ) : (
            unattendedList.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition">
                <td className="py-2.5 px-3 font-bold text-slate-900 flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-[10px] font-bold">
                    👤
                  </div>
                  <span>{item.name}</span>
                </td>
                <td className="py-2.5 px-3 font-semibold text-slate-600">{item.division}</td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    Belum Absen
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
