import { FaChartPie, FaWallet, FaArrowRightArrowLeft, FaGear } from "react-icons/fa6";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-white/10 min-h-screen p-6ru">
      <h2 className="text-xl font-bold text-white mb-8">
        Onda Finance
      </h2>

      <nav className="space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-white"
        >
          <FaChartPie />
          Dashboard
        </Link>

        <Link
          to="/transacoes"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition"
        >
          <FaArrowRightArrowLeft />
          Transações
        </Link>

        <Link
          to="/investimentos"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition"
        >
          <FaWallet />
          Investimentos
        </Link>

        <Link
          to="/configuracoes"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition"
        >
          <FaGear />
          Configurações
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;