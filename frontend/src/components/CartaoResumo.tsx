type CartaoResumoProps = {
  titulo: string;
  valor: string | number; // aceita um tipo ou outro
};

function CartaoResumo({ titulo, valor }: CartaoResumoProps) {
  return (
    <article className="cartao">
      <h2>{titulo}</h2>
      <p>{valor}</p>
    </article>
  );
}

export default CartaoResumo;