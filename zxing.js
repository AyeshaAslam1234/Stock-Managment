const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();

const option = {

    definition: {
        openapi: "3.0.0",
        info: {
            title: "this is a swagger integration within apis",
            version: "1.0.0",
            descripton: "swagger to check the apis"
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

const swaggerSpec = swaggerJSDoc(option);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
