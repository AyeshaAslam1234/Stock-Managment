const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const Favourite = require("../models/favourite");
const Order = require("../models/order");

router.post("/addstock", async (req, res) => {
  try {
    const { name, quantity } = req.body;
    const product = await Product.findOne({ name });
    if (product) {
      product.quantity += quantity;
      await product.save();
      console.log("stock updated successfully");
      return res.status(200).json({
        message: "Stock updated",
        updatedQuantity: product.quantity
      });

    }
    const newProduct = new Product({ name, quantity });
    await newProduct.save();
      console.log("New stock added successfully");
    res.status(201).json({
      message: "New product added",
      product: newProduct
    });
  } catch (err) {
    res.status(500).json({
      error: "Server error",
      details: err.message
    });
  }
});


router.delete("/delstock/:name", async (req, res) => {
  try {
    const item = await Product.findOne({ name: req.params.name });
    if (!item) {
      return res.status(404).json({ message: "Item not found in stock" });
    }
    await Product.deleteOne({ name: req.params.name });
      console.log("stock Deleted successfully");
    return res.json({ message: "item deleted successfully" });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: " server error",
      details: err.message
    });
  }
});


router.post("/buystock", async (req, res) => {
  try {
    const { name, quantity } = req.body;
    const product = await Product.findOne({ name });
    if (!product) return res.status(404).json({ error: "Product not found" });

    if (product.quantity < quantity) {
        console.log("Not found enough stock");
      return res.status(400).json({ error: "Not enough stock available" });
    }

    product.quantity -= quantity;
    product.status = "pending";
    await product.save();

    const order = new Order({
      product: product._id,
      productName: product.name,
      quantity
    });
    await order.save();
      console.log("Order placed successfully");
    res.status(200).json({
      message: "Order placed successfully",
      orderId: order._id,
      remainingStock: product.quantity
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});


router.get("/statistics", async (req, res) => {
  try {
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const salesThisMonth = await Order.countDocuments({ createdAt: { $gte: startOfMonth } });
    const totalOrders = await Order.countDocuments();
    const deliveredOrders = await Order.countDocuments({ status: "delivered" });
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const cancelledOrders = await Order.countDocuments({ status: "cancelled" });
    res.status(200).json({
      salesThisMonth,
      totalOrders,
      deliveredOrders,
      pendingOrders,
      cancelledOrders
    });
  } catch (err) {
      console.log("statistics of orders");
    res.status(500).json({ error: "Server error", details: err.message });
  }
});


router.post("/order/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "delivered", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });
      console.log("order status udpated");
    res.status(200).json({ message: "Order status updated", order });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});


router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find()
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});


router.get("/fetchstock", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});


router.get("/searchstock/:name", async (req, res) => {
  try {
    const found = await Product.find({
      name: { $regex: req.params.name, $options: "i" } 
    });
    if (!found || found.length === 0) {
      return res.status(404).json({ message: "Stock not found" });
    }
    return res.status(200).json(found);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
});


router.post("/favstock/:name", async (req, res) => {
  try {
    const product = await Product.findOne({ name: req.params.name });
    if (!product) {
      return res.status(404).json({ message: "Item not found in stock" });
    }
    const alreadyFavourite = await Favourite.findOne({ product: product._id });
    if (alreadyFavourite) {
        console.log("item already marked as favourite");
      return res.status(200).json({ message: "Item already marked as favourite" });
    }
    const newFavourite = new Favourite({
      product: product._id,
      name: product.name
    });

    await newFavourite.save();
      console.log("item marked as favourite");
    res.status(201).json({ message: "Item marked as favourite" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error while marking item as favourite" });
  }
});


router.post("/unfavstock/:name", async (req, res) => {
  try {
    const product = await Product.findOne({ name: req.params.name });
    if (!product) {
      return res.status(404).json({ message: "Item not found in stock" });
    }

    const favItem = await Favourite.findOne({ product: product._id });

    if (!favItem) {
      return res.status(404).json({ message: "Item is not marked as favourite" });
    }

    await Favourite.deleteOne({ product: product._id });

    console.log("Item removed from favourites");
    return res.status(200).json({ message: "Item removed from favourites" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error while removing item from favourites" });
  }
});


router.get("/fetchfav", async (req, res) => {
  try {
    const favourites = await Favourite.find();
    res.status(200).json(favourites);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

module.exports = router;

 