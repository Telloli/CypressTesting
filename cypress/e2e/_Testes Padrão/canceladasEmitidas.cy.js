/// <reference types="cypress"/>



describe('cancelarEmitido', () =>{
    Cypress._.times(1, () => {
        beforeEach(() =>

        cy.visit('open.mtw'))



            it('cancelamentos', () =>{

                cy.loginLemon('lemont')
                cy.get('li[id="ui-id-12"]').click()
              //  cy.contains('button', 'Entrar').click()
              //  cy.get('id="identifierId"').type('r')
            })

    
    })

})
