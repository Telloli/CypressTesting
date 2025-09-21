/// <reference types="cypress"/>



describe('loemonAereo', () =>{

    Cypress._.times(1, () => {  
        beforeEach(() =>
        
        cy.visit('open.mtw'))

        
        it('solicitacaoAereoOn', () =>{
            cy.senha();
           // cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.contains('h3', 'Viagens').click()
            cy.get('.introjs-skipbutton').click()
        // cy.get('#pesquisar > .label-encontre-voo')
        //     .contains('Encontre o seu vôo')
            //        .parent()
            //            .find('[class="p-col label-encontre-voo ng-star-inserted"]')
            cy.get('[class*="ng-tns-c34-60 ui-inputtext ui-widget ui-state-default ui-corner-all ui-autocomplete-input ng-star-inserted"]')
                .type('CGH')
            cy.contains('( CGH ) SAO PAULO - SP - Brasil - Congonhas').should('be.visible')
            cy.get('.ui-autocomplete-items > :nth-child(2) > .ng-tns-c34-60').click()
            cy.get('[class*="ng-tns-c34-61 ui-inputtext ui-widget ui-state-default ui-corner-all ui-autocomplete-input ng-star-inserted"]')
                .type('SDU')
            cy.contains('( SDU ) RIO DE JANEIRO - RJ - Brasil - Santos Dummont').should('be.visible')
            cy.get('.ui-autocomplete-items > :nth-child(1) > .ng-tns-c34-61').click()
            cy.dataInEOutAereoOff(); // variavel data de check-in e check-out tanto para on quanto para off
            cy.get(':nth-child(5) > .ui-datepicker-current-day > .ui-state-default > .ng-star-inserted').click()
            cy.contains('Pesquisar').should('be.visible')
            cy.contains('button', 'Pesquisar').click()
            cy.wait(10000)
            cy.get('[tipo="ida"] > :nth-child(1) > :nth-child(1) > [header="lista.filtrar"] > .panel-content > [ng-reflect-label="Preço"] > .content > .p-col.ng-star-inserted > .p-grid.p-col > [ng-reflect-name="comBagagem"] > .ng-star-inserted')
                .click()
            cy.contains('button', 'Selecionar').click()
            cy.get('[tipo="volta"] > :nth-child(1) > div.p-col-9 > :nth-child(1) > :nth-child(3) > p-dataview.ng-star-inserted > .ui-dataview > .ui-dataview-content > .ui-g > :nth-child(2) > .div-tarifas > .com-bagagem > :nth-child(4) > .ui-button-rounded > .ui-button-text')
                .click()
            cy.contains('button', 'Adicionar à viagem').click()
        // cy.contains('button', 'Prosseguir com a Reserva').click()
            cy.get('p')
            .contains('Você escolheu a menor tarifa!')
                .should('be.visible')
            cy.contains('button', 'Reservar').click()
            cy.wait(45000)
        // cy.contains('button', 'Aceitar').click()
        // cy.wait(45000)
            cy.contains('Conheça nosso aplicativo Lemontech, ele vai melhorar sua experiência em suas viagens.').should('be.visible')
        //  cy.wait(8000)
            cy.contains('button', 'Prosseguir').click()
            cy.get('.p-col-8 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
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
            cy.loginLemon('QA','rtelloli','Eloah@270812')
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