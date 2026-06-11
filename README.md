## Testes Automatizados — DairyApp

Este projeto possui testes automatizados cobrindo fluxos críticos da plataforma DairyApp, utilizando Cypress para validações de interface e API.

### 1. Testes de Login

**Arquivo:** `spec.cy.js`

#### Casos cobertos

* Login com credenciais válidas
* Validação de redirecionamento após login bem-sucedido
* Confirmação de acesso à área autenticada do usuário

#### Impacto

Garante que o usuário consiga acessar corretamente a aplicação e que o fluxo principal de autenticação esteja funcional.

#### Risco mitigado

* Quebra no fluxo de login
* Falha de autenticação
* Redirecionamento incorreto após login
* Bloqueio indevido de usuário válido

---

### 2. Perfil do Usuário

**Arquivo:** `spec.cy.js`

#### Casos cobertos

* Acesso à tela de perfil do usuário
* Validação de campos bloqueados antes de liberar edição
* Liberação de edição dos campos do perfil
* Alteração do nome do usuário
* Salvamento das alterações realizadas
* Validação de persistência após recarregar a página
* Garantia de que o e-mail permanece bloqueado mesmo em modo de edição
* Descarte de alterações feitas no perfil

#### Impacto

Valida que o usuário consegue visualizar e editar dados permitidos do perfil, mantendo protegidas informações sensíveis, como e-mail.

#### Risco mitigado

* Alteração indevida de dados bloqueados
* Falha ao salvar dados do perfil
* Perda de informações após reload
* Edição indevida de e-mail
* Problemas no controle de modo leitura/edição

---

### 3. Cadastro de Usuário

**Arquivo:** `spec.cy.js`

#### Casos cobertos

* Cadastro com senha menor que 8 caracteres
* Cadastro com senha sem letra maiúscula
* Validação de mensagens de erro para regras de senha
* Validação de aceite dos termos antes do envio

#### Impacto

Garante que as regras mínimas de segurança de senha sejam aplicadas no cadastro.

#### Risco mitigado

* Criação de conta com senha fraca
* Falha de validação no frontend
* Cadastro com dados inválidos
* Inconsistência nas mensagens de erro

---


## Tecnologias utilizadas

* Cypress
* JavaScript
* Testes E2E
* Testes de API com `cy.request`
* Interceptação de requisições com `cy.intercept`

## Observação

Os testes automatizados cobrem fluxos essenciais da aplicação, incluindo autenticação, cadastro, perfil do usuário. A cobertura pode ser expandida futuramente para planos, checkout, uso de tokens, IA Chat e regras de segurança.

