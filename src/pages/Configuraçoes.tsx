import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

type ConfiguracoesUsuario = {
  nome: string;
  email: string;
  moeda: string;
  tema: "escuro" | "claro";
  notificacoesEmail: boolean;
  notificacoesSistema: boolean;
};

const CHAVE_CONFIG = "onda_finance_configuracoes";

function Configuracoes() {
  const [configuracoes, setConfiguracoes] = useState<ConfiguracoesUsuario>(() => {
    const dadosSalvos = localStorage.getItem(CHAVE_CONFIG);

    return dadosSalvos
      ? JSON.parse(dadosSalvos)
      : {
          nome: "Lucas Jales",
          email: "lucas@email.com",
          moeda: "BRL",
          tema: "escuro",
          notificacoesEmail: true,
          notificacoesSistema: true,
        };
  });

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(configuracoes));
  }, [configuracoes]);

  function atualizarCampo(
    campo: keyof ConfiguracoesUsuario,
    valor: string | boolean
  ) {
    setConfiguracoes((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  }

  function salvarConfiguracoes(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(configuracoes));
    setMensagem("Configurações salvas com sucesso!");

    setTimeout(() => {
      setMensagem("");
    }, 2500);
  }

  function resetarConfiguracoes() {
    const configuracoesPadrao: ConfiguracoesUsuario = {
      nome: "Lucas Jales",
      email: "lucas@email.com",
      moeda: "BRL",
      tema: "escuro",
      notificacoesEmail: true,
      notificacoesSistema: true,
    };

    setConfiguracoes(configuracoesPadrao);
    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(configuracoesPadrao));
    setMensagem("Configurações redefinidas!");

    setTimeout(() => {
      setMensagem("");
    }, 2500);
  }

  return (
    <DashboardLayout
      title="Configurações ⚙️"
      subtitle="Gerencie suas preferências do sistema."
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 xl:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">
              Preferências da conta
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Atualize seus dados e personalize a experiência do sistema.
            </p>
          </div>

          <form onSubmit={salvarConfiguracoes} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Nome
                </label>
                <input
                  type="text"
                  value={configuracoes.nome}
                  onChange={(e) => atualizarCampo("nome", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  E-mail
                </label>
                <input
                  type="email"
                  value={configuracoes.email}
                  onChange={(e) => atualizarCampo("email", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500"
                  placeholder="seuemail@email.com"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Moeda padrão
                </label>
                <select
                  value={configuracoes.moeda}
                  onChange={(e) => atualizarCampo("moeda", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
                >
                  <option value="BRL">Real brasileiro (BRL)</option>
                  <option value="USD">Dólar americano (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Tema
                </label>
                <select
                  value={configuracoes.tema}
                  onChange={(e) =>
                    atualizarCampo("tema", e.target.value as "escuro" | "claro")
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
                >
                  <option value="escuro">Escuro</option>
                  <option value="claro">Claro</option>
                </select>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-800/50 p-4">
              <h3 className="text-lg font-medium text-white">Notificações</h3>

              <div className="mt-4 space-y-4">
                <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-800 px-4 py-3">
                  <div>
                    <p className="font-medium text-white">Notificações por e-mail</p>
                    <p className="text-sm text-slate-400">
                      Receba atualizações importantes por e-mail.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={configuracoes.notificacoesEmail}
                    onChange={(e) =>
                      atualizarCampo("notificacoesEmail", e.target.checked)
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>

                <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-800 px-4 py-3">
                  <div>
                    <p className="font-medium text-white">Notificações no sistema</p>
                    <p className="text-sm text-slate-400">
                      Mostrar alertas e lembretes dentro da plataforma.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={configuracoes.notificacoesSistema}
                    onChange={(e) =>
                      atualizarCampo("notificacoesSistema", e.target.checked)
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:flex-row">
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500"
              >
                Salvar configurações
              </button>

              <button
                type="button"
                onClick={resetarConfiguracoes}
                className="rounded-xl bg-slate-700 px-6 py-3 font-medium text-white transition hover:bg-slate-600"
              >
                Restaurar padrão
              </button>
            </div>

            {mensagem && (
              <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                {mensagem}
              </div>
            )}
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold text-white">Resumo atual</h3>
          <p className="mt-2 text-sm text-slate-400">
            Veja como suas preferências estão definidas no momento.
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Usuário</p>
              <p className="mt-1 font-medium text-white">{configuracoes.nome}</p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">E-mail</p>
              <p className="mt-1 font-medium text-white">{configuracoes.email}</p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Moeda</p>
              <p className="mt-1 font-medium text-white">{configuracoes.moeda}</p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Tema</p>
              <p className="mt-1 font-medium text-white capitalize">
                {configuracoes.tema}
              </p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Notificações</p>
              <p className="mt-1 font-medium text-white">
                {configuracoes.notificacoesEmail ? "E-mail ativo" : "E-mail desligado"}
              </p>
              <p className="text-sm text-slate-400">
                {configuracoes.notificacoesSistema
                  ? "Sistema ativo"
                  : "Sistema desligado"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Configuracoes;