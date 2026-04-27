import React from 'react';
import { Bell, User, Menu, X } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-lg md:hidden text-gray-600"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-lg md:text-xl font-bold text-gray-800">Tableau de bord</h2>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative text-gray-500 hover:text-blue-600 transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center space-x-3 border-l pl-4 md:pl-6 border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">Admin</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Super Administrateur</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <User size={24} />
          </div>
        </div>
      </div>
    </header>
  );
}
