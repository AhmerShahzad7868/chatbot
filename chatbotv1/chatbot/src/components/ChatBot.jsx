import { useState } from 'react';
import ChatMessages from './ChatMessages';
import { FiSend } from 'react-icons/fi';
import './ChatBot.css';

function ChatBot() {
  const [messages, setMessages] = useState([
    {
      from: 'bot', text: 'Hi! How can I help you?',
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      from: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      }),

    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate thinking
    setTimeout(async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/1');
        const data = await res.json();

        const botMessage = {
          from: 'bot',
          text: `Here’s something: ${data.title}`,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
          }),
        };

        setMessages(prev => [...prev, botMessage]);
      } catch {
        setMessages(prev => [...prev, {
          from: 'bot',
          text: 'Something went wrong.',
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
          }),
        }]);
      }
      setIsTyping(false);
    }, 1200); // Simulate delay
  };

  return (
    <div className="chatbot-container">
      <div className="chat-header">ChatBot</div>

      <ChatMessages chatMessages={messages} isTyping={isTyping} />

      <div className="chat-input">
  <input
    value={input}
    onChange={e => setInput(e.target.value)}
    placeholder="Type your message..."
    onKeyDown={(e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    }}
  />
  <button onClick={sendMessage}>
    <FiSend />
  </button>
</div>

    </div>
  );
}

export default ChatBot;
