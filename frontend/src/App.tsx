
import { useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

// Define o formato de cada leitura de energia
type Leitura = {
  id: number;
  cliente: string;
  mes: string;
  consumo: number;
};

function App() {
  // Guarda todas as leituras cadastradas
  const [leituras, setLeituras] = useState<Leitura[]>([]);

  // Guarda os valores digitados no formulário
  const [cliente, setCliente] = useState("");
  const [mes, setMes] = useState("");
  const [consumo, setConsumo] = useState("");

  // Calcula o consumo de todas as leituras
  const consumoTotal = leituras.reduce(
    (total, leitura) => total + leitura.consumo,
    0
  );

  // Conta os clientes sem repetir nomes
  const clientesUnicos = new Set(
    leituras.map((leitura) => leitura.cliente.trim().toLowerCase())
  );

  const quantidadeClientes = clientesUnicos.size;

  // Calcula a média de consumo
  const consumoMedio =
    leituras.length > 0 ? consumoTotal / leituras.length : 0;

  // Cadastra uma nova leitura
  function cadastrarLeitura(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!cliente.trim() || !mes || !consumo) {
      alert("Preencha todos os campos.");
      return;
    }

    if (Number(consumo) <= 0) {
      alert("O consumo deve ser maior que zero.");
      return;
    }

    const novaLeitura: Leitura = {
      id: Date.now(),
      cliente: cliente.trim(),
      mes,
      consumo: Number(consumo),
    };

    setLeituras((listaAtual) => [...listaAtual, novaLeitura]);

    // Limpa o formulário depois do cadastro
    setCliente("");
    setMes("");
    setConsumo("");
  }

  // Exclui uma leitura pelo ID
  function excluirLeitura(id: number) {
    setLeituras((listaAtual) =>
      listaAtual.filter((leitura) => leitura.id !== id)
    );
  }

  return (
    <main className="aplicacao">
      <header className="cabecalho">
        <div>
          <h1>Merx Energy Monitor</h1>
          <p>Monitoramento de consumo de energia</p>
        </div>
      </header>

      <section className="resumo">
        <article className="cartao">
          <h2>Consumo total</h2>
          <p>{consumoTotal.toLocaleString("pt-BR")} kWh</p>
        </article>

        <article className="cartao">
          <h2>Clientes</h2>
          <p>{quantidadeClientes}</p>
        </article>

        <article className="cartao">
          <h2>Leituras cadastradas</h2>
          <p>{leituras.length}</p>
        </article>

        <article className="cartao">
          <h2>Consumo médio</h2>
          <p>{consumoMedio.toLocaleString("pt-BR", {
            maximumFractionDigits: 2
          })} kWh</p>
        </article>
      </section>

      <section className="conteudo">
        <form className="formulario" onSubmit={cadastrarLeitura}>
          <h2>Cadastrar leitura</h2>

          <label htmlFor="cliente">Nome do cliente</label>
          <input
            id="cliente"
            type="text"
            value={cliente}
            onChange={(event) => setCliente(event.target.value)}
            placeholder="Digite o nome do cliente"
          />

          <label htmlFor="mes">Mês de referência</label>
          <input
            id="mes"
            type="month"
            value={mes}
            onChange={(event) => setMes(event.target.value)}
          />

          <label htmlFor="consumo">Consumo (kWh)</label>
          <input
            id="consumo"
            type="number"
            min="0"
            step="0.01"
            value={consumo}
            onChange={(event) => setConsumo(event.target.value)}
            placeholder="Ex.: 2350"
          />

          <button type="submit">Registrar leitura</button>
        </form>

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
                      <button
                        type="button"
                        onClick={() => excluirLeitura(leitura.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
