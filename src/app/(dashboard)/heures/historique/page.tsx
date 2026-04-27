'use client';

import React, { useEffect, useState } from 'react';
import { Search, Loader2, Edit, Trash2, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { getHeuresHistory, submitHeures, HeuresMachine } from '@/lib/api';
import Link from 'next/link';

export default function HeuresHistoriquePage() {
  const [data, setData] = useState<HeuresMachine[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [filters, setFilters] = useState({ dateDebut: '', dateFin: '', matricule: '' });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const result = await getHeuresHistory();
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
    const heuresDebut = formData.get('debut') as string;
    const heuresFin = formData.get('fin') as string;

    const debutDate = new Date(`2000-01-01T${heuresDebut}`);
    const finDate = new Date(`2000-01-01T${heuresFin}`);
    const diffMs = finDate.getTime() - debutDate.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    const record: HeuresMachine = {
      date: formData.get('date') as string,
      matricule: formData.get('matricule') as string,
      type: formData.get('type') as string,
      debut: heuresDebut,
      fin: heuresFin,
      totalHeures: `${hours}h ${minutes}m`,
      remarque: formData.get('remarque') as string,
      statut: 'En attente'
    };

    try {
      const result = await submitHeures(record);
      if (result.success) {
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
        (e.target as HTMLFormElement).reset();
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
          <h1 className="text-2xl font-bold text-gray-800">Historique - Heures Machines</h1>
          <p className="text-gray-500">Consultez et gérez les saisies précédentes</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Nouvelle saisie</h2>

        {submitSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700">
            <CheckCircle2 size={20} />
            <span>Heures enregistrées avec succès!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Date</label>
            <input type="date" name="date" required defaultValue="2024-05-28" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Matricule</label>
            <select name="matricule" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
              <option value="ENG-001">ENG-001</option>
              <option value="ENG-002">ENG-002</option>
              <option value="ENG-003">ENG-003</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Type d'engin</label>
            <select name="type" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
              <option value="Pelle Hydraulique">Pelle Hydraulique</option>
              <option value="Bulldozer">Bulldozer</option>
              <option value="Chargeuse">Chargeuse</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Heure début</label>
            <input type="time" name="debut" required defaultValue="08:00" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Heure fin</label>
            <input type="time" name="fin" required defaultValue="16:30" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Remarque</label>
            <input type="text" name="remarque" placeholder="Optionnel" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="md:col-span-3">
            <button type="submit" disabled={submitLoading} className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              {submitLoading ? <Loader2 className="animate-spin" size={18} /> : <Clock size={18} />}
              Enregistrer
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Date début</label>
            <input type="date" value={filters.dateDebut} onChange={(e) => setFilters({...filters, dateDebut: e.target.value})} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Date fin</label>
            <input type="date" value={filters.dateFin} onChange={(e) => setFilters({...filters, dateFin: e.target.value})} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Matricule</label>
            <select value={filters.matricule} onChange={(e) => setFilters({...filters, matricule: e.target.value})} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
              <option value="">Tous</option>
              <option>ENG-001</option>
              <option>ENG-002</option>
              <option>ENG-003</option>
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
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin text-blue-600" size={40} />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Matricule</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Engin</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Heures</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Total</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Statut</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-700 font-medium">{row.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold">{row.matricule}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{row.type}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{row.debut} - {row.fin}</td>
                      <td className="px-6 py-4 text-sm font-bold text-blue-600">{row.totalHeures}</td>
                      <td className="px-6 py-4">{getStatusBadge(row.statut)}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        <div className="flex items-center space-x-2">
                          <button className="p-1 hover:bg-blue-50 text-blue-600 rounded transition-colors"><Edit size={16} /></button>
                          <button className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-800">{data.length} enregistrements</span></p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
