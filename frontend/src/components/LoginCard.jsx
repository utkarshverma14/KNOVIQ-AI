import profile from "../assets/utkarsh.jpeg";
import {
  User,
  Crown,
  Bell,
  CheckCircle2,
} from "lucide-react";

export default function LoginCard() {
  return (
    <section className="rounded-[24px] border border-[#E8ECF3] bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <img
  src={profile}
  alt="Utkarsh Verma"
  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-red-100"
  onError={(e) => {
    console.log("Image not found");
    e.currentTarget.src = "https://i.pravatar.cc/150?img=12";
  }}
/>

          <div>

            <h2 className="text-[20px] font-bold text-[#111827]">
              Utkarsh Verma
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              AI & Data Science
            </p>

          </div>

        </div>

        <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAFBFD] text-gray-500 hover:bg-gray-100">

          <Bell size={20} />

        </button>

      </div>

      {/* Plan */}

      <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#FF5A5F] to-[#FF3045] p-5 text-white shadow-[0_15px_35px_rgba(255,48,69,.25)]">

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <Crown size={18} />

              <span className="text-sm font-semibold">
                Premium Plan
              </span>

            </div>

            <h3 className="mt-3 text-[28px] font-bold">
              KNOVIQ PRO
            </h3>

          </div>

          <CheckCircle2 size={34} />

        </div>

        <p className="mt-4 text-sm leading-6 text-red-100">

          Unlimited AI chats, document uploads,
          premium RAG search and analytics.

        </p>

      </div>

      {/* Stats */}

      <div className="mt-6 grid grid-cols-3 gap-3">

        <div className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4 text-center">

          <h3 className="text-[22px] font-bold text-[#111827]">
            248
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Documents
          </p>

        </div>

        <div className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4 text-center">

          <h3 className="text-[22px] font-bold text-[#111827]">
            54K
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Embeddings
          </p>

        </div>

        <div className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4 text-center">

          <h3 className="text-[22px] font-bold text-[#111827]">
            99%
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Accuracy
          </p>

        </div>

      </div>

      {/* Button */}

      <button className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl bg-[#FF3045] text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#E6283B] hover:shadow-[0_12px_30px_rgba(255,48,69,.25)]">

        <User size={18} className="mr-2" />

        Manage Account

      </button>

    </section>
  );
}