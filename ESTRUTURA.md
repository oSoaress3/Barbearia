# Guia de Organização - Barbearia do Kenin

## 📦 Estrutura de Pastas

### `/app`
Contém todas as páginas e rotas da aplicação seguindo a estrutura de App Router do Next.js.

- **layout.js** - Layout raiz da aplicação
- **page.js** - Página inicial
- **globals.css** - Estilos globais
- **cortes/** - Página de cortes
- **sobre/** - Página sobre
- **api/** - Rotas de API (para adicionar endpoints no futuro)

### `/components`
Componentes React reutilizáveis organizados por tipo.

#### `/components/ui`
Componentes de interface (botões, cards, etc)
- **Button.jsx** - Componente de botão reutilizável

#### `/components/layout`
Componentes de layout (navegação, footer, etc)
- **Navbar.jsx** - Barra de navegação (pronto para usar)

### `/constants`
Arquivos com constantes e dados estáticos.

- **cuts.js** - Dados dos cortes oferecidos
- **config.js** - Configurações gerais da aplicação

### `/lib`
Utilitários e funções auxiliares.

- **utils.js** - Funções comuns (formatação, etc)

### `/public`
Arquivos estáticos (imagens, ícones, etc)

### Arquivos de Configuração
- **.prettierrc** - Configuração de formatação de código
- **.gitignore** - Arquivos ignorados pelo Git
- **jsconfig.json** - Configuração de JS
- **next.config.mjs** - Configuração do Next.js
- **tailwind.config.js** - Configuração do Tailwind CSS (gerado automaticamente)
- **postcss.config.mjs** - Configuração de PostCSS

---

## 🎨 Padrões de Desenvolvimento

### Nomenclatura
- Componentes: **PascalCase** (ex: `Button.jsx`, `Navbar.jsx`)
- Funções/Variáveis: **camelCase** (ex: `formatCurrency`, `APP_NAME`)
- Constantes: **SCREAMING_SNAKE_CASE** (ex: `APP_NAME`, `COLORS`)

### Componentes
Estrutura padrão para componentes reutilizáveis:

```jsx
export default function ComponentName({ prop1, prop2 = 'default' }) {
  return (
    <div className="tailwind classes">
      {/* Conteúdo */}
    </div>
  );
}
```

### Estilos
- Usar **Tailwind CSS** para toda estilização
- Classes organizadas em ordem: display → layout → espaçamento → cores → efeitos

### Importações
Organizar em grupos:
1. Next.js imports
2. React imports
3. Componentes locais
4. Utilitários/Constantes

Exemplo:
```jsx
import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import { APP_NAME } from '@/constants/config';
```

---

## 🚀 Como Adicionar Novas Funcionalidades

### Adicionar um Novo Componente
1. Criar arquivo em `/components/ui` ou `/components/layout`
2. Usar nomenclatura PascalCase
3. Exportar como default
4. Documentar com comentários JSDoc

### Adicionar uma Nova Página
1. Criar pasta em `/app/minha-pagina`
2. Criar arquivo `page.jsx`
3. Adicionar rota em `constants/config.js`
4. Atualizar navegação se necessário

### Adicionar Dados
1. Adicionar em `/constants`
2. Importar onde necessário
3. Utilizar com `.map()` para renderização

---

## 📝 Melhorias Implementadas

✅ **Reorganização Estrutural**
- Pastas bem organizadas por tipo
- Componentes separados em `ui` e `layout`

✅ **Código Limpo**
- Nomes consistentes e descritivos
- Formatação padronizada com Prettier

✅ **Componentes Reutilizáveis**
- `Button.jsx` pronto para uso em qualquer página
- Fácil de estender e customizar

✅ **Dados Centralizados**
- Cortes armazenados em constante
- Fácil manutenção e atualização

✅ **Responsividade**
- Grid layouts responsivos
- Telas mobile, tablet e desktop

✅ **Metadados SEO**
- Title e description otimizados
- OpenGraph pronto

---

## 🎯 Próximos Passos Recomendados

1. **Adicionar Agendamento**
   - Criar rota `/api/agendamentos`
   - Integrar com calendário

2. **Autenticação**
   - Implementar login de clientes
   - Histórico de agendamentos

3. **Banco de Dados**
   - Integrar Prisma ORM
   - Armazenar cortes, clientes, agendamentos

4. **Formulários**
   - Validação robusta
   - Notificações por email

5. **Administração**
   - Dashboard admin
   - Gerenciar cortes e agendamentos

---

**Última atualização:** 2024  
**Versão:** 1.0.0
