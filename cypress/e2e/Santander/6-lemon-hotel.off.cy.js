/// <reference types="cypress"/>



describe('lemonHotelOff', () =>{
    Cypress._.times(1, () => {
    beforeEach(() =>{
    
     cy.visit('open.mtw');
    
        })
    
     it('solicitacaoHotel', () =>{
    
        cy.senha();
        //cy.loginLemon('QA','rtelloli','Eloah@270812')
        cy.contains('button', 'Entrar').click()
        cy.contains('h3', 'Viagens').click();
        cy.get('.introjs-skipbutton').click()
        cy.contains('button', 'Hotel').click()
        cy.get('.ui-autocomplete > .ng-tns-c34-30').type('São Paulo');
        cy.contains('span', 'SAO PAULO - SP - Brasil').click();
        cy.dataInEOutHotelOff(); // variavel data de check-in e check-out
        cy.get(':nth-child(1) > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left').click();
        cy.scrollTo(0, 5000);
        cy.get(':nth-child(37) > .ng-tns-c34-98').click();
        cy.get('[style="padding-right: 0px;"] > .ng-untouched').type('Solicito cotação no hotel Camlambresa, por favor no térreo, porque em caso de incêndio eu consigo fugir com mais facilidade')
        cy.get('[style="padding: 10px;"] > .p-justify-end > .ui-button-rounded').click();
        cy.scrollTo(0, 5000);
        cy.on('span:class="padrao font-24"', (str) =>{
            expect(str).to.equals('RICARDO ARNALDO DE OLIVEIRA TELLOLI')
        })
        cy.contains('button', 'Prosseguir').should('be.visible')
        cy.get('.button-prosseguir > .ui-button-text').click()
        cy.get('.p-col > .p-grid > .padrao').should('be.visible')
        cy.on('.p-col > .p-grid > .padrao', (str) =>{
            expect(srt).to.equal('RICARDO ARNALDO DE OLIVEIRA TELLOLI');
    
        })
        cy.get('[_ngcontent-c40=""][novalidate=""] > :nth-child(1) > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
        cy.get('[ng-reflect-label="Código"] > .lmt-input-field > .ui-inputgroup > .ng-pristine')
            .type('55142525')
        cy.get('[style="min-height: 325px;"] > .p-grid > .ui-button-primary > .ui-button-text').click()
        cy.get('.ui-icon-add-circle-outline').click()
        cy.get('div[_ngcontent-c40=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine > .ui-dropdown > .ui-dropdown-label')
            .click()
        cy.get(':nth-child(2) > .ui-dropdown-item > .ng-star-inserted').click()
        cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine').type('Reunião interna na sede')
        cy.contains('button', 'Concluir').click()
        cy.contains('button', 'Aceitar').click()
    })
    it('cancelamentoAereoOff', () =>{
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
     //acionar o botão ok e cancelamento de reserva