import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';

import { FaPlus as Plus } from "react-icons/fa";
import { LuFileText as FileText } from "react-icons/lu";
import { MdOutlineModeEdit as Edit3 } from "react-icons/md";

function NoteForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      await addDoc(collection(db, 'notes'), {
        title,
        content,
        createdAt: serverTimestamp(),
      });

      if (Notification.permission === 'granted') {
        new Notification('PWA Notes', {
          body: 'Note ajoutée !',
          icon: '/icons/pwa-192x192.png',
        });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification('PWA Notes', {
              body: 'Note ajoutée  !',
              icon: '/icons/pwa-192x192.png',
            });
          }
        });
      }

      setTitle('');
      setContent('');

    } catch (error) {
      console.error('Erreur lors de l\'ajout de la note:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-full p-2">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Nouvelle note</h2>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Titre */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FileText className="w-4 h-4" />
                Titre de la note
              </label>
              <input
                type="text"
                placeholder="Entrez le titre de votre note..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder:text-slate-400"
              />
            </div>

            {/* Contenu */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Edit3 className="w-4 h-4" />
                Contenu
              </label>
              <textarea
                placeholder="Rédigez le contenu de votre note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={8}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder:text-slate-400 resize-none"
              />
            </div>

            {/* Boutons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Ajouter la note
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle('');
                  setContent('');
                }}
                className="px-6 py-3 bg-slate-100 text-slate-600 font-semibold rounded-2xl hover:bg-slate-200 transition-all duration-200"
              >
                Effacer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NoteForm;