const { defineConfig } = require("cypress");


module.exports = defineConfig({
  projectId: 'hiq9vc',
    reporter: 'mochawesome',
    reporterOptions: {
    reportDir: 'cypress/report/mochawesome-report',
    overwrite: true,
    html: true,
    json: false,
    timestamp: 'mmddyyyy_HHMMss',
    reportTitle: "Relatorio de Testes Lemontech",
    cdn: true,
    charts: true,


    
  },
  
  

  
  e2e: {
    setupNodeEvents(on, config) {
      
    },
  },

  
    e2e: {
      baseUrl: 'https://treinamento.lemontech.com.br/login.open.mtw',
    },
    
  video: true,
  projectId: 'hiq9vc'
  
});

//npx cypress run --record --key 848c9107-1e74-4e74-9e1c-96858c5450ce