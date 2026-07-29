import Layout from "../components/layout/Layout";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";

export default function Home() {
  return (
    <Layout>
      <div className="flex h-full flex-col">
        <ChatWindow />
        <MessageInput />
      </div>
    </Layout>
  );
}