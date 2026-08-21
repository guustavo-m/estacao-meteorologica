import { useState } from "react";

import ThemeToggle from "./ThemeToggle";

import {
  FiHome,
  FiThermometer,
  FiAlertTriangle,
  FiBarChart2,
  FiActivity,
  FiMenu,
  FiX,
} from "react-icons/fi";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navegarPara = (id) => {
    const elemento = document.getElementById(id);

    if (elemento) {
      elemento.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuAberto(false);
  };

  const alternarMenu = () => {
    setMenuAberto((anterior) => !anterior);
  };

  const classeBotao =
    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white";

  const classeBotaoMobile =
    "flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/90">

      <div className="mx-auto max-w-6xl px-6">

        {/* =================================
            BARRA PRINCIPAL
        ================================= */}
        <div className="flex items-center justify-between py-4">

          {/* LOGO */}
          <button
            onClick={() => navegarPara("inicio")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200 text-xl transition-colors dark:bg-slate-800">
              🌤️
            </div>

            <div className="hidden text-left sm:block">
              <h1 className="font-bold text-slate-900 dark:text-white">
                Estação Meteorológica
              </h1>

              <p className="text-xs text-slate-500">
                Monitoramento em tempo real
              </p>
            </div>
          </button>

          {/* =================================
              NAVEGAÇÃO DESKTOP
          ================================= */}
          <nav className="hidden items-center gap-1 md:flex">

            <button
              onClick={() => navegarPara("inicio")}
              className={classeBotao}
            >
              <FiHome size={16} />
              Início
            </button>

            <button
              onClick={() => navegarPara("sensores")}
              className={classeBotao}
            >
              <FiThermometer size={16} />
              Sensores
            </button>

            <button
              onClick={() => navegarPara("eventos")}
              className={classeBotao}
            >
              <FiAlertTriangle size={16} />
              Eventos
            </button>

            <button
              onClick={() => navegarPara("historico")}
              className={classeBotao}
            >
              <FiBarChart2 size={16} />
              Histórico
            </button>

            <button
              onClick={() => navegarPara("status")}
              className={classeBotao}
            >
              <FiActivity size={16} />
              Status
            </button>

          </nav>

          {/* =================================
              AÇÕES
          ================================= */}
          <div className="flex items-center gap-2">

            <ThemeToggle />

            {/* MENU HAMBÚRGUER */}
            <button
              onClick={alternarMenu}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-200 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white md:hidden"
              aria-label={
                menuAberto
                  ? "Fechar menu"
                  : "Abrir menu"
              }
              aria-expanded={menuAberto}
            >
              {menuAberto ? (
                <FiX size={22} />
              ) : (
                <FiMenu size={22} />
              )}
            </button>

          </div>
        </div>

        {/* =================================
            MENU MOBILE
        ================================= */}
        {menuAberto && (
          <nav className="border-t border-slate-200 py-4 dark:border-slate-800 md:hidden">

            <div className="flex flex-col gap-1">

              <button
                onClick={() => navegarPara("inicio")}
                className={classeBotaoMobile}
              >
                <FiHome size={18} />
                <span>Início</span>
              </button>

              <button
                onClick={() => navegarPara("sensores")}
                className={classeBotaoMobile}
              >
                <FiThermometer size={18} />
                <span>Sensores</span>
              </button>

              <button
                onClick={() => navegarPara("eventos")}
                className={classeBotaoMobile}
              >
                <FiAlertTriangle size={18} />
                <span>Eventos</span>
              </button>

              <button
                onClick={() => navegarPara("historico")}
                className={classeBotaoMobile}
              >
                <FiBarChart2 size={18} />
                <span>Histórico</span>
              </button>

              <button
                onClick={() => navegarPara("status")}
                className={classeBotaoMobile}
              >
                <FiActivity size={18} />
                <span>Status</span>
              </button>

            </div>
          </nav>
        )}

      </div>
    </header>
  );
}