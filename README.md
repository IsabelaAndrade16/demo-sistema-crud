# 💻 Demo Sistema CRUD - Dashboard Front-End

Uma aplicação web Front-End responsiva desenvolvida para demonstrar habilidades em estruturação de interfaces, controle de estado, simulação de autenticação e manipulação de dados em tempo real.

## 🎯 O Projeto

Este projeto simula um painel de gestão completo (SaaS). Ele conta com uma Landing Page de apresentação, um sistema de Login com proteção de rotas e um Dashboard administrativo onde é possível gerenciar clientes através de um CRUD completo (Create, Read, Update, Delete) utilizando o armazenamento do próprio navegador.

## 🚀 Funcionalidades

* **Landing Page Responsiva:** Apresentação do sistema e FAQ interativo.
* **Autenticação Simulada:** Tela de login com validação de credenciais e funcionalidade de mostrar/ocultar senha.
* **Proteção de Rotas:** Redirecionamento automático caso um usuário não logado tente acessar o painel.
* **CRUD Completo:** Cadastro, leitura, edição e exclusão de clientes.
* **Busca Dinâmica:** Filtro de pesquisa em tempo real na tabela de clientes.
* **Estatísticas em Tempo Real:** Contador automático do total de clientes cadastrados.
* **Persistência de Dados:** Uso do `LocalStorage` para manter os dados salvos mesmo após recarregar a página.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica.
* **CSS3:** Estilização customizada (variáveis, gradientes, hover states).
* **Bootstrap 5:** Componentes de interface (Modais, Cards, Accordion, Inputs) e sistema de grid responsivo.
* **Bootstrap Icons:** Ícones vetoriais.
* **JavaScript (ES6+) & jQuery:** Manipulação do DOM, lógica do CRUD, escuta de eventos e filtros.

## ⚙️ Como testar o projeto

Você pode testar este projeto de duas formas:

**Opção 1: Rodando localmente na sua máquina**
1. Faça o clone deste repositório ou baixe o arquivo ZIP.
2. Extraia os arquivos em uma pasta.
3. Dê um duplo clique no arquivo `index.html` para abri-lo no seu navegador.

**Opção 2: Acesso ao Sistema (Credenciais de Teste)**
Para acessar o Dashboard protegido, clique em "Entrar no Sistema" e utilize os dados abaixo:
* **E-mail:** admin@admin.com
* **Senha:** 123456

## 📁 Estrutura de Arquivos

├── css/
│   └── style.css       (Estilos customizados)
├── index.html          (Landing Page)
├── login.html          (Tela de Autenticação)
├── dashboard.html      (Painel Administrativo e Tabela)
├── app.js              (Lógica de Login, Rotas e CRUD)
└── README.md           (Documentação do projeto)
