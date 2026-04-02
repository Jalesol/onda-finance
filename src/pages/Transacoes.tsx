import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

type Transacao = {
  id: number;
  descricao: string;
  tipo: "entrada" | "saida" | "investimento";
  valor: number;
  data: string;
};

const CHAVE_STORAGE = "onda_finance_transacoes";

function Transacoes() {
  const [transacoes, setTransacoes] = useState<Transacao[]>(() => {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState<"entrada" | "saida" | "investimento">(
    "entrada"
  );
  const [valor, setValor] = useState("");

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(transacoes));
  }, [transacoes]);

  function adicionarTransacao(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!descricao.trim() || !valor) return;

    const novaTransacao: Transacao = {
      id: Date.now(),
      descricao: descricao.trim(),
      tipo,
      valor: Number(valor),
      data: new Date().toLocaleDateString("pt-BR"),
    };

    setTransacoes((prev) => [novaTransacao, ...prev]);
    setDescricao("");
    setTipo("entrada");
    setValor("");
  }

  function deletarTransacao(id: number) {
    setTransacoes((prev) => prev.filter((t) => t.id !== id));
  }

  const entradas = transacoes
    .filter((t) => t.tipo === "entrada")
    .reduce((acc, t) => acc + t.valor, 0);

  const saidas = transacoes
    .filter((t) => t.tipo === "saida")
    .reduce((acc, t) => acc + t.valor, 0);

  const investimentos = transacoes
    .filter((t) => t.tipo === "investimento")
    .reduce((acc, t) => acc + t.valor, 0);

  const saldo = entradas - saidas - investimentos;

  function formatarMoeda(valor: number) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <DashboardLayout
      title="Transações"
      subtitle="Aqui você vai visualizar todas as entradas, saídas e investimentos."
    >
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Entradas</p>
          <h3 className="text-2xl font-bold text-green-400">
            {formatarMoeda(entradas)}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Saídas</p>
          <h3 className="text-2xl font-bold text-red-400">
            {formatarMoeda(saidas)}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Investimentos</p>
          <h3 className="text-2xl font-bold text-cyan-400">
            {formatarMoeda(investimentos)}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Saldo</p>
          <h3 className="text-2xl font-bold text-blue-400">
            {formatarMoeda(saldo)}
          </h3>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 xl:col-span-1">
          <h2 className="text-xl font-semibold">Nova transação</h2>
          <p className="mt-2 text-sm text-slate-400">
            Adicione uma entrada, saída ou investimento.
          </p>

          <form onSubmit={adicionarTransacao} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Descrição
              </label>
              <input
                type="text"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Ex: Salário, mercado, reserva, CDB"
                className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Tipo
              </label>
              <select
                value={tipo}
                onChange={(e) =>
                  setTipo(
                    e.target.value as "entrada" | "saida" | "investimento"
                  )
                }
                className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
              >
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
                <option value="investimento">Investimento</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Valor
              </label>
              <input
                type="number"
                step="0.01"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                placeholder="Ex: 250"
                className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-500"
            >
              Adicionar transação
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 xl:col-span-2">
          <h2 className="text-xl font-semibold">Histórico</h2>
          <p className="mt-2 text-sm text-slate-400">
            Acompanhe suas movimentações financeiras.
          </p>

          <div className="mt-6 space-y-4">
            {transacoes.length > 0 ? (
              transacoes.map((transacao) => (
                <div
                  key={transacao.id}
                  className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
                >
                  <div>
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
                  </div>

                  <div className="flex items-center gap-4">
                    <p
                      className={`text-lg font-bold ${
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

                    <button
                      onClick={() => deletarTransacao(transacao.id)}
                      className="text-red-500 transition hover:text-red-400"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">
                Nenhuma transação cadastrada ainda.
              </p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Transacoes;