const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

app.use("/api/products", productRoutes);

mongoose.connect("mongodb://localhost:27017/stock")
    .then(() => console.log("MongoDB connected successfully"))
    .catch(error => console.error("Database connection failed", error));

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

