describe('Testes DairyApp', () => {


  it('Login com sucesso', () => {

    cy.visit('https://dairyapp.ai/login')

    cy.get('[name="email"]')
      .type('ellen@commandix.tech')

    cy.get('[name="password"]')
      .type('Senha@123')

    cy.get('[type="submit"]')
      .click()

    cy.url()
      .should('include', 'profile')

  })



  describe('Perfil do usuário', () => {


    beforeEach(() => {

      cy.visit('https://dairyapp.ai/login')


      cy.get('[name="email"]')
        .type('ellen@commandix.tech')


      cy.get('[name="password"]')
        .type('Senha@123')


      cy.get('[type="submit"]')
        .click()


      cy.url()
        .should('include', 'profile')

    })



    it('Deve acessar perfil do usuário', () => {


      cy.get(':nth-child(1) > .mb-6 > .inline-flex')
        .click()


      cy.contains('Perfil do Usuário')
        .should('be.visible')


    })



    it('Campos devem impedir alteração antes de habilitar edição', () => {


      cy.get('[name="firstName"]')
        .should('have.attr', 'readonly')


      cy.get('[name="firstName"]')
        .invoke('val')
        .then((valorOriginal) => {


          cy.get('[name="firstName"]')
            .should('have.value', valorOriginal)



        })

    })
    it('Deve permitir alteração após liberar edição', () => {


      cy.contains('Liberar edição')
        .click()


      cy.get('[name="firstName"]')
        .should('not.have.attr', 'readonly')


      cy.get('[name="firstName"]')
        .clear()
        .type('Novo Nome')


      cy.get('[name="firstName"]')
        .should('have.value', 'Novo Nome')



    })
    it('Deve salvar alteração do nome após liberar edição', () => {


      cy.contains('Liberar edição')
        .click()


      cy.get('[name="firstName"]')
        .clear()
        .type('Nome Teste')

      cy.get('[name="number"]')
        .type('123')

      cy.intercept('PATCH', '**/users/**')
        .as('salvarPerfil')

      cy.contains('Salvar Alterações')
        .click()

      cy.wait('@salvarPerfil')

      cy.reload()


      cy.get('[name="firstName"]')
        .should('have.value', 'Nome Teste')


    })
    it('E-mail deve permanecer bloqueado mesmo em edição', () => {


      cy.contains('Liberar edição')
        .click()


      cy.get('[name="email"]')
        .should('have.attr', 'readonly')


    })
    it('Deve descartar alterações feitas no perfil', () => {


      cy.contains('Liberar edição')
        .click()


      cy.get('[name="firstName"]')
        .clear()
        .type('Nome Alterado')


      cy.contains('Descartar')
        .click()


      cy.get('[name="firstName"]')
        .should('have.value', 'Teste')


    })
  })



  describe('Cadastro', () => {


    it('Cadastro com senha de menos 8 caracteres', () => {


      cy.visit('https://dairyapp.ai/register')


      cy.get('[name="name"]')
        .type('Testepessoal')


      cy.get('[name="email"]')
        .type('teste@gmail.com')


      cy.get('[name="password"]')
        .type('Ab1@')


      cy.get('[name="confirmPassword"]')
        .type('Ab1@')


      cy.get('#terms')
        .click()


      cy.get('[type="submit"]')
        .click()


      cy.get(':nth-child(3) > .text-xs')
        .should('be.visible')
        .and('contain', '8 caracteres')


    })



    it('Cadastro com senha sem letra maiúscula', () => {


      cy.visit('https://dairyapp.ai/register')


      cy.get('[name="name"]')
        .type('Testepessoal')


      cy.get('[name="email"]')
        .type('teste@gmail.com')


      cy.get('[name="password"]')
        .type('senha@123')


      cy.get('[name="confirmPassword"]')
        .type('senha@123')


      cy.get('#terms')
        .click()


      cy.get('[type="submit"]')
        .click()


      cy.get(':nth-child(3) > .text-xs')
        .should('be.visible')
        .and('contain', 'com letra maiúscula')


    })


  })


})