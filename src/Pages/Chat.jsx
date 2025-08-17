import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

const Chat = () => {
  const [messages, setMessages] = useState([
    { sender: "other", text: "Hi! Is the book still available?", time: "10:02 AM" },
    { sender: "me", text: "Yes, it is! 😊", time: "10:03 AM" },
    { sender: "other", text: "Great! Where can we meet?", time: "10:05 AM" },
    { sender: "me", text: "We can meet near the college library.", time: "10:06 AM" },
    { sender: "other", text: "Perfect! Thanks!", time: "10:07 AM" },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (newMessage.trim() === "") return;

    const newMsgObj = {
      sender: "me",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMsgObj]);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex flex-col items-center pt-6">
      {/* Chat Header */}
      <div className="bg-white shadow-md w-full max-w-3xl px-4 py-3 flex justify-between items-center rounded-t-lg">
        <div>
          <h2 className="font-bold text-lg">Chat with Riya Sharma</h2>
          <p className="text-sm text-gray-500">Discuss pickup & details</p>
        </div>
        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">Online</span>
      </div>

      {/* Chat Box */}
      <div className="flex-1 w-full max-w-3xl bg-white p-4 overflow-y-auto shadow-md" style={{ height: "500px" }}>
        {messages.map((msg, index) => (
          <div key={index} className={`mb-3 flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={`p-3 rounded-lg max-w-xs ${
                msg.sender === "me"
                  ? "bg-blue-500 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-900 rounded-bl-none"
              }`}
            >
              <p>{msg.text}</p>
              <span className="block text-xs mt-1 opacity-70">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Reply Templates */}
      <div className="w-full max-w-3xl flex flex-wrap gap-2 px-4 py-2 bg-gray-100 border-t">
        {["Where to pickup?", "Received, thank you!", "I’ll be there in 5 mins"].map((template, index) => (
          <button
            key={index}
            onClick={() => setNewMessage(template)}
            className="px-3 py-1 bg-gray-300 text-sm rounded-full hover:bg-gray-400 transition"
          >
            {template}
          </button>
        ))}
      </div>

      {/* Message Input */}
      <div className="w-full max-w-3xl flex items-center border-t bg-white px-4 py-3 rounded-b-lg">
        <input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleSend}
          className="ml-3 p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default Chat;
