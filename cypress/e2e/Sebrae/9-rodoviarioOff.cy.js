/// <reference types="cypress"/>




describe('lemonRodoviarioOff', () =>{
    Cypress._.times(1, () => {    
    beforeEach(() =>{
    
        cy.visit('open.mtw');
    
        })
    
    it('solicitacaoHRodoviario', () =>{
        cy.senha();
        //cy.loginLemon('QA','rtelloli','Eloah@270812')
        cy.contains('button', 'Entrar').click()
        cy.contains('h3', 'Viagens').click();
        cy.get('.introjs-skipbutton').click()
        cy.contains('button', 'Rodoviário').click()
        cy.dataInOutRodoviarioOff()
        cy.get('lmt-produto-rodoviario-online > :nth-child(1) > #pesquisar > .botoes-acoes > .ui-button-secondary')
                .contains('Pedir cotação off line')
                .parent()
            cy.get('lmt-produto-rodoviario-online > :nth-child(1) > #pesquisar > .botoes-acoes > .ui-button-secondary')
                .click()
            cy.get('[class*="ng-tns-c45-40 ui-dropdown-label ui-inputtext ui-corner-all ui-placeholder ng-star-inserted"]').click()
            cy.get(':nth-child(3) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.get('[class*="ng-tns-c45-41 ui-dropdown-label ui-inputtext ui-corner-all ui-placeholder ng-star-inserted"]').click()
            cy.contains('span', 'Meio').click()
            cy.get('[class*="ng-tns-c45-42 ui-dropdown-label ui-inputtext ui-corner-all ui-placeholder ng-star-inserted"]').click()
            cy.contains('span', 'Janela').click()
            cy.get('[class*="ng-tns-c45-79 ui-dropdown-label ui-inputtext ui-corner-all ui-placeholder ng-star-inserted"]').click()
            cy.get(':nth-child(20) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.get('[class*="ng-tns-c45-80 ui-dropdown-label ui-inputtext ui-corner-all ui-placeholder ng-star-inserted"]').click()
            cy.get(':nth-child(48) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.get('.textarea-offline').type('Solicito uma reserva de ônibus para, se possível em um ônibus que tenha rede.')
            cy.get('[class*="ui-button-primary botao-solicitar ng-star-inserted"]')
                .contains('Solicitar orçamento')
                .parent()
            cy.get('[class*="ui-button-primary botao-solicitar ng-star-inserted"]').click()
            cy.get('.p-col > .p-grid > .padrao')
                .contains('Ricardo Telloli')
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
            
        
                
        
            // cy.dataInEOutHotelOff(); // variavel data de check-in e check-out
            //  cy.get(':nth-child(1) > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left').click();
            //  cy.scrollTo(0, 5000);
            // cy.get(':nth-child(37) > .ng-tns-c33-97').click();
        
            })
            it('cancelamentoRoOff', () =>{
                cy.senha();
              //  cy.loginLemon('QA','rtelloli','Eloah@270812')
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
            
            
        

  