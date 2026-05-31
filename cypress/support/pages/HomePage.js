class HomePage {
  visit() {
    cy.visit("/");
  }

  clickHomeLink() {
    cy.contains(".nav-link", "Home").click();
  }

  clickCartLink() {
    cy.get("#cartur").click();
  }

  selectProduct(productName) {
    cy.contains(".hrefch", productName).click();
  }
}

export default new HomePage();
