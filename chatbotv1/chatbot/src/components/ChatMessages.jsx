import { useEffect, useRef } from 'react';


function ChatMessages({ chatMessages, isTyping }) {
  const chatmessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatmessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages, isTyping]); // Also scroll down when typing appears

  return (
    <div className="chat-messages" ref={chatmessagesRef}>
      {chatMessages.map((msg, index) => (
        <div key={index} className={`message ${msg.from}`}>
          <div className="text">{msg.text}</div>
          <div className="timestamp">{msg.timestamp}</div>
        </div>
      ))}

      {isTyping && (
        <div className="message bot typing">
          <div className="text">typing...</div>
        </div>
      )}
    </div>
  );
}

export default ChatMessages;
