import { useState } from "react";
import Layout from "../components/layout/Layout";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "jarvis",
      text: "Hello Raj 👋",
      createdAt: new Date(),
    },
    {
      id: 2,
      sender: "jarvis",
      text: "I'm JARVIS, your personal AI assistant.",
      createdAt: new Date(),
    },
    {
      id: 3,
      sender: "jarvis",
      text: "How can I help you today?",
      createdAt: new Date(),
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (text) => {
    if (!text.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const jarvisMessage = {
        id: Date.now() + 1,
        sender: "jarvis",
        text: `You said: "${text}"`,
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, jarvisMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="flex h-full flex-col gap-4">
        <ChatWindow messages={messages} isTyping={isTyping} />

        <MessageInput
          onSend={sendMessage}
          disabled={isTyping}
        />
      </div>
    </Layout>
  );
}