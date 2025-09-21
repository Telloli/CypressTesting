describe("validacaoLogin", () => {
  beforeEach(() => cy.visit("open.mtw"));

  Cypress._.times(1, () => {
    it("validaTelaInicial", () => {
      cy.viewport(1500, 1000);
      cy.verificaTela(); //variavel - commands
    });

    it("login", () => {
      cy.viewport(1500, 1000);
      cy.senha();
      //  cy.loginLemon('QA','rtelloli','Lemontech@10'); //variavel - commands
      cy.contains("button", "Entrar").click();
      //cy.get('.p-grid > .ui-button-primary').click();  // fechamento de tela pop up
      //  cy.get('.p-grid > .ui-button-primary > .ui-button-text').click();
      cy.on("window:alert", (str) => {
        expect(str).to.equal("Importante");
      });
      cy.verificaTelaInicial();
      cy.on('span:class="loginerror"', (str) => {
        expect(str).to.equal("Usuário não cadastrado ou senha incorreta!");
      });
    });
  });
});
