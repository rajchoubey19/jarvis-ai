import { useState } from "react";
import Layout from "../components/layout/Layout";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";
import { api } from "../services/api";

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

  const sendMessage = async (text) => {
    const trimmedText = text.trim();

    if (!trimmedText || isTyping) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedText,
      createdAt: new Date(),
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setIsTyping(true);

    try {
      const { data } = await api.post("/chat", {
        message: trimmedText,
      });

      const jarvisMessage = {
        id: Date.now() + 1,
        sender: "jarvis",
        text: data.reply,
        createdAt: new Date(),
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        jarvisMessage,
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        sender: "jarvis",
        text: "Sorry Raj, I couldn't connect to my AI service. Please try again.",
        createdAt: new Date(),
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        errorMessage,
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <Layout>
      <div className="flex h-full flex-col gap-4">
        <ChatWindow
          messages={messages}
          isTyping={isTyping}
        />

        <MessageInput
          onSend={sendMessage}
          disabled={isTyping}
        />
      </div>
    </Layout>
  );
}