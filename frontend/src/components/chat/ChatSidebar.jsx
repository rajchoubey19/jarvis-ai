import ChatItem from "./ChatItem";

export default function ChatSidebar({
  chats,
  activeChatId,
  onSelect,
  onNewChat,
  onDelete,
  onRename,
  isTyping,
}) {
  return (
    <aside className="flex w-full flex-col rounded-2xl border border-zinc-800 bg-zinc-950/60 p-3 lg:w-64">
      <button
        type="button"
        onClick={onNewChat}
        disabled={isTyping}
        className="w-full rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
      >
        + New Chat
      </button>

      <div className="mt-3 flex gap-2 overflow-x-auto lg:flex-1 lg:flex-col lg:overflow-y-auto">
        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            active={chat.id === activeChatId}
            onClick={() => onSelect(chat.id)}
            onDelete={() => onDelete(chat.id)}
            onRename={onRename}
            canDelete={chats.length > 1}
            isTyping={isTyping}
          />
        ))}
      </div>
    </aside>
  );
}