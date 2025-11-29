import React from 'react';
import { FiTrash2, FiEdit, FiClock, FiStar, FiArchive } from 'react-icons/fi';

const NoteCard = ({ note, onEdit, onDelete, onToggleFavorite, onToggleArchive }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Date inconnue';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Date invalide';
      
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Date invalide';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow hover:shadow-lg transition-all duration-200 border border-gray-100 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-1 flex-1">
          {note.title || 'Sans titre'}
        </h3>
        <div className="flex gap-2 ml-2">
          {/* Bouton Favori */}
          <button
            onClick={() => onToggleFavorite(note.id)}
            className={`transition ${
              note.isFavorite 
                ? 'text-yellow-500 hover:text-yellow-600' 
                : 'text-gray-400 dark:text-gray-500 hover:text-yellow-500'
            }`}
            title={note.isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <FiStar size={18} fill={note.isFavorite ? 'currentColor' : 'none'} />
          </button>
          
          {/* Bouton Archive */}
          <button
            onClick={() => onToggleArchive(note.id)}
            className={`transition ${
              note.isArchived 
                ? 'text-purple-500 hover:text-purple-600' 
                : 'text-gray-400 dark:text-gray-500 hover:text-purple-500'
            }`}
            title={note.isArchived ? "Désarchiver" : "Archiver"}
          >
            <FiArchive size={18} />
          </button>
          
          {/* Bouton Modifier */}
          <button
            onClick={() => onEdit(note.id)}
            className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition"
            title="Modifier"
          >
            <FiEdit size={18} />
          </button>
          
          {/* Bouton Supprimer */}
          <button
            onClick={() => onDelete(note.id)}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition"
            title="Supprimer"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>
      
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
        {note.content || 'Pas de contenu'}
      </p>
      
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <FiClock size={14} />
          <span>{formatDate(note.updatedAt || note.createdAt)}</span>
        </div>
        
        {/* Badges d'état */}
        <div className="flex gap-2">
          {note.isFavorite && (
            <span className="text-yellow-600 dark:text-yellow-500 flex items-center gap-1">
              <FiStar size={12} fill="currentColor" />
            </span>
          )}
          {note.isArchived && (
            <span className="text-purple-600 dark:text-purple-500 flex items-center gap-1">
              <FiArchive size={12} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
