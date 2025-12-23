import { useEffect, useState } from "react";
import { socket } from "./socket";

const Chat = ({ currentUserId, receiverId }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("addUser", currentUserId);

    socket.on("getMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("getMessage");
  }, [currentUserId]);

  const sendMessage = () => {
    socket.emit("sendMessage", {
      senderId: currentUserId,
      receiverId,
      text: message
    });

    setMessages((prev) => [
      ...prev,
      { senderId: currentUserId, text: message }
    ]);

    setMessage("");
  };

  return (
    <div>
      <div style={{ height: "300px", overflowY: "scroll" }}>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.senderId === currentUserId ? "Me" : "User"}:</b>{" "}
            {m.text}
          </p>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
