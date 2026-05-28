describe('Testes DairyApp', () => {

  beforeEach(() => {

    cy.visit('https://dairyapp.ai/login')

  })

  it('Login com sucesso', () => {

    cy.get('[name="email"]')
      .type('ellen@commandix.tech')

    cy.get('[name="password"]')
      .type('Senha@123')

    cy.get('[type="submit"]')
      .click()

  })

  it('Deve acessar perfil do usuário', () => {

    cy.get('[name="email"]')
      .type('ellen@commandix.tech')

    cy.get('[name="password"]')
      .type('Senha@123')

    cy.get('[type="submit"]')
      .click()

    cy.wait(5000)

    cy.get(':nth-child(1) > .mb-6 > .inline-flex')
      .click()

  })

})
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
it.only('Cadastro com senha sem letra maiúscula', () => {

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