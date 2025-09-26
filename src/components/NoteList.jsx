import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfig';

import { FaRegStickyNote as StickyNote } from "react-icons/fa";
import { LuFileText as FileText } from "react-icons/lu";
import { CiClock1 as Clock } from "react-icons/ci";

function NoteList() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'notes'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setNotes(notesData);
      setLoading(false);
    }, (error) => {
      console.error("Erreur de récupération des notes: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const formatDate = (date) => {
    if (!date) return 'En attente...';
    if (date.toDate) return date.toDate().toLocaleString('fr-FR');
    return date.toLocaleString('fr-FR');
  };

  if (loading) return <p>Chargement des notes...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 rounded-full p-2">
                  <StickyNote className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Mes Notes ({notes.length})
                </h2>
              </div>
              <div className="bg-white/20 rounded-full px-4 py-2">
                <span className="text-white font-semibold">{notes.length} note{notes.length > 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Liste des notes */}
        {notes.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-slate-100 rounded-full p-6">
                <FileText className="w-12 h-12 text-slate-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">
                  Aucune note enregistrée
                </h3>
                <p className="text-slate-500">
                  Commencez par créer votre première note !
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map(note => (
              <div
                key={note.id}
                className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Header de la note */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-100">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <h3 className="font-bold text-slate-800 truncate">
                        {note.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <p className="text-slate-600 leading-relaxed line-clamp-4 whitespace-pre-line">
                    {note.content}
                  </p>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    {formatDate(note.createdAt)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NoteList;