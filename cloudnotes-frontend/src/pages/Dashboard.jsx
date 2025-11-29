import React, { useState, useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Sidebar from '../components/Layout/Sidebar';
import SearchBar from '../components/Common/SearchBar';
import NoteCard from '../components/Notes/NoteCard';
import NoteForm from '../components/Notes/NoteForm';
import { noteService } from '../services/noteService';
import { FiPlus, FiGrid, FiList, FiLoader, FiDownload } from 'react-icons/fi';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const userId = localStorage.getItem('userId') || '1';
      const data = await noteService.getAllNotes(userId);
      setNotes(data || []);
    } catch (error) {
      console.error('Erreur de chargement:', error);
      setError('Impossible de charger les notes.');
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (noteData) => {
    try {
      const userId = localStorage.getItem('userId') || '1';
      const newNote = await noteService.createNote(noteData, userId);
      setNotes(prevNotes => [newNote, ...prevNotes]);
      setShowNoteForm(false);
    } catch (error) {
      console.error('Erreur de création:', error);
      alert('Erreur lors de la création: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEditNote = async (noteData) => {
    try {
      const updatedNote = await noteService.updateNote(editingNote.id, noteData);
      setNotes(prevNotes => prevNotes.map(note =>
        note.id === editingNote.id ? updatedNote : note
      ));
      setEditingNote(null);
      setShowNoteForm(false);
    } catch (error) {
      console.error('Erreur de modification:', error);
      alert('Erreur lors de la modification');
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette note ?')) {
      try {
        await noteService.deleteNote(noteId);
        setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
      } catch (error) {
        console.error('Erreur de suppression:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleToggleFavorite = async (noteId) => {
    try {
      const updatedNote = await noteService.toggleFavorite(noteId);
      setNotes(prevNotes => prevNotes.map(note =>
        note.id === noteId ? updatedNote : note
      ));
    } catch (error) {
      console.error('Erreur favori:', error);
      alert('Erreur lors de la mise à jour du favori');
    }
  };

  const handleToggleArchive = async (noteId) => {
    try {
      const updatedNote = await noteService.toggleArchive(noteId);
      setNotes(prevNotes => prevNotes.map(note =>
        note.id === noteId ? updatedNote : note
      ));
    } catch (error) {
      console.error('Erreur archive:', error);
      alert('Erreur lors de l\'archivage');
    }
  };

  const openEditForm = (noteId) => {
    const note = notes.find(n => n.id === noteId);
    setEditingNote(note);
    setShowNoteForm(true);
  };

  const closeNoteForm = () => {
    setShowNoteForm(false);
    setEditingNote(null);
  };

  const filteredNotes = notes.filter(note => {
    let matchesSearch = true;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      matchesSearch = 
        (note.title?.toLowerCase().includes(query) || false) ||
        (note.content?.toLowerCase().includes(query) || false) ||
        (note.tags && Array.isArray(note.tags) && note.tags.some(tag => tag?.toLowerCase().includes(query)));
    }
    
    let matchesFilter = true;
    
    switch (activeFilter) {
      case 'all':
        matchesFilter = !note.isArchived;
        break;
      case 'tags':
        matchesFilter = note.tags && note.tags.length > 0 && !note.isArchived;
        break;
      case 'favorites':
        matchesFilter = note.isFavorite && !note.isArchived;
        break;
      case 'archive':
        matchesFilter = note.isArchived;
        break;
      case 'folders':
        matchesFilter = !note.isArchived;
        break;
      default:
        matchesFilter = !note.isArchived;
    }
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: notes.filter(n => !n.isArchived).length,
    favorites: notes.filter(n => n.isFavorite && !n.isArchived).length,
    archived: notes.filter(n => n.isArchived).length,
    withTags: notes.filter(n => n.tags && n.tags.length > 0 && !n.isArchived).length,
  };

  const handleExportNotes = () => {
    const dataStr = JSON.stringify(filteredNotes, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `cloudnotes_export_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />
      
      <div className="flex">
        <Sidebar 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter}
          stats={stats}
        />
        
        <main className="flex-1 p-6">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                {activeFilter === 'favorites' ? '⭐ Notes favorites' :
                 activeFilter === 'archive' ? '📦 Notes archivées' :
                 activeFilter === 'tags' ? '🏷️ Notes avec étiquettes' :
                 '📝 Mes Notes'}
              </h2>
              
              {!loading && filteredNotes.length > 0 && (
                <div className="flex items-center gap-3 text-sm bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">
                    {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
                  </span>
                  {activeFilter === 'all' && (
                    <>
                      <span className="text-gray-300 dark:text-gray-600">|</span>
                      <span className="text-yellow-600 dark:text-yellow-500 flex items-center gap-1">
                        ⭐ {stats.favorites}
                      </span>
                      <span className="text-gray-300 dark:text-gray-600">|</span>
                      <span className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                        🏷️ {stats.withTags}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex gap-4 mb-6">
              <div className="flex-1">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Rechercher par titre, contenu ou étiquette..."
                />
              </div>
              
              {filteredNotes.length > 0 && (
                <button
                  onClick={handleExportNotes}
                  className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                  title="Exporter les notes"
                >
                  <FiDownload size={20} />
                  <span className="hidden md:inline">Exporter</span>
                </button>
              )}
              
              <button
                onClick={() => setShowNoteForm(true)}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
              >
                <FiPlus size={20} />
                Nouvelle Note
              </button>
            </div>

            <div className="flex justify-end items-center">
              <div className="flex gap-2 bg-white dark:bg-gray-800 rounded-lg p-1 shadow-sm border border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition ${
                    viewMode === 'grid'
                      ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  title="Vue grille"
                >
                  <FiGrid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition ${
                    viewMode === 'list'
                      ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  title="Vue liste"
                >
                  <FiList size={20} />
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
              <p className="font-medium">⚠️ Erreur</p>
              <p className="text-sm">{error}</p>
              <button
                onClick={loadNotes}
                className="mt-2 px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
              >
                Réessayer
              </button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col justify-center items-center py-12">
              <FiLoader className="animate-spin text-indigo-600 dark:text-indigo-400 mb-4" size={48} />
              <p className="text-gray-600 dark:text-gray-400">Chargement des notes...</p>
            </div>
          )}

          {!loading && !error && (
            <>
              {filteredNotes.length > 0 ? (
                <div className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                    : 'space-y-4'
                }>
                  {filteredNotes.map(note => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={openEditForm}
                      onDelete={handleDeleteNote}
                      onToggleFavorite={handleToggleFavorite}
                      onToggleArchive={handleToggleArchive}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                  <div className="text-6xl mb-4">
                    {activeFilter === 'favorites' ? '⭐' :
                     activeFilter === 'archive' ? '📦' :
                     activeFilter === 'tags' ? '🏷️' : '📝'}
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                    {searchQuery || activeFilter !== 'all' 
                      ? 'Aucune note trouvée' 
                      : 'Aucune note pour le moment'}
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-2 max-w-md mx-auto">
                    {searchQuery
                      ? 'Essayez une autre recherche ou modifiez les filtres'
                      : activeFilter === 'favorites'
                      ? 'Marquez des notes comme favorites en cliquant sur l\'étoile ⭐'
                      : activeFilter === 'archive'
                      ? 'Archivez des notes pour les retrouver ici 📦'
                      : activeFilter === 'tags'
                      ? 'Ajoutez des étiquettes à vos notes pour les organiser 🏷️'
                      : 'Créez votre première note pour commencer !'}
                  </p>
                  {!searchQuery && activeFilter === 'all' && (
                    <button
                      onClick={() => setShowNoteForm(true)}
                      className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition inline-flex items-center gap-2 shadow-md"
                    >
                      <FiPlus size={20} />
                      Créer ma première note
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {showNoteForm && (
        <NoteForm
          onSubmit={editingNote ? handleEditNote : handleCreateNote}
          onClose={closeNoteForm}
          initialNote={editingNote}
        />
      )}
    </div>
  );
};

export default Dashboard;
