'use client';

import React, { useState } from 'react';
import { Calendar, Gauge, Fuel, Save } from 'lucide-react';

export default function KmSaisiePage() {
  const [formData, setFormData] = useState({
    date: '2024-05-28',
    matricule: 'VHC-012',
    depart: 12450,
    arrivee: 12650,
    carburant: 35,
    remarque: ''
  });

  const totalKm = formData.arrivee - formData.depart;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Nouvelle saisie - Kilométrage</h1>
          <p className="text-gray-500">Enregistrez le parcours d'un véhicule</p>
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
                <Gauge size={16} className="text-blue-600" />
                Matricule
              </label>
              <select
                value={formData.matricule}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="VHC-012">VHC-012</option>
                <option value="VHC-015">VHC-015</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">KM Départ</label>
              <input
                type="number"
                value={formData.depart}
                onChange={(e) => setFormData({ ...formData, depart: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">KM Arrivée</label>
              <input
                type="number"
                value={formData.arrivee}
                onChange={(e) => setFormData({ ...formData, arrivee: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Fuel size={16} className="text-blue-600" />
                Carburant (L)
              </label>
              <input
                type="number"
                value={formData.carburant}
                onChange={(e) => setFormData({ ...formData, carburant: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-blue-100">
              <p className="text-xs font-medium text-blue-600 uppercase">Total KM</p>
              <h3 className="text-2xl font-bold text-blue-900">{totalKm} km</h3>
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
