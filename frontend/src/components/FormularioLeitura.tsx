import { useState } from "react";
import type { FormEvent } from "react";

type FormularioLeituraProps = {
  onCadastrar: (cliente: string, mes: string, consumo: number) => void;
};

function FormularioLeitura({ onCadastrar }: FormularioLeituraProps) {

  // Cada campo possui seu estado próprio. Quando digitar, o estado é atualizado.
  const [cliente, setCliente] = useState("");
  const [mes, setMes] = useState("");
  const [consumo, setConsumo] = useState("");

  function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault;

    if (!cliente.trim() || !mes || !consumo) {
      alert("Preencha todos os campos.");
      return;
    }

    if (Number(consumo) <= 0) {
      alert("O consumo deve ser maior que zero.");
    }

    onCadastrar(cliente.trim(), mes, Number(consumo));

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
      />

      <label htmlFor="mes">Mês de referência</label>
      <input
        type="date"
        id="consumo"
        value={mes}
        onChange={(event) => setMes(event.target.value)}
      />

      <label htmlFor="consumo"> Consumo (kWh) </label>
      <input
        type="number"
        id="consumo"
        min="0"
        step="0.01"
        value={consumo}
        onChange={(event) => setConsumo(event.target.value)}
        placeholder="Ex.: 1500"
      />

      <button type="submit"> Registar leitura</button>
    </form>
  );
}

export default FormularioLeitura;