/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
// ...existing code...
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

Cypress.Commands.add("login", (username: string, password: string) => {
    cy.visit("/");
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add("addRandomInventoryItemToCart", () => {
    return cy.get('[data-test="inventory-item"]').then(($items) => {
        const randomIndex = Math.floor(Math.random() * $items.length);
        const selectedItem = $items.eq(randomIndex);

        return cy
            .wrap(selectedItem)
            .find('[data-test="inventory-item-name"]')
            .invoke("text")
            .then((itemName) => {
                return cy
                    .wrap(selectedItem)
                    .find('button[data-test^="add-to-cart"]')
                    .click()
                    .then(() => cy.assertRemoveButton(itemName))
                    .then(() => itemName);
            });
    });
});

Cypress.Commands.add("addSpecificInventoryItemToCart", (itemName: string) => {
    return cy
        .get('[data-test="inventory-item"]')
        .contains('[data-test="inventory-item-name"]', itemName)
        .closest('[data-test="inventory-item"]')
        .then((inventoryItem) => {
            return cy
                .wrap(inventoryItem)
                .find('button[data-test^="add-to-cart"]')
                .click()
                .then(() => cy.assertRemoveButton(itemName))
                .then(() => itemName);
        });
});

Cypress.Commands.add("checkoutWithItem", (itemName: string) => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
});

Cypress.Commands.add("continueCheckout", () => {
    cy.get('[data-test="continue"]').click();
});

Cypress.Commands.add("finishCheckout", () => {
    cy.get('[data-test="finish"]').click();
});

Cypress.Commands.add("fillCheckoutFormFromFixture", (userKey: string) => {
    cy.fixture("checkoutDetails").then((details) => {
        const userDetails = details[userKey];
        cy.get('[data-test="firstName"]').type(userDetails.firstName);
        cy.get('[data-test="lastName"]').type(userDetails.lastName);
        cy.get('[data-test="postalCode"]').type(userDetails.postalCode);
    });
});

Cypress.Commands.add("assertRemoveButton", (itemName: string) => {
    cy.getRemoveButton(itemName).should('be.visible');
});

Cypress.Commands.add("getRemoveButton", (itemName: string) => {
    return cy
        .get('[data-test="inventory-item"]')
        .contains('[data-test="inventory-item-name"]', itemName)
        .closest('[data-test="inventory-item"]')
        .find('button[data-test^="remove-"]');
});

declare namespace Cypress {
    interface Chainable {
        login(username: string, password: string): Chainable<void>;

        /**
         * Adds a random inventory item to the cart.
         * @returns The name of the item added to the cart.
         */
        addRandomInventoryItemToCart(): Chainable<string>;

        /**
         * Fills the checkout form using data from the checkoutDetails fixture.
         * @param {string} userKey - The user key to use from the fixture. Must be provided by the test.
         */
        fillCheckoutFormFromFixture(userKey: string): Chainable<void>;

        /**
         * Adds a specific inventory item to the cart by its name.
         * @param {string} itemName - The name of the inventory item to add.
         * @returns {Chainable<string>} - The name of the item added to the cart.
         */
        addSpecificInventoryItemToCart(itemName: string): Chainable<string>;

        /**
         * Asserts that the Remove button for the given inventory item name is visible.
         * @param itemName The inventory item name to scope the assertion.
         * @returns Chainable<void>
         */
        assertRemoveButton(itemName: string): Chainable<void>;

        /** Returns the Remove button element for the given inventory item name. */
        getRemoveButton(itemName: string): Chainable<JQuery<HTMLElement>>;

        /**
        * Navigates to the cart and clicks checkout.
        * @param {string} itemName - The name of the inventory item
        */
        checkoutWithItem(itemName: string): Chainable<void>;

        /** Clicks the Continue button on the checkout information page (void). */
        continueCheckout(): Chainable<void>;

        /** Clicks the Finish button on the checkout overview page. */
        finishCheckout(): Chainable<void>;
    }
}
