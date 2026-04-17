import { useState } from 'react'
import { ChatInput } from './components/ChatInput'

import ChatMessages from './components/ChatMessages';

import './components/ChatInput.css'
import './components/ChatMessage.css'
import './components/ChatMessages.css'

import './App.css'

function App() {

      const [chatMessages, setChatMessages] = useState([{
        message: 'Hello chatbot', 
        sender: 'User',
        id: 'id1'
      }, {
        message: 'Hi, How can i help you?',
        sender: 'Bot',
        id: 'id2'
      }, {
        message: 'Can you get me today\'s date?',
        sender: 'User',
        id: 'id3'
      }, {
        message: 'Today is DD/MM/YYYY',
        sender: 'Bot',
        id: 'id4'
      }]);
      
      //const [chatMessages, setChatMessages] = array //destructuring

      // const chatMessages = array[0];
      // const setChatMessages = array[1]; destructuring

  return (
    <div className="app-container">
      
      <ChatMessages 
        chatMessages = {chatMessages}
      />

      <ChatInput 
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
      </div>
  )
}

export default App
