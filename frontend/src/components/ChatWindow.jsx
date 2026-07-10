import {
  Bot,
  User,
  Send,
  Paperclip,
  Mic,
  Sparkles,
  Circle,
} from "lucide-react";

const messages = [
  {
    type: "bot",
    text: "Hello Utkarsh 👋 Welcome to KNOVIQ AI. Upload PDFs and ask anything from your knowledge base.",
    time: "10:21 AM",
  },
  {
    type: "user",
    text: "Explain Retrieval Augmented Generation in simple words.",
    time: "10:22 AM",
  },
  {
    type: "bot",
    text: "Retrieval-Augmented Generation (RAG) first retrieves the most relevant chunks from your uploaded documents using embeddings and a vector database. The LLM then answers only from that retrieved context, making responses far more accurate and reducing hallucinations.",
    time: "10:22 AM",
  },
];

const suggestions = [
  "Summarize PDF",
  "Generate Notes",
  "Explain Diagram",
];

export default function ChatWindow() {
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E8ECF3] bg-white shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-[#EEF2F7] px-6 py-5">

        <div>

          <div className="flex items-center gap-2">

            <Sparkles
              size={18}
              className="text-[#FF3045]"
            />

            <h2 className="text-[20px] font-bold text-[#111827]">
              AI Conversation
            </h2>

          </div>

          <p className="mt-1 text-[13px] text-gray-500">
            Powered by Llama + RAG Pipeline
          </p>

        </div>

        <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5">

          <Circle
            size={8}
            fill="#22C55E"
            className="text-green-500"
          />

          <span className="text-xs font-semibold text-green-600">
            Online
          </span>

        </div>

      </div>

      {/* Suggestions */}

      <div className="flex gap-2 border-b border-[#EEF2F7] px-6 py-3">

        {suggestions.map((item) => (

          <button
            key={item}
            className="rounded-full border border-[#E8ECF3] bg-[#FAFBFD] px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          >
            {item}
          </button>

        ))}

      </div>

      {/* Chat Body */}

      <div className="flex-1 space-y-6 overflow-y-auto bg-[#FCFCFD] px-6 py-6">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.type === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`flex max-w-[82%] gap-3 ${
                msg.type === "user"
                  ? "flex-row-reverse"
                  : ""
              }`}
            >

              {/* Avatar */}

              <div
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl ${
                  msg.type === "bot"
                    ? "bg-[#FF3045] text-white"
                    : "bg-[#111827] text-white"
                }`}
              >

                {msg.type === "bot"
                  ? <Bot size={20} />
                  : <User size={20} />}

              </div>

              {/* Message */}

              <div>

                <div
                  className={`rounded-[22px] px-5 py-4 ${
                    msg.type === "bot"
                      ? "border border-[#E8ECF3] bg-white"
                      : "bg-[#FF3045] text-white"
                  }`}
                >

                  <p className="text-[14px] leading-7">
                    {msg.text}
                  </p>

                </div>

                <p
                  className={`mt-2 text-xs ${
                    msg.type === "user"
                      ? "text-right"
                      : ""
                  } text-gray-400`}
                >
                  {msg.time}
                </p>

              </div>

            </div>

          </div>

        ))}

        {/* Typing */}

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF3045] text-white">

            <Bot size={20} />

          </div>

          <div className="rounded-2xl border border-[#E8ECF3] bg-white px-5 py-4">

            <div className="flex gap-2">

              <span className="h-2 w-2 animate-bounce rounded-full bg-red-400"></span>

              <span className="h-2 w-2 animate-bounce rounded-full bg-red-400 [animation-delay:.15s]"></span>

              <span className="h-2 w-2 animate-bounce rounded-full bg-red-400 [animation-delay:.3s]"></span>

            </div>

          </div>

        </div>

      </div>
            {/* Input */}

      <div className="border-t border-[#EEF2F7] bg-white p-5">

        <div className="flex items-center gap-3 rounded-2xl border border-[#E8ECF3] bg-[#FAFBFD] px-4 py-3 shadow-sm">

          {/* Attach */}

          <button className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100">
            <Paperclip size={18} />
          </button>

          {/* Input */}

          <input
            type="text"
            placeholder="Ask anything about your uploaded documents..."
            className="flex-1 bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 outline-none"
          />

          {/* Voice */}

          <button className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100">
            <Mic size={18} />
          </button>

          {/* Send */}

          <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF3045] text-white shadow-[0_10px_25px_rgba(255,48,69,.25)] transition-all duration-300 hover:scale-105 hover:bg-[#E6283B]">
            <Send size={18} />
          </button>

        </div>

        {/* Footer */}

        <div className="mt-3 flex items-center justify-between text-[12px] text-gray-400">

          <span>
            AI responses are generated using your uploaded documents.
          </span>

          <span className="font-medium">
            Llama 3.2 • ChromaDB • RAG
          </span>

        </div>

      </div>

    </section>
  );
}