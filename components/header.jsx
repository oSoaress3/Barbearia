export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-zinc-800 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">


        <h1 className="text-3xl font-bold tracking-wider  bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
          Barbearia Kennedy
        </h1>

        <nav className="flex gap-6 text-2xl">
          <a href="#inicio" className="hover:text-yellow-400 duration-300 bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
            Início
          </a>

          <a href="#cortes" className="hover:text-yellow-400 duration-300 bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
            Cortes
          </a>

          <a href="#contato" className="hover:text-yellow-400 duration-300 bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}