importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyARe02Bm7nFbJXplzqJ4aNEjmo0nCewvFE",
  authDomain: "pwa-misa.firebaseapp.com",
  projectId: "pwa-misa",
  storageBucket: "pwa-misa.firebasestorage.app",
  messagingSenderId: "240858184781",
  appId: "1:240858184781:web:8574229c2531b94ed7f004"
};

const app = firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging(app);

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon-32x32.png'
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

