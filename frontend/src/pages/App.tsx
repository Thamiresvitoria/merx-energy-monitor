import { useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

type Leitura = {
  id: number;
  cliente: string;
  mes: string;
  consumo: number;
};

function App() {
  //Essa linha diz que leituras é uma lista de objetos do tipo Leitura, inicialmente vazia.
  const [leituras, setLeituras] = useState<Leitura[]>([]);
  // São os valores que o usuário digitar no formulário.
  const [cliente, setCliente] = useState("");
  const [mes, setMes] = useState("");
  const [consumo, setConsumo] = useState("");

  function cadastrarLeitura(event: FormEvent<HTMLFormElement>) {{
    event.preventDefault();

    const novaLeitura: Leitura = {
      id: Date.now(),
      cliente: cliente,
      mes: mes,
      consumo: Number(consumo),
    };

    setLeituras([...leituras, novaLeitura]);

    setCliente("");
    setMes("");
    setConsumo("");
  }

  const consumoTotal = leituras.reduce(
    (total, leitura) => total + leitura.consumo,
    0,
  );

  const clientesUnicos = new Set(
    leituras.map((leitura) => leitura.cliente.trim().toLowerCase()),
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>merx</h2>
            <span>MONITOR DE ENERGIA</span>
          </div>
        </div>

        <nav className="navigation">
          <p className="nav-label">MENU PRINCIPAL</p>
          <a className="nav-item active" href="#">
            <span>▦</span> Painel
          </a>
          <a className="nav-item" href="#leituras">
            <span>▤</span> Leituras
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="status">
            <span className="status-dot"></span>
            Sistema operacional
          </div>
          <p>Merx Monitor de Energia</p>
          <small>Desafio Técnico · 2026</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Área de Trabalho / Painel</span>
            <h1>Painel</h1>
          </div>
          <div className="user-badge">
            <span>GE</span>
            <div>
              <strong>Gerente de Energia</strong>
              <small>Administrador</small>
            </div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">VISÃO GERAL DE ENERGIA</p>
            <h2>Monitoramento de energia</h2>
            <p>Acompanhe as leituras mensais de consumo dos clientes.</p>
          </div>
          <div className="welcome-icon">⚡</div>
        </section>

        <section className="stats">
          <article className="stat-card">
            <div className="stat-top">
              <span>Consumo total</span>
              <span className="stat-icon green">⚡</span>
            </div>
            <h3>
              {consumoTotal.toLocaleString("pt-BR")} <small>kWh</small>
            </h3>
            <p>Consumo registrado</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Clientes</span>
              <span className="stat-icon blue">♙</span>
            </div>
            <h3>{clientesUnicos.size}</h3>
            <p>Clientes registrados</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Leituras</span>
              <span className="stat-icon purple">▤</span>
            </div>
            <h3>{leituras.length}</h3>
            <p>Registros cadastrados</p>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>Média por leitura</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h3>
              {leituras.length
                ? Math.round(consumoTotal / leituras.length).toLocaleString(
                    "pt-BR",
                  )
                : 0}
              <small> kWh</small>
            </h3>
            <p>Consumo médio</p>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel form-panel">
            <div className="panel-heading">
              <div>
                <h2>Nova leitura</h2>
                <p>Registre o consumo mensal de um cliente.</p>
              </div>
              <span className="panel-icon">＋</span>
            </div>

            <form onSubmit={cadastrarLeitura}>
              <label htmlFor="cliente">Nome do cliente</label>
              <input
                id="cliente"
                type="text"
                placeholder="Ex.: Hotel Atlântico"
                value={cliente}
                onChange={(event) => setCliente(event.target.value)}
                required
              />

              <label htmlFor="mes">Mês de referência</label>
              <input
                id="mes"
                type="month"
                value={mes}
                onChange={(event) => setMes(event.target.value)}
                required
              />

              <label htmlFor="consumo">Consumo (kWh)</label>
              <input
                id="consumo"
                type="number"
                placeholder="Ex.: 2350"
                min="0.01"
                step="0.01"
                value={consumo}
                onChange={(event) => setConsumo(event.target.value)}
                required
              />

              <button className="submit-button" type="submit">
                ＋ Registrar leitura
              </button>
            </form>
          </article>

          <article className="panel table-panel" id="leituras">
            <div className="panel-heading">
              <div>
                <h2>Leituras cadastradas</h2>
                <p>Histórico de consumo dos clientes.</p>
              </div>
              <span className="record-count">{leituras.length} registros</span>
            </div>

            {leituras.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">▤</div>
                <h3>Nenhuma leitura cadastrada</h3>
                <p>Cadastre sua primeira leitura usando o formulário.</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>CLIENTE</th>
                      <th>MÊS</th>
                      <th>CONSUMO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leituras.map((leitura) => (
                      <tr key={leitura.id}>
                        <td>{leitura.cliente}</td>
                        <td>
                          {new Date(
                            `${leitura.mes}-01T12:00:00`,
                          ).toLocaleDateString("pt-BR", {
                            month: "long",
                            year: "numeric",
                          })}
                        </td>
                        <td>
                          <strong>
                            {leitura.consumo.toLocaleString("pt-BR")} kWh
                          </strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>
        </section>

        <footer>
          <span>MERX MONITOR DE ENERGIA</span>
          <span>Desafio Técnico · Desenvolvido com React & TypeScript</span>
        </footer>
      </main>
    </div>
  );
}
}

export default App;
