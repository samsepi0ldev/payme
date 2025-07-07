# 🧠 Projeto: PayMe App

> Documentação pessoal de tarefas e progresso

---

## 🚀 Objetivos do Projeto

- [ ] Criar CRUD de clientes
- [x] Criar CRUD de vendas (débitos)
- [ ] Criar CRUD de pagamentos
- [ ] Implementar cálculo automático de dívidas (venda - pagamento)
- [x] Tela de resumo por cliente
- [ ] Filtro por data, status (pendente/liquidado), tipo (cliente/venda)
- [x] Animações com `react-native-reanimated`
- [x] BottomSheet customizado
- [ ] Adicionar testes

---

## ✅ Features

### 📂 Customers

- [x] Listagem de clientes
- [x] Formulário para criação e edição
- [x] Deletar cliente com confirmação
- [x] Exibir total de débito
- [ ] Buscar cliente por nome

### 💳 Debits (Vendas)

- [x] Criar débito vinculado a cliente
- [x] Editar e excluir débito
- [ ] Listar débitos com status (pendente, liquidado)
- [ ] Marcar como pago (auto atualização)

### 💰 Payments

- [ ] Registrar pagamento vinculado ao débito
- [ ] Validar que pagamento não ultrapassa o débito
- [ ] Histórico de pagamentos por cliente

---

## 📅 Filtros & UI

- [ ] Filtro por período (data inicial/final)
- [ ] Filtro por status (pendente, pago)
- [ ] Filtro por entidade (cliente, débito, todos)

---

## ⚙️ Técnicas & Infra

- [x] Expo Router
- [x] React Query
- [x] Drizzle ORM + SQLite
- [x] Tipagem com TypeScript
- [ ] Deploy com EAS

---

## 🧪 Testes

- [ ] Testar fluxo de criação/edição de cliente
- [ ] Testar cálculo de débito total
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
- [ ] Organizar `services/` e `features/` para manter isolamento do `customer`

