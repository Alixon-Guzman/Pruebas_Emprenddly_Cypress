describe("Prueba de registro de usuario", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/registro"); // ajusta si tu ruta es distinta
  });

  it("Debería manejar éxito y error en el registro", () => {
    const uniqueEmail = `cypress_${Date.now()}@test.com`; // correo único

    cy.intercept("POST", "http://localhost:4000/api/users/register").as("registerUser");

    // Llenar formulario
    cy.get('input[name="nombre"]').type("Prueba Cypress");
    cy.get('input[name="email"]').type(uniqueEmail);
    cy.get('input[name="contrasena"]').type("123456");
    cy.get('select[name="rol"]').select("user");

    // Enviar
    cy.get("button[type=submit]").click();

    // Esperar la petición
    cy.wait("@registerUser").then((interception) => {
      const status = interception.response.statusCode;

      if (status === 201) {
        cy.on("window:alert", (text) => {
          expect(text).to.include("Usuario registrado con éxito");
        });
      } else if (status === 400) {
        cy.on("window:alert", (text) => {
          expect(text).to.include("Error al registrar usuario");
        });
      } else {
        throw new Error(`Estado inesperado: ${status}`);
      }
    });
  });

  it("Debería mostrar error al registrar con un correo duplicado", () => {
    const duplicateEmail = "cypress@test.com"; // usa uno ya registrado

    cy.intercept("POST", "http://localhost:4000/api/users/register").as("registerUser");

    cy.get('input[name="nombre"]').type("Duplicado Cypress");
    cy.get('input[name="email"]').type(duplicateEmail);
    cy.get('input[name="contrasena"]').type("123456");
    cy.get('select[name="rol"]').select("user");

    cy.get("button[type=submit]").click();

    cy.wait("@registerUser").then((interception) => {
      expect(interception.response.statusCode).to.eq(400);

      cy.on("window:alert", (text) => {
        expect(text).to.include("Error al registrar usuario");
      });
    });
  });
});
