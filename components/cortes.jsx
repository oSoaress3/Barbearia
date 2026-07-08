import Card from "./card";

export default function Cortes() {
  return (
    <section 
    id="cortes"
    className="py-10 bg-zinc-900">
      <h2 className="text-4xl text-white font-bold text-center mb-10 bg-clip-text text-transparent animate-pulse bg-linear-to-r from-zinc-400 via-slate-200 via-slate-300 to-zinc-400">
        Nossos Cortes
      </h2>

      <div className="flex justify-center gap-10 flex-wrap">
        <Card
          imagem="/Znss.png"
          titulo="Degradê + Pigimentação"
          preco="R$ 35,00"
        />

        <Card
          imagem="/nevou.jpg"
          titulo="Nevou + Bigode"
          preco="R$ 45,00"
        />

        <Card
          imagem="/reflexo.jpg"
          titulo="Reflexo + Bigode"
          preco="R$ 65,00"
        />
      </div>
    </section>
  );
}