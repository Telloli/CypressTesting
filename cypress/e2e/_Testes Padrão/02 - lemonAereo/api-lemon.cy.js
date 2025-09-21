describe('teste api lemon', () =>{

    it('get de status em api após login', ()=> {

        Cypress._.times(1, () => {  
        cy.request({
            method: 'GET',
            url:'https://selfbooking.lemontech.com.br/NewSelfbooking/assets/i18n/app/pt-br.json?_NAME_TAB_SESSION=undefined'
            

            
        }).then((retorno) => {

            expect(retorno.status).to.be.equal(200);
            expect(retorno.body).is.not.empty; //que o retorno não seja vazio
            expect(retorno.body).to.have.property('AEREO')
            expect(retorno.body.AEREO).to.be.equal('Aéreo')
                                              
            })
        })
    })    


})
