# Top Frontend (Host dos Microfrontends)

Este projeto é o **host** que controla e orquestra os microfrontends do ecossistema **Top**.

## 🚀 Tecnologias
- React + Vite
- Module Federation
- TypeScript
- Docker

## 📂 Estrutura de pastas
```
top-frontend/
├── src/
│   ├── components/     # Componentes globais
│   ├── pages/        # Layouts principais
│   ├── routes/        # Rotas de navegação
│   ├── App.tsx         # Entry principal
│   └── main.tsx        # Bootstrap React
├── public/
│   └── index.html
├── vite.config.ts      # Configuração Vite + Federation
├── package.json
└── tsconfig.json
```

## ⚙️ Configuração do Module Federation

No `vite.config.ts`, cada microfrontend é configurado como remoto:

```ts
federation({
  name: "top_frontend",
  remotes: {
    users: "http://localhost:5001/assets/remoteEntry.js",
    finance: "http://localhost:5002/assets/remoteEntry.js",
  },
  shared: ["react", "react-dom", "react-router-dom"]
})
```

## ▶️ Rodando localmente

1. Instalar dependências:
```bash
npm install
# ou
yarn install
```

2. Rodar em modo dev:
```bash
npm run dev
```

3. Acessar no navegador:
```
http://localhost:5000
```

## 🐳 Rodando com Docker

```bash
docker build -t top-frontend .
docker run -p 5000:5000 top-frontend
```

## 🧪 Testes

Rodar testes unitários com Vitest:

```bash
npm run test
```

---

## 📦 Build de Produção

```bash
npm run build
npm run preview
```

## 🔗 Integração com Microfrontends

- Users MFE → `http://localhost:5001`
- Finance MFE → `http://localhost:5002`

Esses microfrontends devem estar rodando para o host funcionar corretamente.

---

## 👨‍💻 Autores

- **Isaac Pereira** – arquitetura e desenvolvimento

---

## 📜 Licença

Este projeto está licenciado sob os termos da licença MIT.
