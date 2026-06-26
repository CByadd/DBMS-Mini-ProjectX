import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Activity, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Phone,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [newRequest, setNewRequest] = useState({ 
    bloodGroup: user?.bloodGroup || 'O+', 
    units: '', 
    reason: '' 
  });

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

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/blood/request', newRequest);
      fetchRequests();
      setShowRequestModal(false);
      setNewRequest({ bloodGroup: user?.bloodGroup || 'O+', units: '', reason: '' });
    } catch (err) {
      alert('Error submitting request');
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">Patient Portal</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your blood requests.</p>
        </div>
        <button 
          onClick={() => setShowRequestModal(true)}
          className="btn-primary p-3 lg:px-5 lg:py-2.5 rounded-xl flex items-center gap-2"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">New Request</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Requests</h2>
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex flex-col items-center justify-center border border-slate-100">
                      <span className="text-xs font-bold text-slate-400 leading-none mb-1">Type</span>
                      <span className="text-sm font-black text-blue-600 leading-none">{req.bloodGroup}</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{req.units} Units</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{req.reason}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      req.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 
                      req.status === 'rejected' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {req.status === 'approved' ? <CheckCircle2 size={12} /> : 
                       req.status === 'rejected' ? <XCircle size={12} /> : <Clock size={12} />}
                      {req.status}
                    </div>
                  </div>
                </div>
              ))}
              {requests.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <Activity size={32} />
                  </div>
                  <p className="text-slate-400 text-sm font-medium">No blood requests submitted yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-blue-600 border-none text-white p-8">
            <h3 className="text-xl font-bold mb-4">Need Help?</h3>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed">
              If you have an urgent medical emergency or need assistance with your request, contact our 24/7 hotline.
            </p>
            <a href="tel:1800-BLOOD" className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all font-bold">
              <Phone size={18} />
              1800-BLOOD-LIFE
            </a>
          </div>

          <div className="card bg-slate-50 border-slate-100 p-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold mb-4">
              <AlertCircle size={20} className="text-blue-600" />
              <span>Guidelines</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-500 font-medium">
              <li className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1 flex-shrink-0" />
                Requests take 2-6 hours to process.
              </li>
              <li className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1 flex-shrink-0" />
                Hospital documents are required.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {showRequestModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6 z-[60]">
          <div className="card w-full max-w-md animate-in zoom-in duration-300 border-none shadow-2xl">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Submit New Request</h2>
            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">Blood Group</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newRequest.bloodGroup}
                  onChange={(e) => setNewRequest({...newRequest, bloodGroup: e.target.value})}
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">Units Needed</label>
                <input 
                  type="number" 
                  required
                  min="1"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newRequest.units}
                  onChange={(e) => setNewRequest({...newRequest, units: e.target.value})}
                  placeholder="e.g. 2"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">Reason</label>
                <textarea 
                  required
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  value={newRequest.reason}
                  onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
                  placeholder="Surgery, Emergency, etc."
                />
              </div>
              <div className="flex gap-3 mt-8">
                <button 
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Confirm Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
