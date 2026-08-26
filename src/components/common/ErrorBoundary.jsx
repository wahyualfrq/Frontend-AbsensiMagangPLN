import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EBF1F5] flex items-center justify-center p-6 font-sans">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-200 shadow-xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-2xl mx-auto font-black">
              ⚠️
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Gagal Memuat Halaman Monitoring</h2>
            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
              Terjadi kesalahan saat merender data monitoring. Silakan segarkan halaman atau coba lagi nanti.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="px-6 py-3 bg-[#00A2E9] hover:bg-[#0089C7] text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
              >
                Segarkan Halaman
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
