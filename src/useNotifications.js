// src/useNotifications.js
import { useEffect } from 'react';
import { messaging } from './firebase';

const useNotifications = () => {
  useEffect(() => {
    // Demander l'autorisation pour les notifications
    messaging.requestPermission()
      .then(() => messaging.getToken())
      .then(token => {
        console.log('FCM Token:', token);
        // Ici, tu peux envoyer ce token à ton backend pour l'utiliser lors de l'envoi de notifications
      })
      .catch(err => {
        console.error('Erreur lors de l\'obtention du token:', err);
      });

    // Écouter les notifications entrantes
    messaging.onMessage(payload => {
      console.log('Notification reçue:', payload);
      // Tu peux afficher la notification ici, ou l'utiliser dans ton app
    });
  }, []);

  return null; // Pas d'UI, juste l'effet secondaire
};

export default useNotifications;
