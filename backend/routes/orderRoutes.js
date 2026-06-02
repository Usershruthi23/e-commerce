const express = require("express");

const Order = require("../models/Order");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();


// Create Order
router.post("/", protect, async (req, res) => {
    try {
        const order = await Order.create({
            ...req.body,
            userId: req.user._id,
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});


// Get Logged in User Orders
router.get("/my", protect, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id })
            .populate("products.productId");

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Get All Orders (Admin)
router.get("/", protect, admin, async (req, res) => {
    try {
        const orders =
            await Order.find()
                .populate("userId")
                .populate(
                    "products.productId"
                );

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});


// Get Single Order
router.get("/:id", async (req, res) => {
    try {
        const order =
            await Order.findById(
                req.params.id
            );

        res.json(order);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;