describe("Prueba de Login", () => {
  it("Debe iniciar sesión correctamente con credenciales válidas", () => {
    // 1. Ir a la página de login (frontend)
    cy.visit("http://localhost:5173/login");

    // 2. Escribir el email
    cy.get('input[placeholder="Usuario (email)"]').type("guzmanlizeth842@gmail.com");

    // 3. Escribir la contraseña
    cy.get('input[placeholder="Contraseña"]').type("guz123");

    // 4. Hacer clic en el botón de login
    cy.get("#loginBtn").click();

    //  Verificar que aparece el alert de inicio de sesión
    cy.on("window:alert", (text) => {
      expect(text).to.include("Iniciando sesión...");
    });

    // 👇 Dar tiempo al axios y luego verificar el localStorage
    cy.wait(1000); // 1 segundo suele bastar, ajusta si necesitas

    // 🔑 Verificar que el token se guardó en localStorage
    cy.window().then((win) => {
        const token = win.localStorage.getItem("token"); // ✅ definir variable
        cy.log("Token guardado:", token);                // ahora sí existe
        expect(token).to.exist;
    });
   });

  it("Debe mostrar error si las credenciales son incorrectas", () => {
    cy.visit("http://localhost:5173/login");

    // Email incorrecto
    cy.get('input[placeholder="Usuario (email)"]').type("incorrecto@ejemplo.com");
    cy.get('input[placeholder="Contraseña"]').type("wrongpassword");

    cy.get("#loginBtn").click();

    // Verificar que aparece un alert de error
    cy.on("window:alert", (text) => {
      expect(text).to.include("Error al iniciar sesión");
    });

    // ✅ Verificar que NO se crea token en localStorage
    cy.window().then((win) => {
      expect(win.localStorage.getItem("token")).to.not.exist;

      });
  });
});
