# RotaPlus

RotaPlus e uma aplicacao Angular para viagens e hotelaria. O projeto une uma vitrine criativa para clientes, com apresentacao de hoteis e pacotes de viagem, a uma area ERP separada para administradores acompanharem reservas, custos, receitas e setores da operacao.

## Sobre o projeto

A proposta e mostrar duas visoes da mesma plataforma:

- **Visao do cliente:** uma pagina principal chamativa, com carrossel, imagens grandes, animacoes e cards de experiencias.
- **Pagina dedicada:** detalhes completos de cada hotel ou viagem, com datas, valores, endereco, restaurante, cardapio, FAQ e simulador de reserva.
- **Visao ERP:** dashboard administrativo com indicadores financeiros, setores da empresa e CRUD de reservas.

## Funcionalidades

- Pagina inicial com hero visual, navbar flutuante e carrossel de experiencias.
- Pelo menos 3 apresentacoes de hoteis/viagens.
- Navegacao para uma pagina dedicada de cada lugar.
- Simulacao de reserva baseada em datas, quantidade de pessoas e valor da diaria.
- Bloqueio de reserva quando o periodo escolhido ja esta agendado.
- Painel de perguntas frequentes em formato accordion.
- Area ERP com layout proprio e foco em gestao.
- Dashboard com receita, custos, lucro/prejuizo, ocupacao e dias agendados.
- Setores administrativos separados:
  - Alimentos
  - Funcionarios
  - Operacao
  - Manutencao
  - Marketing
- CRUD de reservas dentro do ERP:
  - cadastrar
  - listar
  - editar
  - excluir
- Redirect configurado para deploy SPA no Netlify.

## Rotas principais

```text
/                  Pagina principal para clientes
/lugar/:id          Pagina dedicada de hotel ou viagem
/erp                Dashboard administrativo
/erp/:sectorId      Pagina de setor do ERP
```

## Tecnologias utilizadas

- Angular 21
- TypeScript
- Angular Router
- Angular Forms
- Signals e Computed Signals
- CSS responsivo
- Vitest
- Netlify redirects

## Como rodar localmente

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Acesse no navegador:

```text
http://localhost:4200/
```

## Build

Para gerar a versao de producao:

```bash
npm run build
```

Os arquivos finais ficam em:

```text
dist/erp-viagens/browser
```

## Testes

Para executar os testes:

```bash
npm test
```

## Deploy no Netlify

O projeto possui o arquivo:

```text
public/_redirects
```

Com a regra:

```text
/* /index.html 200
```

Isso permite que as rotas do Angular funcionem corretamente apos o deploy.

## Objetivo academico

Este projeto foi desenvolvido como estudo de uma aplicacao completa com experiencia para cliente e area administrativa, explorando componentes visuais, navegacao entre paginas, simulacao de reserva, validacao de disponibilidade e organizacao de dados empresariais em formato ERP.
