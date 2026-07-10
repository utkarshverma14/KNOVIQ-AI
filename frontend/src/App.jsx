import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StatsCards from "./components/StatsCards";
import RecentDocuments from "./components/RecentDocuments";
import SystemStatus from "./components/SystemStatus";
import ChatHistory from "./components/ChatHistory";
import ChatWindow from "./components/ChatWindow";
import SourcesPanel from "./components/SourcesPanel";
import LoginCard from "./components/LoginCard";
import UploadPanel from "./components/UploadPanel";
import MobilePreview from "./components/MobilePreview";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1700px] px-6 py-6">

        <div className="grid grid-cols-[290px_minmax(0,1fr)_360px] gap-6 items-start">

          {/* Sidebar */}
          <Sidebar />

          {/* Main */}
          <main className="flex min-w-0 flex-col gap-6">

            <Header />

            <Hero />

            <StatsCards />

            <div className="grid grid-cols-[1.75fr_1fr] gap-6">
              <RecentDocuments />
              <SystemStatus />
            </div>

            <div className="grid grid-cols-[260px_minmax(0,1fr)_310px] gap-6">
              <ChatHistory />
              <ChatWindow />
              <SourcesPanel />
            </div>

          </main>

          {/* Right Panel */}
          <aside className="sticky top-6 flex flex-col gap-6">

            <LoginCard />

            <UploadPanel />

            <MobilePreview />

          </aside>

        </div>

      </div>
    </div>
  );
}