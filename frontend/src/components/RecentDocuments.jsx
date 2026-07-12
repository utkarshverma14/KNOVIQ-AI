import {
  FileText,
  MoreHorizontal,
  Clock3,
  Eye,
  Download,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const docs = [
  {
    title: "Machine Learning Notes.pdf",
    category: "AI Research",
    size: "12.8 MB",
    time: "2 min ago",
    score: "98%",
    status: "Indexed",
    color: "bg-red-50 text-red-500",
  },
  {
    title: "Deep Learning Guide.pdf",
    category: "Neural Networks",
    size: "8.4 MB",
    time: "12 min ago",
    score: "96%",
    status: "Indexed",
    color: "bg-blue-50 text-blue-500",
  },
  {
    title: "NLP Handbook.pdf",
    category: "Language Model",
    size: "15.2 MB",
    time: "35 min ago",
    score: "91%",
    status: "Processing",
    color: "bg-green-50 text-green-500",
  },
  {
    title: "Computer Vision.pdf",
    category: "Object Detection",
    size: "18.1 MB",
    time: "1 hour ago",
    score: "99%",
    status: "Indexed",
    color: "bg-purple-50 text-purple-500",
  },
];

export default function RecentDocuments() {
  return (
    <section className="rounded-[26px] border border-[#E8EDF4] bg-white shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-[#EEF2F7] p-6">

        <div>

          <div className="flex items-center gap-2">

            <Sparkles
              size={18}
              className="text-red-500"
            />

            <h2 className="text-2xl font-bold text-[#111827]">

              Recent Documents

            </h2>

          </div>

          <p className="mt-2 text-sm text-gray-500">

            AI Indexed • 248 Files Available

          </p>

        </div>

        <button className="rounded-xl bg-gradient-to-r from-[#FF4B5C] to-[#FF2D55] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105">

          View All

        </button>

      </div>

      {/* List */}

      <div className="space-y-4 p-6">

        {docs.map((doc) => (

          <div
            key={doc.title}
            className="group rounded-2xl border border-[#EDF2F7] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
          >

            <div className="flex items-start justify-between">

              <div className="flex gap-4">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${doc.color}`}
                >

                  <FileText size={24} />

                </div>

                <div>

                  <div className="flex items-center gap-3">

                    <h3 className="font-bold text-gray-900">

                      {doc.title}

                    </h3>

                    <span className="rounded-full bg-green-50 px-2 py-1 text-[11px] font-semibold text-green-600">

                      {doc.status}

                    </span>

                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">

                    <span>

                      {doc.category}

                    </span>

                    <span>

                      {doc.size}

                    </span>

                    <span className="flex items-center gap-1">

                      <Clock3 size={14} />

                      {doc.time}

                    </span>

                  </div>

                </div>

              </div>

              <div className="flex items-center gap-2">

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">

                  {doc.score}

                </span>

                <button className="rounded-xl p-2 hover:bg-gray-100">

                  <Eye size={18} />

                </button>

                <button className="rounded-xl p-2 hover:bg-gray-100">

                  <Download size={18} />

                </button>

                <button className="rounded-xl p-2 hover:bg-gray-100">

                  <MoreHorizontal size={18} />

                </button>

              </div>

            </div>

            {/* Progress */}

            <div className="mt-5">

              <div className="mb-2 flex items-center justify-between text-xs">

                <span className="text-gray-500">

                  AI Processing

                </span>

                <span className="font-semibold text-green-600">

                  {doc.score}

                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF4B5C] to-[#FF2D55]"
                  style={{ width: doc.score }}
                />

              </div>

            </div>

          </div>

        ))}

      </div>
            {/* Bottom Analytics */}

      <div className="border-t border-[#EEF2F7] bg-[#FBFCFE] p-6">

        <div className="mb-5 flex items-center justify-between">

          <div>

            <h3 className="text-lg font-bold text-gray-900">

              Today's Activity

            </h3>

            <p className="mt-1 text-sm text-gray-500">

              Live document indexing & AI processing

            </p>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2">

            <CheckCircle2
              size={16}
              className="text-green-600"
            />

            <span className="text-sm font-semibold text-green-600">

              AI Running

            </span>

          </div>

        </div>

        <div className="grid grid-cols-4 gap-4">

          {/* Uploads */}

          <div className="rounded-2xl border border-[#E8EDF4] bg-white p-5">

            <p className="text-sm text-gray-500">

              Uploads Today

            </p>

            <h2 className="mt-3 text-3xl font-black text-[#111827]">

              18

            </h2>

            <p className="mt-2 text-sm font-medium text-green-600">

              +6 from yesterday

            </p>

          </div>

          {/* Indexed */}

          <div className="rounded-2xl border border-[#E8EDF4] bg-white p-5">

            <p className="text-sm text-gray-500">

              Indexed Files

            </p>

            <h2 className="mt-3 text-3xl font-black text-[#111827]">

              248

            </h2>

            <p className="mt-2 text-sm font-medium text-blue-600">

              100% Synced

            </p>

          </div>

          {/* Queries */}

          <div className="rounded-2xl border border-[#E8EDF4] bg-white p-5">

            <p className="text-sm text-gray-500">

              AI Queries

            </p>

            <h2 className="mt-3 text-3xl font-black text-[#111827]">

              1,284

            </h2>

            <p className="mt-2 text-sm font-medium text-violet-600">

              Today

            </p>

          </div>

          {/* Accuracy */}

          <div className="rounded-2xl border border-[#E8EDF4] bg-white p-5">

            <p className="text-sm text-gray-500">

              AI Accuracy

            </p>

            <h2 className="mt-3 text-3xl font-black text-[#111827]">

              99.9%

            </h2>

            <p className="mt-2 text-sm font-medium text-red-500">

              Excellent

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}