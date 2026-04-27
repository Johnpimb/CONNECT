'use client';

import React, { useState } from 'react';
import { Calendar, Truck, MapPin, Save, RotateCw, Weight, Zap } from 'lucide-react';

export default function CollecteSaisiePage() {
  const [formData, setFormData] = useState({
    date: '2024-05-28',
    vehicule: 'TRK-005',
    type: 'Skip Loader',
    zone: 'Zone A',
    courses: 5,
    tonnage: 12.5,
    compactage: 60,
    remarque: ''
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Nouvelle saisie - Collecte</h1>
          <p className="text-gray-500">Enregistrez les données de collecte de déchets</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar size={16} className="text-blue-600" />
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Truck size={16} className="text-blue-600" />
                Véhicule
              </label>
              <select
                value={formData.vehicule}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="TRK-005">TRK-005</option>
                <option value="TRK-002">TRK-002</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Type</label>
              <select
                value={formData.type}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="Skip Loader">Skip Loader</option>
                <option value="Refuse Truck">Refuse Truck</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <MapPin size={16} className="text-blue-600" />
                Zone
              </label>
              <select
                value={formData.zone}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="Zone A">Zone A</option>
                <option value="Zone B">Zone B</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <RotateCw size={16} className="text-blue-600" />
                Courses
              </label>
              <input
                type="number"
                value={formData.courses}
                onChange={(e) => setFormData({ ...formData, courses: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Weight size={16} className="text-blue-600" />
                Tonnage (Tonnes)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.tonnage}
                onChange={(e) => setFormData({ ...formData, tonnage: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Zap size={16} className="text-blue-600" />
                Taux de Compactage (%)
              </label>
              <input
                type="number"
                value={formData.compactage}
                onChange={(e) => setFormData({ ...formData, compactage: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Remarque (optionnel)</label>
            <textarea
              placeholder="Entrez une remarque..."
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2">
            <Save size={20} />
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
