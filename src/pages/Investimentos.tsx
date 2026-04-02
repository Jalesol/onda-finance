import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

type Transacao = {
  id: number;
  descricao: string;
  tipo: "entrada" | "saida" | "investimento";
  valor: number;
  data: string;
};

type InvestimentoCalculado = Transacao & {
  taxaMensal: number;
  meses: number;
  lucro: number;
  valorAtual: number;
};

const CHAVE_STORAGE = "onda_finance_transacoes";
const TAXA_MENSAL_PADRAO = 0.01; // 1% ao mês

function Investimentos() {
  const [investimentos, setInvestimentos] = useState<InvestimentoCalculado[]>([]);

  useEffect(() => {
    const carregarInvestimentos = () => {
      const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
      const todasTransacoes: Transacao[] = dadosSalvos ? JSON.parse(dadosSalvos) : [];

      const apenasInvestimentos = todasTransacoes
        .filter((t) => t.tipo === "investimento")
        .map((item) => {
          const meses = calcularMeses(item.data);
          const lucro = item.valor * TAXA_MENSAL_PADRAO * meses;
          const valorAtual = item.valor + lucro;

          return {
            ...item,
            taxaMensal: TAXA_MENSAL_PADRAO,
            meses,
            lucro,
            valorAtual,
          };
        });

      setInvestimentos(apenasInvestimentos);
    };

    carregarInvestimentos();

    window.addEventListener("focus", carregarInvestimentos);

    return () => {
      window.removeEventListener("focus", carregarInvestimentos);
    };
  }, []);

  function calcularMeses(dataBR: string) {
    const [dia, mes, ano] = dataBR.split("/").map(Number);
    const dataInvestimento = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    let meses =
      (hoje.getFullYear() - dataInvestimento.getFullYear()) * 12 +
      (hoje.getMonth() - dataInvestimento.getMonth());

    if (hoje.getDate() < dataInvestimento.getDate()) {
      meses -= 1;
    }

    return Math.max(0, meses);
  }

  function formatarMoeda(valor: number) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function formatarPercentual(valor: number) {
    return `${(valor * 100).toFixed(1)}% ao mês`;
  }

  const totalInvestido = investimentos.reduce((acc, item) => acc + item.valor, 0);
  const lucroTotal = investimentos.reduce((acc, item) => acc + item.lucro, 0);
  const patrimonioAtual = investimentos.reduce(
    (acc, item) => acc + item.valorAtual,
    0
  );

  return (
    <DashboardLayout
      title="Investimentos 📈"
      subtitle="Acompanhe seus investimentos e o rendimento estimado."
    >
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Total investido</p>
          <h2 className="mt-2 text-3xl font-bold text-cyan-400">
            {formatarMoeda(totalInvestido)}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Lucro estimado</p>
          <h2 className="mt-2 text-3xl font-bold text-green-400">
            {formatarMoeda(lucroTotal)}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Patrimônio atual</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-400">
            {formatarMoeda(patrimonioAtual)}
          </h2>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold">Histórico de investimentos</h3>
            <p className="mt-1 text-sm text-slate-400">
              Simulação com rendimento fixo de {formatarPercentual(TAXA_MENSAL_PADRAO)}.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {investimentos.length > 0 ? (
            investimentos.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-slate-800 p-4"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium text-white">{item.descricao}</p>
                    <p className="text-sm text-slate-400">
                      Aplicado em {item.data} • {item.meses} mês(es)
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <p className="text-sm text-slate-400">Valor aplicado</p>
                    <p className="font-bold text-cyan-400">
                      {formatarMoeda(item.valor)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-xl bg-slate-700/50 p-4">
                    <p className="text-sm text-slate-400">Taxa mensal</p>
                    <p className="mt-1 font-semibold text-white">
                      {formatarPercentual(item.taxaMensal)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-700/50 p-4">
                    <p className="text-sm text-slate-400">Lucro estimado</p>
                    <p className="mt-1 font-semibold text-green-400">
                      {formatarMoeda(item.lucro)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-700/50 p-4">
                    <p className="text-sm text-slate-400">Valor atual</p>
                    <p className="mt-1 font-semibold text-blue-400">
                      {formatarMoeda(item.valorAtual)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-400">
              Nenhum investimento registrado ainda.
            </p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Investimentos;