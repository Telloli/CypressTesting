/// <reference types="cypress"/>



describe('loemonAereo', () =>{

    Cypress._.times(1, () => {  
        beforeEach(() =>
        
        cy.visit('open.mtw'))

        
        it('solicitacaoAereoOn', () =>{
            cy.viewport(1500, 1000);
            cy.senha();
           // cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains('button', 'Entrar').click()
            cy.verificaTelaInicial();
            cy.contains('h3', 'Viagens').click()
            cy.get('.introjs-skipbutton').click()
        // cy.get('#pesquisar > .label-encontre-voo')
        //     .contains('Encontre o seu vôo')
            //        .parent()
            //            .find('[class="p-col label-encontre-voo ng-star-inserted"]')
            cy.get('[class*="ng-tns-c35-72 ui-inputtext ui-widget ui-state-default ui-corner-all ui-autocomplete-input ng-star-inserted"]')
                .type('CGH')
            cy.contains('( CGH ) SAO PAULO - SP - Brasil - Congonhas').should('be.visible')
            cy.get('.ui-autocomplete-items > :nth-child(2) > .ng-tns-c35-72').click()
            cy.get('[class*="ng-tns-c35-73 ui-inputtext ui-widget ui-state-default ui-corner-all ui-autocomplete-input ng-star-inserted"]')
                .type('SDU')
            cy.contains('( SDU ) RIO DE JANEIRO - RJ - Brasil - Santos Dummont').should('be.visible')
            cy.get('.ui-autocomplete-items > :nth-child(1) > .ng-tns-c35-73').click()
            cy.dataInEOutAereoOff(); // variavel data de check-in e check-out tanto para on quanto para off
           // cy.get(':nth-child(5) > .ui-datepicker-current-day').click()
            cy.contains('Pesquisar').should('be.visible')
            cy.contains('button', 'Pesquisar').click()
            cy.wait(10000)
            cy.get('[tipo="ida"] > :nth-child(1) > :nth-child(2) > :nth-child(1) > :nth-child(3) > p-dataview.ng-star-inserted > .ui-dataview > .ui-dataview-content > .ui-g > :nth-child(1) > .div-tarifas > .p-col-12 > .button-selecionar-voo > .ui-button-text').click()
            cy.contains('button', 'Selecionar').click()
            cy.get(':nth-child(1) > .div-tarifas > .p-col-12 > .button-selecionar-voo > .ui-button-text').click()
            cy.get(':nth-child(1) > .p-col > .p-col-12.no-padding > .ui-button-secondary').click()
            cy.contains('button', 'Adicionar à viagem').click()
        // cy.contains('button', 'Prosseguir com a Reserva').click()
            cy.get('p')
            .contains('Você escolheu a menor tarifa!')
                .should('be.visible')
            cy.contains('button', 'Reservar').click()
            cy.wait(10000)
        // cy.contains('button', 'Aceitar').click()
        // cy.wait(45000)
            cy.contains('div','Conheça nosso aplicativo Lemontech, ele vai melhorar sua experiência em suas viagens e expense.').should('be.visible')
        //  cy.wait(8000)
            cy.contains('button', 'Prosseguir').click()
            cy.get('.p-col-8 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi').click()
            //cy.get('[ng-reflect-label="Código"] > .lmt-input-field > .ui-inputgroup > .ng-pristine')
            //    .type('55142525')
            cy.get('.ui-icon-add-circle-outline').click()
            cy.get(':nth-child(2) > div[_ngcontent-c41=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-untouched > .ui-dropdown > .ui-dropdown-label').click();
            cy.contains("span","A serviço").click();
            cy.contains("label", "Necessita Complemento").should("be.visible");
            cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine')
              .type("Viagem a serviço na loja de Itabunas");
            cy.contains("button", "Concluir").click();
            cy.wait(1000)
        

        
            
        })   
        it("cancelamentoAereoOff", () => {
            cy.senha();
            //   cy.loginLemon('QA','rtelloli','Eloah@270812')
            cy.contains("button", "Entrar").click();
            cy.contains("h3", "Minhas Solicitações").click();
            cy.get(':nth-child(3) > .card-geral > .card-geral-left > :nth-child(1) > .p-col-10 > [style="height: calc(161px - 25px);"] > .p-col-12.p-grid > :nth-child(1) > small')
              .contains("Automacao Telloli")
              .parent();
      
            cy.contains("button", "Cancelar SV").click();
            cy.get('.ui-dropdown-trigger-icon').click();
            cy.get('.ui-dropdown-label').click()
            cy.wait(1000)
            cy.contains("span","Lançamentos em Duplicidade").click();
            cy.contains("button", "Confirmar").click();
          });
        });
      });