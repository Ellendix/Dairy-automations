describe('Testes de Login', () => {
  it('Login com sucesso', () => {
    cy.visit('https://dairyapp.ai/login')
    cy.get('[name="email"]').type('ellen@commandix.tech')
    cy.get('[name="password"]').type('Senha@123')
    cy.get('[type="submit"]').click()
  })

  it.only('Login com falha', () => {
    cy.visit('https://dairyapp.ai/login')
    cy.get('[name="email"]').type('ellen@commandix.tech')
    cy.get('[name="password"]').type('senha@123')
    cy.get('[type="submit"]').click()
    cy.get('.grid > .font-semibold').should('contain', 'Ocorreu um erro.')
  })

})
