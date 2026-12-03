// Marca do Mathias Ziegler (louros verdes + halter de ouro, sem o fundo):
// emblema + nome no topo; a logo inteira fica no rodapé.
export default function Marca() {
  return (
    <>
      <img
        className="pt-marca__emb"
        src="/emblema.webp"
        alt=""
        width="50"
        height="40"
      />
      <span className="pt-marca__nome mz-nome">
        MATHIAS <i>ZIEGLER</i>
      </span>
    </>
  )
}
