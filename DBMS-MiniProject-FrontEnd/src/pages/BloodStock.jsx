import React, { useState, useEffect } from 'react';
import { Droplets, Plus, AlertTriangle, Search, Filter } from 'lucide-react';
import api from '../api/axios';

const BloodStock = () => {
  const [stock, setStock] = useState({});
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStock, setNewStock] = useState({ donorId: 'Manual-Entry', units: '', bloodGroup: 'O+' });

  useEffect(() => {
    fetchStock();
  }, []);

  const fetchStock = async () => {
    try {
      const res = await api.get('/blood/stock');
      setStock(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStock = async (e) => {
    e.preventDefault();
    try {
      await api.post('/blood/donate', newStock);
      fetchStock();
      setShowAddModal(false);
      setNewStock({ donorId: 'Manual-Entry', units: '', bloodGroup: 'O+' });
    } catch (err) {
      alert('Error updating stock');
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
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">Blood Inventory</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time units tracking.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary p-3 lg:px-5 lg:py-2.5 rounded-xl flex items-center gap-2"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Add Units</span>
        </button>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Object.entries(stock).map(([group, units]) => (
          <div key={group} className={`card p-4 lg:p-6 transition-all border-slate-100 ${units < 5 ? 'bg-rose-50 border-rose-200' : 'hover:border-blue-200 hover:shadow-md'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center ${units < 5 ? 'bg-white text-rose-600' : 'bg-slate-50 text-blue-600'}`}>
                <Droplets className={units < 5 ? 'fill-current' : ''} size={units < 5 ? 20 : 24} />
              </div>
              {units < 5 && (
                <span className="text-[10px] font-black text-rose-700 bg-white border border-rose-200 px-2 py-0.5 rounded-full uppercase tracking-widest">Low</span>
              )}
            </div>
            <h3 className="text-3xl font-black text-slate-900 leading-none">{group}</h3>
            <p className="text-slate-500 text-xs font-bold mt-2">{units} Units</p>
            <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${units < 5 ? 'bg-rose-600' : 'bg-blue-600'}`}
                style={{ width: `${Math.min((units / 20) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6 z-[60]">
          <div className="card w-full max-w-md border-none shadow-2xl animate-in zoom-in duration-300">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Update Inventory</h2>
            <form onSubmit={handleAddStock} className="space-y-4">
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">Blood Group</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newStock.bloodGroup}
                  onChange={(e) => setNewStock({...newStock, bloodGroup: e.target.value})}
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">Units (ml)</label>
                <input 
                  type="number" 
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newStock.units}
                  onChange={(e) => setNewStock({...newStock, units: e.target.value})}
                  placeholder="e.g. 1"
                />
              </div>
              <div className="flex gap-3 mt-8">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BloodStock;
