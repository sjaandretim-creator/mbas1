# App Shopify para Gerenciamento de Promoções

Um aplicativo completo para gerenciar promoções e descontos em lojas Shopify, com interface moderna e funcionalidades avançadas.

## 🚀 Funcionalidades

- **Dashboard Completo**: Métricas em tempo real das promoções
- **Gerenciamento de Produtos**: Visualização e controle de produtos da loja
- **Criação de Promoções**: Diferentes tipos de desconto (percentual, valor fixo, leve 2 pague 1)
- **Integração Shopify**: Sincronização automática com sua loja
- **Interface Responsiva**: Design moderno e intuitivo
- **Filtros Avançados**: Busca e filtros por categoria, status, etc.

## 🛠️ Configuração

### 1. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SHOPIFY_STORE_URL=sua-loja.myshopify.com
VITE_SHOPIFY_ACCESS_TOKEN=seu_access_token_aqui
VITE_SHOPIFY_API_VERSION=2024-01
```

### 2. Configurar App Privado na Shopify

1. Acesse o painel administrativo da sua loja Shopify
2. Vá em **Apps** → **Manage private apps** → **Create private app**
3. Configure as permissões necessárias:
   - **Products**: Read and Write
   - **Price Rules**: Read and Write
   - **Discount Codes**: Read and Write
4. Copie o **Admin API access token** gerado
5. Cole o token no arquivo `.env`

### 3. Instalar Dependências

```bash
npm install
```

### 4. Executar o Projeto

```bash
npm run dev
```

## 📋 Permissões Necessárias

Para funcionar corretamente, o app precisa das seguintes permissões na Shopify:

- **read_products** / **write_products**: Para listar e gerenciar produtos
- **read_price_rules** / **write_price_rules**: Para criar e gerenciar promoções
- **read_discounts** / **write_discounts**: Para códigos de desconto

## 🔧 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Dashboard.tsx    # Dashboard principal
│   ├── ProductList.tsx  # Lista de produtos
│   ├── PromotionForm.tsx # Formulário de promoções
│   ├── PromotionList.tsx # Lista de promoções
│   └── ShopifyConnection.tsx # Status da conexão
├── services/           # Serviços de API
│   └── shopifyApi.ts   # Cliente da Shopify API
├── hooks/              # React Hooks customizados
│   └── useShopify.ts   # Hook para integração Shopify
├── types/              # Definições de tipos TypeScript
└── data/               # Dados mock para desenvolvimento
```

## 🎨 Design System

- **Cores Principais**: Verde Shopify (#00A96E), Azul (#1976D2)
- **Typography**: Sistema hierárquico com 3 pesos máximo
- **Spacing**: Sistema baseado em 8px
- **Componentes**: Cards, botões e formulários consistentes
- **Animações**: Transições suaves e micro-interações

## 🔒 Segurança

- Nunca exponha seu Access Token publicamente
- Use variáveis de ambiente para credenciais
- Implemente rate limiting para requisições
- Valide todas as entradas do usuário

## 📱 Responsividade

O app é totalmente responsivo com breakpoints otimizados:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## 🚀 Deploy

Para deploy em produção:

1. Configure as variáveis de ambiente no seu provedor
2. Execute o build: `npm run build`
3. Faça deploy da pasta `dist/`

## 📞 Suporte

Para dúvidas sobre integração com Shopify, consulte:
- [Shopify API Documentation](https://shopify.dev/api)
- [Shopify Partner Dashboard](https://partners.shopify.com/)