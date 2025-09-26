import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';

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
    <form onSubmit={handleSubmit}>
      <h2>Ajouter une nouvelle note</h2>
      <input
        type="text"
        placeholder="Titre de la note"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Contenu de la note"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default NoteForm;