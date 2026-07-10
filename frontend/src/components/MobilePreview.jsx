import profile from "../assets/utkarsh.jpeg";
import {
  Smartphone,
  Bell,
  Upload,
  MessageSquare,
  Bot,
  Mic,
} from "lucide-react";

export default function MobilePreview() {
  return (
    <section className="rounded-[22px] border border-[#E8ECF3] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">

          <Smartphone
            size={22}
            className="text-[#FF3045]"
          />

        </div>

        <div>

          <h2 className="text-[20px] font-bold text-[#111827]">
            Mobile Preview
          </h2>

          <p className="text-[13px] text-gray-500">
            KNOVIQ Mobile App
          </p>

        </div>

      </div>

      {/* Phone */}

      <div className="mx-auto w-[235px] rounded-[42px] bg-[#111827] p-3 shadow-2xl">

        <div className="overflow-hidden rounded-[34px] bg-white">

          {/* Status */}

          <div className="flex items-center justify-between px-5 pt-3 text-xs font-semibold">

            <span>9:41</span>

            <Bell size={14} />

          </div>

          {/* Header */}

          <div className="px-5 pt-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">

                <Bot
                  size={20}
                  className="text-[#FF3045]"
                />

              </div>

              <div>

                <h3 className="font-bold">
                  KNOVIQ AI
                </h3>

                <p className="text-xs text-gray-500">
                  AI Assistant
                </p>

              </div>

            </div>

            <h2 className="mt-5 text-xl font-bold">

              Hello,
              <br />
              Utkarsh 👋

            </h2>

            <p className="mt-2 text-xs leading-5 text-gray-500">

              Ask anything from your uploaded
              documents.

            </p>

          </div>

          {/* Search */}

          <div className="px-5 pt-5">

            <div className="flex items-center justify-between rounded-2xl border border-[#E8ECF3] bg-[#FAFBFD] px-4 py-3">

              <span className="text-xs text-gray-400">
                Ask a question...
              </span>

              <Mic
                size={16}
                className="text-gray-400"
              />

            </div>

          </div>

          {/* Quick Actions */}

          <div className="px-5 pt-6">

            <h4 className="text-sm font-semibold">

              Quick Actions

            </h4>

            <div className="mt-4 grid grid-cols-2 gap-3">

              <button className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4 transition hover:border-red-200">

                <Upload
                  size={22}
                  className="mx-auto text-red-500"
                />

                <p className="mt-3 text-xs font-semibold">

                  Upload PDF

                </p>

              </button>

              <button className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4 transition hover:border-red-200">

                <MessageSquare
                  size={22}
                  className="mx-auto text-blue-500"
                />

                <p className="mt-3 text-xs font-semibold">

                  Start Chat

                </p>

              </button>

            </div>

          </div>

          <div className="h-6"></div>

        </div>

      </div>

    </section>
  );
}