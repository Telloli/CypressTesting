/// <reference types="cypress"/>



describe('carroOff', () =>{
        
    Cypress._.times(1, () => {
    beforeEach(() =>{
     
        cy.visit('open.mtw');
        cy.viewport(2000,900)
    
        })
    
        it('solicitacaoCarroOff', () =>{
            cy.senha();
            //cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.contains('h3', 'Viagens').click();
            cy.get('.introjs-skipbutton').click()
            cy.contains('button', 'Carro').click()
            //  cy.get('[style="margin: 0"] > :nth-child(2) > .ng-untouched > .ui-radiobutton > .ui-radiobutton-box').click()
            cy.dataHoarioInOutCarroDevolucaoMesmoLocal()
            cy.get(':nth-child(3) > .p-grid > .ui-button-secondary > .ui-button-text').click()
            cy.get('[style="padding-right: 0px;"] > .ng-untouched')
                .type('Solicito cotação carro intermediário com ar, direção e cambio automático naquele precinho')
            cy.get('[style="padding: 10px;"] > .p-justify-end > .ui-button-rounded').click()
            cy.get('[class*="padrao font-24"]')
                    .contains('Ricardo Telloli')
                    .should('be.visible')
            cy.contains('button','Adicionar Carro').click()
            cy.get('[style="margin: 0"] > :nth-child(2) > .ng-untouched > .ui-radiobutton > .ui-radiobutton-box').click()
            cy.dataHoarioInOutCarroDevolucaoOutroLocal()
            cy.get(':nth-child(3) > .p-grid > .ui-button-secondary > .ui-button-text').click()
            //   cy.contains('CAMPINAS - SP - Brasil - ( Cidade )').should('be.visible')
            cy.get('[style="padding-right: 0px;"] > .ng-valid')
                .type('Solicito cotação carro intermediário com ar, direção e cambio automático naquele precinho')
            cy.get('[style="padding: 10px;"] > .p-justify-end > .ui-button-rounded').click()
            cy.get('[class*="padrao font-24"]')
                    .contains('Ricardo Telloli')
                    .should('be.visible')
            cy.contains('button', 'Prosseguir').click()
            cy.get('.p-col-8 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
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
            it('cancelamentoCarroOff', () =>{
                cy.senha();
            //    cy.loginLemon('QA','rtelloli','Eloah@270812')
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