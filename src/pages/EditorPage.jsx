
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Client from './components/Clients';
import Editor from './components/editor';
import toast from 'react-hot-toast';

const EditorPage = () => {
  const [clients, setClients] = useState([
    { socketId: 1, userName: 'Krishna Garg' },
    { socketId: 2, userName: 'Harsh Vardhan' },
    { socketId: 3, userName: 'Aadi Jain' },
    {socketId:4, userName:'Ashish Gupta'},
    {socketId:5, userName:'Himanshu Jain'}
  ]);

  const { roomId } = useParams();
  const navigate = useNavigate();
  const [showAIChat, setShowAIChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleCopyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success('Room ID copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy Room ID:', err);
      toast.error('Failed to copy Room ID.');
    }
  };

  const handleLeave = () => {
    if (window.confirm("Are you sure you want to leave the room?")) {
      toast('👋 Leaving room...');
      setTimeout(() => navigate('/'), 800);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMsg = { user: "You", text: input };
    setMessages([...messages, newMsg]);
    setInput("");

    try {
      const res = await fetch("http://127.0.0.1:5000/ai21", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_input: input }),

      });
      const data = await res.json();
      setMessages((prev) => [...prev, { user: "AI", text: data.reply }]);
    } catch (err) {
      console.error(err);
      toast.error("AI Assistant not responding");
    }
  };

  return (
    <div className="mainWrap">
      <div className="aside">
        <div className="asideInner">
          <div className="logo">
            <img className="logoImage" src="/code-sync.png" alt="logo" />
          </div>
          <h3>Connected</h3>
          <div className="clientsList">
            {clients.map((client) => (
              <Client key={client.socketId} userName={client.userName} />
            ))}
          </div>
        </div>

        <button className="btn copy-btn" onClick={handleCopyRoomId}>Copy ROOM ID</button>
        <button className="btn leave-btn" onClick={handleLeave}>Leave</button>
      </div>

      <div className="editorWrap">
        <Editor />
      </div>

      {/* 💬 Floating AI Icon */}
      <button
        onClick={() => setShowAIChat(!showAIChat)}
        className="ai-toggle-btn"
        title="Ask AI"
      >
        🤖
      </button>

      {/* 🧠 AI Chat Popup */}
      {showAIChat && (
        <div className="ai-chat-popup">
          <div className="ai-chat-header">AI Assistant</div>
          <div className="ai-chat-body">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-msg ${msg.user === "AI" ? "ai" : "user"}`}>
                <strong>{msg.user}: </strong>{msg.text}
              </div>
            ))}
          </div>
          <div className="ai-chat-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorPage;
