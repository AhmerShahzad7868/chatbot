import { useState } from 'react';
import ChatBot from './components/ChatBot';
import './App.css';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="App">
      {isChatOpen && <ChatBot />}
      
      <div
        className="chat-toggle-btn"
        onClick={() => setIsChatOpen(!isChatOpen)}
      >
        {isChatOpen ? '✖' : '💬'}
        
      </div>
    </div>
  );
}

export default App;
