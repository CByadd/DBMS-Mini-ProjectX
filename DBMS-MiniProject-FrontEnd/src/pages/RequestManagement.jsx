import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  MoreVertical
} from 'lucide-react';
import api from '../api/axios';

const RequestManagement = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/blood/requests');
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.patch(`/blood/requests/${id}`, { status });
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating request');
    }
  };

  const filteredRequests = requests.filter(r => filter === 'all' ? true : r.status === filter);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">Request Queue</h1>
        <p className="text-slate-500 text-sm mt-1">Review and process patient blood requests.</p>
      </header>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 sm:pb-0">
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filter === f 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-white text-slate-500 border border-slate-100 hover:border-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((req) => (
          <div key={req.id} className="card p-4 lg:p-6 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center font-black text-blue-600 border border-slate-100">
                {req.bloodGroup}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-slate-900">{req.units} Units</span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                    ID: {req.id.slice(0, 6)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-1">{req.reason}</p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-4 sm:pt-0">
              <div className="text-left sm:text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Status</p>
                <span className={`text-xs font-black uppercase tracking-tighter ${
                  req.status === 'approved' ? 'text-emerald-600' : 
                  req.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'
                }`}>
                  {req.status}
                </span>
              </div>

              {req.status === 'pending' && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleUpdateStatus(req.id, 'approved')}
                    className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                  >
                    <CheckCircle size={20} />
                  </button>
                  <button 
                    onClick={() => handleUpdateStatus(req.id, 'rejected')}
                    className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="card text-center py-20 border-dashed border-2 border-slate-100 bg-transparent">
            <Clock size={40} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium italic">No requests in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestManagement;
