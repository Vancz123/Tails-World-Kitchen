# Tails World Kitchen

Aplicação web de restaurante inspirada no universo de Sonic, com uma
identidade visual baseada no Tails e em Sonic Adventure 2.

## Sobre o projeto

O Tails World Kitchen permite explorar menus inspirados em locais de Sonic
Unleashed, criar pedidos, gerir contas e sugerir novos pratos.

A aplicação está dividida em frontend React e API Express.

## Funcionalidades

- Página inicial com apresentação do restaurante
- Menu público acessível sem login
- Login e registo com email
- Sessão persistente no browser
- Papéis de utilizador:
  - Consumidor
  - Cozinha
  - Gestor
- Pedidos automáticos ao escolher um menu
- Estados do pedido:
  - Novo
  - A ser feito
  - Feito
  - Recebido
- Cozinha com fila de pedidos
- Gestor com páginas separadas para:
  - Utilizadores
  - Publicação de menu
  - Sugestões
  - Pedidos
- Sugestões públicas com nome, localização, descrição, entrada, prato principal,
  sobremesa e foto
- Localizações editáveis e criação de novos locais
- Páginas 403 e 404
- Persistência do menu em ficheiro JSON

## Contas de teste

| Papel | Email | Senha |
|---|---|---|
| Gestor | gestor@teste.pt | gestor123 |
| Cozinha | cozinha@teste.pt | cozinha123 |
| Consumidor | cliente@teste.pt | cliente123 |

## Tecnologias

- React 19
- Vite
- React Router
- Bootstrap 5
- Express
- body-parser
- Node.js
- FileReader API
- localStorage

## Instalação

Na pasta do projeto:

```powershell
npm install
```

## Executar o projeto

O frontend e o backend são iniciados em terminals separados.

Terminal 1 - frontend:

```powershell
npm run dev
```

Terminal 2 - API:

```powershell
npm run api
```

Endereços:

- Frontend: `http://localhost:5173`
- API: `http://localhost:3000`

## Comandos disponíveis

```powershell
npm run dev      # Inicia o frontend Vite
npm run api      # Inicia o backend Express
npm run build    # Cria a build de produção
npm run lint     # Executa o linter
npm run preview  # Pré-visualiza a build
```

## Estrutura

```text
src/
  auth/                 Sessão e armazenamento local
  components/layouts/   Navbar e proteção de rotas
  data/                 Fotos dos menus
  pages/                Páginas React
  services/             Cliente da API
  App.jsx               Configuração das rotas
  App.css               Estilos da aplicação

backend/
  app.js                Inicialização do Express
  controllers/          Funções dos endpoints
  data/                Utilizadores, estado e persistência
  middleware/           Autenticação e autorização
  routes/               Definição das rotas
  services/             Regras de autenticação
```

## Rotas principais

- `/` - Homepage
- `/consumer` - Menu público
- `/login` - Login
- `/register` - Registo de consumidor
- `/suggestions` - Sugestões públicas
- `/about` - Sobre o restaurante
- `/manager` - Painel do gestor
- `/manager/users` - Utilizadores
- `/manager/menu` - Publicação de menu
- `/manager/suggestions` - Sugestões recebidas
- `/manager/orders` - Pedidos
- `/kitchen` - Área da cozinha
- `/403` - Acesso proibido
- `*` - Página 404

## Segurança de papéis

- Consumidor: menu, pedidos e receção
- Cozinha: pedidos e atualização dos estados
- Gestor: utilizadores, menus, sugestões e pedidos
- Utilizadores sem sessão: menu público, sugestões, About Us, login e registo

## Persistência

Os menus e locais publicados são guardados em:

```text
backend/data/menu-database.json
```

As sessões são guardadas no browser através de `localStorage`.

## Notas

Os dados de utilizadores, pedidos e sugestões são mantidos em memória enquanto
a API está ativa. Os menus e locais são persistidos em ficheiro JSON.
