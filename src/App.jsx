import React, { useState, useEffect } from 'react';
import { Search, Plus, Trash2, Edit2, Save, X, StickyNote, Sparkles } from 'lucide-react';

const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [currentNote, setCurrentNote] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE_URL = 'http://localhost:8080/api/notes';

  const fetchNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch notes');
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err.message);
      setNotes([
        { id: 1, title: 'Welcome to Your Notes ✨', content: 'Experience the future of note-taking with this beautifully designed dark mode application. Every interaction is crafted for maximum delight.', createdAt: new Date().toISOString() },
        { id: 2, title: 'Seamless Integration', content: 'Connect your Spring Boot backend effortlessly. The app gracefully handles offline mode while you set up your server.', createdAt: new Date().toISOString() },
        { id: 3, title: 'Design Philosophy', content: 'Built with attention to detail - from smooth animations to elegant color schemes. Your eyes will thank you during those late-night note sessions.', createdAt: new Date().toISOString() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async () => {
    if (!currentNote.title.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentNote)
      });
      if (!response.ok) throw new Error('Failed to create note');
      const newNote = await response.json();
      setNotes([newNote, ...notes]);
      setCurrentNote({ title: '', content: '' });
      setIsCreating(false);
    } catch (err) {
      setError(err.message);
      const mockNote = { ...currentNote, id: Date.now(), createdAt: new Date().toISOString() };
      setNotes([mockNote, ...notes]);
      setCurrentNote({ title: '', content: '' });
      setIsCreating(false);
    } finally {
      setLoading(false);
    }
  };

  const updateNote = async (id) => {
    if (!currentNote.title.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentNote)
      });
      if (!response.ok) throw new Error('Failed to update note');
      const updated = await response.json();
      setNotes(notes.map(n => n.id === id ? updated : n));
      setEditingId(null);
      setCurrentNote({ title: '', content: '' });
    } catch (err) {
      setError(err.message);
      setNotes(notes.map(n => n.id === id ? { ...n, ...currentNote } : n));
      setEditingId(null);
      setCurrentNote({ title: '', content: '' });
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    if (!confirm('Are you sure you want to delete this note?')) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete note');
      setNotes(notes.filter(n => n.id !== id));
    } catch (err) {
      setError(err.message);
      setNotes(notes.filter(n => n.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setCurrentNote({ title: note.title, content: note.content });
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setCurrentNote({ title: '', content: '' });
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchNotes();
  }, []);

  const gradients = [
    'from-violet-500 via-purple-500 to-fuchsia-500',
    'from-cyan-500 via-blue-500 to-indigo-500',
    'from-amber-500 via-orange-500 to-red-500',
    'from-emerald-500 via-green-500 to-teal-500',
    'from-pink-500 via-rose-500 to-red-500',
    'from-blue-500 via-indigo-500 to-purple-500'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <header className="relative bg-slate-900/40 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-violet-600 to-fuchsia-600 p-3 rounded-2xl shadow-2xl transform group-hover:scale-110 transition-transform">
                  <StickyNote className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent tracking-tight">
                  Notes
                </h1>
                <p className="text-sm text-slate-400 font-medium">Your digital sanctuary</p>
              </div>
            </div>
            <button
              onClick={() => { setIsCreating(true); setEditingId(null); }}
              className="group relative flex items-center space-x-2 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white px-6 py-3 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 font-semibold overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Plus className="w-5 h-5 relative z-10 group-hover:rotate-90 transition-transform duration-300" />
              <span className="relative z-10">New Note</span>
              <Sparkles className="w-4 h-4 relative z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-violet-400 transition-colors" />
              <input
                type="text"
                placeholder="Search your notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-slate-900/60 backdrop-blur-xl border border-white/10 text-white placeholder-slate-500 rounded-2xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all duration-300 outline-none shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 bg-gradient-to-r from-amber-900/20 to-orange-900/20 backdrop-blur-xl border border-amber-500/30 text-amber-200 px-6 py-4 rounded-2xl shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <p className="text-sm font-medium">Demo Mode Active - Backend not connected</p>
            </div>
          </div>
        )}

        {/* Create/Edit Form */}
        {(isCreating || editingId) && (
          <div className="mb-10 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-slate-900/60 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-full"></div>
                <h2 className="text-2xl font-bold text-white">
                  {isCreating ? 'Create New Note' : 'Edit Note'}
                </h2>
              </div>
              <div className="space-y-5">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Give your note a title..."
                    value={currentNote.title}
                    onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-950/50 backdrop-blur-xl border border-white/10 text-white placeholder-slate-500 rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all outline-none font-semibold text-lg"
                  />
                </div>
                <div className="relative">
                  <textarea
                    placeholder="Start writing your thoughts..."
                    value={currentNote.content}
                    onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                    rows="8"
                    className="w-full px-5 py-4 bg-slate-950/50 backdrop-blur-xl border border-white/10 text-white placeholder-slate-500 rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 resize-none transition-all outline-none leading-relaxed"
                  />
                </div>
                <div className="flex space-x-4 pt-2">
                  <button
                    onClick={() => isCreating ? createNote() : updateNote(editingId)}
                    disabled={loading || !currentNote.title.trim()}
                    className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-3.5 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 disabled:from-slate-800 disabled:to-slate-800 disabled:cursor-not-allowed transition-all duration-300 font-semibold"
                  >
                    <Save className="w-5 h-5" />
                    <span>{loading ? 'Saving...' : 'Save Note'}</span>
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="flex items-center justify-center space-x-2 bg-slate-800/80 backdrop-blur-xl text-slate-200 px-6 py-3.5 rounded-xl hover:bg-slate-700/80 transition-all duration-300 font-semibold border border-white/5"
                  >
                    <X className="w-5 h-5" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notes Grid */}
        {loading && notes.length === 0 ? (
          <div className="text-center py-24">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative inline-block animate-spin rounded-full h-16 w-16 border-4 border-slate-800 border-t-violet-500"></div>
            </div>
            <p className="mt-6 text-slate-400 font-medium text-lg">Loading your notes...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-24">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-2xl opacity-20"></div>
              <div className="relative bg-slate-900/60 backdrop-blur-xl rounded-full w-28 h-28 flex items-center justify-center border border-white/10">
                <StickyNote className="w-14 h-14 text-slate-600" />
              </div>
            </div>
            <p className="text-slate-400 text-xl font-medium mb-2">
              {searchTerm ? 'No notes found' : 'Your canvas awaits'}
            </p>
            <p className="text-slate-500">
              {searchTerm ? 'Try a different search term' : 'Create your first note to get started'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note, index) => (
              <div
                key={note.id}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                <div className="relative bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-6 border border-white/10 group-hover:border-white/20 transform group-hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white flex-1 mr-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-300 group-hover:to-fuchsia-300 group-hover:bg-clip-text transition-all">
                      {note.title}
                    </h3>
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={() => startEdit(note)}
                        className="text-blue-400 hover:text-blue-300 transition-colors p-2 hover:bg-slate-800/80 rounded-lg backdrop-blur-xl"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-slate-800/80 rounded-lg backdrop-blur-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm mb-5 line-clamp-4 leading-relaxed">
                    {note.content}
                  </p>
                  {note.createdAt && (
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <p className="text-xs text-slate-500 font-medium">
                        {new Date(note.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradients[index % gradients.length]} opacity-0 group-hover:opacity-100 transition-opacity shadow-lg`}></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default NotesApp;