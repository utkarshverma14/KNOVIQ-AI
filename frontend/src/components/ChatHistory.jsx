import {
  Plus,
  Clock3,
  MessageSquareText,
  Search,
  ChevronRight,
} from "lucide-react";

const chats = [
  {
    title: "What is Machine Learning?",
    time: "10:30 AM",
    active: true,
  },
  {
    title: "Explain Neural Networks",
    time: "Yesterday",
  },
  {
    title: "Advantages of AI",
    time: "May 24",
  },
  {
    title: "What is Deep Learning?",
    time: "May 22",
  },
  {
    title: "Types of Machine Learning",
    time: "May 20",
  },
];

export default function ChatHistory() {
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E8ECF3] bg-white shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="border-b border-[#EEF2F7] p-5">

        <div className="flex items-center justify-between">

          <h2 className="text-[18px] font-bold text-[#111827]">
            Chat History
          </h2>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF3045] text-white transition hover:bg-[#E6283B]">
            <Plus size={18} />
          </button>

        </div>

        {/* Search */}

        <div className="relative mt-4">

          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search chats..."
            className="h-11 w-full rounded-xl border border-[#E8ECF3] bg-[#FAFBFD] pl-10 pr-4 text-[13px] outline-none transition focus:border-red-300"
          />

        </div>

      </div>

      {/* History */}

      <div className="flex-1 space-y-2 overflow-y-auto p-3">

        {chats.map((chat) => (

          <button
            key={chat.title}
            className={`group w-full rounded-2xl border p-3 text-left transition-all duration-300 ${
              chat.active
                ? "border-red-200 bg-[#FFF5F6]"
                : "border-transparent hover:border-[#E8ECF3] hover:bg-[#FAFBFD]"
            }`}
          >

            <div className="flex items-start gap-3">

              <div
                className={`mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
                  chat.active
                    ? "bg-[#FF3045] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <MessageSquareText size={16} />
              </div>

              <div className="min-w-0 flex-1">

                <h3
                  className={`truncate text-[14px] font-semibold ${
                    chat.active
                      ? "text-[#FF3045]"
                      : "text-[#111827]"
                  }`}
                >
                  {chat.title}
                </h3>

                <div className="mt-2 flex items-center justify-between">

                  <div className="flex items-center gap-1 text-[11px] text-gray-500">

                    <Clock3 size={12} />

                    {chat.time}

                  </div>

                  <ChevronRight
                    size={14}
                    className="text-gray-400 opacity-0 transition group-hover:opacity-100"
                  />

                </div>

              </div>

            </div>

          </button>

        ))}

      </div>

      {/* Footer */}

      <div className="border-t border-[#EEF2F7] p-4">

        <button className="w-full rounded-xl border border-[#E8ECF3] bg-[#FAFBFD] py-3 text-[13px] font-semibold text-gray-600 transition hover:bg-gray-100">
          View All History
        </button>

      </div>

    </section>
  );
}