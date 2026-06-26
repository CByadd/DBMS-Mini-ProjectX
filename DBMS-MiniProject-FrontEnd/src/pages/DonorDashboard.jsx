import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Calendar, 
  Droplets, 
  ShieldCheck,
  ChevronRight,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [stock, setStock] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [histRes, stockRes] = await Promise.all([
        api.get('/blood/donations'),
        api.get('/blood/stock')
      ]);
      setHistory(histRes.data);
      setStock(stockRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const eligibility = history.length === 0 || 
    (new Date().getTime() - new Date(history[0]?.date).getTime()) > (90 * 24 * 60 * 60 * 1000);

  const urgentGroups = Object.entries(stock)
    .filter(([_, units]) => units < 5)
    .map(([group]) => group);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">Welcome, {user?.name.split(' ')[0]}</h1>
          <p className="text-slate-500 text-sm mt-1">Ready to save lives today?</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={fetchData}
            className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw size={20} />
          </button>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold ${eligibility ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-amber-50 border-amber-100 text-amber-700'}`}>
            <ShieldCheck size={18} />
            {eligibility ? 'Eligible to Donate' : 'Waiting Period'}
          </div>
        </div>
      </header>

      {urgentGroups.length > 0 && (
        <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-rose-200">
            <AlertCircle size={24} />
          </div>
          <div>
            <h3 className="font-bold text-rose-900 text-sm">Urgent Requirements</h3>
            <p className="text-rose-700 text-xs mt-1 leading-relaxed">
              Hospital stock is critical for: <span className="font-black underline">{urgentGroups.join(', ')}</span>. 
              Please consider donating if you match these groups.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Changed to Light Theme Card to avoid CSS conflicts and match "Minimal" request */}
        <div className="card border-blue-100 bg-blue-50/50 relative overflow-hidden">
          <p className="text-blue-600/60 text-[10px] font-bold uppercase tracking-widest mb-1">My Blood Group</p>
          <p className="text-5xl font-black text-blue-600">{user?.bloodGroup || 'N/A'}</p>
          <Droplets className="absolute -right-2 -bottom-2 text-blue-600/5" size={80} />
        </div>

        <div className="card border-slate-100 shadow-sm">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Donations</p>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-black text-slate-900">{history.length}</p>
            <span className="text-slate-400 text-xs font-medium">Times</span>
          </div>
        </div>

        <div className="card border-slate-100 shadow-sm">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Impact</p>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-black text-emerald-600">{history.length * 3}</p>
            <span className="text-slate-400 text-xs font-medium">Lives Saved</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center justify-between">
            Activity History
            <button className="text-[10px] text-blue-600 hover:underline font-bold uppercase tracking-wider">View All</button>
          </h2>
          <div className="space-y-4">
            {history.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm border border-slate-50">
                    <Droplets size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{item.units} Units Donated</p>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-white text-emerald-600 text-[10px] font-bold rounded-lg border border-emerald-100 uppercase tracking-tighter shadow-sm">Completed</span>
              </div>
            ))}
            {history.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-400 text-sm italic">No donation records found yet.</p>
              </div>
            )}
          </div>
        </div>

        <div className="card bg-slate-900 border-none p-8 flex flex-col items-center text-center justify-center min-h-[300px]">
          <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-6">
            <Heart className="text-blue-500 fill-current" size={32} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Save More Lives</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-xs">
            Help us bridge the gap between donors and patients. Find your nearest collection center.
          </p>
          <button className="w-full btn-primary flex items-center justify-center gap-2 group max-w-xs">
            Find Centers
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
