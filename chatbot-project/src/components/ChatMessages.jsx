import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage'

function ChatMessages({ chatMessages }) {

  const chatMsgRef = useRef(null);

  useEffect(()=> {
    const containerElem = chatMsgRef.current
    if(containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight
    }
  }, [chatMessages]);

  return (
    <div className="chat-msg-container" ref={chatMsgRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message = {chatMessage.message}
            sender = {chatMessage.sender}
            key = {chatMessage.id}
        />
      );
    })}
  </div>
  )
}

export default ChatMessages;