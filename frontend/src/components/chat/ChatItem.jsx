import { useEffect, useRef, useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";

export default function ChatItem({
  chat,
  active,
  onClick,
  onDelete,
  onRename,
  canDelete,
  isTyping,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(chat.title);
  const inputRef = useRef(null);

  useEffect(() => {
    setTitle(chat.title);
  }, [chat.title]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleDelete = (event) => {
    event.stopPropagation();

    if (!canDelete || isTyping) {
      return;
    }

    const confirmed = window.confirm(
      `Delete "${chat.title}"?`
    );

    if (confirmed) {
      onDelete();
    }
  };

  const startEditing = (event) => {
    event.stopPropagation();

    if (isTyping) {
      return;
    }

    setTitle(chat.title);
    setIsEditing(true);
  };

  const cancelEditing = (event) => {
    event?.stopPropagation();
    setTitle(chat.title);
    setIsEditing(false);
  };

  const saveTitle = (event) => {
    event?.stopPropagation();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setTitle(chat.title);
      setIsEditing(false);
      return;
    }

    onRename(chat.id, trimmedTitle);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveTitle(event);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      cancelEditing(event);
    }
  };

  return (
    <div
      className={`group relative min-w-52 rounded-xl border transition lg:min-w-0 ${
        active
          ? "border-cyan-500/40 bg-cyan-500/10"
          : "border-transparent bg-zinc-900/60 hover:border-zinc-700 hover:bg-zinc-900"
      }`}
    >
      {isEditing ? (
        <div
          className="flex items-center gap-1 px-2 py-2"
          onClick={(event) => event.stopPropagation()}
        >
          <input
            ref={inputRef}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
            maxLength={50}
            className="min-w-0 flex-1 rounded-lg border border-cyan-500/40 bg-zinc-950 px-2 py-2 text-sm text-white outline-none focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={saveTitle}
            disabled={isTyping}
            title="Save name"
            aria-label="Save chat name"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-green-500/10 hover:text-green-400 disabled:opacity-40"
          >
            <Check size={15} />
          </button>

          <button
            type="button"
            onClick={cancelEditing}
            title="Cancel rename"
            aria-label="Cancel chat rename"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={onClick}
            disabled={isTyping}
            className="w-full px-3 py-3 pr-20 text-left disabled:cursor-not-allowed disabled:opacity-50"
          >
            <p
              className={`truncate text-sm ${
                active ? "text-cyan-300" : "text-zinc-200"
              }`}
            >
              {chat.title}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {chat.messages.length} messages
            </p>
          </button>

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 opacity-0 transition group-hover:opacity-100">
            <button
              type="button"
              onClick={startEditing}
              disabled={isTyping}
              title="Rename chat"
              aria-label={`Rename ${chat.title}`}
              className="rounded-lg p-2 text-zinc-500 transition hover:bg-cyan-500/10 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Pencil size={15} />
            </button>

            {canDelete && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={isTyping}
                title="Delete chat"
                aria-label={`Delete ${chat.title}`}
                className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}