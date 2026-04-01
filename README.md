# DemoQA

Step By Step Menjalankan Automation Menggunakan Cypress: 

# Install Node JS
- Kunjungi https://nodejs.org/en/download
- Check dengan command node -v & npm -v

# Install Cypress
- npm init
- npm install cypress --save-dev

# Run Cypress
- npx cypress open

# Bulk CSV
- install papaparse dengan mengetikan command "npm install papaparse"
- lalu pada cypress/support/commands.js inputkan:
```
import Papa from 'papaparse';

Cypress.Commands.add('readCSV', (filePath) => {
  return cy.readFile(filePath).then((content) => {
    return Papa.parse(content, {
      header: true,
      skipEmptyLines: true,
    }).data;
  });
});

