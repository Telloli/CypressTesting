Cypress.Commands.add("validaTelaLogin", () => {
  cy.contains("a", "Primeiro acesso").should("be.visible");
  cy.contains("a", "Esqueci minha senha").should("be.visible");
  cy.contains("button", "Entrar").should("be.visible");
});

Cypress.Commands.add("loginLemon", (cliente, usuario, senha) => {
  cy.get('input[class="ui-autocomplete-input"]').type(cliente);
  cy.get('input[class="username"]').type(usuario);
  cy.get('input[name="password"]').type(senha);
});

Cypress.Commands.add("senha", () => {
  cy.loginLemon("QA AUTOMACAO", "automacao", "Lemontech@10");
});

Cypress.Commands.add("verificaTela", () => {
  cy.contains("a", "Primeiro acesso").should("be.visible");
  cy.contains("a", "Esqueci minha senha").should("be.visible");
  cy.contains("button", "Entrar").should("be.visible");
  cy.contains("button", "Entrar").click();
  cy.contains("span", "Selecione o Cliente").should("be.visible");
});

Cypress.Commands.add("verificaTelaInicial", () => {
  cy.contains("button", "Ok, entendi.").click();
  cy.contains("b", "HOME").should("be.visible");
  cy.contains("P", "Criar novo").should("be.visible");
  cy.contains("p", "Consultas").should("be.visible");
});

Cypress.Commands.add("dataInEOutHotelOff", () => {
  cy.get(
    ".container-ida > .p-grid > :nth-child(2) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data"
  ).type("Qui 27/06");
  cy.get(
    ".container-ida > .p-grid > :nth-child(3) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data"
  ).type("Qui 29/06");
  cy.get(
    ":nth-child(2) > .p-grid > .pedir-aereo-agencia > .ui-button-text"
  ).click();
});

Cypress.Commands.add("dataInEOutHotelOn", () => {
  cy.get(
    ".container-ida > .p-grid > :nth-child(2) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data"
  ).type("Qui 27/06");
  cy.get( ".container-ida > .p-grid > :nth-child(3) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data").type("Qui 29/06");
});

Cypress.Commands.add("dataInEOutAereoOff", () => {
 // cy.get(".ui-calendar > .ng-tns-c74-74").click();
  cy.get('.ui-calendar > .ng-tns-c74-74').click()
  cy.get('.ui-datepicker-next').dblclick()
  cy.get('.ui-datepicker-next').dblclick()
  cy.get(':nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c74-74 > :nth-child(5) > :nth-child(2) > .ui-state-default > .ng-star-inserted').click()
  cy.get('.ui-calendar > .ng-tns-c74-79').click()
  cy.get(':nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c74-79 > :nth-child(5) > :nth-child(4) > .ui-state-default').click()


});
Cypress.Commands.add("dataInEOutAereoOff2", () => {
  cy.get('.ui-calendar > .ng-tns-c74-74').type("Qui 27/07");
  cy.get('.ui-calendar > .ng-tns-c74-79').type("Qui 29/07");
});
Cypress.Commands.add("dataInEOutAereoOn", () => {
  cy.get(
    ".container-ida > .p-grid > :nth-child(2) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data"
  ).type("Qui 27/07");
  cy.get(
    ".container-ida > .p-grid > :nth-child(3) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data"
  ).type("Qui 29/07");
});

Cypress.Commands.add("dataHoarioInOutCarroDevolucaoMesmoLocal", () => {
  cy.get(".ui-autocomplete > .ng-tns-c34-68").type("São Paulo");
  cy.contains("span", "SAO PAULO - SP - Brasil").click();
  cy.get(".ui-calendar > .ng-tns-c46-71").click();
  cy.get(".ui-datepicker-next").click();
  cy.get(".ui-datepicker-next").click();
  cy.get(
    ":nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-71 > :nth-child(3) > :nth-child(3) > .ui-state-default > .ng-star-inserted"
  ).click();

  cy.get(
    ":nth-child(3) > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(19) > .ng-tns-c34-69").click();
  cy.get(
    ".container-carro > :nth-child(2) > :nth-child(5) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data > .ui-calendar > .ui-inputtext"
  ).click();
  cy.get(
    ":nth-child(1) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-72 > :nth-child(4) > :nth-child(5) > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    '[style="margin-right: -7px"] > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-inputtext'
  ).click();
  cy.get(
    '[style="margin-right: -7px"] > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left'
  ).click();
  cy.get(":nth-child(41) > .ng-tns-c34-70").click();
});

