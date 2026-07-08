export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-zinc-900 text-white  h-screen flex justify-center items-center"
    >
      <div className="text-center ">
        <h2 className="text-5xl font-black mb-5 text-shadow-white bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
          Seu estilo comeca aqui
        </h2>

        <p className="text-xl mb-6">
          Cortes modernos, barba e atendimento de qualidade.
        </p>

        <button
        className="text-zinc-800 text-xl bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400 transition-transform duration-500 px-8 py-3 rounded hover:scale-105">
          Agendar Horário
        </button>
      </div>
    </section>
  );
}