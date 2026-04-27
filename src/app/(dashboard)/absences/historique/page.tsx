'use client';

import React, { useState, useEffect } from 'react';
import { Search, Edit, Trash2, Plus, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { getAbsencesHistory, submitAbsence, Absence } from '@/lib/api';

const typeColors: Record<string, string> = {
  'Maladie': 'bg-red-500',
  'Congé': 'bg-blue-500',
  'Accident': 'bg-orange-500',
  'Décès': 'bg-gray-800',
};

export default function AbsencesHistoriquePage() {
  const [data, setData] = useState<Absence[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const result = await getAbsencesHistory();
      setData(result);
    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitSuccess(false);
    const formData = new FormData(e.target as HTMLFormElement);
    const record: Absence = {
      date: formData.get('date') as string,
      matricule: formData.get('matricule') as string,
      typeAbsence: formData.get('typeAbsence') as string,
      motif: formData.get('motif') as string,
      remarque: formData.get('remarque') as string,
      statut: 'En attente'
    };
    try {
      const result = await submitAbsence(record);
      if (result.success) {
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
        (e.target as HTMLFormElement).reset();
        setShowForm(false);
        loadData();
      }
    } catch (error) {
      console.error('Erreur soumission:', error);
    } finally {
      setSubmitLoading(false);
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Validé':
        return <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><CheckCircle2 size={12} />Validé</span>;
      case 'En attente':
        return <span className="bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><Clock size={12} />En attente</span>;
      case 'Rejeté':
        return <span className="bg-red-50 text-red-700 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><AlertCircle size={12} />Rejeté</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Historique - Absences</h1>
          <p className="text-gray-500">Consultez et gérez les absences des agents</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Nouvelle Absence
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Nouvelle Saisie d&apos;Absence</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Date</label>
              <input type="date" name="date" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Matricule Agent</label>
              <input type="text" name="matricule" required placeholder="AGT-015" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Type d&apos;Absence</label>
              <select name="typeAbsence" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
                <option value="">Sélectionner</option>
                <option value="Maladie">Maladie</option>
                <option value="Congé">Congé</option>
                <option value="Accident">Accident</option>
                <option value="Décès">Décès</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Motif</label>
              <input type="text" name="motif" required placeholder="Grippe saisonnière" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Remarque</label>
              <input type="text" name="remarque" placeholder="Certificat médical" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="flex items-end">
              <div></div>
            </div>
            <div className="md:col-span-3 flex items-center gap-4">
              <button type="submit" disabled={submitLoading} className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50">
                {submitLoading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                Annuler
              </button>
              {submitSuccess && <span className="text-green-600 font-medium flex items-center gap-1"><CheckCircle2 size={16} />Absence enregistrée avec succès!</span>}
            </div>
          </form>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Date début</label>
            <input type="date" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" defaultValue="2024-05-01" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Date fin</label>
            <input type="date" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" defaultValue="2024-05-28" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Type</label>
            <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
              <option>Tous</option>
              <option>Maladie</option>
              <option>Congé</option>
              <option>Accident</option>
              <option>Décès</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <Search size={18} />
              Rechercher
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Chargement des données...</div>
        ) : (
          <>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Agent</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Motif</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{row.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-bold">{row.matricule}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`${typeColors[row.typeAbsence] || 'bg-gray-400'} text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase`}>
                        {row.typeAbsence}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 italic">{row.motif}</td>
                    <td className="px-6 py-4">{getStatusBadge(row.statut)}</td>
                    <td className="px-6 py-4 text-sm text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-1 hover:bg-blue-50 text-blue-600 rounded transition-colors"><Edit size={16} /></button>
                        <button className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-800">{data.length} enregistrements</span></p>
              <div className="flex items-center space-x-1">
                <button className="px-2 py-1 border rounded text-xs bg-blue-600 text-white border-blue-600">1</button>
                <button className="px-2 py-1 border rounded text-xs">2</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}