Cypress.Commands.add("dataHoarioInOutCarroDevolucaoOutroLocal", () => {
  //   cy.get('.ui-autocomplete > .ng-tns-c34-68').type('São Paulo');
  //   cy.contains('span', 'SAO PAULO - SP - Brasil').click();
  cy.get(".ui-calendar > .ng-tns-c46-71").click();
  cy.get(".ui-datepicker-next").click();
  cy.get(".ui-datepicker-next").click();
  cy.get(
    ":nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-71 > :nth-child(3) > :nth-child(3) > .ui-state-default > .ng-star-inserted"
  ).click();
  //  cy.get(':nth-child(19) > .ng-tns-c34-69').click()
  cy.get(
    ":nth-child(3) > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(20) > .ng-tns-c34-69").click();
  cy.get(".ui-autocomplete > .ng-tns-c34-96")
    .should("have.value", " SAO PAULO - SP - Brasil - ( Cidade )")
    .clear()
    .should("have.value", "");
  cy.get(".ui-autocomplete > .ng-tns-c34-96").type("Campinas");
  cy.contains("span", " CAMPINAS - SP - Brasil - ( Cidade )").click();
  cy.get(
    ".container-carro > :nth-child(2) > :nth-child(5) > lmt-input-calendar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .input-data > .ui-calendar > .ui-inputtext"
  ).click();
  cy.get(
    ":nth-child(1) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-72 > :nth-child(4) > :nth-child(5) > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    '[style="margin-right: -7px"] > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-inputtext'
  ).click();
  cy.get(
    '[style="margin-right: -7px"] > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .dropdown-horas > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left'
  ).click();
  cy.get(":nth-child(41) > .ng-tns-c34-70").click();
});

