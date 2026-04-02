import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

type DashboardLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <main className="p-6 max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-400">{title}</h1>
          <p className="mt-2 text-slate-400">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;