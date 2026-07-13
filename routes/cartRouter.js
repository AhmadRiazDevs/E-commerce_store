const express = require("express");
const router = express.Router();
const isLoggedin = require("../middlewares/isLoggedIn");
const cartController = require("../controllers/cartController");

router.get("/cart", isLoggedin, cartController.getCart);
router.get("/cart/add/:productid", isLoggedin, cartController.addToCart);
router.post("/cart/add/:productid", isLoggedin, cartController.addToCart);
router.post("/cart/remove/:productid", isLoggedin, cartController.removeFromCart);
router.post("/cart/quantity/:productid", isLoggedin, cartController.changeQuantity);
router.post("/cart/clear", isLoggedin, cartController.clearCart);
router.post("/cart/checkout", isLoggedin, cartController.checkout);

module.exports = router;