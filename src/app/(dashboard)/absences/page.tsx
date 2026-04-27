'use client';

import React, { useState } from 'react';
import { Calendar, User, Save } from 'lucide-react';

export default function AbsencesSaisiePage() {
  const [formData, setFormData] = useState({
    date: '2024-05-28',
    agent: 'Jean Dupont',
    type: 'Maladie',
    remarque: ''
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Nouvelle saisie - Absence</h1>
          <p className="text-gray-500">Enregistrez l'absence d'un agent</p>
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
                <User size={16} className="text-blue-600" />
                Agent
              </label>
              <select
                value={formData.agent}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="Jean Dupont">Jean Dupont</option>
                <option value="Marie Martin">Marie Martin</option>
                <option value="Paul Bernard">Paul Bernard</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Type d'absence</label>
              <select
                value={formData.type}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="Maladie">Maladie</option>
                <option value="Congé annuel">Congé annuel</option>
                <option value="Décès père">Décès père</option>
                <option value="Consultation">Consultation</option>
                <option value="Congé enfant">Congé enfant</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Remarque</label>
            <textarea
              placeholder="Entrez une remarque..."
              rows={4}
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
