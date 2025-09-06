// src/services/tokenService.js

const registerToken = (token) => {
  fetch('http://localhost:3001/register-token', {
    method: 'POST',
    body: JSON.stringify({ token: token }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
  .then((response) => response.json())
  .then((data) => console.log('Token enregistré:', data))
  .catch((error) => console.error('Erreur:', error));
};

export { registerToken };
