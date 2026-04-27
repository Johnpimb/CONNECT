'use client';

import React, { useState } from 'react';
import { Calendar, Clock, Info, Save } from 'lucide-react';

export default function HeuresSaisiePage() {
  const [formData, setFormData] = useState({
    date: '2024-05-28',
    matricule: 'ENG-001',
    type: 'Pelle Hydraulique',
    debut: '08:00',
    fin: '16:30',
    remarque: ''
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Nouvelle saisie - Heures Machines</h1>
          <p className="text-gray-500">Enregistrez l'utilisation d'un engin</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Date */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar size={16} className="text-blue-600" />
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            {/* Matricule */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Info size={16} className="text-blue-600" />
                Matricule
              </label>
              <select
                value={formData.matricule}
                onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
              >
                <option value="ENG-001">ENG-001</option>
                <option value="ENG-002">ENG-002</option>
                <option value="ENG-003">ENG-003</option>
              </select>
            </div>

            {/* Type d'engin */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Type d'engin</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="Pelle Hydraulique">Pelle Hydraulique</option>
                <option value="Bulldozer">Bulldozer</option>
                <option value="Chargeuse">Chargeuse</option>
              </select>
            </div>

            {/* Empty for spacing */}
            <div className="hidden md:block"></div>

            {/* Heure Début */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Clock size={16} className="text-blue-600" />
                Heure début
              </label>
              <input
                type="time"
                value={formData.debut}
                onChange={(e) => setFormData({ ...formData, debut: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            {/* Heure Fin */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Clock size={16} className="text-blue-600" />
                Heure fin
              </label>
              <input
                type="time"
                value={formData.fin}
                onChange={(e) => setFormData({ ...formData, fin: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          {/* Total Heures Display */}
          <div className="bg-blue-50 rounded-2xl p-6 flex flex-col items-center justify-center border border-blue-100">
            <p className="text-sm font-medium text-blue-600 mb-1">Total Heures</p>
            <h3 className="text-3xl font-bold text-blue-900">8h 30m</h3>
          </div>

          {/* Remarque */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Remarque (optionnel)</label>
            <textarea
              placeholder="Entrez une remarque..."
              value={formData.remarque}
              onChange={(e) => setFormData({ ...formData, remarque: e.target.value })}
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
