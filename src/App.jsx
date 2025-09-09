import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
// import './components/ChatMessage.css'
import './App.css'


function App(){
    const [ chatMessages , setChatMessages ] = useState( []);
    const [loading, setLoading] = useState(false);
// #323232d9
    return(
        
    <div className="app-container">
        {chatMessages.length === 0 ? 
        <div className='chat-messages-container'>
            <div className='chat-message-text chat-message-center' >What's on your mind today?</div>
        </div>:
        <ChatMessages 
        chatMessages={chatMessages}
        />}
        <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}

        />
    </div>
    );
}

export default App
