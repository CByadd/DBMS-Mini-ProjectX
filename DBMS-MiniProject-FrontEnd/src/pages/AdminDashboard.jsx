import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Droplets, 
  ClipboardList, 
  History, 
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import api from '../api/axios';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/blood/analytics');
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const stockData = Object.entries(data.stock).map(([name, value]) => ({ name, value }));
  const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a'];

  const stats = [
    { label: 'Total Donors', value: data.totalDonors, icon: <Users size={20} className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Units Stock', value: Object.values(data.stock).reduce((a, b) => a + b, 0), icon: <Droplets size={20} className="text-rose-600" />, bg: 'bg-rose-50' },
    { label: 'Pending Req.', value: data.pendingRequests, icon: <ClipboardList size={20} className="text-amber-600" />, bg: 'bg-amber-50' },
    { label: 'Donations', value: data.totalDonations, icon: <History size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
        <p className="text-slate-500 text-sm mt-1">Hospital system health and inventory status.</p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="card p-4 lg:p-6">
            <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-xs lg:text-sm font-medium">{stat.label}</p>
            <p className="text-xl lg:text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-600" />
            Stock Inventory
          </h2>
          <div className="h-[250px] lg:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {stockData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <AlertCircle size={20} className="text-rose-600" />
            Critical Stock
          </h2>
          <div className="space-y-3">
            {stockData.filter(s => s.value < 5).map((stock, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-rose-50 border border-rose-100 rounded-xl">
                <span className="font-bold text-rose-700">{stock.name}</span>
                <span className="text-xs font-semibold text-rose-600 bg-white px-2 py-1 rounded-lg">{stock.value} Units</span>
              </div>
            ))}
            {stockData.filter(s => s.value < 5).length === 0 && (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <AlertCircle size={24} />
                </div>
                <p className="text-slate-400 text-sm italic">Inventory is healthy.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card overflow-hidden px-0 py-4 lg:py-6">
        <div className="px-6 mb-4">
          <h2 className="text-lg font-bold">Recent Activity</h2>
        </div>
        <div className="overflow-x-auto px-4 lg:px-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-50">
                <th className="pb-4 px-2">ID</th>
                <th className="pb-4 px-2">Group</th>
                <th className="pb-4 px-2">Units</th>
                <th className="pb-4 px-2 hidden sm:table-cell">Date</th>
                <th className="pb-4 px-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.recentDonations.map((donation) => (
                <tr key={donation.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-2 text-xs font-mono text-slate-500">{donation.donorId.slice(0, 6)}</td>
                  <td className="py-4 px-2 font-bold text-blue-600">{donation.bloodGroup}</td>
                  <td className="py-4 px-2 text-sm text-slate-700">{donation.units}u</td>
                  <td className="py-4 px-2 text-xs text-slate-400 hidden sm:table-cell">{new Date(donation.date).toLocaleDateString()}</td>
                  <td className="py-4 px-2 text-right sm:text-left">
                    <span className="inline-flex px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-md border border-blue-100 uppercase">
                      {donation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
