import resizablePage from "../../../cypress/support/pageObject/resizeablePage.js"

describe('Resizable DemoQA - Simple', () => {
  const ResizablePage = new resizablePage()

  beforeEach(() => {
    cy.visit('/resizable')
  })

  it.only('Resize ke 400 x 200', () => {
    cy.wait(2000)
    cy.get(ResizablePage.ResizableBox)
      .invoke('css', {
        width: '400px',
        height: '200px'
      })

    cy.get(ResizablePage.ResizableBox)
      .should('have.css', 'width', '400px')
      .and('have.css', 'height', '200px')

  })

})

