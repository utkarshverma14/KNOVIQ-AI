import {
  FileText,
  ExternalLink,
  CheckCircle2,
  Star,
  Quote,
} from "lucide-react";

const sources = [
  {
    title: "Machine Learning Notes.pdf",
    page: "Page 12",
    score: "98%",
  },
  {
    title: "Deep Learning Guide.pdf",
    page: "Page 08",
    score: "94%",
  },
  {
    title: "Artificial Intelligence.pdf",
    page: "Page 25",
    score: "91%",
  },
];

export default function SourcesPanel() {
  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-[22px] border border-[#E8ECF3] bg-white shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="border-b border-[#EEF2F7] p-5">

        <div className="flex items-center justify-between">

          <h2 className="text-[18px] font-bold text-[#111827]">
            Sources
          </h2>

          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-500">
            3 Found
          </span>

        </div>

        <p className="mt-1 text-[13px] text-gray-500">
          Retrieved documents used by AI
        </p>

      </div>

      {/* Confidence */}

      <div className="p-4">

        <div className="rounded-3xl bg-gradient-to-br from-[#FF5A5F] to-[#FF3045] p-5 text-white shadow-[0_15px_35px_rgba(255,48,69,.25)]">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-red-100">
                Confidence
              </p>

              <h1 className="mt-1 text-[46px] font-black leading-none">
                98%
              </h1>

            </div>

            <CheckCircle2 size={38} />

          </div>

          <div className="mt-4 h-2 rounded-full bg-white/20">

            <div className="h-full w-[98%] rounded-full bg-white"></div>

          </div>

        </div>

      </div>

      {/* Source List */}

      <div className="flex-1 space-y-3 overflow-y-auto px-4">

        {sources.map((item) => (

          <div
            key={item.title}
            className="rounded-2xl border border-[#EDF1F5] p-3 transition-all duration-300 hover:border-red-200 hover:bg-[#FFF9FA]"
          >

            <div className="flex gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">

                <FileText size={18} />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="truncate text-[14px] font-semibold text-[#111827]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.page}
                </p>

              </div>

            </div>

            <div className="mt-3 flex items-center justify-between">

              <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-600">
                {item.score} Match
              </span>

              <button className="rounded-lg p-2 transition hover:bg-gray-100">

                <ExternalLink size={16} />

              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Footer */}

      <div className="border-t border-[#EEF2F7] p-4">

        <div className="rounded-2xl bg-[#FAFBFD] p-4">

          <div className="flex items-center gap-2">

            <Quote
              size={16}
              className="text-[#FF3045]"
            />

            <h3 className="text-[14px] font-semibold">
              AI Citation
            </h3>

          </div>

          <p className="mt-2 text-[12px] leading-6 text-gray-500">
            Responses are generated only from retrieved document chunks to improve accuracy.
          </p>

          <div className="mt-3 flex gap-1 text-yellow-400">

            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill="currentColor"
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}