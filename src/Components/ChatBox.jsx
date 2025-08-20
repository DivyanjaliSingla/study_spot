// src/components/ChatBox.jsx
import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

const socket = io("http://localhost:5001"); // Make sure this matches your backend port

const ChatBox = ({ currentUser, targetUser }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5001/messages/${currentUser._id}/${targetUser._id}`)
      .then(res => setMessages(res.data))
      .catch(err => console.error('Error fetching messages:', err));

    socket.on('receive_message', msg => {
      if (
        (msg.sender === currentUser._id && msg.receiver === targetUser._id) ||
        (msg.sender === targetUser._id && msg.receiver === currentUser._id)
      ) {
        setMessages(prev => [...prev, msg]);
      }
    });

    return () => socket.off('receive_message');
  }, [currentUser._id, targetUser._id]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const message = {
      sender: currentUser._id,
      receiver: targetUser._id,
      content: input
    };

    socket.emit('send_message', message);
    setMessages(prev => [...prev, message]); // Optimistic update
    setInput('');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Chat with {targetUser.name}</h2>
      <div style={{ maxHeight: 400, overflowY: 'auto', border: '1px solid #ccc', padding: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: '10px 0' }}>
            <b>{msg.sender === currentUser._id ? "You" : targetUser.name}:</b> {msg.content}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type message"
        style={{ width: '70%', padding: 5 }}
      />
      <button onClick={sendMessage} style={{ padding: 5, marginLeft: 10 }}>Send</button>
    </div>
  );
};

export default ChatBox;
