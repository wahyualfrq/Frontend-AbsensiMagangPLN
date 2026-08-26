import React from 'react';

export default function AttendanceTable({ historyList = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 text-xs font-black text-slate-400 uppercase tracking-wider">
            <th className="py-3 px-4">Peserta</th>
            <th className="py-3 px-4">Jam</th>
            <th className="py-3 px-4">Jenis Kehadiran</th>
            <th className="py-3 px-4">Divisi</th>
            <th className="py-3 px-4 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-xs font-semibold">
          {historyList.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-6 text-center text-slate-400 font-bold">
                Belum ada riwayat absensi.
              </td>
            </tr>
          ) : (
            historyList.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/80 transition">
                <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold shrink-0">
                    👤
                  </div>
                  <span>{row.name}</span>
                </td>
                <td className="py-3.5 px-4 text-slate-700">{row.time}</td>
                <td className="py-3.5 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
                      row.type === 'Hadir'
                        ? 'bg-blue-900 text-white'
                        : row.type === 'WFH'
                        ? 'bg-indigo-900 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {row.type}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-700">{row.division}</td>
                <td className="py-3.5 px-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
                      row.status === 'Tepat waktu' || row.status === 'Disetujui'
                        ? 'bg-emerald-500 text-white'
                        : row.status === 'Terlambat'
                        ? 'bg-rose-600 text-white'
                        : 'bg-amber-400 text-slate-900'
                    }`}
                  >
                    {row.status}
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
