import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfig';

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

  if (loading) return <p>Chargement des notes...</p>;

  return (
    <div>
      <h2>Liste des Notes ({notes.length})</h2>
      {notes.length === 0 ? (
        <p>Aucune note enregistrée.</p>
      ) : (
        <ul>
          {notes.map(note => (
            <li key={note.id}>
              <strong>{note.title}</strong>
              <p>{note.content}</p>
              <small>
                {note.createdAt?.toDate ? note.createdAt.toDate().toLocaleString() : 'En attente...'}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NoteList;