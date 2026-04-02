import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type Transacao = {
  id: number;
  descricao: string;
  tipo: "entrada" | "saida" | "investimento";
  valor: number;
  data: string;
};

type DadosGrafico = {
  data: string;
  entradas: number;
  saidas: number;
  investimentos: number;
  saldo: number;
};

const CHAVE_STORAGE = "onda_finance_transacoes";

function FinanceChart() {
  const [dados, setDados] = useState<DadosGrafico[]>([]);

  useEffect(() => {
    const carregarDados = () => {
      const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
      const transacoes: Transacao[] = dadosSalvos ? JSON.parse(dadosSalvos) : [];

      const agrupadas: Record<
        string,
        { entradas: number; saidas: number; investimentos: number }
      > = {};

      transacoes.forEach((transacao) => {
        const data = transacao.data;

        if (!agrupadas[data]) {
          agrupadas[data] = {
            entradas: 0,
            saidas: 0,
            investimentos: 0,
          };
        }

        if (transacao.tipo === "entrada") {
          agrupadas[data].entradas += transacao.valor;
        } else if (transacao.tipo === "saida") {
          agrupadas[data].saidas += transacao.valor;
        } else if (transacao.tipo === "investimento") {
          agrupadas[data].investimentos += transacao.valor;
        }
      });

      const dadosFormatados = Object.entries(agrupadas)
        .map(([data, valores]) => ({
          data,
          entradas: valores.entradas,
          saidas: valores.saidas,
          investimentos: valores.investimentos,
          saldo:
            valores.entradas - valores.saidas - valores.investimentos,
        }))
        .sort((a, b) => {
          const [diaA, mesA, anoA] = a.data.split("/").map(Number);
          const [diaB, mesB, anoB] = b.data.split("/").map(Number);

          const dataA = new Date(anoA, mesA - 1, diaA).getTime();
          const dataB = new Date(anoB, mesB - 1, diaB).getTime();

          return dataA - dataB;
        });

      setDados(dadosFormatados);
    };

    carregarDados();

    window.addEventListener("focus", carregarDados);

    return () => {
      window.removeEventListener("focus", carregarDados);
    };
  }, []);

  if (dados.length === 0) {
    return (
      <div className="mt-6 flex h-80 items-center justify-center rounded-2xl bg-slate-800 text-slate-400">
        Nenhum dado disponível para o gráfico ainda.
      </div>
    );
  }

  return (
    <div className="mt-6 h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dados}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="data" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "#fff",
            }}
          />
          <Area
            type="monotone"
            dataKey="saldo"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default FinanceChart;