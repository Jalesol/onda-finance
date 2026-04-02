import { useEffect, useState } from "react";
import Card from "../components/Card";
import FinanceChart from "../components/FinanceChart";
import DashboardLayout from "../layouts/DashboardLayout";

type Transacao = {
  id: number;
  descricao: string;
  tipo: "entrada" | "saida" | "investimento";
  valor: number;
  data: string;
};

const CHAVE_STORAGE = "onda_finance_transacoes";

function Home() {
  const [transacoes, setTransacoes] = useState<Transacao[]>(() => {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  useEffect(() => {
    const atualizarTransacoes = () => {
      const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
      setTransacoes(dadosSalvos ? JSON.parse(dadosSalvos) : []);
    };

    window.addEventListener("focus", atualizarTransacoes);

    return () => {
      window.removeEventListener("focus", atualizarTransacoes);
    };
  }, []);

  const receitas = transacoes
    .filter((t) => t.tipo === "entrada")
    .reduce((acc, t) => acc + t.valor, 0);

  const despesas = transacoes
    .filter((t) => t.tipo === "saida")
    .reduce((acc, t) => acc + t.valor, 0);

  const investimentos = transacoes
    .filter((t) => t.tipo === "investimento")
    .reduce((acc, t) => acc + t.valor, 0);

  const saldoTotal = receitas - despesas - investimentos;
  const ultimasTransacoes = transacoes.slice(0, 3);

  function formatarMoeda(valor: number) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <DashboardLayout
      title="Onda Finance 💰"
      subtitle="Seu controle financeiro começa aqui."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Saldo total" value={formatarMoeda(saldoTotal)} />
        <Card
          title="Receitas"
          value={formatarMoeda(receitas)}
          color="text-green-400"
        />
        <Card
          title="Despesas"
          value={formatarMoeda(despesas)}
          color="text-red-400"
        />
        <Card
          title="Investimentos"
          value={formatarMoeda(investimentos)}
          color="text-cyan-400"
        />
      </div>

      <section className="mt-8 grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 xl:col-span-2">
          <h3 className="text-xl font-semibold">Resumo financeiro</h3>
          <p className="mt-2 text-sm text-slate-400">
            Aqui está a evolução do seu saldo.
          </p>

          <FinanceChart />
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Últimas transações</h3>

          <div className="mt-6 space-y-4">
            {ultimasTransacoes.length > 0 ? (
              ultimasTransacoes.map((transacao) => (
                <div key={transacao.id} className="rounded-xl bg-slate-800 p-4">
                  <p className="font-medium text-white">
                    {transacao.descricao}
                  </p>
                  <p className="text-sm text-slate-400">
                    {transacao.tipo === "entrada"
                      ? "Entrada"
                      : transacao.tipo === "saida"
                      ? "Saída"
                      : "Investimento"}{" "}
                    • {transacao.data}
                  </p>
                  <p
                    className={`mt-2 ${
                      transacao.tipo === "entrada"
                        ? "text-green-400"
                        : transacao.tipo === "saida"
                        ? "text-red-400"
                        : "text-cyan-400"
                    }`}
                  >
                    {transacao.tipo === "entrada"
                      ? "+ "
                      : transacao.tipo === "saida"
                      ? "- "
                      : "• "}
                    {formatarMoeda(transacao.valor)}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">
                Nenhuma transação cadastrada ainda.
              </p>
            )}
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Home;