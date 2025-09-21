/// <reference types="cypress"/>


describe('carroOn', () =>{
    Cypress._.times(1, () => {    
    beforeEach(() =>{
    
        cy.visit('open.mtw');
        cy.viewport(2000,900)
    
        })
    
    it.only('solicitacaCarroOn', () =>{
        cy.senha();
        //cy.loginLemon('QA','rtelloli','Eloah@270812')
        cy.contains('button', 'Entrar').click()
        cy.contains('h3', 'Viagens').click();
        cy.get('.introjs-skipbutton').click()
        cy.get('.dropdown-multi-agencia > .ui-inputwrapper-filled > .ui-dropdown > .ui-dropdown-trigger > .ui-dropdown-trigger-icon').click()
        cy.get('[ng-reflect-selected="false"] > .ui-dropdown-item > .ng-star-inserted').click()
        cy.contains('button', 'Carro').click()
    //  cy.get('[style="margin: 0"] > :nth-child(2) > .ng-untouched > .ui-radiobutton > .ui-radiobutton-box').click()
        cy.dataHoarioInOutCarroDevolucaoMesmoLocal()
        cy.get(':nth-child(3) > .p-grid > div > .ui-button-rounded > .ui-button-text').click()
        cy.wait(10000)
        cy.get('[ng-reflect-label="Locadoras"] > .content > .p-col > :nth-child(1) > .reset-pad-mar > .ui-chkbox > .ui-chkbox-box').click()
        cy.wait(2000)
        cy.get(':nth-child(19) > .reset-pad-mar > .ng-star-inserted').click()
        cy.wait(2000)
        cy.get(':nth-child(1) > table > tbody > tr > :nth-child(7) > .ui-button-rounded').click()
        cy.contains('(MOVIDA) SAO PAULO BARRA FUNDA')
            .should('be.visible')
        cy.contains('button', 'Selecionar').click()
        cy.contains('button', 'Voltar para a Disponibilidade')
            .should('be.visible')
        cy.contains('button', 'Voltar para a Disponibilidade').click()
        cy.get(':nth-child(18) > .reset-pad-mar > .ng-star-inserted').click()
        cy.contains('CAMPINAS AEROPORTO').should('be.visible')
        cy.get('[ng-reflect-ng-style="[object Object]"] > :nth-child(7) > .reset-pad-mar').click()
        cy.get(':nth-child(1) > table > tbody > tr > :nth-child(7) > .ui-button-rounded').click()
        cy.contains('button', 'Selecionar').should('be.visible')
        cy.contains('button', 'Selecionar').click()
        cy.contains('button', 'Adicionar à viagem').should('be.visible')
        cy.contains('button', 'Adicionar à viagem').click()
        cy.contains('Você não escolheu a menor tarifa, justifique.').should('be.visible')
        cy.get(':nth-child(1) > lmt-input-field.ng-star-inserted > .lmt-input-field > .ui-inputgroup > .ng-pristine')
            .type('O melhor carro do mundo esse, por isso eu quero locar este veiculo lindo, reeexi')
        cy.get(':nth-child(3) > lmt-multi-search-pax > .p-col > .p-col-12 > .p-col-10').click()
        cy.get(':nth-child(3) > lmt-multi-search-pax > .p-col > .p-col-12 > .p-col-10').type('Luciane')
        cy.get(':nth-child(2) > .resultado-busca > .p-grid')
            .contains('Luciane Gest')
            .click()
        cy.contains('button', 'Reservar').click()
        cy.wait(5000)
        cy.get('[class*="padrao font-24"]')
                .contains('Ricardo Telloli')
                .should('be.visible')
        cy.contains('button', 'Prosseguir').click()
        cy.get('div[_ngcontent-c40=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-untouched > .ui-dropdown > .ui-dropdown-label')
            .click()
        cy.get(':nth-child(2) > .ui-dropdown-item').click()
        cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-untouched')
            .type('Reunião')
        cy.contains('button', 'Concluir').click()
        cy.contains('button', 'Aceitar').click()






        })
        it.only('cancelamentoCarroOn', () =>{
            cy.senha();
            cy.loginLemon('QA','rtelloli','Eloah@270812');
            cy.contains('button', 'Entrar').click();
            cy.contains('h3', 'Minhas Solicitações').click();
            cy.get(':nth-child(3) > .card-geral > .card-geral-left > :nth-child(1) > .p-col-10 > [style="height: calc(161px - 25px);"] > .p-col-12.p-grid > :nth-child(1) > small')
                .contains('Ricardo Telloli')
                .parent();
            
            cy.contains('button', 'Cancelar SV').click()
            cy.wait(5000);
            cy.get('[ng-reflect-value="true"] > .ui-radiobutton > .ui-radiobutton-box').click();
            cy.get('.ui-dropdown-label').click();
            cy.get(':nth-child(4) > .ui-dropdown-item > .ng-star-inserted').click();
            cy.contains('button', 'Confirmar').click();


        })
    })
})