describe('trasladoOff', () =>{
   
    Cypress._.times(1, () => { 
        beforeEach(() =>{
    
        cy.visit('open.mtw');
        cy.viewport(1800, 900)
        
    
        })
    
        it('solicitacaoHRodoviarioOn', () =>{
            cy.senha();
          //  cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.contains('h3', 'Viagens').click();
            cy.get('.introjs-skipbutton').click()
            cy.contains('button', 'Outro').click()
            cy.get('.input-textarea')
                .type('Solicito serviço para auxilio da renovação de passaporte')
            cy.dataInEOutOutrosOff()
            cy.contains('span', 'Pedir cotação off line').click()

    
        })
    })  
})            