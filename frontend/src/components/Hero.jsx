import {
  Upload,
  Sparkles,
  ArrowRight,
  FileText,
  Brain,
  Database,
  Activity,
  Zap,
  MessageSquare,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-[#E8EDF4] bg-white shadow-[0_18px_45px_rgba(15,23,42,.06)]">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7F8] via-white to-[#FFF2F4]" />

      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-red-200/20 blur-3xl" />

      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-pink-200/20 blur-3xl" />

      <div className="absolute bottom-0 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-red-100/20 blur-3xl" />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#111827 1px, transparent 1px),linear-gradient(90deg,#111827 1px,transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative grid grid-cols-[1.2fr_0.8fr] gap-10 p-10">

        {/* LEFT */}

        <div>

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 shadow-sm">

            <Sparkles
              size={17}
              className="text-red-500"
            />

            <span className="text-sm font-semibold text-red-500">

              AI Powered Knowledge Workspace

            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-7 text-[50px] font-black leading-[60px] text-[#111827]">

            Welcome Back,

            <br />

            <span className="bg-gradient-to-r from-[#FF4B5C] to-[#FF2D55] bg-clip-text text-transparent">

              Utkarsh 👋

            </span>

          </h1>

          {/* Description */}

          <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-gray-500">

            Ask intelligent questions, retrieve answers from your
            uploaded documents and explore knowledge instantly using
            Retrieval-Augmented Generation (RAG), Vector Search and
            Large Language Models.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex gap-5">

            <button className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#FF4B5C] to-[#FF2D55] px-8 py-4 text-white shadow-[0_18px_35px_rgba(255,48,69,.25)] transition-all duration-300 hover:-translate-y-1">

              <Upload size={20} />

              Upload Documents

            </button>

            <button className="flex items-center gap-3 rounded-2xl border border-[#E7EBF2] bg-white px-8 py-4 font-medium text-gray-700 transition-all duration-300 hover:border-red-200 hover:bg-red-50">

              Ask AI

              <ArrowRight size={18} />

            </button>

          </div>

          {/* Quick Stats */}

          <div className="mt-10 grid grid-cols-4 gap-4">

            <div className="rounded-2xl border border-[#EEF2F7] bg-white p-4">

              <FileText
                size={20}
                className="text-red-500"
              />

              <h3 className="mt-4 text-2xl font-bold">

                248

              </h3>

              <p className="mt-1 text-sm text-gray-500">

                Documents

              </p>

            </div>

            <div className="rounded-2xl border border-[#EEF2F7] bg-white p-4">

              <Database
                size={20}
                className="text-blue-500"
              />

              <h3 className="mt-4 text-2xl font-bold">

                54K

              </h3>

              <p className="mt-1 text-sm text-gray-500">

                Embeddings

              </p>

            </div>

            <div className="rounded-2xl border border-[#EEF2F7] bg-white p-4">

              <Brain
                size={20}
                className="text-violet-500"
              />

              <h3 className="mt-4 text-2xl font-bold">

                99.9%

              </h3>

              <p className="mt-1 text-sm text-gray-500">

                Accuracy

              </p>

            </div>

            <div className="rounded-2xl border border-[#EEF2F7] bg-white p-4">

              <Zap
                size={20}
                className="text-amber-500"
              />

              <h3 className="mt-4 text-2xl font-bold">

                0.8s

              </h3>

              <p className="mt-1 text-sm text-gray-500">

                Response

              </p>

            </div>

          </div>

        </div>
                {/* RIGHT */}

        <div className="relative flex items-center justify-center">

          {/* Glow */}

          <div className="absolute h-[360px] w-[360px] rounded-full bg-gradient-to-br from-red-300/30 to-pink-300/20 blur-[90px]" />

          {/* Main Circle */}

          <div className="relative flex h-[300px] w-[300px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF4B5C] via-[#FF3654] to-[#FF758C] shadow-[0_35px_80px_rgba(255,48,69,.30)]">

            <div className="flex h-[220px] w-[220px] items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">

              <Brain
                size={90}
                className="text-white"
              />

            </div>

          </div>

          {/* PDF CARD */}

          <div className="absolute left-0 top-6 w-[210px] rounded-3xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100">

                <FileText
                  size={24}
                  className="text-red-500"
                />

              </div>

              <div>

                <h4 className="font-bold">

                  ML Notes.pdf

                </h4>

                <p className="text-xs text-gray-500">

                  Indexed Successfully

                </p>

              </div>

            </div>

          </div>

          {/* CHAT CARD */}

          <div className="absolute bottom-6 left-4 w-[240px] rounded-3xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">

                <MessageSquare
                  size={18}
                  className="text-blue-600"
                />

              </div>

              <div>

                <h4 className="font-semibold">

                  AI Response Ready

                </h4>

                <p className="text-xs text-gray-500">

                  Response in 0.8 sec

                </p>

              </div>

            </div>

          </div>

          {/* VECTOR CARD */}

          <div className="absolute right-0 top-16 w-[190px] rounded-3xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">

            <Database
              className="text-green-500"
              size={26}
            />

            <h3 className="mt-3 text-3xl font-black">

              54K

            </h3>

            <p className="text-sm text-gray-500">

              Vector Embeddings

            </p>

          </div>

          {/* PERFORMANCE */}

          <div className="absolute bottom-0 right-4 w-[200px] rounded-3xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur">

            <div className="flex items-center justify-between">

              <Activity
                size={22}
                className="text-green-500"
              />

              <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-semibold text-green-600">

                LIVE

              </span>

            </div>

            <h3 className="mt-4 text-3xl font-black">

              99.9%

            </h3>

            <p className="mt-1 text-sm text-gray-500">

              System Performance

            </p>

            <div className="mt-4 h-2 rounded-full bg-gray-200">

              <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-green-400 to-green-600"></div>

            </div>

          </div>

        </div>

      </div>
            {/* Bottom Floating Strip */}

      <div className="relative border-t border-[#EEF2F7] bg-white/70 backdrop-blur">

        <div className="grid grid-cols-4">

          <div className="flex items-center gap-4 border-r border-[#EEF2F7] px-8 py-6">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">

              <Upload
                size={26}
                className="text-red-500"
              />

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Upload Today

              </p>

              <h3 className="mt-1 text-2xl font-bold">

                +18 Files

              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4 border-r border-[#EEF2F7] px-8 py-6">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">

              <Database
                size={26}
                className="text-blue-600"
              />

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Indexed Chunks

              </p>

              <h3 className="mt-1 text-2xl font-bold">

                12,842

              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4 border-r border-[#EEF2F7] px-8 py-6">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50">

              <Brain
                size={26}
                className="text-violet-600"
              />

            </div>

            <div>

              <p className="text-sm text-gray-500">

                AI Queries

              </p>

              <h3 className="mt-1 text-2xl font-bold">

                1,284

              </h3>

            </div>

          </div>

          <div className="flex items-center gap-4 px-8 py-6">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">

              <Activity
                size={26}
                className="text-green-600"
              />

            </div>

            <div>

              <p className="text-sm text-gray-500">

                System Health

              </p>

              <h3 className="mt-1 text-2xl font-bold">

                Excellent

              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}