// src/services/notificationService.js

const sendNotification = (token, title, body) => {
  fetch('http://localhost:3001/send-notification', {
    method: 'POST',
    body: JSON.stringify({ token: token, title: title, body: body }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
  .then((response) => response.json())
  .then((data) => console.log('Notification envoyée:', data))
  .catch((error) => console.error('Erreur:', error));
};

export { sendNotification };
