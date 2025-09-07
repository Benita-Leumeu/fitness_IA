import axios from "axios";

const sendMessageToChatGPT = async (message, setChatMessages, retryCount = 0) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: message }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('Réponse de l\'API:', response); // Debugging
    const messageId = response.data.id;
    const botReply = response.data.choices[0].message.content;

    setChatMessages((prevMessages) => [
      ...prevMessages,
      { sender: 'user', content: message },
      { sender: 'bot', content: botReply }
    ]);
  } catch (error) {
    console.error('Erreur avec l\'API ChatGPT :', error.response ? error.response.data : error);
    if (error.response && error.response.status === 429 && retryCount < 5) {
      const retryDelay = Math.pow(2, retryCount) * 1000;
      console.log(`Trop de requêtes, essai dans ${retryDelay / 1000} secondes...`);
      setTimeout(() => sendMessageToChatGPT(message, setChatMessages, retryCount + 1), retryDelay);
    }
  }
};

export { sendMessageToChatGPT };
