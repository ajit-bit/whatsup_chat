import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReplyBox from './ReplyBox';

const ChatWindow = ({ customerId }) => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/messages/${customerId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setMessages(res.data);
      } catch (err) {
        console.error('Fetch messages error:', err);
      }
    };
    fetchMessages();
  }, [customerId]);

  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 bg-white">
        {messages.map((msg) => (
          <div key={msg._id} className={`mb-2 ${msg.fromBot ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded ${msg.fromBot ? 'bg-blue-200' : 'bg-gray-200'}`}>
              {msg.content}
            </span>
          </div>
        ))}
      </div>
      <ReplyBox customerId={customerId} onSend={() => { /* Refresh messages */ }} />
    </>
  );
};

export default ChatWindow;