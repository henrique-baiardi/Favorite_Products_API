# 📦 Favorite Products API

API para gerenciar produtos favoritos de usuários, construída com **AdonisJS 6**, **TypeScript** e validação com **VineJS**.  
Permite criar, listar e remover favoritos, garantindo que um mesmo usuário não adicione o mesmo produto mais de uma vez.

---

## 🚀 Tecnologias Utilizadas

- [AdonisJS 6](https://adonisjs.com/) - Framework Node.js
- [TypeScript](https://www.typescriptlang.org/) - Tipagem estática
- [VineJS](https://vinejs.dev/) - Validação de dados
- [MySQL](https://www.mysql.com/) - Banco de dados relacional
- [Lucid ORM](https://docs.adonisjs.com/guides/database/introduction) - ORM para manipulação de dados
- [Docker](https://www.docker.com/) - Tecnologia de conteinerização

---

## 🚀 Funcionalidades

- **Gerenciamento de Usuários**
  - Criar, listar, atualizar e remover usuários.
  - Validação para e-mails únicos.
  - Criptografia de senhas.
- **Gerenciamento de Produtos Favoritos**
  - Adicionar produto aos favoritos de um usuário.
  - Evitar duplicidade (mesmo produto não pode ser favorito do mesmo usuário mais de uma vez).
  - Listar favoritos de um usuário.
  - Remover produtos dos favoritos.

---

## 📦 Instalação - Setup

```bash
$ npm install
$ npm init
```

## 📦 Configuração do ambiente

Crie o arquivo .env baseado no .env.example:

```bash
cp .env.example .env
```

## 🐳 Executando com Docker

Este projeto possui configuração para rodar o Banco de dados por Docker.

```bash
docker compose up -d
```

## 📦 Rodar as migrations e seed

```bash
node ace migration:run
```

Para popular o banco com a seed usar o comando:

```bash
node ace db:seed --files ./database/seeders/user_seeder.ts

```

Nesse projeto para facilitar o testes criei uma seed com o usuario admin

```bash
{
    fullName: 'Admin User',
    email: 'Adimin@user.com',
    password: 'admin',
}
```

## 🚀 Rodando localmente

```bash
npm run dev
```

## Rotas

Para acessar as demais rotas é necessario passar pela rota de sessão e gerar um token de acesso.

- POST http://localhost:3333/session

```bash
# Exemplo de uso
{
    "email": "Adimin@user.com",
    "password": "admin123"
}

# Exemplo de retorno
{
    "type": "bearer",
    "token": "oat_NA.VlEzU0owY3Q1WUdjbXRxY1l5YjE5dVZMaWYyOGxESzlHYjN0ZUtRUDI0MjI2ODU1NTE"
}

# Exemplo de retorno de error para acessar rotas sem Token

```

### Para Criar, visualizar, editar e remover clientes:

- POST /user

```bash
# Exemplo de uso
{
    "fullName": "teste 1234",
    "email": "teste@teste.com",
    "password": "abc123"
}

# Exemplo de retorno
{
    "fullName": "teste 1234",
    "email": "teste@teste.com",
    "createdAt": "2025-08-11T14:13:44.525+00:00",
    "updatedAt": "2025-08-11T14:13:44.525+00:00",
    "id": 3
}
```

### Para vizializar o Cliente:

-Get /user/:id

```bash

# Exemplo de retorno para o userId 1
{

    "id": 1,
    "email": "Adimin@user.com",
    "createdAt": "2025-08-11T01:42:39.000+00:00",
    "updatedAt": "2025-08-11T03:09:09.000+00:00",
    "favorites": []
}
```

-Put /user/:id

```bash
# Exemplo de uso para userId 1
{
    "fullName": "Admin 2",
    "email": "Adimin@user.com",
    "password": "adonis123"
}

# Exemplo de retorno
{
    "id": 1,
    "email": "Adimin@user.com",
    "token": null,
    "createdAt": "2025-08-11T01:42:39.000+00:00",
    "updatedAt": "2025-08-11T14:21:58.212+00:00",
    "fullName": "Admin 2"
}
```

### 🛠 Para Vizualizar seus Favoritos:

- GET /favorite/:id

```bash
# Exemplo de retorno para userId 1
[
    {
        "id": 1,
        "title": "Mens Casual Premium Slim Fit T-Shirts ",
        "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
        "price": 22.3,
        "review": 4.1
    },
    {
        "id": 2,
        "title": "Mens Cotton Jacket",
        "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
        "price": 55.99,
        "review": 4.7
    },
    {
        "id": 3,
        "title": "Mens Casual Slim Fit",
        "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
        "price": 15.99,
        "review": 2.1
    }
]
```

## ✅ Validações Gerais

- userId sempre será unico.
- o email do user sempre será unico.
- Não é possível adicionar o mesmo produto para o mesmo usuário mais de uma vez.

## Autor

Feito por Henrique Baiardi de Mendonça
