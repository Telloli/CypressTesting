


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
            cy.contains('button', 'Traslado').click()
            cy.origemDestinoDataHoraTrasladoIdaVolta()
            cy.get('.botoes-acoes > .ui-button-primary > .ui-button-text')
                .contains('Pedir cotação off line')
                .parent()
                .click()
            cy.get('p-footer > .p-grid > .ui-button-rounded')
                .click()
            cy.get('.button-prosseguir')
            .contains('Prosseguir')
            .click()
            cy.get('[_ngcontent-c40=""][novalidate=""] > :nth-child(1) > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
            cy.get('[ng-reflect-label="Código"] > .lmt-input-field > .ui-inputgroup > .ng-pristine')
                    .type('55142525')
            cy.get('[style="min-height: 325px;"] > .p-grid > .ui-button-primary > .ui-button-text').click()
            cy.get('.ui-icon-add-circle-outline').click()
            cy.get('div[_ngcontent-c40=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine > .ui-dropdown > .ui-dropdown-label')
            .click()
            cy.get(':nth-child(2) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine').type('Reunião interna na central')
            cy.contains('button', 'Concluir').click()
            cy.contains('button', 'Aceitar').click()



        })
        it('cancelamentoTrasladoOff', () =>{
            cy.senha();       
           // cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.contains('h3', 'Minhas Solicitações').click()
            cy.get(':nth-child(3) > .card-geral > .card-geral-left > :nth-child(1) > .p-col-10 > [style="height: calc(161px - 25px);"] > .p-col-12.p-grid > :nth-child(1) > small')
                .contains('Ricardo Telloli')
                .parent()
            
            cy.contains('button', 'Cancelar SV').click()
            cy.wait(5000)
            cy.get('.ui-dropdown-label').click()
            cy.get(':nth-child(4) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.contains('button', 'Confirmar').click()
            })    

    })
})