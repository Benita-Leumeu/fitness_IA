import React, { useState } from 'react';
import { sendMessageToChatGPT } from '../dialogflowApi'; // ou l'import correct selon ton projet



const Chatbot = () => {
  const [chatMessages, setChatMessages] = useState([]);
  const [userMessage, setUserMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newMessage = { sender: 'user', content: userMessage };
    setChatMessages(prev => [...prev, newMessage]);

    const response = await sendMessageToChatGPT(userMessage);
    const botMessage = { sender: 'bot', content: response };
    setChatMessages(prev => [...prev, botMessage]);

    setUserMessage('');
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '300px',
      backgroundColor: '#1B263B',
      color: 'white',
      borderRadius: '10px',
      padding: '10px',
      zIndex: 999
    }}>
      <h4>💬FitBot</h4>
      <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
        {chatMessages.map((msg, idx) => (
          <p key={idx} style={{
            textAlign: msg.sender === 'user' ? 'right' : 'left',
            background: msg.sender === 'user' ? '#FF6B00' : '#324968',
            borderRadius: '9px',
            padding: '4px',
            margin: '3px 0'
          }}>
            {msg.content}
          </p>
        ))}
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', marginTop: '10px' }}>
        <input
          type="text"
          value={userMessage}
          onChange={e => setUserMessage(e.target.value)}
          placeholder="Posez une question..."
          style={{
            flex: 1,
            padding: '8px',
            borderRadius: '10px 0 0 10px',
            border: 'none'
          }}
        />
        <button type="submit" style={{
          backgroundColor: '#FF6B00',
          color: '#fff',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '0 10px 10px 0'
        }}>
          ⮞
        </button>
      </form>
    </div>
  );
};

export default Chatbot; // 👈 Ajoute cette ligne si elle manque
