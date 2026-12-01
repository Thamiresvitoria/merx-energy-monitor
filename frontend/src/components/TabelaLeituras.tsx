import type { Leitura } from "../types";

type TabelaLeiturasProps = {
  leituras: Leitura[];
  onExcluir: (id: number) => void;
};

function TabelaLeituras({ leituras, onExcluir }: TabelaLeiturasProps) {
  return (
    <section className="tabela-container">
      <h2>Leituras cadastradas</h2>
      {leituras.length === 0 ? (
        <p>Nenhuma leitura cadastrada.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Mês</th>
              <th>Consumo (kWh)</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {leituras.map((leitura) => (
              <tr key={leitura.id}>
                <td>{leitura.cliente}</td>
                <td>{leitura.mes}</td>
                <td>{leitura.consumo.toLocaleString("pt-BR")}</td>
                <td>
                  {" "}
                  <button
                    type="button"
                    onClick={() => onExcluir(leitura.id)}
                  > Excluir </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      ;
    </section>
  );
}

export default TabelaLeituras;