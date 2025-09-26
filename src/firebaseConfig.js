import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyARe02Bm7nFbJXplzqJ4aNEjmo0nCewvFE",
  authDomain: "pwa-misa.firebaseapp.com",
  projectId: "pwa-misa",
  storageBucket: "pwa-misa.firebasestorage.app",
  messagingSenderId: "240858184781",
  appId: "1:240858184781:web:8574229c2531b94ed7f004"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const messaging = getMessaging(app);

try {
  enableIndexedDbPersistence(db)
    .then(() => {
      console.log("Persistance hors ligne de Firestore activée avec succès !");
      // Les requêtes et les données seront mises en cache et disponibles hors ligne.
    })
    .catch((err) => {
      if (err.code === 'failed-precondition') {
        // Typiquement, un autre onglet est déjà ouvert et utilise la persistance.
        console.warn("La persistance hors ligne n'a pas pu être activée (déjà utilisée ou contexte non supporté).");
      } else if (err.code === 'unimplemented') {
        // Le navigateur ne prend pas en charge toutes les fonctionnalités nécessaires.
        console.error("Le navigateur ne prend pas en charge la persistance hors ligne.");
      } else {
        console.error("Erreur lors de l'activation de la persistance hors ligne:", err);
      }
    });
} catch (e) {
  console.warn("Impossible de tenter l'activation de la persistance locale.", e);
}
