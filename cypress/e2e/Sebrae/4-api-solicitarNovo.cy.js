describe('teste api lemon', () =>{

        Cypress._.times(1, () => {
        it('testeApiProdutoHotel', () =>{
            cy.request({
                method: 'GET',
                url:'https://cdn.lemontech.com.br/pags/template/menu-min.js?version=4.78.2-1679357616000'
                
        
                
            }).then((retorno) => {
        
                expect(retorno.status).to.be.equal(200);
                expect(retorno.body).is.not.empty; //que o retorno não seja vazio
                //expect(retorno.body[1]).to.have.property('var b = document.getElementById')
                //expect(retorno.body[1].description).to.be.equal('Menu')

            })    

        })
            it.only('testeApiLogin', () =>{
                cy.request({
                    method: 'POST',
                    url:'https://selfbooking.lemontech.com.br/Login.mtw'
                    
            
                    
                }).then((retorno) => {
            
                    expect(retorno.status).to.be.equal(200);
                    expect(retorno.body).is.not.empty; //que o retorno não seja vazio
                //  expect(retorno.body).to.have.property('username')
                //  expect(retorno.body.username).to.be.equal('rtelloli1')
            })

        })
            
    })

})