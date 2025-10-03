import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import inventarioRoutes from "./routes/inventario.routes.js";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas

app.use("/api/users", userRoutes); 
app.use("/inventario", inventarioRoutes);

// Ruta básica
app.get("/", (req, res) => {
  res.send("✅ Bienvenido a la API de Emprendly");
});

export default app;