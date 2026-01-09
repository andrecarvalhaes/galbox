# GalBox - E-commerce de Boxes Surpresa de Camisas de Futebol

## Visão Geral

GalBox é um e-commerce completo focado em boxes surpresa de camisas de futebol. O conceito principal é vender pacotes onde o cliente escolhe apenas tamanho, categoria e restrições, recebendo uma camisa aleatória dentro dessas regras.

## Arquitetura do Sistema

### Tecnologias Utilizadas
- **Frontend**: Next.js com React
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL com Prisma ORM
- **Autenticação**: NextAuth.js
- **Pagamentos**: Stripe
- **Estilização**: Tailwind CSS
- **Notificações**: Nodemailer (email) e Twilio (WhatsApp)

### Estrutura de Pastas
```
/
├── components/          # Componentes React reutilizáveis
├── pages/               # Páginas Next.js
│   ├── api/            # Endpoints da API
│   ├── produto/        # Páginas de produto dinâmicas
│   └── ...
├── lib/                # Utilitários e configurações
├── prisma/             # Schema do banco de dados
├── public/             # Assets estáticos
└── styles/             # Estilos globais
```

## Fluxos de Navegação

### Fluxo Principal do Usuário
1. **Home** → Carrossel de banners, coleções em 4 colunas, seções explicativas, catálogo de produtos
2. **Catálogo** → Navegação por filtros (tipo, preço, nacional/internacional)
3. **Página do Produto** → Seleção de tamanho, categoria e exclusões
4. **Carrinho** → Revisão e ajustes do pedido
5. **Checkout** → Cadastro/login e pagamento
6. **Confirmação** → Pedido realizado com sucesso

### Área do Cliente
- Histórico de pedidos
- Endereços salvos
- Tamanhos preferidos
- Status de pedidos atuais

### Admin/Backoffice
- Gestão de produtos (boxes)
- Controle de estoque por categoria
- Gestão de pedidos
- Cupons e promoções
- Relatórios de vendas

## Funcionalidades Principais

### Sistema de Sorteio
- Algoritmo aleatório respeitando regras do cliente
- Controle de estoque em tempo real
- Bloqueio opcional de repetição para o mesmo cliente
- Validação de disponibilidade antes do sorteio

### Regras de Produto
- **Seleção Obrigatória**: Tamanho, Categoria
- **Opcional**: Exclusão de times específicos
- **Categorias**: Nacional, Internacional, Seleções, Premium
- **Preços**: Variam por categoria (R$ 89,90 a R$ 149,90)

### Confiança e Transparência
- Avaliações pós-entrega
- Política clara de troca e garantia
- Comunicação transparente sobre o processo de sorteio
- Histórico completo de pedidos

### Recorrência
- Área do cliente com histórico
- Notificações de novos produtos
- Sistema de cupons e promoções
- Recomendações personalizadas

## Sugestões de UX/UI

### Design System
- **Cores**: Verde (#16a34a) e azul (#2563eb) para tema esportivo
- **Tipografia**: Sans-serif moderna para legibilidade
- **Ícones**: React Icons para consistência

### Experiências Chave
- **Emoção da Surpresa**: Animações sutis ao "abrir" o box virtual
- **Transparência**: Explicações visuais do processo de sorteio
- **Confiança**: Badges de "Mais Vendido", "Premium", avaliações visíveis
- **Facilidade**: Fluxo de checkout simplificado, poucos passos
#### Seções da Home Page
- **Hero Carousel**: Carrossel em altura total da tela com banners promocionais
- **Coleções**: Grid de 4 colunas com Nacional, Internacional, Seleções e Premium
- **Como Funciona**: Seção explicativa em 3 passos
- **Escolha Seu Box**: Formulário interativo para configurar preferências
- **Box com a Galera**: Seção sobre comprar com amigos e grupos
- **Catálogo**: Produtos disponíveis com filtros
### Responsividade
- Design mobile-first
- Navegação touch-friendly
- Imagens otimizadas para diferentes dispositivos

## Regras de Negócio

### Sorteio de Camisas
1. Filtrar camisas por categoria e tamanho
2. Excluir times especificados pelo cliente
3. Verificar estoque disponível
4. Seleção aleatória entre opções válidas
5. Decremento automático do estoque

### Pedidos
- Status: Pendente → Pago → Em Processamento → Enviado → Entregue
- Notificações automáticas em cada mudança de status
- Possibilidade de cancelamento até o envio

### Estoque
- Controle por camisa individual
- Alertas de baixo estoque
- Bloqueio de vendas quando indisponível

## Próximos Passos

1. Implementar integração completa com Stripe
2. Desenvolver painel admin
3. Adicionar sistema de avaliações
4. Implementar notificações por WhatsApp
5. Otimizar performance e SEO
6. Adicionar testes automatizados

## Como Executar

1. Instalar dependências: `npm install`
2. Configurar variáveis de ambiente (.env.local)
3. Executar migrações do Prisma: `npx prisma migrate dev`
4. Iniciar servidor: `npm run dev`