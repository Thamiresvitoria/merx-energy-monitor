# ⚡ Merx Energy Monitor

Aplicação web para registrar e acompanhar o consumo mensal de energia elétrica de clientes, com totais calculados automaticamente por cliente e no geral.

Desenvolvida para a **Merx**.

<p>
  <img src="https://skillicons.dev/icons?i=react,typescript,vite,css,github&perline=5" alt="Tecnologias utilizadas"/>
</p>

<!-- Dica: adicione aqui um print ou GIF da aplicação funcionando -->
<!-- ![Demonstração do Merx Energy Monitor](./docs/demo.png) -->

## 📋 Sobre o projeto

O Merx Energy Monitor permite cadastrar leituras de consumo informando cliente, mês de referência e kWh consumidos. A partir desses registros, o sistema exibe o consumo total geral e o total individual de cada cliente, facilitando o acompanhamento do uso de energia ao longo do tempo.

## ✨ Funcionalidades

- Cadastro de leituras de energia (cliente, mês de referência e consumo em kWh)
- Listagem de todas as leituras cadastradas
- Cálculo do consumo total geral
- Cálculo do consumo total por cliente
- Exclusão de leituras
- Persistência dos dados no navegador via `localStorage`

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| [React](https://react.dev/) | Construção da interface |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Vite](https://vitejs.dev/) | Ambiente de desenvolvimento e build |
| CSS | Estilização |

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já incluído com o Node.js)
- Git

## 🚀 Como executar

1. Clone o repositório:

   ```bash
   git clone URL_DO_REPOSITORIO
   ```

2. Acesse a pasta do frontend:

   ```bash
   cd merx-energy-monitor/frontend
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço exibido no terminal, normalmente:

   ```text
   http://localhost:5173
   ```

## 📜 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia a aplicação em modo de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Visualiza localmente a versão de produção |

## 💾 Armazenamento de dados

Os dados ficam salvos no `localStorage` do navegador, então permanecem após atualizar a página. Como o armazenamento é local, as leituras ficam disponíveis apenas no mesmo navegador e dispositivo, e são perdidas se os dados do navegador forem limpos.

## 🔮 Próximos passos

- [ ] Edição de leituras já cadastradas
- [ ] Filtro por cliente e por mês
- [ ] Gráficos de consumo ao longo do tempo
- [ ] Validação de campos e tratamento de duplicidade
- [ ] Integração com um back-end e banco de dados

## 👩‍💻 Autora

**Thamires Vitória Muniz da Silva**

[LinkedIn](URL_DO_LINKEDIN) · [GitHub](URL_DO_GITHUB)