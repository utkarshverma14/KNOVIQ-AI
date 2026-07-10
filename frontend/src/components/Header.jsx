import profile from "../assets/utkarsh.jpeg";
import {
  Search,
  Bell,
  Sun,
  Settings,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-[74px] items-center justify-between rounded-[22px] border border-[#E8ECF3] bg-white px-5 shadow-[0_8px_24px_rgba(15,23,42,.05)]">

      {/* Search */}

      <div className="relative w-[440px]">

        <Search
          size={18}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search documents or ask anything..."
          className="h-12 w-full rounded-2xl border border-[#ECECEC] bg-[#F9FAFC] pl-12 pr-14 text-[14px] text-gray-700 outline-none transition-all duration-300 focus:border-red-400 focus:bg-white"
        />

        <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg border border-[#ECECEC] bg-white px-2 py-1 text-[11px] font-medium text-gray-500">
          ⌘ K
        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-3">

        <button className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ECECEC] bg-white transition hover:bg-gray-50">
          <Bell size={19} />
          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ECECEC] bg-white transition hover:bg-gray-50">
          <Sun size={19} />
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ECECEC] bg-white transition hover:bg-gray-50">
          <Settings size={19} />
        </button>

        {/* Profile */}

        <div className="flex items-center gap-3 rounded-2xl border border-[#ECECEC] bg-white px-3 py-2">

          <img
  src={profile}
  alt="Utkarsh Verma"
  className="h-12 w-12 rounded-full object-cover ring-2 ring-red-100"
  onError={(e) => {
    console.log("Image not found");
    e.currentTarget.src = "https://i.pravatar.cc/150?img=12";
  }}
/>

          <div className="leading-tight">

            <h3 className="text-[14px] font-semibold text-[#111827]">
              Utkarsh
            </h3>

            <p className="text-[12px] text-gray-500">
              Admin
            </p>

          </div>

          <ChevronDown
            size={16}
            className="text-gray-500"
          />

        </div>

      </div>

    </header>
  );
}