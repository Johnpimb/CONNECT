'use client';

import React, { useEffect, useState } from 'react';
import { 
  Clock, 
  Gauge, 
  Fuel, 
  RotateCw, 
  UserX, 
  Truck,
  TrendingUp, 
  TrendingDown,
  Loader2,
  Zap 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from 'recharts';
import { getDashboardStats } from '@/lib/api';

const iconMap = {
  Clock,
  Gauge,
  Fuel,
  RotateCw,
  UserX,
  Truck,
  Zap
};

const activityData = [
  { name: 'Lun', heures: 40, km: 240 },
  { name: 'Mar', heures: 30, km: 139 },
  { name: 'Mer', heures: 20, km: 980 },
  { name: 'Jeu', heures: 27, km: 390 },
  { name: 'Ven', heures: 18, km: 480 },
  { name: 'Sam', heures: 23, km: 380 },
  { name: 'Dim', heures: 34, km: 430 },
];

const performanceData = [
  { month: 'Jan', value: 400 },
  { month: 'Fév', value: 300 },
  { month: 'Mar', value: 200 },
  { month: 'Avr', value: 278 },
  { month: 'Mai', value: 189 },
  { month: 'Juin', value: 239 },
  { month: 'Juil', value: 349 },
];

const recentActivities = [
  { id: 1, type: 'Heures', engine: 'ENG-001', value: '2h30', date: '28/05/2024 16:30', icon: Clock, color: 'text-blue-600' },
  { id: 2, type: 'Kilométrage', engine: 'VHC-012', value: '120 km', date: '28/05/2024 15:45', icon: Gauge, color: 'text-green-600' },
  { id: 3, type: 'Collecte', engine: 'TRK-005', value: '5 courses', date: '28/05/2024 15:15', icon: Truck, color: 'text-indigo-600' },
  { id: 4, type: 'Absence', agent: 'Jean Dupont', value: 'Maladie', date: '28/05/2024 08:20', icon: UserX, color: 'text-red-600' },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getDashboardStats();
        const statsArray = [
          { icon: 'Clock', label: 'Heures Machines', bgColor: 'bg-blue-50', color: 'text-blue-600', ...data.heuresMachines },
          { icon: 'Gauge', label: 'Kilométrage', bgColor: 'bg-green-50', color: 'text-green-600', ...data.kilometrage },
          { icon: 'Fuel', label: 'Carburant', bgColor: 'bg-orange-50', color: 'text-orange-600', ...data.carburant },
          { icon: 'RotateCw', label: 'Courses', bgColor: 'bg-indigo-50', color: 'text-indigo-600', ...data.courses },
          { icon: 'UserX', label: 'Absences', bgColor: 'bg-red-50', color: 'text-red-600', ...data.absences },
          { icon: 'Zap', label: 'Compactage', bgColor: 'bg-purple-50', color: 'text-purple-600', ...data.compactage },
        ];
        setStats(statsArray);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Bienvenue, Admin</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => {
          const Icon = iconMap[stat.icon as keyof typeof iconMap] || Clock;
          return (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`${stat.color}`} size={20} />
                </div>
                <div className={`flex items-center space-x-1 text-xs font-medium ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  <span>{stat.trend}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Activité de la semaine</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="heures" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
                <Line type="monotone" dataKey="km" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Performance Mensuelle</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 6 ? '#3b82f6' : '#bfdbfe'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">Activités Récentes</h3>
          <button className="text-blue-600 text-sm font-medium hover:underline">Voir tout</button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
              <div className="flex items-center space-x-4">
                <div className={`${activity.color.replace('text', 'bg').replace('600', '100')} p-2 rounded-full`}>
                  <activity.icon className={activity.color} size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {activity.type} - {activity.engine || activity.agent}
                  </p>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800">{activity.value}</p>
                <p className="text-xs text-green-600 font-medium">Validé</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
