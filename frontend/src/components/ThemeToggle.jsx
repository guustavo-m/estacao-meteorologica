import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  const [temaEscuro, setTemaEscuro] = useState(() => {
    const temaSalvo = localStorage.getItem("tema");

    if (temaSalvo) {
      return temaSalvo === "escuro";
    }

    return true;
  });

  useEffect(() => {
    const html = document.documentElement;

    if (temaEscuro) {
      html.classList.add("dark");
      localStorage.setItem("tema", "escuro");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("tema", "claro");
    }
  }, [temaEscuro]);

  const alternarTema = () => {
    setTemaEscuro((anterior) => !anterior);
  };

  return (
    <button
      onClick={alternarTema}
      className="
        flex h-10 w-10 items-center justify-center
        rounded-lg border
        border-slate-300 bg-white
        text-slate-700
        transition
        hover:bg-slate-100

        dark:border-slate-700
        dark:bg-slate-900
        dark:text-slate-200
        dark:hover:bg-slate-800
      "
      title={
        temaEscuro
          ? "Ativar modo claro"
          : "Ativar modo escuro"
      }
      aria-label={
        temaEscuro
          ? "Ativar modo claro"
          : "Ativar modo escuro"
      }
    >
      {temaEscuro ? (
        <FiSun size={19} />
      ) : (
        <FiMoon size={19} />
      )}
    </button>
  );
}