import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const socket = useRef(null);

  useEffect(() => {
    if (joined) {
      socket.current = new WebSocket("ws://127.0.0.1:8000/ws");

      socket.current.onmessage = (event) => {
        setMessages((prev) => [...prev, event.data]);
      };

      return () => socket.current.close();
    }
  }, [joined]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const msg = `${username}: ${message}`;

    socket.current.send(msg);

    setMessage("");
  };

  if (!joined) {
    return (
      <div className="join-container">
        <h1>💬 SweetChat</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={() => {
            if (username.trim()) {
              setJoined(true);
            }
          }}
        >
          Join Chat
        </button>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <h1>💬 SweetChat</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            {msg}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type Message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;