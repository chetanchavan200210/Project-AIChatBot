import React, { useRef } from "react";

export default function ChatForm({
  setChatHistory,
  generateBotResponse,
  chatHistory,
}) {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;

    inputRef.current.value = "";

    // 1️⃣ Add user message
    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },  
      { role: "model", text: "Thinking..." }, // 2️⃣ Add thinking
    ]);

    // 3️⃣ Call API
    generateBotResponse([
      ...chatHistory,
      { role: "user", text: userMessage },
    ]);
  };

  return (
    <form className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Message..."
        className="message-input"
        required
      />
      <button className="material-symbols-rounded">
        arrow_upward
      </button>
    </form>
  );
}
