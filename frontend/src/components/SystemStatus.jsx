import {
  Cpu,
  Database,
  BrainCircuit,
  Activity,
  CheckCircle2,
} from "lucide-react";

const status = [
  {
    icon: Cpu,
    title: "AI Engine",
    desc: "Running Normally",
    value: "Online",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Database,
    title: "Vector Database",
    desc: "Healthy",
    value: "99.9%",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: BrainCircuit,
    title: "Embedding Model",
    desc: "Ready",
    value: "Loaded",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: Activity,
    title: "RAG Pipeline",
    desc: "Operational",
    value: "Running",
    color: "bg-green-50 text-green-600",
  },
];

export default function SystemStatus() {
  return (
    <section className="rounded-[22px] border border-[#E8ECF3] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-[22px] font-bold text-[#111827]">
            System Status
          </h2>

          <p className="mt-1 text-[13px] text-gray-500">
            Live infrastructure monitoring
          </p>

        </div>

        <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-sm font-semibold text-green-600">

          <CheckCircle2 size={16} />

          Healthy

        </div>

      </div>

      {/* Performance Card */}

      <div className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D28D9] via-[#8B5CF6] to-[#A855F7] p-5 text-white shadow-[0_18px_40px_rgba(109,40,217,.25)]">

        <p className="text-sm text-violet-100">
          Overall Performance
        </p>

        <h1 className="mt-1 text-[54px] font-black leading-none">
          99.9%
        </h1>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">

          <div className="h-full w-[99%] rounded-full bg-white"></div>

        </div>

      </div>

      {/* Services */}

      <div className="mt-5 space-y-3">

        {status.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="flex items-center justify-between rounded-2xl border border-[#EDF1F5] p-3 transition-all duration-300 hover:border-violet-200 hover:bg-[#FBFBFE]"
            >

              <div className="flex items-center gap-3">

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                >

                  <Icon size={20} />

                </div>

                <div>

                  <h3 className="text-[14px] font-semibold text-[#111827]">
                    {item.title}
                  </h3>

                  <p className="text-[12px] text-gray-500">
                    {item.desc}
                  </p>

                </div>

              </div>

              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">

                {item.value}

              </span>

            </div>

          );

        })}

      </div>

    </section>
  );
}