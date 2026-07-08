export default function Card({ 
      imagem,
      titulo,
      descricao, 
      preco
}) {
  return (

    <div className="w-72 bg-slate-200 rounded-xl shadow-2xl shadow-black overflow-hidden hover:scale-105 duration-300">
      <img
        src={imagem}
        alt={titulo}
        className="w-full h-60 object-cover"
      />

      <div className="p-5 text-zinc-600">
        <h2 className="text-lg mb-2 font-black">
          {titulo}
        </h2>

        <p className="text-gray-600  mb-4">
          {descricao}
        </p>

        <span className="text-yellow-500 font-black text-xl">
          {preco}
        </span>
      </div>
    </div>
  );
}