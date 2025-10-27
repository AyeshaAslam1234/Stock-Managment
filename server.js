const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();

app.use(express.json());

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: "API Project Documentation with Swagger",
      version: "1.0.0",
      description: "A simple Express API documented with Swagger"
    },
    servers: [
      {
        url: "http://localhost:5000"
      }
    ]
  },
  apis: [
    "./server.js",
    "./routes/*.js",
    "./docs/*.js"
  ]
};

const swaggerSpec = swaggerJSDoc(options);

app.use("/api/products", productRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


mongoose.connect("mongodb://localhost:27017/stock")
  .then(() => console.log("MongoDB connected successfully"))
  .catch(error => console.error("Database connection failed", error));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});


