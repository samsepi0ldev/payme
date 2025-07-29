# 🧠 Projeto: PayMe App

> Documentação pessoal de tarefas e progresso

---

## 🚀 Objetivos do Projeto

- [x] Criar CRUD de clientes
- [x] Criar CRUD de vendas (débitos)
- [x] Criar CRUD de pagamentos
- [x] Implementar cálculo automático de dívidas (venda - pagamento)
- [x] Tela de resumo por cliente
- [x] Filtro por data, status (pendente/liquidado), tipo (cliente/venda)
- [x] Animações com `react-native-reanimated`
- [x] BottomSheet customizado
- [ ] Implementar toast de criado, deletado e editado os dados

---

## ✅ Features

### 📂 Customers

- [x] Listagem de clientes
- [x] Formulário para criação e edição
- [x] Deletar cliente com confirmação
- [x] Exibir total de débito
- [x] Buscar cliente por nome

### 💳 Debits (Vendas)

- [x] Listagem de débitos
- [x] Criar débito vinculado a cliente
- [x] Editar e excluir débito
- [x] Listar débitos com status (pendente, liquidado)
- [x] Marcar como pago (auto atualização)

### 💰 Payments

- [x] Registrar pagamento vinculado ao débito
- [x] Validar que pagamento não ultrapassa o débito
- [x] Histórico de pagamentos por cliente

---

## 📅 Filtros & UI

- [x] Filtro por período (data inicial/final)
- [x] Filtro por status (pendente, pago)
- [x] Filtro por entidade (cliente, débito, todos)
- [x] Implementações das pesquisas
- [ ] Validações em todos formulários

---

## ⚙️ Técnicas & Infra

- [x] Expo Router
- [x] React Query
- [x] Drizzle ORM + SQLite
- [x] Tipagem com TypeScript
- [ ] Deploy com EAS

---

## 🧪 Testes

- [x] Testar fluxo de criação/edição de cliente
- [x] Testar cálculo de débito total
- [ ] Testar filtros aplicados corretamente

---

## 📝 Anotações / Dúvidas

- [x] Como invalidar múltiplas queries ao mesmo tempo
- [x] Como animar `backdrop` com `useSharedValue`
- [ ] Implementar função para fechar bottom sheet
- [ ] Criar a parte view-model para os estados

---

## 📌 Próximas Tarefas

- [x] Montar view `CustomerDetails` com gráfico de débito
- [x] Organizar `services/` e `features/` para manter isolamento do `debits` pendent o view model
- [x] Organizar `services/` e `features/` para manter isolamento do `customer`
- [ ] Verificar porque componente Empty nao esta sendo exibido quando nao ah dados
- [x] Implementar os Gráficos
- [x] Separar os componentes de criação e de edição em formulários
- [x] Concertar o porque do keyboard nao levantar a view junto quando exibido
- [x] Concertar o layout shift no SafeAreaView

## 📌 Lembrete

- [x] Nao esquecer os logs na aplicação
- [x] Organizar imports
