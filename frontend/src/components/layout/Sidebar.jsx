import {
  Bot,
  MessageSquare,
  Brain,
  FolderOpen,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    id: 1,
    title: "Chat",
    icon: <MessageSquare size={20} />,
  },
  {
    id: 2,
    title: "Memory",
    icon: <Brain size={20} />,
  },
  {
    id: 3,
    title: "Files",
    icon: <FolderOpen size={20} />,
  },
  {
    id: 4,
    title: "Settings",
    icon: <Settings size={20} />,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-72 flex-col border-r border-zinc-800 bg-zinc-900">
      <div className="flex items-center gap-3 border-b border-zinc-800 p-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
          <Bot size={24} />
        </div>

        <div>
          <h1 className="text-lg font-bold">JARVIS</h1>
          <p className="text-sm text-zinc-400">AI Assistant</p>
        </div>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
          >
            {item.icon}
            <span>{item.title}</span>
          </button>
        ))}
      </nav>

      <div className="border-t border-zinc-800 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold">
            R
          </div>

          <div>
            <p className="font-medium">Raj</p>
            <p className="text-sm text-zinc-400">Phase 1</p>
          </div>
        </div>
      </div>
    </aside>
  );
}