Cypress.Commands.add("dataInOutRodoviarioOff", () => {
  cy.get(".ui-autocomplete > .ng-tns-c34-75").type("São Paulo");
  cy.get(".ui-autocomplete-items > :nth-child(2) > .ng-tns-c34-75").click();
  cy.get(".ui-autocomplete > .ng-tns-c34-76").type("Santos");
  cy.get(".ui-autocomplete-items > :nth-child(2) > .ng-tns-c34-76").click();
  cy.get(".ui-calendar > .ng-tns-c46-77").type("Qui 27/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(".ui-calendar > .ng-tns-c46-78").type("Qui 29/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
});

Cypress.Commands.add("dataInOutRodoviarioOn", () => {
  cy.get(".ui-autocomplete > .ng-tns-c34-75").type("São Paulo");
  cy.get(".ui-autocomplete-items > :nth-child(2) > .ng-tns-c34-75").click();
  cy.get(".ui-autocomplete > .ng-tns-c34-76").type("Santos");
  cy.get(".ui-autocomplete-items > :nth-child(2) > .ng-tns-c34-76").click();
  cy.get(".ui-calendar > .ng-tns-c46-77").type("Qui 27/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(".ui-calendar > .ng-tns-c46-78").type("Qui 29/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
});

Cypress.Commands.add("origemDestinoDataHoraTrasladoIdaVolta", () => {
  //IDA
  cy.get(
    ".trecho-traslado > :nth-child(1) > :nth-child(1) > .ng-untouched > .ui-radiobutton > .ui-radiobutton-box"
  ).click();
  cy.get(".ui-autocomplete > .ng-tns-c34-43").type("São paulo");
  cy.get(":nth-child(4) > .ng-tns-c34-43")
    .contains("SAO PAULO - SP - Brasil")
    .parent()
    .click();
  cy.get(".ui-autocomplete > .ng-tns-c34-81").type("Avenida são luis, 165");
  cy.wait(5000);
  cy.get(".ui-autocomplete-items > :nth-child(1)").click();
  cy.get(".ui-calendar > .ng-tns-c46-49").type("Qui 27/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    ".trecho-traslado > :nth-child(5) > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(19) > .ng-tns-c34-44").click();
  cy.get(".ui-autocomplete > .ng-tns-c34-45").type("Campinas");
  cy.get(":nth-child(4) > .ng-tns-c34-45")
    .contains("CAMPINAS - SP - Brasil")
    .parent()
    .click();
  cy.get(".ui-autocomplete > .ng-tns-c34-82").type("Avenida Carlos Grimalde");
  cy.wait(5000);
  cy.get(".ui-autocomplete-list-item > .ng-tns-c34-82").click();
  // cy.get('.ui-calendar > .ng-tns-c46-104')
  //    .type('qui 27/07')
  //   cy.get('.ui-datepicker-current-day > .ui-state-default > .ng-star-inserted')
  //      .click()
  //   cy.get('.trecho-traslado > :nth-child(9) > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left')
  //      .click()
  //  cy.get(':nth-child(22) > .ng-tns-c34-103').click()
  //VOLTAS
  cy.get(".ui-autocomplete > .ng-tns-c34-96").type("Campinas");
  cy.get(":nth-child(4) > .ng-tns-c34-96")
    .contains("CAMPINAS - SP - Brasil")
    .parent()
    .click();
  cy.get(".ui-autocomplete > .ng-tns-c34-101").type("Avenida Carlos Grimalde");
  cy.wait(5000);
  cy.get(".ui-autocomplete-list-item > .ng-tns-c34-101").click();
  cy.get(".ui-calendar > .ng-tns-c46-99").type("Qui 29/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    ".solicitar-trecho-volta > lmt-input-field.p-col-2 > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(38) > .ng-tns-c34-97").click();
  cy.get(".ui-autocomplete > .ng-tns-c34-98").type("São paulo");
  cy.get(":nth-child(4) > .ng-tns-c34-98")
    .contains("SAO PAULO - SP - Brasil")
    .parent()
    .click();
  cy.get(".ui-autocomplete > .ng-tns-c34-101").type("Avenida são luis, 165");
  cy.wait(5000);
  cy.get(".ui-autocomplete-items > :nth-child(1) > .ng-tns-c34-101").click();
  //   cy.get('.ui-calendar > .ng-tns-c46-106')
  //      .type('sab 29/07')
  //   cy.get('.ui-datepicker-current-day > .ui-state-default > .ng-star-inserted')
  //       .click()
  //   cy.get('.solicitar-trecho-volta > lmt-input-field.ng-star-inserted > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left')
  //           .click()
  //  cy.get(':nth-child(42) > .ng-tns-c34-105').click()
  cy.get(
    ".p-col-4 > .lmt-input-field > .ui-inputgroup > .ng-untouched > .ui-dropdown > .ui-dropdown-trigger > .ui-dropdown-trigger-icon"
  ).click();
  cy.get(".ui-dropdown-item").click();
  cy.get(
    ".p-col-4.ng-star-inserted > .lmt-input-field > .ui-inputgroup > .ng-pristine > .ui-dropdown > .ui-dropdown-label"
  ).click();
  cy.contains("span", "EXECUTIVO").click();
  cy.get(
    ".reset-pad-mar > lmt-input-field.p-col-12 > .lmt-input-field > .ui-inputgroup > .ng-pristine"
  ).type(
    "Solicito orçamento de onibus executivo para 15 pessoas, o veiculo deverá ficar no local."
  );
  cy.get(".ui-calendar > .ng-tns-c46-104").type("qui 27/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    ".trecho-traslado > :nth-child(9) > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(22) > .ng-tns-c34-103").click();
  cy.get(".ui-calendar > .ng-tns-c46-106").type("sab 29/07");
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    ".solicitar-trecho-volta > lmt-input-field.ng-star-inserted > .lmt-input-field > .ui-inputgroup > .auto-complete > .ui-autocomplete > .ui-autocomplete-dropdown > .ui-button-icon-left"
  ).click();
  cy.get(":nth-child(42) > .ng-tns-c34-105").click();

  //  cy.get('.ui-datepicker-current-day > .ui-state-default > .ng-star-inserted')
  //     .click()
  //  cy.get('.ui-datepicker-current-day > .ui-state-default > .ng-star-inserted')
  //     .click()
  cy.get(".ui-calendar > .ng-tns-c46-106").click();
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).dblclick();
  cy.get(".ui-calendar > .ng-tns-c46-104").click();
  cy.get(
    ".ui-datepicker-current-day > .ui-state-default > .ng-star-inserted"
  ).dblclick();
});
Cypress.Commands.add("dataInEOutOutrosOff", () => {
  cy.get(".ui-calendar > .ng-tns-c46-51").clear("").type("Qui 15/07");

  //  cy.get('.ui-calendar > .ng-tns-c46-51').type('Qui 15/07');
  cy.get(
    ":nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-51 > :nth-child(3) > :nth-child(7) > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(".ui-calendar > .ng-tns-c46-52").clear("").type("Qui 27/07");
  //cy.get('.ui-calendar > .ng-tns-c46-52').type('Qui 27/07');
  cy.get(
    ":nth-child(2) > .ui-datepicker-calendar-container > .ui-datepicker-calendar > tbody.ng-tns-c46-52 > :nth-child(5) > :nth-child(5) > .ui-state-default > .ng-star-inserted"
  ).click();
  cy.get(
    ".dropdown-produtos > .ng-pristine > .ui-dropdown > .ui-dropdown-label"
  ).click();
  cy.get(
    ".dropdown-produtos > .ng-pristine > .ui-dropdown > .ui-dropdown-label"
  ).click();
});
