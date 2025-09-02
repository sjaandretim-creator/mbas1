# Contribuindo para o Shopify Promotions App

Obrigado por seu interesse em contribuir! Este guia ajudará você a começar.

## 🚀 Configuração do Ambiente

1. **Fork o repositório**
2. **Clone seu fork:**
   ```bash
   git clone https://github.com/SEU_USUARIO/shopify-promotions-app.git
   cd shopify-promotions-app
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Configure as variáveis de ambiente:**
   ```bash
   cp .env.example .env
   # Edite o .env com suas credenciais de teste da Shopify
   ```

5. **Execute o projeto:**
   ```bash
   npm run dev
   ```

## 📝 Padrões de Código

### TypeScript
- Use tipagem estrita
- Prefira interfaces sobre types quando possível
- Documente tipos complexos

### React
- Use componentes funcionais com hooks
- Mantenha componentes pequenos e focados
- Use props tipadas com TypeScript

### Styling
- Use Tailwind CSS para estilização
- Mantenha consistência com o design system
- Implemente estados de hover e transições

### Estrutura de Arquivos
- Um componente por arquivo
- Organize por funcionalidade
- Use imports/exports explícitos

## 🧪 Testes

```bash
npm run test        # Executar testes
npm run test:watch  # Modo watch
npm run test:coverage # Cobertura
```

## 📋 Processo de Contribuição

1. **Crie uma branch para sua feature:**
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```

2. **Faça suas alterações seguindo os padrões**

3. **Teste suas alterações:**
   ```bash
   npm run test
   npm run build
   ```

4. **Commit suas alterações:**
   ```bash
   git add .
   git commit -m "feat: adiciona nova funcionalidade"
   ```

5. **Push para seu fork:**
   ```bash
   git push origin feature/nova-funcionalidade
   ```

6. **Abra um Pull Request**

## 📋 Convenções de Commit

Use o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação
- `style:` formatação
- `refactor:` refatoração
- `test:` testes
- `chore:` tarefas de manutenção

## 🐛 Reportando Bugs

Use o template de issue para reportar bugs:

1. Descrição clara do problema
2. Passos para reproduzir
3. Comportamento esperado vs atual
4. Screenshots se aplicável
5. Informações do ambiente

## 💡 Sugerindo Features

Para sugerir novas funcionalidades:

1. Verifique se já não existe uma issue similar
2. Descreva o problema que a feature resolve
3. Proponha uma solução
4. Considere alternativas

## 📞 Dúvidas

- Abra uma issue com a tag `question`
- Consulte a documentação no README.md
- Verifique issues existentes

Obrigado por contribuir! 🎉