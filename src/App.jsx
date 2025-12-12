import React, { useState } from "react";
import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";

const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
  import.meta.env.VITE_GEMINI_API_KEY;

export default function App() {
  const [chatHistory, setChatHistory] = useState([]);

  const generateBotResponse = async (history) => {
    const formattedHistory = history.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Something went wrong!");
      }

      const botReply =
        data.candidates[0].content.parts[0].text;

      // 🔥 Replace "Thinking..." with real response
      setChatHistory((history) => {
        const updated = [...history];
        updated[updated.length - 1] = {
          role: "model",
          text: botReply,
        };
        return updated;
      });

    } catch (error) {
      setChatHistory((history) => {
        const updated = [...history];
        updated[updated.length - 1] = {
          role: "model",
          text: "❌ Error: " + error.message,
        };
        return updated;
      });
    }
  };

  return (
    <div className="container">
      <div className="chatbot-popup">

        {/* Header */}
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
        </div>

        {/* Body */}
        <div className="chat-body">
          <div className="message bot-message">
            <ChatbotIcon />
            <p className="message-text">
              Hey there 👋 <br />
              How can I help you today?
            </p>
          </div>

          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}
        </div>

        {/* Footer */}
        <div className="chat-footer">
          <ChatForm
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse}
          />
        </div>

      </div>
    </div>
  );
}
