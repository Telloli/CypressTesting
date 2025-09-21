/// <reference types="cypress"/>





describe('rodoviarioOn', () =>{
  
    Cypress._.times(1, () => { 
    beforeEach(() =>{
    
    cy.visit('open.mtw');
    
   
     })
   
   it('solicitacaoHRodoviarioOn', () =>{
    cy.senha();
    //cy.loginLemon('QA','rtelloli','Eloah@270812')
    cy.contains('button', 'Entrar').click()
    cy.contains('h3', 'Viagens').click();
    cy.get('.introjs-skipbutton').click()
    cy.contains('button', 'Rodoviário').click()
    cy.dataInOutRodoviarioOn()
    cy.get(':nth-child(1) > #pesquisar > .botoes-acoes > .ui-button-primary')
        .contains('Pesquisar')
        .click()
    cy.get(':nth-child(1) > .button-selected')
        .contains('Passagem de Ida')
        .parent()
        .find('[class*="button-selected ui-button-primary"]')
    cy.get(':nth-child(2) > .button-selected') 
        .contains('Passagem de Volta')
        .parent()
        .find('[class*="button-selected ui-button-secondary"]')
    cy.get('.p-col-10.ng-star-inserted > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Período"] > .content > .p-col > [ng-reflect-value="MANHA"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get('#VVZlbGFBPT18MTY2NHwyfDE2OTA0MjY4MDB8Nzc4NDd8R1JKQ0F8MjAyMy0wNy0yNyAxMjozMDowMHwyMDIzLTA3LTI3IDEzOjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('12:30 - Rodoviária de São Paulo - Terminal Jabaquara')
    cy.get('#VVZlbGFBPT18MTY2NHwyfDE2OTA0MjY4MDB8Nzc4NDd8R1JKQ0F8MjAyMy0wNy0yNyAxMjozMDowMHwyMDIzLTA3LTI3IDEzOjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('13:40 - Santos - Centro')
    cy.get('#VVZlbGFBPT18MTY2NHwyfDE2OTA0MjY4MDB8Nzc4NDd8R1JKQ0F8MjAyMy0wNy0yNyAxMjozMDowMHwyMDIzLTA3LTI3IDEzOjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .card-passagens-main-total > .ng-star-inserted > .ui-button-primary')
        .click()
    cy.get('.ng-dirty > .ui-chkbox > .ui-chkbox-box')
        .click()
    cy.get('.p-col-10.ng-star-inserted > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Período"] > .content > .p-col > [ng-reflect-value="TARDE"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get('.p-col-10.ng-star-inserted > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Período"] > .content > .p-col > [ng-reflect-value="NOITE"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get('.p-col-10.ng-star-inserted > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Período"] > .content > .p-col > [ng-reflect-value="MADRUGADA"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get('#RUJVR3FBPT18MTY2NHwyfDE2OTA0MjY4MDB8NzE1MjB8R1JKQ0F8MjAyMy0wNy0yNyAwNjozMDowMHwyMDIzLTA3LTI3IDA3OjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('06:30 - Rodoviária de São Paulo - Terminal Jabaquara ')
    cy.get('#RUJVR3FBPT18MTY2NHwyfDE2OTA0MjY4MDB8NzE1MjB8R1JKQ0F8MjAyMy0wNy0yNyAwNjozMDowMHwyMDIzLTA3LTI3IDA3OjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('07:40 - Santos - Centro')
    cy.get('#RUJVR3FBPT18MTY2NHwyfDE2OTA0MjY4MDB8NzE1MjB8R1JKQ0F8MjAyMy0wNy0yNyAwNjozMDowMHwyMDIzLTA3LTI3IDA3OjQwOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .card-passagens-main-total > .ng-star-inserted > .ui-button-primary')
            .click()
    cy.get(':nth-child(5) > :nth-child(2) > .assento-livre').click()
    cy.contains('button', 'Confirmar Assento').click()
    cy.get(':nth-child(2) > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Viação"] > .content > .p-col > [ng-reflect-value="rapido-brasil"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get(':nth-child(2) > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Viação"] > .content > .p-col > [ng-reflect-value="ultra"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get(':nth-child(2) > .p-grid.ng-star-inserted > .p-col-3.ng-star-inserted > [ng-reflect-header="Filtrar Por"] > .panel-content > [ng-reflect-label="Viação"] > .content > .p-col > [ng-reflect-value="expresso-luxo"] > .ui-chkbox > .ui-chkbox-box > .ui-chkbox-icon')
        .click()
    cy.get('#bDMvajlnPT18MnwxNjY0fDE2OTA1OTk2MDB8NzAyMjl8R1JKQ0F8MjAyMy0wNy0yOSAxMTozMTowMHwyMDIzLTA3LTI5IDEyOjQxOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('11:31 - Santos - Centro')
    cy.get('#bDMvajlnPT18MnwxNjY0fDE2OTA1OTk2MDB8NzAyMjl8R1JKQ0F8MjAyMy0wNy0yOSAxMTozMTowMHwyMDIzLTA3LTI5IDEyOjQxOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .p-col-4 > div')
        .contains('12:41 - Rodoviária de São Paulo - Terminal Jabaquara ')
    cy.get('#bDMvajlnPT18MnwxNjY0fDE2OTA1OTk2MDB8NzAyMjl8R1JKQ0F8MjAyMy0wNy0yOSAxMTozMTowMHwyMDIzLTA3LTI5IDEyOjQxOjAw > lmt-card-rodoviario > .card-passagens > .card-passagens-main > .p-grid > .card-passagens-main-total > .ng-star-inserted > .ui-button-primary')
        .click()
    cy.get(':nth-child(5) > :nth-child(2) > .assento-livre').click()
    cy.contains('button', 'Confirmar Assento').click()
    cy.contains('button', 'Adicionar à viagem').click()
   // cy.get('.p-col-4 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine').type('521245059')
   cy.contains('button', 'Prosseguir').click()
    
    
    cy.contains('Ricardo Telloli').should('be.visible')
    cy.on('.p-col > .p-grid > .padrao', (str) =>{
        expect(srt).to.equal('Ricardo Telloli');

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
    it('cancelamentoRodoviarioOn', () =>{
        cy.senha();
       // cy.loginLemon('QA','rtelloli','Eloah@270812')
        cy.contains('button', 'Entrar').click()
        cy.contains('h3', 'Minhas Solicitações').click()
        cy.get(':nth-child(3) > .card-geral > .card-geral-left > :nth-child(1) > .p-col-10 > [style="height: calc(161px - 25px);"] > .p-col-12.p-grid > :nth-child(1) > small')
            .contains('Ricardo Telloli')
            .parent()
        
        cy.contains('button', 'Cancelar SV').click()
        
        cy.get(':nth-child(1) > .border-right > .box > :nth-child(2) > .p-grid > [ng-reflect-value="true"] > .ui-radiobutton > .ui-radiobutton-box').click()
        cy.get(':nth-child(2) > .border-right > .box > :nth-child(2) > .p-grid > [ng-reflect-value="true"] > .ui-radiobutton > .ui-radiobutton-box').click()
        cy.get('.ui-dropdown-label').click()
        cy.get(':nth-child(4) > .ui-dropdown-item > .ng-star-inserted').click()
        cy.contains('button', 'Confirmar').click()


    })







    })
})

    