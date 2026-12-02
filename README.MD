# Merx Energy Monitor

Aplicação web desenvolvida para a Merx, com o objetivo de registrar e acompanhar o consumo mensal de energia elétrica dos clientes.

## Funcionalidades

- Cadastro de leituras de energia.
- Registro do nome do cliente, mês de referência e consumo em kWh.
- Listagem das leituras cadastradas.
- Cálculo do consumo total geral.
- Cálculo do consumo total individual por cliente.
- Exclusão de leituras.
- Armazenamento dos dados no navegador utilizando localStorage.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- CSS

## Como executar o projeto

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Entre na pasta do frontend:**

```bash
cd merx-energy-monitor/frontend
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie a aplicação:**

```bash
npm run dev
```

**5. Acesse no navegador o endereço indicado pelo terminal, normalmente:**

```text
http://localhost:5173
```

## Gerar versão de produção

Para verificar e compilar o projeto:

```bash
npm run build
```

## Armazenamento

Os dados são armazenados localmente no navegador por meio do localStorage. Portanto, permanecem salvos após atualizar a página no mesmo navegador.
