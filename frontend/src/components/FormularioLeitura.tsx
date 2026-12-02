
import { useState } from "react";
import type { FormEvent } from "react";

type FormularioLeituraProps = {
  onCadastrar: (cliente: string, mes: string, consumo: number) => void;
};

function FormularioLeitura({ onCadastrar }: FormularioLeituraProps) {
  const [cliente, setCliente] = useState("");
  const [mes, setMes] = useState("");
  const [consumo, setConsumo] = useState("");

  function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!cliente.trim() || !mes || !consumo.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    const consumoNumerico = Number(consumo);

    if (!Number.isFinite(consumoNumerico) || consumoNumerico <= 0) {
      alert("O consumo deve ser um número maior que zero.");
      return;
    }

    onCadastrar(cliente.trim(), mes, consumoNumerico);

    setCliente("");
    setMes("");
    setConsumo("");
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <h2>Cadastrar leitura</h2>

      <label htmlFor="cliente">Nome do cliente</label>
      <input
        type="text"
        id="cliente"
        value={cliente}
        onChange={(event) => setCliente(event.target.value)}
        placeholder="Digite o nome do cliente"
        required
      />

      <label htmlFor="mes">Mês de referência</label>
      <input
        type="month"
        id="mes"
        value={mes}
        onChange={(event) => setMes(event.target.value)}
        required
      />

      <label htmlFor="consumo">Consumo (kWh)</label>
      <input
        type="number"
        id="consumo"
        min="0.01"
        step="0.01"
        value={consumo}
        onChange={(event) => setConsumo(event.target.value)}
        placeholder="Ex.: 1500"
        required
      />

      <button type="submit">Registrar leitura</button>
    </form>
  );
}

export default FormularioLeitura;
