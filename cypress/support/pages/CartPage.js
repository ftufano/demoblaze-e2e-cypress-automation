class CartPage {
  clickPlaceOrder() {
    cy.get(".btn-success").contains("Place Order").click();
  }

  fillOrderForm(clientData) {
    // Wait for the modal to be visible
    cy.get("#orderModal").should("be.visible");
    cy.get("#name").type(clientData.name);
    cy.get("#country").type(clientData.country);
    cy.get("#city").type(clientData.city);
    cy.get("#card").type(clientData.card);
    cy.get("#month").type(clientData.month);
    cy.get("#year").type(clientData.year);
  }

  clickPurchase() {
    cy.get("#orderModal .btn-primary").contains("Purchase").click();
  }

  verifyPurchaseSuccessful(clientData) {
    cy.get(".sweet-alert").should("be.visible");
    cy.get(".sweet-alert h2").should(
      "have.text",
      "Thank you for your purchase!",
    );
    cy.get(".sweet-alert p.lead").should("contain", `Name: ${clientData.name}`);
    cy.get(".sweet-alert p.lead").should(
      "contain",
      `Card Number: ${clientData.card}`,
    );

    // Click OK on the final alert
    cy.get(".confirm").contains("OK").click();
  }
}

export default new CartPage();
