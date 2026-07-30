import ChatSidebar from "../components/chat/ChatSidebar";
import JarvisOrb from "../components/jarvis/JarvisOrb";
import { useEffect, useState } from "react";
import Layout from "../components/layout/Layout";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";
import useSpeechSynthesis from "../hooks/useSpeechSynthesis";
import { api } from "../services/api";

const createDefaultMessages = () => [
  {
    id: Date.now(),
    sender: "jarvis",
    text: "Hello Raj 👋",
    createdAt: new Date().toISOString(),
  },
  {
    id: Date.now() + 1,
    sender: "jarvis",
    text: "I'm JARVIS, your personal AI assistant.",
    createdAt: new Date().toISOString(),
  },
  {
    id: Date.now() + 2,
    sender: "jarvis",
    text: "How can I help you today?",
    createdAt: new Date().toISOString(),
  },
];

const createNewChat = () => ({
  id: crypto.randomUUID(),
  title: "New Conversation",
  messages: createDefaultMessages(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export default function Home() {
  const [chats, setChats] = useState(() => {
    try {
      const savedChats = localStorage.getItem("jarvis_chats");

      if (savedChats) {
        const parsedChats = JSON.parse(savedChats);

        if (Array.isArray(parsedChats) && parsedChats.length > 0) {
          return parsedChats;
        }
      }

      // Purane single-chat data ko migrate karta hai
      const oldMessages = localStorage.getItem("jarvis_messages");

      if (oldMessages) {
        const parsedMessages = JSON.parse(oldMessages);

        return [
          {
            id: crypto.randomUUID(),
            title: "Previous Conversation",
            messages: parsedMessages,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ];
      }

      return [createNewChat()];
    } catch (error) {
      console.error("Could not load saved chats:", error);
      return [createNewChat()];
    }
  });

  const [activeChatId, setActiveChatId] = useState(
    () => chats[0]?.id ?? null
  );

  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const { speak, stopSpeaking, isSpeaking } =
    useSpeechSynthesis();

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) ??
    chats[0];

  const messages = activeChat?.messages ?? [];

  useEffect(() => {
    try {
      localStorage.setItem(
        "jarvis_chats",
        JSON.stringify(chats)
      );
    } catch (error) {
      console.error("Could not save chats:", error);
    }
  }, [chats]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const updateActiveChatMessages = (updater) => {
    setChats((previousChats) =>
      previousChats.map((chat) => {
        if (chat.id !== activeChatId) {
          return chat;
        }

        const nextMessages =
          typeof updater === "function"
            ? updater(chat.messages)
            : updater;

        let nextTitle = chat.title;

        const firstUserMessage = nextMessages.find(
          (message) => message.sender === "user"
        );

        if (
          chat.title === "New Conversation" &&
          firstUserMessage
        ) {
          nextTitle =
            firstUserMessage.text.length > 28
              ? `${firstUserMessage.text.slice(0, 28)}...`
              : firstUserMessage.text;
        }

        return {
          ...chat,
          title: nextTitle,
          messages: nextMessages,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const handleNewChat = () => {
    if (isTyping) {
      return;
    }

    if (isSpeaking) {
      stopSpeaking();
    }

    const newChat = createNewChat();

    setChats((previousChats) => [
      newChat,
      ...previousChats,
    ]);

    setActiveChatId(newChat.id);
  };

  const handleChatSelect = (chatId) => {
    if (isTyping) {
      return;
    }

    if (isSpeaking) {
      stopSpeaking();
    }

    setActiveChatId(chatId);
  };

  const handleDeleteChat = (chatId) => {
  if (isTyping || chats.length === 1) {
    return;
  }

  const remainingChats = chats.filter(
    (chat) => chat.id !== chatId
  );

  setChats(remainingChats);

  if (activeChatId === chatId) {
    setActiveChatId(remainingChats[0].id);
  }
};

const handleRenameChat = (chatId, newTitle) => {
  const title = newTitle.trim();

  if (!title) return;

  setChats((previousChats) =>
    previousChats.map((chat) =>
      chat.id === chatId
        ? {
            ...chat,
            title,
            updatedAt: new Date().toISOString(),
          }
        : chat
    )
  );
};

  const sendMessage = async (
    text,
    shouldSpeak = false
  ) => {
    const trimmedText = text.trim();

    if (!trimmedText || isTyping || !activeChatId) {
      return;
    }

    if (isSpeaking) {
      stopSpeaking();
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedText,
      createdAt: new Date().toISOString(),
    };

    updateActiveChatMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setIsTyping(true);

    try {
      const history = messages
        .slice(-6)
        .map((item) => ({
          role:
            item.sender === "user" ? "user" : "model",
          parts: [
            {
              text: item.text,
            },
          ],
        }));

      const { data } = await api.post("/chat", {
        message: trimmedText,
        history,
      });

      const reply =
        data?.reply?.trim() ||
        "Sorry Raj, I could not generate a response.";

      const jarvisMessage = {
        id: Date.now() + 1,
        sender: "jarvis",
        text: reply,
        createdAt: new Date().toISOString(),
      };

      updateActiveChatMessages((previousMessages) => [
        ...previousMessages,
        jarvisMessage,
      ]);

      if (shouldSpeak) {
        speak(reply);
      }
    } catch (error) {
      console.error("Chat error:", error);

      const fallbackReply =
        "Sorry Raj, I couldn't connect to my AI service. Please try again.";

      const errorMessage = {
        id: Date.now() + 1,
        sender: "jarvis",
        text: fallbackReply,
        createdAt: new Date().toISOString(),
      };

      updateActiveChatMessages((previousMessages) => [
        ...previousMessages,
        errorMessage,
      ]);

      if (shouldSpeak) {
        speak(fallbackReply);
      }
    } finally {
      setIsTyping(false);
    }
  };

  let orbStatus = "idle";

  if (isListening) {
    orbStatus = "listening";
  } else if (isTyping) {
    orbStatus = "thinking";
  } else if (isSpeaking) {
    orbStatus = "speaking";
  }

  return (
    <Layout>
      <div className="flex h-full min-h-0 flex-col gap-4 lg:flex-row">
        {/* Chat History Sidebar */}
    <ChatSidebar
  chats={chats}
  activeChatId={activeChatId}
  onSelect={handleChatSelect}
  onNewChat={handleNewChat}
  onDelete={handleDeleteChat}
  onRename={handleRenameChat}
  isTyping={isTyping}
/>

        {/* Main Chat Area */}
        <div className="flex min-h-0 flex-1 flex-col gap-4">
          <div className="flex items-center justify-between rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-cyan-400">
                JARVIS System
              </p>

              <p className="text-sm text-zinc-400">
                Online and ready
              </p>
            </div>

            <div className="text-right">
              <p className="font-mono text-lg text-cyan-300">
                {currentTime.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </p>

              <p className="text-xs text-zinc-500">
                {currentTime.toLocaleDateString("en-IN", {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-cyan-500/20 bg-zinc-950/40 p-4">
            <ChatWindow
              messages={messages}
              isTyping={isTyping}
              orb={
                <JarvisOrb status={orbStatus} />
              }
            />

            {isSpeaking && (
              <p className="mt-2 text-center text-sm text-cyan-400">
                JARVIS is speaking...
              </p>
            )}

            <div className="mt-4">
              <MessageInput
                onSend={sendMessage}
                onListeningChange={setIsListening}
                disabled={isTyping}
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}