import profile from "../assets/utkarsh.jpeg";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Shield,
  History,
  Bookmark,
  BarChart3,
  PlugZap,
  Settings,
  HelpCircle,
  MessageCircleMore,
  ChevronDown,
  Crown,
} from "lucide-react";

const menu = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    active: true,
  },
  {
    icon: FileText,
    title: "Documents",
  },
  {
    icon: MessageSquare,
    title: "Chat",
  },
  {
    icon: Shield,
    title: "Knowledge Base",
  },
  {
    icon: History,
    title: "History",
  },
  {
    icon: Bookmark,
    title: "Saved Answers",
  },
  {
    icon: BarChart3,
    title: "Analytics",
  },
  {
    icon: PlugZap,
    title: "Integrations",
  },
  {
    icon: Settings,
    title: "Settings",
  },
  {
    icon: HelpCircle,
    title: "Help & Support",
  },
  {
    icon: MessageCircleMore,
    title: "Feedback",
  },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-5 flex h-[calc(100vh-32px)] w-full flex-col overflow-hidden rounded-[24px] border border-[#ECECEC] bg-white shadow-[0_10px_30px_rgba(0,0,0,.05)]">

      {/* Logo */}

      <div className="border-b border-[#F3F4F6] px-5 py-4">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF5C5C] to-[#FF2E45] text-white shadow-lg">

            🤖

          </div>

          <div>

            <h1 className="text-[24px] font-extrabold tracking-tight">

              <span className="text-[#111827]">
                KNOVIQ
              </span>

              <span className="ml-1 text-[#FF3045]">
                AI
              </span>

            </h1>

            <p className="text-[11px] text-gray-500">
              Your AI Knowledge Assistant
            </p>

          </div>

        </div>

      </div>

      {/* Menu */}

      <div className="sidebar-scroll flex-1 overflow-y-auto px-4 py-5">

        <div className="space-y-2">

          {menu.map((item) => {

            const Icon = item.icon;

            return (

              <button
                key={item.title}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-300 ${
                  item.active
                    ? "bg-[#FFF2F3] text-[#FF3045]"
                    : "text-gray-600 hover:bg-[#FAFAFA]"
                }`}
              >

                {item.active && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#FF3045]" />
                )}

                <Icon
                  size={18}
                  strokeWidth={2}
                />

                <span className="text-[14px] font-medium">

                  {item.title}

                </span>

              </button>

            );

          })}
                  </div>
      </div>

      {/* Bottom Section */}

      <div className="border-t border-[#F3F4F6] p-5">

        {/* User Card */}

        <div className="flex items-center justify-between rounded-2xl border border-[#ECECEC] bg-[#FCFCFD] p-4">

          <div className="flex items-center gap-3">

            <img
  src={profile}
  alt="Utkarsh Verma"
  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-red-100"
  onError={(e) => {
    console.log("Image not found");
    e.currentTarget.src = "https://i.pravatar.cc/150?img=12";
  }}
/>

            <div>

              <h3 className="text-[15px] font-semibold text-gray-900">
                Utkarsh Verma
              </h3>

              <p className="text-xs text-red-500">
                Premium Plan
              </p>

            </div>

          </div>

          <ChevronDown
            size={18}
            className="text-gray-500"
          />

        </div>

        {/* Upgrade Card */}

        <div className="mt-5 overflow-hidden rounded-[26px] bg-gradient-to-br from-[#FF4D5E] via-[#FF2E45] to-[#D91C37] p-5 text-white shadow-[0_18px_40px_rgba(255,46,69,.35)]">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">

            <Crown size={26} />

          </div>

          <h2 className="mt-5 text-[18px] font-bold leading-tight">
            Upgrade to
            <br />
            KNOVIQ PRO
          </h2>

          <p className="mt-3 text-[13px] leading-6 text-red-100">
            Unlock unlimited uploads, GPT-4 level models,
            premium vector search, analytics and team
            collaboration.
          </p>

          <button className="mt-6 flex w-full items-center justify-center rounded-xl bg-white py-3.5 text-[15px] font-semibold text-[#FF3045] transition hover:scale-[1.02]">

            Upgrade Now

          </button>

        </div>

        {/* Storage */}

        <div className="mt-5 rounded-2xl border border-[#ECECEC] bg-[#FAFBFD] p-3">

          <div className="flex items-center justify-between">

            <span className="text-sm text-gray-500">
              Storage Used
            </span>

            <span className="font-semibold text-gray-900">
              7.2 GB
            </span>

          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200">

            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#FF4D5E] to-[#FF3045]"></div>

          </div>

          <p className="mt-2 text-xs text-gray-500">
            7.2 GB of 10 GB Used
          </p>

        </div>

      </div>

    </aside>
  );
}