/// <reference types="cypress" />

describe("Registro de Inventario", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/registroinventario");
  });

  it("Debería abrir el modal y registrar un producto", () => {
    // Abre modal
    cy.get('[data-cy="btn-abrir-modal"]').click();

    // Rellena campos
    cy.get('input[placeholder="Nombre del producto"]').type("Producto Test");
    cy.get('input[placeholder="Cantidad"]').type("10");
    cy.get('input[placeholder="Precio"]').type("500");

    // Guarda
    cy.get('[data-cy="btn-guardar"]').click();

    // Verifica que aparezca en la tabla
    cy.contains("td", "Producto Test").should("exist");
  });
});
