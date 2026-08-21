import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const verificarScroll = () => {
      setVisivel(window.scrollY > 400);
    };

    window.addEventListener("scroll", verificarScroll);

    return () => {
      window.removeEventListener("scroll", verificarScroll);
    };
  }, []);

  const voltarAoTopo = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visivel) {
    return null;
  }

  return (
    <button
      onClick={voltarAoTopo}
      className="
        fixed bottom-6 right-6 z-50
        flex h-12 w-12 items-center justify-center
        rounded-full
        border
        border-slate-300
        bg-white
        text-slate-700
        shadow-lg
        transition
        hover:-translate-y-1
        hover:bg-slate-100

        dark:border-slate-700
        dark:bg-slate-900
        dark:text-white
        dark:hover:bg-slate-800
      "
      title="Voltar ao topo"
      aria-label="Voltar ao topo"
    >
      <FiArrowUp size={20} />
    </button>
  );
}