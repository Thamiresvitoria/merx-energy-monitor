
import { useState, useEffect } from "react";

import Header from "./components/Header";
import FormularioLeitura from "./components/FormularioLeitura";
import CartaoResumo from "./components/CartaoResumo";
import TabelaLeituras from "./components/TabelaLeituras";

import type { Leitura } from "./types";
import "./App.css";

function App() {
  // Recupera as leituras salvas no navegador
  const [leituras, setLeituras] = useState<Leitura[]>(() => {
    const dadosSalvos = localStorage.getItem("leituras");

    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  // Salva automaticamente quando as leituras mudarem
  useEffect(() => {
    localStorage.setItem("leituras", JSON.stringify(leituras));
  }, [leituras]);

  // Calcula o consumo total
  const consumoTotal = leituras.reduce(
    (total, leitura) => total + leitura.consumo,
    0
  );

  // Identifica os clientes sem repetir nomes
  const clientesUnicos = new Set(
    leituras.map((leitura) =>
      leitura.cliente.trim().toLowerCase()
    )
  );

  const qtdClientes = clientesUnicos.size;

  // Calcula o consumo médio
  const consumoMedio =
    leituras.length > 0 ? consumoTotal / leituras.length : 0;

  // Cadastra uma nova leitura
  function cadastrarLeitura(
    cliente: string,
    mes: string,
    consumo: number
  ) {
    const novaLeitura: Leitura = {
      id: Date.now(),
      cliente,
      mes,
      consumo,
    };

    setLeituras((listaAtual) => [...listaAtual, novaLeitura]);
  }

  // Exclui uma leitura pelo ID
  function excluirLeitura(id: number) {
    setLeituras((listaAtual) =>
      listaAtual.filter((leitura) => leitura.id !== id)
    );
  }

  return (
    <main className="aplicacao">
      <Header />

      <section className="resumo">
        <CartaoResumo
          titulo="Consumo total"
          valor={`${consumoTotal.toLocaleString("pt-BR")} kWh`}
        />

        <CartaoResumo
          titulo="Clientes"
          valor={qtdClientes}
        />

        <CartaoResumo
          titulo="Leituras cadastradas"
          valor={leituras.length}
        />

        <CartaoResumo
          titulo="Consumo médio"
          valor={`${consumoMedio.toLocaleString("pt-BR", {
            maximumFractionDigits: 2,
          })} kWh`}
        />
      </section>

      <section className="conteudo">
        <FormularioLeitura
          onCadastrar={cadastrarLeitura}
        />

        <TabelaLeituras
          leituras={leituras}
          onExcluir={excluirLeitura}
        />
      </section>
    </main>
  );
}

export default App;
