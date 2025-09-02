# Como Enviar o Projeto para o GitHub

## 📋 Pré-requisitos

1. Conta no GitHub
2. Git instalado localmente
3. Node.js instalado (versão 18+)

## 🚀 Passos para Upload

### 1. Baixar o Projeto
Baixe todos os arquivos do projeto atual para sua máquina local.

### 2. Inicializar Repositório Git
```bash
cd seu-projeto-local
git init
git add .
git commit -m "Initial commit: Shopify Promotions App"
```

### 3. Criar Repositório no GitHub
1. Acesse [GitHub](https://github.com)
2. Clique em "New repository"
3. Nome sugerido: `shopify-promotions-app`
4. Adicione descrição: "App para gerenciamento de promoções em lojas Shopify"
5. Marque como público ou privado conforme preferir
6. **NÃO** inicialize com README (já temos um)

### 4. Conectar e Enviar
```bash
git remote add origin https://github.com/SEU_USUARIO/shopify-promotions-app.git
git branch -M main
git push -u origin main
```

## 📁 Estrutura do Projeto

```
shopify-promotions-app/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Dashboard.tsx
│   │   ├── ProductList.tsx
│   │   ├── PromotionForm.tsx
│   │   ├── PromotionList.tsx
│   │   └── ShopifyConnection.tsx
│   ├── services/           # Serviços de API
│   │   └── shopifyApi.ts
│   ├── hooks/              # React Hooks
│   │   └── useShopify.ts
│   ├── types/              # TypeScript Types
│   │   └── index.ts
│   ├── data/               # Mock Data
│   │   └── mockData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── .env.example            # Exemplo de variáveis
├── package.json
├── README.md
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## 🔐 Segurança

**IMPORTANTE**: Nunca commite o arquivo `.env` com suas credenciais reais!

1. Crie um `.gitignore` se não existir:
```
node_modules/
dist/
.env
.env.local
.DS_Store
```

2. Use apenas o `.env.example` no repositório
3. Configure as variáveis de ambiente no seu ambiente de produção

## 🌐 Deploy em Produção

### Opção 1: Vercel
```bash
npm install -g vercel
vercel
```

### Opção 2: Netlify
1. Conecte seu repositório GitHub ao Netlify
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Opção 3: GitHub Pages
```bash
npm run build
# Upload da pasta dist/ para GitHub Pages
```

## 📝 Configuração Pós-Deploy

1. Configure as variáveis de ambiente no seu provedor:
   - `VITE_SHOPIFY_STORE_URL`
   - `VITE_SHOPIFY_ACCESS_TOKEN`
   - `VITE_SHOPIFY_API_VERSION`

2. Teste a conexão com sua loja Shopify

3. Configure as permissões necessárias no app privado da Shopify

## 🔧 Desenvolvimento Local

Para outros desenvolvedores clonarem e executarem:

```bash
git clone https://github.com/SEU_USUARIO/shopify-promotions-app.git
cd shopify-promotions-app
npm install
cp .env.example .env
# Editar .env com suas credenciais
npm run dev
```

## 📞 Suporte

- Documentação Shopify: https://shopify.dev/api
- Issues do projeto: https://github.com/SEU_USUARIO/shopify-promotions-app/issues