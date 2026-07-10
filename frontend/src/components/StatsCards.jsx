import {
  FileText,
  MessageCircle,
  Database,
  Brain,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Documents",
    value: "248",
    change: "+18%",
    progress: 82,
    icon: FileText,
    color: {
      bg: "bg-red-50",
      text: "text-red-500",
    },
  },
  {
    title: "Questions",
    value: "1,284",
    change: "+24%",
    progress: 72,
    icon: MessageCircle,
    color: {
      bg: "bg-blue-50",
      text: "text-blue-500",
    },
  },
  {
    title: "Embeddings",
    value: "54K",
    change: "+12%",
    progress: 90,
    icon: Database,
    color: {
      bg: "bg-green-50",
      text: "text-green-500",
    },
  },
  {
    title: "AI Responses",
    value: "99.2%",
    change: "+3%",
    progress: 96,
    icon: Brain,
    color: {
      bg: "bg-purple-50",
      text: "text-purple-500",
    },
  },
];

export default function StatsCards() {
  return (
    <section className="grid grid-cols-4 gap-5">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-[22px] border border-[#E8EDF5] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,.08)]"
          >
            {/* Icon */}

            <div
              className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl ${item.color.bg}`}
            >
              <Icon
                size={18}
                className={item.color.text}
                strokeWidth={2.2}
              />
            </div>

            {/* Title */}

            <p className="text-[13px] font-medium text-[#6B7280]">
              {item.title}
            </p>

            {/* Value */}

            <h2 className="mt-2 text-[34px] font-extrabold leading-none tracking-tight text-[#111827]">
              {item.value}
            </h2>

            {/* Growth */}

            <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
              <TrendingUp size={12} />
              {item.change}
            </div>

            {/* Progress */}

            <div className="mt-5 h-[5px] overflow-hidden rounded-full bg-[#EEF2F7]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF5C5C] to-[#FF3045]"
                style={{
                  width: `${item.progress}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}