class ProductPage {
  addToCart() {
    cy.get(".btn-success").contains("Add to cart").click();
  }

  verifyProductAddedAlert() {
    cy.on("window:alert", (text) => {
      expect(text).to.contains("Product added");
    });
  }
}

export default new ProductPage();
