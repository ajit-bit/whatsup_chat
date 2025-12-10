import React, { useState } from 'react';
import axios from 'axios';

const ReplyBox = ({ customerId, onSend }) => {
  const [message, setMessage] = useState('');

  const handleSend = async () => {
    if (!message) return;
    try {
      await axios.post('http://localhost:5000/api/messages/send-message', {
        to: 'whatsapp:+1234567890', // Replace with actual from customer
        body: message,
        customerId,
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setMessage('');
      onSend();
    } catch (err) {
      console.error('Send message error:', err);
    }
  };

  return (
    <div className="p-4 bg-white border-t flex">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
        className="flex-1 p-2 border rounded-l"
      />
      <button onClick={handleSend} className="bg-blue-500 text-white p-2 rounded-r">Send</button>
    </div>
  );
};

export default ReplyBox;