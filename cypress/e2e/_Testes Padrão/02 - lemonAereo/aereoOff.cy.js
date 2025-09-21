/// <reference types="cypress"/>

describe("loemonAereoOff", () => {
  Cypress._.times(1, () => {
    beforeEach(() => cy.visit("open.mtw"));

    it("solicitacaoAereoOff", () => {
      cy.viewport(1500, 1000);
      // cy.loginLemon('QA','rtelloli','Eloah@270812');
      cy.senha();
      cy.contains("button", "Entrar").click();
      cy.verificaTelaInicial();
      cy.contains("h3", "Viagens").click();
      cy.wait(5000);
      //  cy.get(".introjs-skipbutton").click();
      cy.get("#pesquisar > .label-encontre-voo")
        .contains("Encontre o seu voo")
        .parent()
        .find('[class="p-col label-encontre-voo ng-star-inserted"]');
      cy.wait(3000);
      cy.get(".introjs-skipbutton").click();
      cy.get('.ui-autocomplete > .ng-tns-c35-72').type('CGH')
     // cy.get(".ui-autocomplete > .ng-tns-c35-58").type("CGH");
      cy.contains("( CGH ) SAO PAULO - SP - Brasil - Congonhas").should(
        "be.visible"
      );
      cy.get(".ui-autocomplete-items > :nth-child(2)").click();
      cy.get('.ui-autocomplete > .ng-tns-c35-73').type("SDU");
      cy.contains(
        "( SDU ) RIO DE JANEIRO - RJ - Brasil - Santos Dummont"
      ).should("be.visible");
      cy.contains('span', '( SDU ) RIO DE JANEIRO - RJ - Brasil - Santos Dummont').click();
      cy.dataInEOutAereoOff(); // variavel data de check-in e check-out tando para on quanto para off
      cy.contains("Pedir para agência").should("be.visible");
      cy.contains('button', 'Pedir para agência').click()
      cy.contains("Orçamento aéreo").should("be.visible"); //para aéreo online copoiar até aqui
      cy.get(
        ".ui-dialog-content > :nth-child(1) > :nth-child(2) > :nth-child(2) > .ng-untouched > .ui-radiobutton > .ui-radiobutton-box"
      ).click();
      cy.get(
        ":nth-child(3) > .ui-inputwrapper-filled > .ui-dropdown > .ui-dropdown-trigger > .ui-dropdown-trigger-icon"
      ).click();
      cy.get(":nth-child(9) > .ui-dropdown-item > .ng-star-inserted")
        .contains("08:00")
        .parent();
      cy.get(":nth-child(9) > .ui-dropdown-item > .ng-star-inserted").click();
      cy.get( ":nth-child(5) > .ui-inputwrapper-filled > .ui-dropdown > .ui-dropdown-label").click();
      cy.get(":nth-child(23) > .ui-dropdown-item > .ng-star-inserted")
        .contains("22:00")
        .parent();
      cy.get(":nth-child(23) > .ui-dropdown-item > .ng-star-inserted").click();
      cy.get('[style="padding-right: 0px;"] > .ng-pristine').type(
        "Solicito reserva de voos junto a cia aérea GOL, se possível nesses horários."
      );
      cy.contains("button", "Solicitar Orçamento").click();
      cy.contains("button", "Adicionar Aéreo").click();
      cy.get('.ui-autocomplete > .ng-tns-c35-72').type('CGH')
      cy.contains("( CGH ) SAO PAULO - SP - Brasil - Congonhas").should("be.visible");
      cy.get('.ui-autocomplete-items > :nth-child(2)').click();
      cy.get('.ui-autocomplete > .ng-tns-c35-73').type("SDU");
      cy.contains(
        "( SDU ) RIO DE JANEIRO - RJ - Brasil - Santos Dummont"
      ).should("be.visible");
      cy.get('.ui-autocomplete-items > :nth-child(2)').click();
      cy.dataInEOutAereoOff2();
      cy.get(
        ":nth-child(5) > .ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
      ).click();
      cy.contains("Pedir para agência").should("be.visible");
      cy.contains("button", "Pedir para agência").click();
      cy.get(
        ":nth-child(2) > :nth-child(3) > .ng-valid > .ui-radiobutton > .ui-radiobutton-box"
      ).click();
      cy.contains("button", "Solicitar Orçamento").click();
      cy.get(":nth-child(2) > lmt-label > .p-grid > .padrao")
        .contains("Aéreos Reservados")
        .parent()
        .find('[class*="ui-icon-flight active font-28"]');
      cy.contains("button", "Prosseguir").click();
      cy.get(
        ".p-col-8 > lmt-input-field > .lmt-input-field > .ui-inputgroup > .pi"
      ).click();
      //cy.get(
      //  '[ng-reflect-label="Código"] > .lmt-input-field > .ui-inputgroup > .ng-pristine'
//).type("55142525");
      cy.get('.ui-icon-add-circle-outline').click();
   
      cy.get(':nth-child(2) > div[_ngcontent-c41=""] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-untouched > .ui-dropdown > .ui-dropdown-label').click();
      cy.contains("span","A serviço").click();
      cy.contains("label", "Necessita Complemento").should("be.visible");
      cy.get('[style="padding-top: 1em;"] > lmt-input-field > .lmt-input-field > .ui-inputgroup > .ng-pristine')
        .type("Viagem a serviço na loja de Itabunas");
      cy.contains("button", "Concluir").click();
      cy.wait(1000)
      
    });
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
