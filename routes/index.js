//index.js
const express = require("express");
const router = express.Router();
const isLoggedin = require("../middlewares/isLoggedIn");
const productController = require("../controllers/productController");

router.get("/", function (req, res) {
    let error = req.flash("error");
    res.render("index", { error: error[0] || "", loggedin: false });
});

router.get("/shop", isLoggedin, productController.listProducts);

module.exports = router;
