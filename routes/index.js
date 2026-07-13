const express = require("express");
const router = express.Router();
const isLoggedin = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");

router.get("/", function (req, res) {
    let error = req.flash("error");
    res.render("index", { error: error[0] || "", loggedin: false });
});

router.get("/shop", isLoggedin, async function (req, res) {
    let products = await productModel.find();
    let success = req.flash("success");
    res.render("shop", {
        products,
        success: success[0] || "",
        loggedin: true,
        user: req.user,
    });
});

router.get("/addtocart/:productid", isLoggedin, async function (req, res) {
    req.user.cart = req.user.cart || [];
    req.user.cart.push(req.params.productid);
    await req.user.save();
    req.flash("success", "Added to cart");
    res.redirect("/shop");
});

router.get("/cart", isLoggedin, async function (req, res) {
    let user = await userModel
    .findById(req.user._id)
    .populate("cart");
    
    let success = req.flash("success");
    let cartItems = user.cart || [];
    let total = cartItems.reduce((sum, product) => sum + Number(product.price || 0), 0);

    res.render("cart", {
        cartItems,
        total,
        success: success[0] || "",
        loggedin: true,
        user: req.user,
    });
});

module.exports = router;
