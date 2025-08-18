describe('Checkout flow', () => {
  beforeEach(() => {
    cy.fixture('user').then((user) => {
      cy.login(user.standard_user.username, user.standard_user.password)
    })
  })

  it('completes a checkout for Sauce Labs Backpack', () => {
    cy.addSpecificInventoryItemToCart('Sauce Labs Backpack').then((itemName) => {
      cy.checkoutWithItem(itemName);

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Your Information')
      cy.fillCheckoutFormFromFixture('standard_user');
      cy.continueCheckout()

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview')
      cy.get('[data-test="inventory-item-name"]').should('have.text', itemName)
      cy.finishCheckout()

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Complete!')
      cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
      cy.get('[data-test="back-to-products"]').should('be.visible')
    });
  })
})

describe('Random inventory item checkout flow', () => {
  beforeEach(() => {
    cy.fixture('user').then((user) => {
      cy.login(user.standard_user.username, user.standard_user.password)
    })
  })

  it('completes a checkout for a random inventory item', () => {
    cy.addRandomInventoryItemToCart().then((itemName) => {
      cy.checkoutWithItem(itemName);

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Your Information');
      cy.fillCheckoutFormFromFixture('standard_user');
      cy.continueCheckout()

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview')
      cy.get('[data-test="inventory-item-name"]').should('have.text', itemName)
      cy.finishCheckout()

      cy.get('[data-test="title"]').should('have.text', 'Checkout: Complete!')
      cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
      cy.get('[data-test="back-to-products"]').should('be.visible')
    });
  })
})
