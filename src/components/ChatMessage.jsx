import React from 'react'
import ChatbotIcon from './ChatbotIcon'

export default function ChatMessage({chat}) {
  return (
    <div className={`message ${chat.role === "model" ? "bot":"user"}-message`}>
            <p className="message-text">
            {chat.role ==="model" && <ChatbotIcon/> }
             {chat.text}
            </p>
          </div>

  )
}
