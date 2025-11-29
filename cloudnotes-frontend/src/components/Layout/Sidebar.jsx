import React from 'react';
import { FiHome, FiFolder, FiStar, FiArchive, FiTag } from 'react-icons/fi';

const Sidebar = ({ activeFilter, setActiveFilter, stats }) => {
  const menuItems = [
    { 
      id: 'all', 
      label: 'Toutes les notes', 
      icon: FiHome,
      count: stats?.total || 0,
      color: 'text-gray-700 dark:text-gray-300'
    },
    { 
      id: 'favorites', 
      label: 'Favoris', 
      icon: FiStar,
      count: stats?.favorites || 0,
      color: 'text-yellow-600 dark:text-yellow-500'
    },
    { 
      id: 'tags', 
      label: 'Étiquettes', 
      icon: FiTag,
      count: stats?.withTags || 0,
      color: 'text-indigo-600 dark:text-indigo-400'
    },
    { 
      id: 'folders', 
      label: 'Dossiers', 
      icon: FiFolder,
      count: 0,
      color: 'text-blue-600 dark:text-blue-400',
      disabled: true
    },
    { 
      id: 'archive', 
      label: 'Archive', 
      icon: FiArchive,
      count: stats?.archived || 0,
      color: 'text-purple-600 dark:text-purple-400'
    },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4 transition-colors">
      <div className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeFilter === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => !item.disabled && setActiveFilter(item.id)}
              disabled={item.disabled}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                item.disabled
                  ? 'opacity-50 cursor-not-allowed'
                  : isActive
                  ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-medium shadow-sm'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className={isActive ? '' : item.color} />
                <span>{item.label}</span>
              </div>
              
              {/* Badge de compteur */}
              {item.count > 0 && (
                <span className={`text-xs px-2 py-1 rounded-full ${
                  isActive 
                    ? 'bg-indigo-200 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Informations supplémentaires */}
      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div className="px-4 space-y-2">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-3">STATISTIQUES</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Total</span>
              <span className="font-medium">{stats?.total || 0}</span>
            </div>
            <div className="flex justify-between text-yellow-600 dark:text-yellow-500">
              <span>Favoris</span>
              <span className="font-medium">{stats?.favorites || 0}</span>
            </div>
            <div className="flex justify-between text-purple-600 dark:text-purple-400">
              <span>Archivées</span>
              <span className="font-medium">{stats?.archived || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Raccourcis clavier */}
      <div className="mt-6 px-4">
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">RACCOURCIS</p>
        <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex justify-between">
            <span>Nouvelle note</span>
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-400">Ctrl+N</kbd>
          </div>
          <div className="flex justify-between">
            <span>Recherche</span>
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-400">Ctrl+F</kbd>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
