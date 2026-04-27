export interface HeuresMachine {
  id?: number;
  date: string;
  matricule: string;
  type: string;
  debut: string;
  fin: string;
  totalHeures: string;
  remarque: string;
  statut: 'En attente' | 'Validé' | 'Rejeté';
}

export interface Kilometrage {
  id?: number;
  date: string;
  matricule: string;
  kmDepart: number;
  kmArrivee: number;
  totalKm: number;
  remarque: string;
  statut: 'En attente' | 'Validé' | 'Rejeté';
}

export interface Collecte {
  id?: number;
  date: string;
  matricule: string;
  typeDechet: string;
  poids: number;
  nombreCourses: number;
  compactage?: number;
  remarque: string;
  statut: 'En attente' | 'Validé' | 'Rejeté';
}

export interface Absence {
  id?: number;
  date: string;
  matricule: string;
  typeAbsence: string;
  motif: string;
  remarque: string;
  statut: 'En attente' | 'Validé' | 'Rejeté';
}

export interface Utilisateur {
  id?: number;
  nom: string;
  email: string;
  role: 'Admin' | 'Utilisateur' | 'Superviseur';
  statut: 'Actif' | 'Inactif';
  derniereConnexion: string;
}

export interface DashboardStats {
  heuresMachines: { value: string; trend: string; trendUp: boolean };
  kilometrage: { value: string; trend: string; trendUp: boolean };
  carburant: { value: string; trend: string; trendUp: boolean };
  courses: { value: string; trend: string; trendUp: boolean };
  absences: { value: string; trend: string; trendUp: boolean };
  compactage?: { value: string; trend: string; trendUp: boolean };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Fonction utilitaire pour les appels API
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const response = await fetch(`${API_URL}${endpoint}`, { 
      ...options, 
      headers,
      signal: controller.signal 
    });
    clearTimeout(id);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Une erreur est survenue');
    }
    return await response.json();
  } catch (error) {
    console.error(`Erreur API (${endpoint}):`, error);
    throw error;
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  // Pour le test, on garde une simulation si l'API n'est pas encore connectée
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          heuresMachines: { value: '128h', trend: '+15% vs hier', trendUp: true },
          kilometrage: { value: '2,850 km', trend: '+12% vs hier', trendUp: true },
          carburant: { value: '345 L', trend: '-2% vs hier', trendUp: false },
          courses: { value: '52', trend: '+15% vs hier', trendUp: true },
          absences: { value: '3', trend: '-10% vs hier', trendUp: false },
          compactage: { value: '60%', trend: '+5% vs hier', trendUp: true },
        });
      }, 800);
    });
  }
  return fetchAPI('/dashboard/stats');
}

export async function getHeuresHistory(): Promise<HeuresMachine[]> {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, date: '28/05/2024', matricule: 'ENG-001', type: 'Pelle Hydraulique', debut: '08:00', fin: '16:30', totalHeures: '8h 30m', remarque: 'Travail normal', statut: 'Validé' },
          { id: 2, date: '28/05/2024', matricule: 'ENG-002', type: 'Bulldozer', debut: '07:00', fin: '15:00', totalHeures: '8h 00m', remarque: '', statut: 'En attente' },
        ]);
      }, 600);
    });
  }
  return fetchAPI('/heures/history');
}

export async function submitHeures(data: HeuresMachine): Promise<{ success: boolean; message: string }> {
  return fetchAPI('/heures/submit', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function login(email: string, password: string): Promise<{ success: boolean; token?: string; user?: any; message?: string }> {
  // Mode démo pour développement
  if (email === 'admin@operations.com' && password === 'admin123') {
    return { 
      success: true, 
      token: 'demo-token-123',
      user: { nom: 'Jean Dupont', email, role: 'Admin' }
    };
  }
  
  return fetchAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// --- KILOMÉTRAGE ---
export async function getKmHistory(): Promise<Kilometrage[]> {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return [{ id: 1, date: '28/05/2024', matricule: 'VHC-012', kmDepart: 12450, kmArrivee: 12570, totalKm: 120, remarque: '', statut: 'Validé' }];
  }
  return fetchAPI('/km/history');
}

export async function submitKm(data: Kilometrage): Promise<{ success: boolean; message: string }> {
  return fetchAPI('/km/submit', { method: 'POST', body: JSON.stringify(data) });
}

// --- COLLECTE ---
export async function getCollecteHistory(): Promise<Collecte[]> {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return [{ id: 1, date: '28/05/2024', matricule: 'TRK-005', typeDechet: 'Métaux', poids: 2.5, nombreCourses: 5, remarque: '', statut: 'Validé' }];
  }
  return fetchAPI('/collecte/history');
}

export async function submitCollecte(data: Collecte): Promise<{ success: boolean; message: string }> {
  return fetchAPI('/collecte/submit', { method: 'POST', body: JSON.stringify(data) });
}

// --- ABSENCES ---
export async function getAbsencesHistory(): Promise<Absence[]> {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return [{ id: 1, date: '28/05/2024', matricule: 'AGT-015', typeAbsence: 'Maladie', motif: 'Grippe', remarque: '', statut: 'Validé' }];
  }
  return fetchAPI('/absences/history');
}

export async function submitAbsence(data: Absence): Promise<{ success: boolean; message: string }> {
  return fetchAPI('/absences/submit', { method: 'POST', body: JSON.stringify(data) });
}

// --- UTILISATEURS ---
export async function getUtilisateurs(): Promise<Utilisateur[]> {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
    return [{ id: 1, nom: 'Jean Dupont', email: 'admin@operations.com', role: 'Admin', statut: 'Actif', derniereConnexion: '29/05/2024 08:30' }];
  }
  return fetchAPI('/utilisateurs');
}


