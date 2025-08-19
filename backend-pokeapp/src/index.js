const express = require("express");
require("dotenv").config();
const cors = require("cors");

const { connectDB } = require("./db/config/mongo-connection.js");
const { createCollections } = require("./db/config/db-initializer.js");

const apiRouter = require("./routes/index.js");

const app = express();

/*
 * NOTA IMPORTANTE:
 * La siguiente configuración de CORS permite el acceso desde cualquier origen (`*`).
 * Esta decisión la tomé en consideración para agilizar el proceso de testing y facilitar la
 * ejecución del proyecto, evitando la fricción de gestionar una lista blanca de hosts.
 *
 * Esta configuración la aplico única y exclusivamente por ser un entorno de
 * prueba técnica y no un entorno de producción real.
 */
const corsOptions = {
  origin: "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  allowedHeaders: "*",
};

app.use(cors(corsOptions));
app.use(express.json());

const PORT = process.env.PORT || 5000;

async function main() {
  await connectDB();
  console.log("Successfully connected to MongoDB.");

  await createCollections();

  app.use("/api", apiRouter);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
