import registerPage from "../../../cypress/support/pageObject/registerPage.js"
const registerInput = require("../../../cypress/fixtures/demoqa/register.json")


describe('Bulk Insert Web Tables', () => {
  const RegisterPage = new registerPage()
  beforeEach(() => {
    cy.visit('/webtables');
  });

  it('Insert multiple users from CSV', () => {
    cy.readCSV('cypress/fixtures/users.csv').then((users) => {
      
      users.forEach((user) => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(user.firstName);
        cy.get(RegisterPage.fieldLastName).type(user.lastName);
        cy.get(RegisterPage.fieldEmail).type(user.email);
        cy.get(RegisterPage.fieldAge).type(user.age);
        cy.get(RegisterPage.fieldSalary).type(user.salary);
        cy.get(RegisterPage.fieldDepartemen).type(user.department);
        cy.get(RegisterPage.buttonSubmit).click();
        cy.wait(1000)
        cy.get(RegisterPage.verify)
          .should('contain', user.firstName)
            .and('contain', user.lastName)
            .and('contain', user.email)
            .and('contain', user.age)
            .and('contain', user.salary)
            .and('contain', user.department);
      });
    });
  });


  it('Insert users - Kosongkan Field First Name', () => {
        cy.get(RegisterPage.buttonAdd).click();
        // cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputEmail);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan Field Last Name', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputEmail);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan Field Email', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });
    
    it('Insert users - Invalid Email', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputIvalidEmail);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan Field Age', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputEmail);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan Field Salary', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputEmail);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldDepartemen).type(registerInput.inputDepartement);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan Field Departement', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.fieldFirstName).type(registerInput.inputFirstName);
        cy.get(RegisterPage.fieldLastName).type(registerInput.inputLastName);
        cy.get(RegisterPage.fieldEmail).type(registerInput.inputEmail);
        cy.get(RegisterPage.fieldAge).type(registerInput.inputAge);
        cy.get(RegisterPage.fieldSalary).type(registerInput.inputSalary);
        cy.get(RegisterPage.buttonSubmit).click();
      });

    it('Insert users - Kosongkan All Field', () => {
        cy.get(RegisterPage.buttonAdd).click();
        cy.get(RegisterPage.buttonSubmit).click();
      });


});