import { Bell, Circle } from "lucide-react";

export default function Header() {

  const hour = new Date().getHours();

let greeting = "Good Evening";

if (hour >= 5 && hour < 12) {
  greeting = "Good Morning";
} else if (hour >= 12 && hour < 17) {
  greeting = "Good Afternoon";
} else if (hour >= 17 && hour < 21) {
  greeting = "Good Evening";
} else {
  greeting = "Good Night";
}

  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6">
      {/* Greeting */}
      <div>
        <h2 className="text-xl font-semibold text-white">
  {greeting}, Raj
</h2>

        <p className="mt-1 text-sm text-zinc-400">
          What would you like to work on today?
        </p>
      </div>

      {/* Status and information */}
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 md:flex">
          <Circle
            size={10}
            className="fill-green-500 text-green-500"
          />

          <span className="text-sm text-zinc-300">
            Jarvis Online
          </span>
        </div>

        <button
          type="button"
          aria-label="Open notifications"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
        >
          <Bell size={19} />
        </button>
      </div>
    </header>
  );
}