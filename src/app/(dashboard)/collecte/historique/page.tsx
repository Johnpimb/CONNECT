'use client';

import React, { useState, useEffect } from 'react';
import { Search, Edit, Trash2, Plus, CheckCircle2, Clock, AlertCircle, Zap } from 'lucide-react';
import { getCollecteHistory, submitCollecte, Collecte } from '@/lib/api';

export default function CollecteHistoriquePage() {
  const [data, setData] = useState<Collecte[]>([]);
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
      const result = await getCollecteHistory();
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
    const record: Collecte = {
      date: formData.get('date') as string,
      matricule: formData.get('matricule') as string,
      typeDechet: formData.get('typeDechet') as string,
      poids: parseFloat(formData.get('poids') as string),
      nombreCourses: parseInt(formData.get('nombreCourses') as string),
      compactage: parseInt(formData.get('compactage') as string),
      remarque: formData.get('remarque') as string,
      statut: 'En attente'
    };
    try {
      const result = await submitCollecte(record);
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
          <h1 className="text-2xl font-bold text-gray-800">Historique - Collecte</h1>
          <p className="text-gray-500">Consultez et gérez les saisies de collecte</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Nouvelle Collecte
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Nouvelle Saisie de Collecte</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Date</label>
              <input type="date" name="date" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Matricule Camion</label>
              <input type="text" name="matricule" required placeholder="TRK-005" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Type de Déchet</label>
              <select name="typeDechet" required className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
                <option value="">Sélectionner</option>
                <option value="Métaux">Métaux</option>
                <option value="Plâtre">Plâtre</option>
                <option value="Béton">Béton</option>
                <option value="Carton">Carton</option>
                <option value="Plastique">Plastique</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Poids (tonnes)</label>
              <input type="number" name="poids" required step="0.1" placeholder="2.5" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Nombre Courses</label>
              <input type="number" name="nombreCourses" required placeholder="5" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Compactage (%)</label>
              <input type="number" name="compactage" required placeholder="60" defaultValue="60" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase">Remarque</label>
              <input type="text" name="remarque" placeholder="Optionnel" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
            </div>
            <div className="md:col-span-3 flex items-center gap-4">
              <button type="submit" disabled={submitLoading} className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50">
                {submitLoading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                Annuler
              </button>
              {submitSuccess && <span className="text-green-600 font-medium flex items-center gap-1"><CheckCircle2 size={16} />Collecte enregistrée avec succès!</span>}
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
            <label className="text-xs font-semibold text-gray-500 uppercase">Matricule</label>
            <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
              <option>Tous</option>
              <option>TRK-005</option>
              <option>TRK-008</option>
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
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Matricule</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Type Déchet</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Poids</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Courses</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Compact.</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{row.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-bold">{row.matricule}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{row.typeDechet}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">{row.poids} T</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">{row.nombreCourses}</td>
                    <td className="px-6 py-4 text-sm font-bold text-purple-600">{row.compactage || 0}%</td>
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
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">Total: <span className="font-bold text-gray-800">{data.length} enregistrements</span></p>
              <div className="flex items-center space-x-1">
                <button className="px-2 py-1 border rounded text-xs bg-blue-600 text-white border-blue-600">1</button>
                <button className="px-2 py-1 border rounded text-xs">2</button>
                <button className="px-2 py-1 border rounded text-xs">3</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}