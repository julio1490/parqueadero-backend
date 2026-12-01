
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const conectarDB = require("./src/config/db");
const parqueaderoRoutes = require("./src/routes/parqueaderoRoutes");
const healthRoutes = require("./src/routes/healthRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Orígenes permitidos: local y producción
const origenesPermitidos = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

// Configuración CORS
app.use(cors({
  origin: origenesPermitidos,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Middleware
app.use(express.json());

// Rutas
app.use("/api/health", healthRoutes);
app.use("/api/parqueadero", parqueaderoRoutes);
app.use("/api/auth", authRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "Servidor del Sistema de Parqueadero funcionando correctamente",
  });
});

// Iniciar servidor
const iniciarServidor = async () => {
  try {
    await conectarDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor ejecutándose en puerto ${PORT}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  }
};

iniciarServidor();
