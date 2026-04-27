import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Clock, 
  Gauge, 
  Truck, 
  UserX, 
  Users, 
  FileText, 
  Settings,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Clock, label: 'Heures Machines', href: '/heures' },
  { icon: Gauge, label: 'Kilométrage', href: '/km' },
  { icon: Truck, label: 'Collecte', href: '/collecte' },
  { icon: UserX, label: 'Absences', href: '/absences' },
  { icon: Users, label: 'Utilisateurs', href: '/utilisateurs' },
  { icon: FileText, label: 'Rapports', href: '/rapports' },
  { icon: Settings, label: 'Paramètres', href: '/parametres' },
];

export default function Sidebar({ onClose, isOpen }: { onClose?: () => void, isOpen?: boolean }) {
  const pathname = usePathname();

  return (
    <>
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">OP</span>
          </div>
          <div>
            <h1 className="text-blue-900 font-bold text-sm leading-tight">OPÉRATIONS</h1>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider">Système de Gestion</p>
          </div>
        </div>
        <button onClick={onClose} className="md:hidden text-gray-500 p-1 hover:bg-gray-100 rounded">
          <LogOut className="rotate-180" size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                isActive 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              )}
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center space-x-3 px-3 py-2 w-full text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-medium">Déconnexion</span>
        </button>
      </div>
    </div>
    </>
  );
}
