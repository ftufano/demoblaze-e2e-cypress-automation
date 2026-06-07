import homePage from "../support/pages/HomePage";
import productPage from "../support/pages/ProductPage";
import cartPage from "../support/pages/CartPage";

describe("Demoblaze E2E Purchase Flow", () => {
  let clientData;
  let productsData;

  before(() => {
    // Load client data from fixture
    cy.fixture("clientData").then((data) => {
      clientData = data;
    });
    // Load products data from fixture
    cy.fixture("products").then((data) => {
      productsData = data;
    });
  });

  it("Should successfully add two items to cart and complete purchase", () => {
    // 1. Visit the home page (baseUrl is set in cypress.config.js)
    homePage.visit();

    // 2. 1st product select from fixtures
    homePage.selectProduct(productsData.firstProduct);

    // 3. Add this first product to the cart
    productPage.addToCart();

    // 4. Handle Javascript alert OK option of Product Added
    productPage.verifyProductAddedAlert();

    // 5. Click on Home link
    homePage.clickHomeLink();

    // 6. 2nd product select from fixtures
    homePage.selectProduct(productsData.secondProduct);

    // 7. Add this second product to the cart
    productPage.addToCart();

    // 8. Handle Javascript alert OK option of Product Added
    productPage.verifyProductAddedAlert();

    // 9. Click the Cart link
    homePage.clickCartLink();

    // 10. Click the Place Order button
    cartPage.clickPlaceOrder();

    // 11. Fill the form with the requested client data
    cartPage.fillOrderForm(clientData);

    // 12. Click on the Purchase button
    cartPage.clickPurchase();

    // 13. Assert the name and the card number shown on the alert
    cartPage.verifyPurchaseSuccessful(clientData);
  });
});
