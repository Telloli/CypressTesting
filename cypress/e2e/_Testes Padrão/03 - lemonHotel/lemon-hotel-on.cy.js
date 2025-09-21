/// <reference types="cypress"/>



describe('lemonHotelOn', () =>{
Cypress._.times(1, () => {
beforeEach(() =>

cy.visit('open.mtw'))


    it('solicitacaoHotel', () =>{

        cy.senha();
        //cy.loginLemon('QA','rtelloli','Eloah@270812')
        cy.contains('button', 'Entrar').click()
        cy.contains('h3', 'Viagens').click();
        cy.get('.introjs-skipbutton').click()
        cy.contains('button', 'Hotel').click()
        cy.get('.ui-autocomplete > .ng-tns-c34-30').type('São Paulo')
        cy.contains('span', 'SAO PAULO - SP - Brasil').click();
        cy.dataInEOutHotelOn(); // variavel data de check-in e check-out tando para on quanto para off
        //cy.get(':nth-child(2) > :nth-child(1) > div > .ui-button-rounded > .ui-button-text').click()
        cy.get(':nth-child(2) > :nth-child(1) > div > .ui-button-rounded').click()
        cy.wait(15000)
        cy.contains('Nome do Hotel').should('be.visible')
        cy.get(':nth-child(2) > lmt-filtro-slider > .content > .p-col > .input').type('GO INN SAO PAULO JAGUARE')
        cy.contains('button', 'Ver quarto').click()
        cy.wait(10000)
        cy.contains('Prazo cancelamento').should('be.visible')
        cy.get(':nth-child(1) > :nth-child(1) > :nth-child(2) > .p-grid > .p-col-4 > .selecionar > .ui-button-text').should('be.visible')
        cy.get(':nth-child(3) > :nth-child(1) > :nth-child(2) > .p-grid > .p-col-4 > .selecionar > .ui-button-text').click()
        cy.get('[class*="link-editar-busca cursor"]').click()
        cy.contains('Encontre o seu quarto de hotel').should('be.visible')
        cy.get('[class="ui-button-text ui-clickable"]')
            .contains('Pesquisar')
            .parent()
            .find('[class*="ui-button-icon-left ui-clickable ui-icon-search"]')
        cy.get(':nth-child(2) > :nth-child(1) > div > .ui-button-rounded > .ui-button-text').click()
        cy.wait(15000)
        cy.get(':nth-child(3) > lmt-filtro-slider > .content > .p-col > .input').type('AV. JAGUARE, 1664')
        cy.get('button')
            .contains('Ver quarto')
            .parent()
            .find('[class*="btn"]')
            .click()
        cy.wait(10000)
        cy.contains('Prazo cancelamento').should('be.visible')
        cy.get('button')
            .contains('Selecionar')
        // .find('class="ui-button-text ui-clickable"')
        cy.get('button')
            cy.contains('Selecionar')
        cy.get(':nth-child(1) > :nth-child(1) > :nth-child(2) > .p-grid > .p-col-4 > .selecionar').click()
        cy.scrollTo(0, 5000);
        cy.get('.button-add-viagem').click()
        cy.get('.emotion-maior')
            .contains('Você não escolheu a menor tarifa, justifique.')
            .parent()
        cy.get('lmt-input-field.ng-star-inserted > .lmt-input-field > .ui-inputgroup > .hospede-dropdown > .ui-dropdown > .ui-dropdown-label').click()
        cy.get('.ui-dropdown-item > .ng-star-inserted').click()
        cy.get('[ng-reflect-label="Observações Gerais (Fornecedor"] > .lmt-input-field > .ui-inputgroup > .ng-pristine')
                .type('Próximo do local de trabalho')
        cy.get('[class*="ui-button-text ui-clickable"]')
            .contains('Confirmar quarto(s)')
            .parent() 
        cy.get('[class*="ui-button-primary btn-cq ui-button ui-widget ui-state-default ui-corner-all ui-button-text-only"]').click()
        cy.get('.ui-g-12')
            .contains('Conheça nosso aplicativo Lemontech, ele vai melhorar sua experiência em suas viagens.')
            .parent()
        // .find('[class*="p-grid p-align-center p-col-12 "]')
        cy.contains('button', 'Prosseguir').click()
        
        
        cy.contains('Ricardo Telloli').should('be.visible')
        cy.on('.p-col > .p-grid > .padrao', (str) =>{
            expect(srt).to.equal('Ricardo Telloli');

        })
        cy.get('.p-col-8 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
        cy.get('[ng-reflect-label="Código"] > .lmt-input-field > .ui-inputgroup > .ng-pristine')
            .type('55142525')
        cy.get('[style="min-height: 325px;"] > .p-grid > .ui-button-primary > .ui-button-text').click()
        cy.get('.ui-icon-add-circle-outline').click()
        cy.get('div[_ngcontent-c40=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine > .ui-dropdown > .ui-dropdown-label')
            .click()
        cy.get(':nth-child(2) > .ui-dropdown-item > .ng-star-inserted').click()
        cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine').type('Reunião interna na sede')
        cy.contains('button', 'Reservar Hotéis').click()
        cy.wait(10000)
        cy.contains('button', 'Concluir').click()
        cy.contains('button', 'Aceitar').click()


        
        })
        it('cancelamentoHotelOn', () =>{
            cy.senha();
            cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.contains('h3', 'Minhas Solicitações').click()
            cy.get(':nth-child(3) > .card-geral > .card-geral-left > :nth-child(1) > .p-col-10 > [style="height: calc(161px - 25px);"] > .p-col-12.p-grid > :nth-child(1) > small')
                .contains('Ricardo Telloli')
                .parent()
            
            cy.contains('button', 'Cancelar SV').click()
            cy.wait(5000)
            cy.get('[ng-reflect-value="true"] > .ui-radiobutton > .ui-radiobutton-box').click()
            cy.get('.ui-dropdown-label').click()
            cy.get(':nth-child(4) > .ui-dropdown-item > .ng-star-inserted').click()
            cy.contains('button', 'Confirmar').click()


        })
    


    })    
})