# 📚 Biblioteca Digital

A Biblioteca Digital é uma aplicação web desenvolvida para organizar e consultar um catálogo de livros. O sistema permite pesquisar obras, filtrar por gênero, realizar empréstimos, devolver livros e acompanhar as atividades realizadas.

Projeto desenvolvido como Trabalho 02 da disciplina de Programação e Tecnologias para Aplicações Cliente 2 (PTAC2_2), do Instituto Federal de Mato Grosso do Sul (IFMS).

## 🚀 Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS v4
- shadcn/ui
- Lucide React

## ✨ Funcionalidades

- Catálogo com 10 livros.
- Pesquisa por título ou autor.
- Filtro por gênero.
- Empréstimo e devolução de livros.
- Contador de empréstimos ativos.
- Reserva de livros por e-mail.
- Consulta de disponibilidade.
- Alternância entre tema claro e escuro.
- Painel de atividades recentes.
- Interface responsiva para computadores e celulares.

## 💻 Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/jhota08/biblioteca-digital.git
```

2. Entre na pasta:

```bash
cd biblioteca-digital
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o projeto:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal.

## ⚙️ Decisões técnicas

- Os dados dos livros foram organizados em um módulo separado (`books.js`).
- O `useState` controla os estados da aplicação.
- O método `filter()` é utilizado para pesquisar e filtrar os livros.
- O `useEffect` controla a inscrição e o cancelamento de eventos.
- O `eventBus.js` permite a comunicação entre os componentes por meio do padrão Observer.
- Os componentes foram organizados para facilitar a manutenção do projeto.

## 🔄 Event Loop

O Event Loop organiza a execução das tarefas do JavaScript.

A ordem de prioridade é:

1. **Call Stack:** executa os códigos síncronos.
2. **Microtasks:** executadas após a Call Stack ficar vazia, como Promises.
3. **Macrotasks:** executadas posteriormente, como `setTimeout()`.

Exemplo de ordem de execução:

```text
1. Código síncrono
2. Microtasks
3. Macrotasks
```

## 👀 Padrão Observer

O padrão Observer foi utilizado no painel de atividades para atualizar as informações conforme as ações realizadas na aplicação.

O arquivo `eventBus.js` permite emitir eventos (`emit`), realizar inscrições (`on`) e cancelar inscrições (`off`).

**Funcionamento:**

```text
Ação do usuário
      ↓
   eventBus
      ↓
Emissão do evento
      ↓
 ActivityPanel
      ↓
Atualização das atividades
```

## 📸 Capturas de tela

### Versão Desktop — Tema Claro
![Desktop](https://raw.githubusercontent.com/jhota08/biblioteca-digital/main/desktop.png)

### Versão Mobile — Tema Claro

![Mobile](https://raw.githubusercontent.com/jhota08/biblioteca-digital/main/mobile.png)


### Versão Desktop — Tema Escuro

![Tema Escuro](https://raw.githubusercontent.com/jhota08/biblioteca-digital/main/dark-mode.png)

## 📝 Histórico de commits

O desenvolvimento foi realizado em etapas, com alterações registradas no GitHub.

[Visualizar histórico de commits](https://github.com/jhota08/biblioteca-digital/commits/main)

## 👩‍💻 Autoria

**Jhoana Batista Julião**

Instituto Federal de Mato Grosso do Sul (IFMS)

Disciplina: PTAC2_2

Trabalho 02 — Biblioteca Digital